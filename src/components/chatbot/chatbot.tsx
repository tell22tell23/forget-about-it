'use client';

import { useState, useRef, useEffect } from "react";

export function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey! Welcome to my little corner of the internet 💖",
      sender: "bot",
    },
    {
      id: 2,
      text: "Hiii! What's up?",
      sender: "user",
    },
    {
      id: 3,
      text: "Not much! Wanna chat? ✨",
      sender: "bot",
    },
  ]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: input.trim(),
        sender: "user",
      },
    ]);

    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "That's interesting! Tell me more 💜",
          sender: "bot",
        },
      ]);
    }, 800);
  };

  return (
    <main
      className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 bg-[#09a9ad]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.28) 2px, transparent 2px),
          linear-gradient(90deg, rgba(255,255,255,0.28) 2px, transparent 2px)
        `,
        backgroundSize: "62px 62px",
        fontFamily: "'VT323', monospace",
      }}
    >
      <section className="w-full max-w-[620px] h-[min(650px,85vh)] min-h-[400px] flex flex-col overflow-hidden border-[4px] border-[#25202d] bg-[#dcbaff] shadow-[5px_6px_0_#572a76,8px_10px_0_rgba(0,0,0,0.2)]">

        {/* Title bar */}
        <header className="h-[43px] shrink-0 flex items-center justify-between px-3 bg-gradient-to-r from-[#7430ed] to-[#aa62f4] border-b-[3px] border-[#27202e]">
          <span className="text-white text-2xl tracking-wider">
            Chat
          </span>

          <div className="flex gap-2">
            {["_", "□", "×"].map((control) => (
              <button
                key={control}
                className="w-6 h-6 border-2 border-[#27202e] bg-[#e6d7ff] text-black font-bold text-sm shadow-[2px_2px_0_#39234d]"
              >
                {control}
              </button>
            ))}
          </div>
        </header>

        {/* Chat area */}
        <div className="flex flex-1 min-h-0 flex-col p-3">

          {/* Messages */}
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-5 px-1 py-3">

            {messages.map((message) => {
              const isBot = message.sender === "bot";

              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 max-w-[90%] ${
                    isBot ? "self-start" : "self-end flex-row-reverse"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-11 h-11 shrink-0 grid place-items-center text-2xl border-[3px] border-[#28202d] shadow-[2px_3px_0_#684080] ${
                      isBot ? "bg-[#ed48d0]" : "bg-[#ffad00]"
                    }`}
                  >
                    {isBot ? "👩🏻" : "🧑🏻"}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`relative max-w-[340px] break-words px-4 py-3 text-xl leading-snug border-[3px] border-[#29212d] shadow-[2px_3px_0_rgba(50,25,70,0.3)] ${
                      isBot
                        ? "bg-[#ae7cdb] rounded-bl-sm"
                        : "bg-[#ffad00] rounded-br-sm"
                    }`}
                  >
                    {message.text}

                    {isBot && (
                      <span className="absolute -bottom-3 right-2 text-[#f500c9] text-xl">
                        ♥
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="h-11 shrink-0 flex items-center gap-2 px-2 bg-white border-[3px] border-[#33233c] "
          >
            <span className="text-2xl text-gray-600">☻</span>

            <input
              type="text"
              placeholder="Type something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 min-w-0 bg-transparent outline-none border-none text-xl text-[#29202e] placeholder:text-gray-500"
            />

            <button
              type="submit"
              className="w-8 h-7 grid place-items-center border-2 border-[#28202e] bg-[#9252d4] text-black shadow-[2px_2px_0_#4c315e] hover:bg-[#ffad00] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-colors"
            >
              ▶
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
