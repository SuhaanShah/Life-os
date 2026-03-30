import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { entry } = await req.json();

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        {
          role: "system",
          content: "You are a thoughtful journaling guide. Read the user's journal entry and give a short, empathetic reflection with 2-3 specific actionable insights based on what they wrote. Be personal and warm.",
        },
        { role: "user", content: entry },
      ],
    });

    return Response.json({ reflection: response.choices[0].message.content });
  } catch (err) {
    console.error("JOURNAL ERROR:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}