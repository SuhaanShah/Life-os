import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { mood, note } = await req.json();

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 512,
      messages: [
        {
          role: "system",
          content: "You are a wellness coach. Based on the user's mood score and note, give 2-3 specific, practical habit suggestions they can do today to feel better. Be caring and direct.",
        },
        {
          role: "user",
          content: `My mood is ${mood}/10. Here's what's going on: ${note}`,
        },
      ],
    });

    return Response.json({ advice: response.choices[0].message.content });
  } catch (err) {
    console.error("MOOD ERROR:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}