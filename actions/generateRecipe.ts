"use server";

import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateRecipe(prompt: string) {

    const completion = await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
        {
            role: "system",
            content:
            "Tu es un chef cuisinier et nutritionniste expert.",
        },
        {
            role: "user",
            content: prompt,
        },
        ],
    });

    return completion.choices[0].message.content;
}