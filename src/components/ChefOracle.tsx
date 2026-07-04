import React, { useState, useRef, useEffect } from "react";
import { Terminal, Send, HelpCircle, ArrowRight, Play } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export const ChefOracle: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Bonjour! I am Chef Auguste, digitized into this magnificent Culinary Expert System! Ask me any questions about your menu, premium ingredients, or modern fine-dining etiquette, and I will compute the perfect reply!",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isConsulting, setIsConsulting] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isConsulting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isConsulting) return;

    const userMessage = inputVal.trim();
    setInputVal("");
    
    const updatedMessages = [...messages, { role: "user" as const, content: userMessage }];
    setMessages(updatedMessages);
    setIsConsulting(true);

    try {
      const response = await fetch("/api/chef/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.details || data.error);
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `SYSTEM ERROR: Connection lost. Reason: ${err.message || "Unknown error"}. Please check your connection.`,
        },
      ]);
    } finally {
      setIsConsulting(false);
    }
  };

  return (
    <div className="bg-[#121010] text-[#00ff66] font-mono p-4 md:p-6 h-[550px] md:h-full w-full rounded-none flex flex-col relative overflow-hidden border-4 border-[#333026] shadow-[inset_0_0_10px_rgba(0,255,102,0.5)]">
      {/* 90's CRT Scanning Overlay */}
      <div className="crt-screen absolute inset-0 pointer-events-none z-10"></div>
      
      {/* Terminal Title Header */}
      <div className="flex items-center justify-between border-b border-[#00ff66]/30 pb-3 mb-4 shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[#00ff66] animate-pulse" />
          <span className="font-bold text-xs uppercase tracking-wider">
            CHEF_AI.EXE — Culinary Expert System
          </span>
        </div>
        <div className="text-[10px] text-[#00ff66]/50 uppercase">
          RAM: 640KB / 16MB COPROCESSOR
        </div>
      </div>

      {/* Terminal Screen Logs */}
      <div className="flex-grow overflow-y-auto space-y-4 pr-2 select-text text-sm scrollbar-thin scrollbar-thumb-[#00ff66]/30 scrollbar-track-transparent">
        <div className="text-[#00ff66]/60 text-xs">
          HostOS Terminal Version 6.22<br />
          (C)Copyright Host Corp 1981-1994.<br />
          <br />
          A:\HOST&gt; load HIGH_CHEF_DRV.SYS<br />
          Driver loaded successfully (Port 3000, 16-bit DMA).<br />
          A:\HOST&gt; run CHEF_AI.EXE --consult
        </div>

        <div className="h-[1px] bg-[#00ff66]/20"></div>

        {messages.map((m, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              {m.role === "user" ? (
                <span className="text-yellow-400">A:\HOST&gt; USER:</span>
              ) : (
                <span className="text-[#00ff66]">CHEF_AI&gt; CHIEF_AUGUSTE:</span>
              )}
            </div>
            <p className={`whitespace-pre-wrap leading-relaxed pl-3 ${
              m.role === "user" ? "text-yellow-300" : "text-[#00ff66]"
            }`}>
              {m.content}
            </p>
          </div>
        ))}

        {isConsulting && (
          <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold animate-pulse">
            <span className="animate-spin">⧖</span>
            <span>CHEF_AI IS COMPUTING INGREDIENT SENSORS...</span>
          </div>
        )}
        
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Form Input */}
      <form onSubmit={handleSubmit} className="mt-4 pt-3 border-t border-[#00ff66]/20 shrink-0 relative z-20">
        <div className="flex items-center bg-[#000000] border border-[#00ff66]/40 p-2 relative">
          <span className="text-yellow-400 font-bold mr-2 shrink-0 select-none">
            A:\HOST&gt;
          </span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={isConsulting}
            placeholder="Type query (e.g. 'Etiquette for wine serving', 'Truffle recipe')..."
            className="flex-grow bg-transparent text-[#00ff66] placeholder-[#00ff66]/30 focus:outline-none font-mono text-sm"
          />
          <button
            type="submit"
            disabled={isConsulting || !inputVal.trim()}
            className="text-[#00ff66] hover:text-white hover:bg-[#00ff66]/20 p-1 transition-colors shrink-0 disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[9px] text-[#00ff66]/40 mt-1.5 text-center">
          * Ask Chef Auguste any questions regarding ingredients, preparation, and hosting etiquette. *
        </p>
      </form>
    </div>
  );
};
