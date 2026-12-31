'use client';

import { useState, useRef, useEffect } from "react";
import {
    Bot,
    Plus,
    Send,
    ArrowRight,
    Gamepad2,
    HelpCircle,
    Signal,
    Sparkles,
    Zap,
    Square,
    Terminal,
    ChevronRight,
    MessageSquare,
} from "lucide-react";
import { type Message } from "@/types";

interface BotMessageProps {
    message: Message;
}

const createWelcomeMessage = (): Message => ({
    id: "welcome-message",
    sender: "bot",
    time: "00:00",
    text: "Hey, Player 1! I'm Bit, your co-op companion. What are we playing today?",
});

function Messages({ message }: BotMessageProps) {
    const isBot = message.sender === "bot";

    return (
        <div
            className={`flex gap-3 ${
isBot ? "justify-start" : "justify-end"
}`}
        >
            {isBot && (
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#654b91] bg-[#302044] text-[#c39aff]">
                    <Bot size={21} />
                </div>
            )}

            <div className={`max-w-[80%] ${!isBot ? "order-first" : ""}`}>
                <div
                    className={`font-mono mb-1 flex items-center gap-3 text-[11px] ${
isBot
? "text-[#b99aff]"
: "justify-end text-[#d8ff65]"
}`}
                >
                    <span>{isBot ? "BIT" : "PLAYER 1"}</span>
                    <span className="text-[#a49ab7]">{message.time}</span>
                </div>

                <div
                    className={`border px-4 py-3 text-[15px] leading-relaxed ${
isBot
? "border-[#493568] bg-[#251d38]"
: "border-[#654b91] bg-[#332645]"
}`}
                >
                    {message.text}
                </div>
            </div>

            {!isBot && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#899d43] bg-[#303421] font-bold text-[#d8ff65]">
                    P1
                </div>
            )}
        </div>
    );
}

export function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([createWelcomeMessage()]);
    const [input, setInput] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [online, setOnline] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async (text = input) => {
        const value = text.trim();
        if (!value || isGenerating) return;

        const now = new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        });

        const userMessage: Message = {
            id: crypto.randomUUID(),
            sender: "user",
            time: now,
            text: value,
        };

        const botMessageId = crypto.randomUUID();

        const botMessage: Message = {
            id: botMessageId,
            sender: "bot",
            time: now,
            text: "",
        };

        const updatedMessages: Message[] = [
            ...messages,
            userMessage,
        ];

        setMessages([
            ...updatedMessages,
            botMessage,
        ]);

        setInput("");
        setIsGenerating(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messages: updatedMessages.map((message) => ({
                        role: message.sender === "bot" ? "assistant" : "user",
                        content: message.text,
                    })),
                })
            });

            if (!response.ok || !response.body) {
                throw new Error("Failed to generate response.");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });

                setMessages((prev) =>
                    prev.map((message) =>
                        message.id === botMessageId // This comparison apperaas to be unintentional because of type number and string
                            ? { ...message, text: message.text + chunk }
                            : message
                    )
                );
            }

            const remaining = decoder.decode();
            if (remaining) {
                setMessages((prev) =>
                    prev.map((message) =>
                        message.id === botMessageId
                            ? { ...message, text: message.text + remaining }
                            : message
                    )
                );
            }
        } catch (error: any) {
            console.error(error);

            setMessages((prev) =>
                prev.map((message) =>
                    message.id === botMessageId
                        ? {
                            ...message,
                            text: "Something went wrong. Please try again.",
                        }
                        : message
                )
            );
        } finally {
            setIsGenerating(false);
        }
    };

    const newChat = () => {
        setMessages([createWelcomeMessage()]);
    };

    return (
        <section className="flex min-h-[700px] flex-col border border-arcade-border bg-arcade-surface">

            {/* Chat header */}
            <div className="flex items-center justify-between border-b border-arcade-border bg-arcade-header px-5 py-4">

                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center border border-arcade-border-input bg-arcade-elevated text-arcade-purple">
                        <Bot size={23} />
                    </div>

                    <div>
                        <h2 className="font-sans text-[12px]">
                            CHAT CHANNEL
                        </h2>
                        <p className="font-mono mt-2 text-[11px] text-arcade-muted">
                            Bit&nbsp; / &nbsp;Player 1
                        </p>
                    </div>
                </div>

                <button
                    onClick={newChat}
                    className="font-mono flex items-center gap-2 border border-arcade-border-soft px-3 py-2 text-[11px] text-arcade-purple transition hover:border-arcade-lime hover:text-arcade-lime"
                >
                    <Plus size={16} />
                    NEW CHAT
                </button>
            </div>

            {/* Chat messages */}
            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-7 sm:px-7">

                {/* Session divider */}
                <div className="font-mono mb-7 flex items-center gap-3 text-[11px] text-arcade-muted">
                    <div className="h-px flex-1 bg-arcade-border" />
                    SESSION START
                    <div className="h-px flex-1 bg-arcade-border" />
                </div>

                <div className="space-y-6">
                    {messages.map((message) => (
                        <Messages
                            key={message.id}
                            message={message}
                        />
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input area */}
            <div className="border-t border-arcade-border bg-arcade-header p-5 sm:p-6">

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        sendMessage();
                    }}
                    className="flex items-center gap-3 border border-arcade-border-input bg-arcade-bg p-2"
                >
                    <span className="font-mono pl-2 text-arcade-lime">
                        ›
                    </span>

                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="font-mono min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-arcade-fg outline-none placeholder:text-arcade-placeholder"
                    />

                    <button
                        type="submit"
                        disabled={isGenerating || !input.trim()}
                        className="font-mono flex items-center gap-2 bg-[#d8ff65] px-4 py-3 text-[11px] font-bold text-arcade-ink transition hover:bg-arcade-lime-hover"
                    >
                        <Send size={15} fill="currentColor" />
                        {isGenerating ? "GENERATING..." : "SEND"}
                    </button>
                </form>

                <div className="font-mono mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] text-arcade-muted">
                    <span>ENTER to send&nbsp; · &nbsp;SHIFT + ENTER for a new line</span>
                </div>
            </div>
        </section>
    );
}
