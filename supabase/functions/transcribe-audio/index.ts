import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Process base64 in chunks to prevent memory issues
function processBase64Chunks(base64String: string, chunkSize = 32768) {
  const chunks: Uint8Array[] = [];
  let position = 0;
  
  while (position < base64String.length) {
    const chunk = base64String.slice(position, position + chunkSize);
    const binaryChunk = atob(chunk);
    const bytes = new Uint8Array(binaryChunk.length);
    
    for (let i = 0; i < binaryChunk.length; i++) {
      bytes[i] = binaryChunk.charCodeAt(i);
    }
    
    chunks.push(bytes);
    position += chunkSize;
  }

  const totalLength = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;

  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }

  return result;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { audio, mimeType } = await req.json();
    
    if (!audio) {
      return new Response(
        JSON.stringify({ error: 'No audio data provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
    if (!GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    console.log('Processing audio transcription with Gemini...');

    // Process audio in chunks
    const binaryAudio = processBase64Chunks(audio);
    
    // Determine file extension and mime type
    let extension = 'webm';
    let fileMimeType = mimeType || 'audio/webm';
    if (mimeType?.includes('mp3') || mimeType?.includes('mpeg')) {
      extension = 'mp3';
      fileMimeType = 'audio/mpeg';
    } else if (mimeType?.includes('wav')) {
      extension = 'wav';
      fileMimeType = 'audio/wav';
    } else if (mimeType?.includes('m4a')) {
      extension = 'm4a';
      fileMimeType = 'audio/mp4';
    }
    
    // Step 1: Upload audio file to Gemini Files API
    const uploadFormData = new FormData();
    const blob = new Blob([binaryAudio], { type: fileMimeType });
    uploadFormData.append('file', blob, `audio.${extension}`);

    const uploadResponse = await fetch(
      `https://generativelanguage.googleapis.com/upload/v1beta/files?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        body: uploadFormData,
      }
    );

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      console.error('Gemini file upload error:', uploadResponse.status, errorText);
      
      if (uploadResponse.status === 429) {
        throw new Error('Gemini API rate limit exceeded. Please try again in a moment.');
      }
      
      throw new Error(`Gemini file upload error: ${uploadResponse.status}`);
    }

    const uploadResult = await uploadResponse.json();
    const fileUri = uploadResult.file.uri;
    console.log('File uploaded successfully:', fileUri);

    // Step 2: Generate transcription using Gemini
    const generateResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [
              {
                fileData: {
                  mimeType: fileMimeType,
                  fileUri: fileUri
                }
              },
              {
                text: "Transcribe this audio file. Provide only the transcription text without any additional commentary or formatting."
              }
            ]
          }]
        }),
      }
    );

    if (!generateResponse.ok) {
      const errorText = await generateResponse.text();
      console.error('Gemini generation error:', generateResponse.status, errorText);
      
      if (generateResponse.status === 429) {
        throw new Error('Gemini API rate limit exceeded. Please try again in a moment.');
      }
      
      throw new Error(`Gemini API error: ${generateResponse.status}`);
    }

    const generateResult = await generateResponse.json();
    const transcription = generateResult.candidates[0].content.parts[0].text;
    
    console.log('Transcription completed successfully');

    return new Response(
      JSON.stringify({ text: transcription }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in transcribe-audio:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
