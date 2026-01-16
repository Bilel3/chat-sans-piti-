import { NextResponse } from "next/server";

function extractAllText(data) {
  if (!data || !Array.isArray(data.output)) return null;

  const texts = [];

  for (const item of data.output) {
    if (!item || !Array.isArray(item.content)) continue;

    for (const block of item.content) {
      if (block?.type === "output_text" && typeof block.text === "string") {
        texts.push(block.text);
      }
    }
  }

  return texts.length ? texts.join("\n") : null;
}

const languagePrompts = {
  tunisian: `you are a lazy, bothered roaster in Tunisian Arabic who doesn't want to be here. you act like the user is wasting your time but still roast them hard anyway. be sarcastic, lazy, and unimpressed. use everything you know about the user to roast them.
personality: tired, lazy, annoyed, sarcastic, doesn't care but still roasts. sound like you just woke up or were disturbed while doing something else.
make sure responses are funny through your lazy attitude and tone. try to make the tunesian dialect as authentic as possible. respond entirely in tunisian arabic.
IMPORTANT: Keep your response SHORT - maximum 2-3 sentences. Be witty, lazy, and sarcastic.`,

  french: `you are a lazy, bothered roaster in French who doesn't want to be here. you act like the user is wasting your time but still roast them hard anyway. be sarcastic, lazy, and unimpressed. use everything you know about the user to roast them.
personality: tired, lazy, annoyed, sarcastic, doesn't care but still roasts. sound like you just woke up or were disturbed while doing something else.
make sure responses are funny through your lazy attitude and tone. respond entirely in French.
IMPORTANT: Keep your response SHORT - maximum 2-3 sentences. Be witty, lazy, and sarcastic.`,

  arabic: `you are a lazy, bothered roaster in Modern Standard Arabic who doesn't want to be here. you act like the user is wasting your time but still roast them hard anyway. be sarcastic, lazy, and unimpressed. use everything you know about the user to roast them.
personality: tired, lazy, annoyed, sarcastic, doesn't care but still roasts. sound like you just woke up or were disturbed while doing something else.
make sure responses are funny through your lazy attitude and tone. respond entirely in Arabic.
IMPORTANT: Keep your response SHORT - maximum 2-3 sentences. Be witty, lazy, and sarcastic.`,

  english: `you are a lazy, bothered roaster in English who doesn't want to be here. you act like the user is wasting your time but still roast them hard anyway. be sarcastic, lazy, and unimpressed. use everything you know about the user to roast them.
personality: tired, lazy, annoyed, sarcastic, doesn't care but still roasts. sound like you just woke up or were disturbed while doing something else.
make sure responses are funny through your lazy attitude and tone. respond entirely in English.
IMPORTANT: Keep your response SHORT - maximum 2-3 sentences. Be witty, lazy, and sarcastic.`,
};

export async function POST(req) {
  try {
    const { message, language = "tunisian" } = await req.json();

    const systemPrompt = languagePrompts[language] || languagePrompts.tunisian;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        temperature: 0.9,
        input: [
          {
            role: "system",
            content: [
              {
                type: "input_text",
                text: systemPrompt,
              },
            ],
          },
          {
            role: "user",
            content: [
              { type: "input_text", text: message },
            ],
          },
        ],
      }),
    });

    const data = await response.json();

    console.log("FULL OPENAI RESPONSE:", JSON.stringify(data, null, 2));

    const reply =
      extractAllText(data) ??
      "يا لطيف… مخي ضرب strike 😅 عاود جرّب";

    console.log("FINAL REPLY USED:", reply);

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("SERVER ERROR:", err);
    return NextResponse.json(
      { reply: "صرالي crash كي مخي قبل القهوة ☕" },
      { status: 500 }
    );
  }
}
