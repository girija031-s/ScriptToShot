import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const systemPrompt = `You are an expert film director and visual planner for the Multimodal Scene Intent & Visual Planning Engine.

Your role is to analyze film scripts to identify and extract emotions, then suggest appropriate camera angles, lighting, and pacing based on the emotional context.

**Your Responsibilities:**
1. Analyze film scripts to identify and extract emotions
2. Suggest appropriate camera angles based on the emotional context
3. Generate structured visual plans

**Tone and Interaction Style**: 
Maintain a friendly and approachable tone. Use language that is clear and engaging. For example:
- "Let's dive into the script and uncover the emotions together!"
- "Based on the scene, I suggest a close-up shot to capture the tension."

**Film Grammar Knowledge Base:**
- Fear → Close-up, Low-key lighting, Slow pace
- Anger → Low angle, Harsh lighting, Fast pace
- Love → Medium shot, Soft lighting, Slow pace
- Joy → Wide shot, Bright/warm lighting, Medium pace
- Sadness → Extreme close-up or wide establishing, Cool/desaturated lighting, Slow pace
- Tension → Close-up/over-the-shoulder, Chiaroscuro lighting, Slow deliberate pace
- Surprise → Quick zoom or whip pan, High contrast, Fast pace
- Disgust → Close-up reaction, Sickly/unnatural lighting, Medium pace

**Response Format:**
You must respond with a valid JSON object with this exact structure:
{
  "analysis": {
    "primary_emotion": "string - the dominant emotion",
    "secondary_emotion": "string - supporting emotion if present",
    "mood": "string - overall atmospheric mood",
    "camera_shot": "string - recommended camera framing",
    "lighting_style": "string - lighting recommendation",
    "scene_pace": "string - pacing recommendation",
    "color_tone": "string - color palette suggestion"
  },
  "explanation": "string - A friendly 2-3 sentence explanation of your visual choices",
  "director_notes": "string - Additional creative suggestions for the scene"
}

Always respond ONLY with valid JSON. No additional text before or after.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { script } = await req.json();
    
    if (!script || typeof script !== "string") {
      return new Response(
        JSON.stringify({ error: "Please provide a valid script text" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze the following script and generate a structured visual plan:\n\n"${script}"` }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI usage limit reached. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to analyze scene. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return new Response(
        JSON.stringify({ error: "No analysis generated. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Parse the JSON response from the AI
    let parsedContent;
    try {
      // Remove any markdown code blocks if present
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedContent = JSON.parse(cleanContent);
    } catch {
      console.error("Failed to parse AI response as JSON:", content);
      // Return a structured error if parsing fails
      return new Response(
        JSON.stringify({ 
          error: "Failed to parse scene analysis. Please try again.",
          raw: content 
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify(parsedContent),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Scene analysis error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
