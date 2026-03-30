import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { goals } = await req.json();

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        {
          role: "system",
          content: "You are a goal-setting strategist. Given the user's goals, prioritize them, break each into clear SMART action steps, and add one motivational insight per goal. Be practical and direct.",
        },
        { role: "user", content: `My goals: ${goals}` },
      ],
    });

    return Response.json({ insights: response.choices[0].message.content });
  } catch (err) {
    console.error("GOALS ERROR:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}