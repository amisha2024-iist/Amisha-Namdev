import React, { useState } from "react";
import { Meal } from "../types";
import { ChevronDown, ChevronUp, BookOpen, PenTool } from "lucide-react";

interface ProvisionsPlanProps {
  meals: {
    breakfast: Meal;
    midday: Meal;
    evening: Meal;
  };
  isSigned: boolean;
  onSign: () => void;
  isLoading: boolean;
}

export const ProvisionsPlan: React.FC<ProvisionsPlanProps> = ({
  meals,
  isSigned,
  onSign,
  isLoading,
}) => {
  const [openSection, setOpenSection] = useState<"breakfast" | "midday" | "evening" | null>("midday");
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  const toggleSection = (section: "breakfast" | "midday" | "evening") => {
    setOpenSection(openSection === section ? null : section);
  };

  const toggleIngredient = (id: string) => {
    setCheckedIngredients((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center font-mono">
        <div className="w-16 h-16 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[#8b7500] text-sm animate-pulse font-pixel text-[10px]">CONSULTING CULINARY ENGINE...</p>
        <p className="text-gray-500 text-xs mt-2 italic font-serif">"Chef Auguste is selecting the finest seasonal ingredients..."</p>
      </div>
    );
  }

  return (
    <div className="parchment-texture text-[#1e1b13] p-4 md:p-6 min-h-full">
      {/* Ledger Header */}
      <div className="mb-10 relative">
        <p className="font-sans text-xs text-[#717974] uppercase tracking-[0.2em] mb-1 font-semibold">
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
        <h1 className="font-display text-4xl font-bold text-[#5c0b0b] leading-tight">
          Daily Meal Plan
        </h1>
        <div className="h-[1px] bg-[#d4af37] w-full mt-3"></div>
      </div>

      {/* Section: Breakfast */}
      <section className="mb-8">
        <div className="flex justify-between items-baseline mb-3">
          <h2 className="font-display text-2xl italic text-[#5c0b0b]">Breakfast</h2>
          <span className="font-sans text-xs font-semibold text-[#8b7500] tracking-wider">
            {meals.breakfast.time}
          </span>
        </div>
        
        <div className="border-b border-[#d4af37]/30">
          <button
            onClick={() => toggleSection("breakfast")}
            className="w-full text-left py-3 flex justify-between items-center focus:outline-none group"
          >
            <span className="font-serif text-lg text-[#1e1b13] group-hover:text-[#95464e] transition-colors">
              {meals.breakfast.name}
            </span>
            {openSection === "breakfast" ? (
              <ChevronUp className="w-5 h-5 text-[#717974]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#717974]" />
            )}
          </button>
          
          {openSection === "breakfast" && (
            <div className="pb-5 px-1 space-y-5 animate-fadeIn">
              <div>
                <p className="font-sans text-[11px] font-bold text-[#95464e] tracking-[0.15em] uppercase mb-2">
                  Ingredients
                </p>
                <ul className="space-y-2">
                  {meals.breakfast.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-serif text-sm">
                      <button
                        onClick={() => toggleIngredient(`bf-${idx}`)}
                        className={`w-5 h-5 border border-[#5c0b0b] flex items-center justify-center cursor-pointer transition-all ${
                          checkedIngredients[`bf-${idx}`] ? "bg-[#1e1b13] text-white" : "bg-transparent"
                        }`}
                      >
                        {checkedIngredients[`bf-${idx}`] && <span className="font-serif text-[10px] font-bold">✕</span>}
                      </button>
                      <span className={checkedIngredients[`bf-${idx}`] ? "line-through text-gray-400" : ""}>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-sans text-[11px] font-bold text-[#95464e] tracking-[0.15em] uppercase mb-2">
                  Instructions
                </p>
                <ol className="space-y-3">
                  {meals.breakfast.instructions.map((inst, idx) => (
                    <li key={idx} className="flex gap-3 text-sm font-serif">
                      <span className="font-sans text-xs text-[#8b7500] font-bold mt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-gray-700 leading-relaxed">{inst}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Antique Gold Diamond Divider */}
      <div className="relative flex justify-center items-center my-8">
        <div className="absolute w-full h-[1px] bg-[#d4af37] opacity-40"></div>
        <div className="relative bg-[#fff9ee] px-4 text-[#8b7500] text-xs font-serif font-bold">
          ◈
        </div>
      </div>

      {/* Section: Midday */}
      <section className="mb-8">
        <div className="flex justify-between items-baseline mb-3">
          <h2 className="font-display text-2xl italic text-[#5c0b0b]">Lunch</h2>
          <span className="font-sans text-xs font-semibold text-[#8b7500] tracking-wider">
            {meals.midday.time}
          </span>
        </div>

        <div className="border-b border-[#d4af37]/30">
          <button
            onClick={() => toggleSection("midday")}
            className="w-full text-left py-3 flex justify-between items-center focus:outline-none group"
          >
            <span className="font-serif text-lg text-[#1e1b13] group-hover:text-[#95464e] transition-colors">
              {meals.midday.name}
            </span>
            {openSection === "midday" ? (
              <ChevronUp className="w-5 h-5 text-[#717974]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#717974]" />
            )}
          </button>

          {openSection === "midday" && (
            <div className="pb-5 px-1 space-y-5 animate-fadeIn">
              {/* Gourmet picture with sunset shadows */}
              <div className="relative w-full h-48 bg-cover bg-center rounded-sm mb-4 border border-[#d4af37]/40 overflow-hidden shadow-sm">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnXVG_7Kf2CdAh7nvrIBe3935RKTB1k28PJkq0JJwcTCie2BuaETE6Q9CImCK0uYzO6IewJMnD-dA3297uiAnaRuHspmAB90mQTcJ3A7bwZLSdpxX9BL2jb5lZzNlVvVVQH2RxRgaOq5_SyFP6zoe9_hJztO58BjtjyGrdITvB6sd98RvPx0B3v9o1_ndUMW1L2-wcWRMZg02wSEgh6PyPc9Ab69kS8Bya3QvL2Reb-L4XkcvppklXxki96HBzLQY8XrGztRUhCbI"
                  alt="Chilled Lobster Tail & Gem Lettuce"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-2">
                  <span className="text-white font-serif text-xs italic">Presented in the Dining Room</span>
                </div>
              </div>

              <div>
                <p className="font-sans text-[11px] font-bold text-[#95464e] tracking-[0.15em] uppercase mb-2">
                  Ingredients
                </p>
                <ul className="space-y-2">
                  {meals.midday.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-serif text-sm">
                      <button
                        onClick={() => toggleIngredient(`mid-${idx}`)}
                        className={`w-5 h-5 border border-[#5c0b0b] flex items-center justify-center cursor-pointer transition-all ${
                          checkedIngredients[`mid-${idx}`] ? "bg-[#1e1b13] text-white" : "bg-transparent"
                        }`}
                      >
                        {checkedIngredients[`mid-${idx}`] && <span className="font-serif text-[10px] font-bold">✕</span>}
                      </button>
                      <span className={checkedIngredients[`mid-${idx}`] ? "line-through text-gray-400" : ""}>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-sans text-[11px] font-bold text-[#95464e] tracking-[0.15em] uppercase mb-2">
                  Instructions
                </p>
                <ol className="space-y-3">
                  {meals.midday.instructions.map((inst, idx) => (
                    <li key={idx} className="flex gap-3 text-sm font-serif">
                      <span className="font-sans text-xs text-[#8b7500] font-bold mt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-gray-700 leading-relaxed">{inst}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Antique Gold Diamond Divider */}
      <div className="relative flex justify-center items-center my-8">
        <div className="absolute w-full h-[1px] bg-[#d4af37] opacity-40"></div>
        <div className="relative bg-[#fff9ee] px-4 text-[#8b7500] text-xs font-serif font-bold">
          ◈
        </div>
      </div>

      {/* Section: Evening */}
      <section className="mb-8">
        <div className="flex justify-between items-baseline mb-3">
          <h2 className="font-display text-2xl italic text-[#5c0b0b]">Dinner</h2>
          <span className="font-sans text-xs font-semibold text-[#8b7500] tracking-wider">
            {meals.evening.time}
          </span>
        </div>

        <div className="border-b border-[#d4af37]/30">
          <button
            onClick={() => toggleSection("evening")}
            className="w-full text-left py-3 flex justify-between items-center focus:outline-none group"
          >
            <span className="font-serif text-lg text-[#1e1b13] group-hover:text-[#95464e] transition-colors">
              {meals.evening.name}
            </span>
            {openSection === "evening" ? (
              <ChevronUp className="w-5 h-5 text-[#717974]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#717974]" />
            )}
          </button>

          {openSection === "evening" && (
            <div className="pb-5 px-1 space-y-5 animate-fadeIn">
              <div>
                <p className="font-sans text-[11px] font-bold text-[#95464e] tracking-[0.15em] uppercase mb-2">
                  Ingredients
                </p>
                <ul className="space-y-2">
                  {meals.evening.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-serif text-sm">
                      <button
                        onClick={() => toggleIngredient(`eve-${idx}`)}
                        className={`w-5 h-5 border border-[#5c0b0b] flex items-center justify-center cursor-pointer transition-all ${
                          checkedIngredients[`eve-${idx}`] ? "bg-[#1e1b13] text-white" : "bg-transparent"
                        }`}
                      >
                        {checkedIngredients[`eve-${idx}`] && <span className="font-serif text-[10px] font-bold">✕</span>}
                      </button>
                      <span className={checkedIngredients[`eve-${idx}`] ? "line-through text-gray-400" : ""}>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-sans text-[11px] font-bold text-[#95464e] tracking-[0.15em] uppercase mb-2">
                  Instructions
                </p>
                <ol className="space-y-3">
                  {meals.evening.instructions.map((inst, idx) => (
                    <li key={idx} className="flex gap-3 text-sm font-serif">
                      <span className="font-sans text-xs text-[#8b7500] font-bold mt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-gray-700 leading-relaxed">{inst}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Wax Seal Action Area */}
      <div className="flex flex-col items-center justify-center py-6 mt-6 mb-10">
        {isSigned ? (
          <div className="flex flex-col items-center animate-bounceIn">
            <div className="w-24 h-24 bg-[#95464e] rounded-full border-2 border-[#d4af37] flex items-center justify-center shadow-lg relative">
              <span className="font-serif text-xs text-[#fff9ee] font-bold uppercase tracking-widest rotate-[-12deg] text-center px-2">
                Signed <br /> &amp; Sent
              </span>
              <div className="absolute inset-0 border border-dashed border-[#d4af37]/40 rounded-full scale-90"></div>
            </div>
            <p className="text-xs font-sans uppercase font-bold tracking-widest text-[#8b7500] mt-3">
              MENU VERIFIED &amp; APPROVED
            </p>
            <p className="text-[10px] font-mono text-gray-500 mt-1">
              Approved by Host
            </p>
          </div>
        ) : (
          <button
            onClick={onSign}
            className="wax-seal-button w-24 h-24 bg-[#95464e] rounded-full flex flex-col items-center justify-center text-[#d4af37] border-2 border-[#d4af37] shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 group focus:outline-none"
          >
            <PenTool className="w-7 h-7 text-[#d4af37] group-hover:rotate-12 transition-transform" />
            <span className="font-sans text-[10px] font-bold mt-1 group-hover:tracking-widest transition-all">
              SIGN
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
