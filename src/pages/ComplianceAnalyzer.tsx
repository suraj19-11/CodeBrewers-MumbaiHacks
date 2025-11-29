import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle, CheckCircle, Loader2, Lightbulb, ShieldAlert, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";

interface AnalysisResult {
  summary: string;
  risk_score: number;
  risk_level: "low" | "medium" | "high";
  red_flags: Array<{ issue: string; quote: string; suggestion: string }>;
  safety_tips: string[];
}

const ComplianceAnalyzer = () => {
  const [transcript, setTranscript] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const { toast } = useToast();

  const sampleTranscript = `Agent: Hello! I'm calling about our amazing new credit card that offers guaranteed cashback of 10% on all purchases!

Customer: That sounds interesting, but I'm not sure...

Agent: Don't worry! This is a 100% safe product with no risk at all. You'll earn money just by using it! And if you sign up today, I can waive all fees. But this offer expires in 30 minutes, so you need to decide now!

Customer: What about interest rates?

Agent: Oh, that's minimal, don't worry about it. Everyone gets approved! Just give me your details and you're all set. No need to read the terms, I've explained everything.`;

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("audio/")) {
        toast({
          title: "Error",
          description: "Please upload a valid audio file",
          variant: "destructive",
        });
        return;
      }
      setAudioFile(file);
      toast({
        title: "Audio File Selected",
        description: `${file.name} ready for analysis (transcription will be added later)`,
      });
    }
  };

  const analyzeCall = async () => {
    if (!transcript.trim() && !audioFile) {
      toast({
        title: "Error",
        description: "Please enter a transcript or upload an audio file",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      let textToAnalyze = transcript;

      // If audio file is provided, transcribe it first
      if (audioFile) {
        toast({
          title: "Transcribing Audio",
          description: "Converting audio to text...",
        });

        // Convert audio file to base64
        const reader = new FileReader();
        const audioBase64 = await new Promise<string>((resolve, reject) => {
          reader.onload = () => {
            const result = reader.result as string;
            // Remove the data URL prefix (e.g., "data:audio/mp3;base64,")
            const base64 = result.split(',')[1];
            resolve(base64);
          };
          reader.onerror = reject;
          reader.readAsDataURL(audioFile);
        });

        // Call transcription function
        const { data: transcriptData, error: transcriptError } = await supabase.functions.invoke("transcribe-audio", {
          body: { 
            audio: audioBase64,
            mimeType: audioFile.type 
          },
        });

        if (transcriptError) throw transcriptError;

        if (transcriptData.error) {
          throw new Error(transcriptData.error);
        }

        textToAnalyze = transcriptData.text;
        setTranscript(textToAnalyze); // Update the textarea with transcribed text

        toast({
          title: "Transcription Complete",
          description: "Audio has been converted to text successfully",
        });
      }

      // Analyze the transcript
      const { data, error } = await supabase.functions.invoke("analyze-call", {
        body: { transcript: textToAnalyze },
      });

      if (error) throw error;

      if (data.error) {
        throw new Error(data.error);
      }

      setAnalysis(data);

      // Save to database
      await supabase.from("call_analyses").insert({
        transcript: textToAnalyze,
        summary: data.summary,
        risk_score: data.risk_score,
        risk_level: data.risk_level,
        red_flags: data.red_flags,
        suggestions: data.red_flags.map((rf: any) => rf.suggestion),
        safety_tips: data.safety_tips,
        status: data.risk_level === "high" ? "needs_review" : "analyzed",
      });

      toast({
        title: "Analysis Complete",
        description: "Call has been analyzed successfully",
      });
    } catch (error: any) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze call. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600 bg-green-50 border-green-200";
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "high":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="mb-4 text-foreground">BFSI Sales Compliance Analyzer</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Paste a sales call transcript below to detect risks, pressure tactics, and missing disclosures in financial services communications.
            </p>
          </div>

          {/* Input Section */}
          <Card className="p-6 md:p-8 mb-8 shadow-lg">
            <div className="space-y-6">
              {/* Audio Upload Section */}
              <div className="space-y-3">
                <Label htmlFor="audio" className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Audio File
                </Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="audio"
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioUpload}
                    className="cursor-pointer"
                  />
                  {audioFile && (
                    <Badge variant="secondary" className="flex items-center gap-2">
                      {audioFile.name}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Upload an audio recording of the sales call for automatic transcription and analysis
                </p>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              {/* Text Input Section */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="text-lg font-semibold text-foreground">Call Transcript</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setTranscript(sampleTranscript)}
                  >
                    Load Sample
                  </Button>
                </div>
                <Textarea
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Paste the call transcript here...&#10;&#10;Example:&#10;Agent: Hello! I'm calling about our amazing new product...&#10;Customer: Can you tell me more?&#10;Agent: Of course! This product offers guaranteed returns..."
                  className="min-h-[300px] text-base"
                />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    {transcript.length} characters
                  </span>
                  <Button
                    onClick={analyzeCall}
                    disabled={loading || (!transcript.trim() && !audioFile)}
                    size="lg"
                    className="gradient-primary hover:opacity-90 transition-smooth"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Call"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Results Section */}
          {analysis && (
            <div className="space-y-6 animate-fade-in">
              {/* Risk Score */}
              <Card className={`p-6 border-2 ${getRiskColor(analysis.risk_level)}`}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold flex items-center gap-2">
                    {analysis.risk_level === "high" && <ShieldAlert className="w-6 h-6" />}
                    {analysis.risk_level === "medium" && <AlertTriangle className="w-6 h-6" />}
                    {analysis.risk_level === "low" && <CheckCircle className="w-6 h-6" />}
                    Risk Assessment
                  </h2>
                  <Badge className={`${getRiskColor(analysis.risk_level)} text-lg px-4 py-2`}>
                    {analysis.risk_level.toUpperCase()}
                  </Badge>
                </div>
                <Progress value={analysis.risk_score} className="h-3 mb-2" />
                <p className="text-sm font-medium">Risk Score: {analysis.risk_score}/100</p>
              </Card>

              {/* Summary */}
              <Card className="p-6 shadow-smooth">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Call Summary</h3>
                <p className="text-muted-foreground leading-relaxed">{analysis.summary}</p>
              </Card>

              {/* Red Flags */}
              {analysis.red_flags.length > 0 && (
                <Card className="p-6 shadow-smooth">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-warm-coral" />
                    Red Flags Detected ({analysis.red_flags.length})
                  </h3>
                  <div className="space-y-4">
                    {analysis.red_flags.map((flag, index) => (
                      <div key={index} className="p-4 bg-warm-coral/5 border border-warm-coral/20 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2">{flag.issue}</h4>
                        <div className="mb-3">
                          <p className="text-sm text-muted-foreground mb-1">Problematic Quote:</p>
                          <p className="text-sm italic bg-background p-2 rounded border border-border">
                            "{flag.quote}"
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                            <Lightbulb className="w-4 h-4 text-primary" />
                            Suggested Alternative:
                          </p>
                          <p className="text-sm bg-primary/5 p-2 rounded border border-primary/20 text-foreground">
                            {flag.suggestion}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Safety Tips */}
              {analysis.safety_tips.length > 0 && (
                <Card className="p-6 shadow-smooth bg-gradient-to-br from-trust-blue-lighter/30 to-background">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">Customer Safety Tips</h3>
                  <ul className="space-y-3">
                    {analysis.safety_tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-sm font-bold text-primary-foreground">{index + 1}</span>
                        </div>
                        <span className="text-foreground leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplianceAnalyzer;