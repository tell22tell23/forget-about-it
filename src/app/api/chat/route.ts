import { NextResponse, NextRequest } from "next/server";
import OpenAI from "openai";

const apiKey = process.env.OPENROUTER_API_KEY;
const model = process.env.OPENROUTER_MODEL;

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: apiKey,
    defaultHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL,
        "X-OpenRouter-Title": "Forget About It",
    },
});

export async function POST(req: NextRequest) {
    try {
        if (!apiKey || !model) {
            return NextResponse.json(
                { error: "OpenRouter configuration is missing." },
                { status: 500 }
            );
        }

        const { messages } = await req.json();
        const isFreeModel =
            model === "openrouter/free" ||
                model.endsWith(":free");
        console.log(model)

        if (!isFreeModel) {
            return NextResponse.json(
                { error: 'Only free models (:free or openrouter/free) are allowed.' },
                { status: 400 }
            );
        }

        const completion = await openai.chat.completions.create({
            model,
            messages,
        });
        const reply = completion.choices[0]?.message;

        if (!reply) {
            return NextResponse.json(
                { error: "No response received from the model." },
                { status: 502 }
            );
        }

        return NextResponse.json({ reply });
    } catch (error: any) {
        console.error("OpenRouter Error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch response" },
            { status: 500 }
        );
    }
}
