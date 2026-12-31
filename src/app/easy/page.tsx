import { Chatbot } from "@/components/chatbot/chatbot";
import { Sidebar } from "@/components/chatbot/sidebar";

export default function Page() {
    return (
        <main className="relative max-w-dvw h-screen overflow-hidden bg-arcade-bg px-4 py-8 text-arcade-fg sm:px-8 lg:px-16 flex items-center justify-center">

            {/* Background grid */}
            <div
                className="pointer-events-none fixed inset-0 opacity-40"
                style={{
                    backgroundImage: `
                        linear-gradient(var(--arcade-grid) 1px, transparent 1px),
                        linear-gradient(90deg, var(--arcade-grid) 1px, transparent 1px)
                    `,
                    backgroundSize: "38px 38px",
                }}
            />

            <div className="relative z-10 mx-auto max-w-200">

                {/* Header */}
                <header className="mb-9 flex flex-wrap items-center justify-between gap-5">

                    <div>
                        <div className="flex items-center gap-4 font-sans text-2xl font-bold tracking-wide text-arcade-lime sm:text-3xl">
                            <span className="text-4xl font-bold">◇</span>
                            FORGET ABOUT IT
                        </div>

                        <p className="mt-3 font-mono text-[11px] text-arcade-muted">
                            ARCADE CHATBOT&nbsp; / &nbsp;YOUR CO-OP COMPANION
                        </p>
                    </div>

                    {/* System status */}
                    <div className="text-right font-mono text-[11px]">

                        <div className="mb-3 inline-flex items-center gap-3 border border-arcade-status-border bg-arcade-status-bg px-3 py-3 text-arcade-lime">
                            <span className="h-2 w-2 animate-pulse bg-arcade-lime" />
                            SYSTEM ONLINE
                        </div>

                        <p className="text-arcade-muted">
                            P1 SESSION&nbsp; / &nbsp;CABINET 01
                        </p>
                    </div>
                </header>

                {/* Main content */}
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,2.1fr)_minmax(330px,1fr)]">
                    <Chatbot />
                    <Sidebar />
                </div>

                {/* Footer */}
                <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 pb-5 font-mono text-[10px] text-arcade-muted">

                    <div className="flex items-center gap-3">
                        <span className="h-1 w-6 bg-arcade-lime" />
                        SIDEQUEST OS&nbsp; / &nbsp;BUILD 1.04
                    </div>

                    <span>SAVE THE HUMANITY, SOLDIER.</span>
                </footer>
            </div>
        </main>
    );
}
