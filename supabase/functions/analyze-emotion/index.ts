import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text } = await req.json();

    if (!text || text.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: "Text is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Analyzing emotion for text:", text.substring(0, 100));

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an expert emotion detection AI. Analyze the given text and detect emotions with confidence scores.
The emotions you can detect are: happy, sad, angry, fear, surprise, love, and neutral.
Return confidence scores (0-100) for each emotion based on the text content.`
          },
          {
            role: "user",
            content: `Analyze the emotional content of this text: "${text}"`
          }
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "detect_emotions",
              description: "Detect emotions in text with confidence scores",
              parameters: {
                type: "object",
                properties: {
                  emotions: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        emotion: {
                          type: "string",
                          enum: ["happy", "sad", "angry", "fear", "surprise", "love", "neutral"]
                        },
                        confidence: {
                          type: "number",
                          description: "Confidence score from 0-100"
                        }
                      },
                      required: ["emotion", "confidence"]
                    }
                  }
                },
                required: ["emotions"]
              }
            }
          }
        ],
        tool_choice: { type: "function", function: { name: "detect_emotions" } }
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    console.log("AI response:", JSON.stringify(data));

    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) {
      throw new Error("No tool call in AI response");
    }

    const emotions = JSON.parse(toolCall.function.arguments).emotions;
    
    // Sort by confidence
    emotions.sort((a: any, b: any) => b.confidence - a.confidence);

    console.log("Detected emotions:", emotions);

    return new Response(
      JSON.stringify({ emotions }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in analyze-emotion function:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to analyze emotion";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
