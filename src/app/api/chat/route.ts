import { requestSchema } from "@/types";
import { NextResponse, NextRequest } from "next/server";
import OpenAI from "openai";



export async function POST(req: NextRequest) {
    try {
        const apiKey = process.env.OPENROUTER_API_KEY;
        const model = process.env.OPENROUTER_MODEL;

        if (!apiKey || !model) {
            return NextResponse.json(
                { error: "OpenRouter configuration is missing." },
                { status: 500 }
            );
        }

        const body = await req.json();
        const result = requestSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { error: "Invalid request body." },
                { status: 400 }
            );
        }

        const { messages } = result.data;

        const isFreeModel =
            model === "openrouter/free" ||
                model.endsWith(":free");

        if (!isFreeModel) {
            return NextResponse.json(
                { error: 'Only free models (:free or openrouter/free) are allowed.' },
                { status: 400 }
            );
        }

        const openai = new OpenAI({
            baseURL: "https://openrouter.ai/api/v1",
            apiKey: apiKey,
            defaultHeaders: {
                'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL,
                "X-OpenRouter-Title": "Forget About It",
            },
        });

        const stream = await openai.chat.completions.create({
            model,
            messages,
            stream: true,
        });

        const readableStream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder();
                try {
                    for await (const chunk of stream) {
                        const content = chunk.choices[0]?.delta?.content;

                        if (content) {
                            controller.enqueue(
                                encoder.encode(content)
                            );
                        }
                    }
                } catch (error) {
                    console.error("Streaming error:", error);
                    controller.error(error);
                    return;
                }
                controller.close();
            }
        });


        return new Response(readableStream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache, no-transform",
            },
        });
    } catch (error: unknown) {
        console.error("OpenRouter Error:", error);
        const message = error instanceof Error
            ? error.message
            : "Failed to fetch response";

        return NextResponse.json(
            { error: message || "Failed to fetch response" },
            { status: 500 }
        );
    }
}
