// src/app/api/analyze/route.js
// Runs on the SERVER — your API key is never exposed to the browser.

const PROMPT_TEMPLATE = ({ gym, cost, city, type, tenure, contract, reason }) => `You are a gym membership negotiation expert. A user wants to lower their gym membership cost.

Details:
- Gym: ${gym}
- Monthly cost: ${cost} per month
- City: ${city}
- Membership type: ${type}
- Member for: ${tenure}
- Contract: ${contract}
- Reason for wanting to reduce cost: ${reason}

Respond ONLY with a valid JSON object. No markdown, no extra text, no dollar signs in numeric fields.
All numeric fields like targetRate, annualSavings, estimatedMonthly must be plain numbers only. For example: 45 not $45.

{
  "targetRate": 45,
  "annualSavings": 240,
  "successOdds": "73%",
  "overpaying": true,
  "script": "word-for-word negotiation script, 3-4 paragraphs separated by newlines, mentioning the gym name and tenure",
  "alternatives": [
    { "name": "gym name", "estimatedMonthly": 30, "note": "one short reason" },
    { "name": "gym name", "estimatedMonthly": 25, "note": "one short reason" },
    { "name": "gym name", "estimatedMonthly": 20, "note": "one short reason" }
  ],
  "tips": [
    "negotiation tip specific to their situation",
    "timing tip — best day/time to ask",
    "fallback tip if they say no"
  ]
}`;

export async function POST(request) {
  try {
    const body = await request.json();
    const { gym, cost, city, type, tenure, contract, reason } = body;

    if (!gym || !cost || !city) {
      return Response.json({ error: "Gym name, cost, and city are required." }, { status: 400 });
    }

    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        messages: [{ role: "user", content: PROMPT_TEMPLATE({ gym, cost, city, type, tenure, contract, reason }) }],
      }),
    });

    if (!anthropicRes.ok) {
      console.error("Anthropic API error:", await anthropicRes.text());
      return Response.json({ error: "Analysis service unavailable. Try again." }, { status: 502 });
    }

    const data = await anthropicRes.json();
    const raw = data.content.map((b) => b.text || "").join("");
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleaned);

    return Response.json(result);
  } catch (err) {
    console.error("Route error:", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
