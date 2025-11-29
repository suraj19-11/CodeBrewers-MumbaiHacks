import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const { transactions, recurringExpenses, savingsGoals } = await req.json();

    const systemPrompt = `You are a financial advisor AI that analyzes cash flow and provides predictions.
Analyze the user's financial data and provide:
1. Cash flow prediction for next 30 days
2. Identify potential cash shortages
3. Suggest micro-saving strategies
4. Alert about upcoming bills (rent, EMI, etc.)
5. Recommend buffer amount to maintain

Be practical, empathetic, and provide actionable advice.`;

    const userPrompt = `Analyze this financial data:

Transactions (last 30 days): ${JSON.stringify(transactions)}
Recurring Expenses: ${JSON.stringify(recurringExpenses)}
Savings Goals: ${JSON.stringify(savingsGoals)}

Current date: ${new Date().toISOString().split('T')[0]}

Provide a comprehensive analysis with predictions and recommendations.`;

    console.log('Calling Lovable AI for cash flow prediction');

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Lovable AI error:', response.status, errorText);
      throw new Error(`AI prediction failed: ${response.status}`);
    }

    const data = await response.json();
    const prediction = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ prediction }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Error in predict-cashflow function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});