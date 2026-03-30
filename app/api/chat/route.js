import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { message } = await req.json();

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        {
          role: "system",
          content: "You are a warm, practical life coach. Help the user with goals, habits, mood, decisions and daily planning. Give concise, actionable advice.",
        },
        { role: "user", content: message },
      ],
    });

    return Response.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error("CHAT ERROR:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}