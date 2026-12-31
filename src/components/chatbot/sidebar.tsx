import {
    Plus,
    Gamepad2,
    HelpCircle,
} from "lucide-react";

const commands = [
    {
        title: "Start a quest",
        description: "Dream up a new game idea",
        icon: Plus,
        color: "lime",
        prompt: "Help me come up with a new arcade game idea.",
    },
    {
        title: "Game finder",
        description: "Discover what to play next",
        icon: Gamepad2,
        color: "pink",
        prompt: "Recommend a fun game for me to play.",
    },
    {
        title: "Ask Bit",
        description: "Get unstuck with a little help",
        icon: HelpCircle,
        color: "purple",
        prompt: "I need some help. Can you give me a challenge?",
    },
];

function EvilSprite() {
    return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-arcade-sprite-bg">
            {/* Decorative background */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `
                        linear-gradient(var(--arcade-grid-sprite) 1px, transparent 1px),
                        linear-gradient(90deg, var(--arcade-grid-sprite) 1px, transparent 1px)
                    `,
                    backgroundSize: "22px 22px",
                }}
            />

            {/* Corner decorations */}
            <div className="absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-arcade-corner" />
            <div className="absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-arcade-corner" />
            <div className="absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-arcade-corner" />
            <div className="absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-arcade-corner" />

            {/* EvilSprite */}
            <img
                src="/evilsprite.svg"
                alt="Evilsprite companion"
                className="relative z-10 h-[200px] w-[224px] max-w-full [image-rendering:pixelated] animate-[hop_1.8s_ease-in-out_infinite]"
            />
        </div>
    );
}

export function Sidebar() {
    return (
        <aside className="flex flex-col gap-5">

            {/* Companion card */}
            <section className="border border-arcade-border bg-arcade-surface">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-arcade-border bg-arcade-header px-4 py-4">
                    <h2 className="font-sans text-[12px] text-arcade-purple">
                        COMPANION
                    </h2>

                    <span className="font-mono text-[10px] text-arcade-muted">
                        SPRITE / 01
                    </span>
                </div>

                {/* Sprite */}
                <div className="h-[265px]">
                    <EvilSprite />
                </div>

                {/* Status footer */}
                <div className="flex items-center justify-between border-t border-arcade-border bg-arcade-status-bg px-4 py-4">
                    <div className="flex items-center gap-2">
                        <span className="font-sans text-lg text-arcade-fg">
                            EVILSPRITE
                        </span>

                        <span className="font-mono text-[10px] text-arcade-muted">
                            // CHAOS
                        </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[10px] text-arcade-lime">
                        <span className="flex gap-1">
                            {[1, 2, 3, 4].map((i) => (
                                <span
                                    key={i}
                                    className="h-3 w-1.5 bg-arcade-lime"
                                />
                            ))}
                        </span>
                        READY
                    </div>
                </div>
            </section>

            {/* Quick commands */}
        </aside>
    );
}

{/* <section className="border border-[#493568] bg-[#191529] p-4"> */}
{/**/}
{/*     <div className="mb-4 flex items-center justify-between"> */}
{/*         <h2 className="font-sans text-[11px] text-[#c39aff]"> */}
{/*             QUICK COMMANDS */}
{/*         </h2> */}
{/**/}
{/*         <span className="font-mono text-[10px] text-[#a59bb9]"> */}
{/*             03 MODES */}
{/*         </span> */}
{/*     </div> */}
{/**/}
{/*     <div className="space-y-2.5"> */}
{/*         {commands.map((command) => { */}
{/*             const Icon = command.icon; */}
{/**/}
{/*             const styles = { */}
{/*                 lime: "bg-[#333827] text-[#d8ff65] group-hover:border-[#d8ff65]", */}
{/*                 pink: "bg-[#39243a] text-[#f19acb] group-hover:border-[#f19acb]", */}
{/*                 purple: "bg-[#302440] text-[#c39aff] group-hover:border-[#c39aff]", */}
{/*             }; */}
{/**/}
{/*             return ( */}
{/*                 <button */}
{/*                     key={command.title} */}
{/*                     onClick={() => sendMessage(command.prompt)} */}
{/*                     className="group flex w-full items-center gap-3 border border-[#493568] bg-[#251e38] p-3 text-left transition-colors hover:bg-[#302440]" */}
{/*                 > */}
{/*                     <div */}
{/*                         className={`flex h-10 w-10 shrink-0 items-center justify-center border border-transparent ${styles[command.color]}`} */}
{/*                     > */}
{/*                         <Icon size={20} /> */}
{/*                     </div> */}
{/**/}
{/*                     <div className="min-w-0 flex-1"> */}
{/*                         <h3 className="text-sm font-semibold"> */}
{/*                             {command.title} */}
{/*                         </h3> */}
{/**/}
{/*                         <p className="mt-1 text-xs text-[#a59bb9]"> */}
{/*                             {command.description} */}
{/*                         </p> */}
{/*                     </div> */}
{/**/}
{/*                     <ChevronRight */}
{/*                         size={19} */}
{/*                         className={`shrink-0 transition-transform group-hover:translate-x-1 ${ */}
{/* command.color === "lime" */}
{/* ? "text-[#d8ff65]" */}
{/* : command.color === "pink" */}
{/* ? "text-[#f19acb]" */}
{/* : "text-[#c39aff]" */}
{/* }`} */}
{/*                     /> */}
{/*                 </button> */}
{/*             ); */}
{/*         })} */}
{/*     </div> */}
{/* </section> */}
