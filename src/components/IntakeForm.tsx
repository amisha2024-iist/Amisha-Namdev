import React, { useState } from "react";
import { RequisitionFormData } from "../types";
import { Sparkles, HelpCircle } from "lucide-react";

interface IntakeFormProps {
  formData: RequisitionFormData;
  onChangeForm: (data: RequisitionFormData) => void;
  onSubmitRequisition: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const IntakeForm: React.FC<IntakeFormProps> = ({
  formData,
  onChangeForm,
  onSubmitRequisition,
  isLoading,
}) => {
  const [pantryState, setPantryState] = useState([
    { id: "cold", label: "Cold Storage: Meats & Seafood", status: "STOCKED" },
    { id: "root", label: "Fresh Produce: Greens & Herbs", status: "LOW STOCK" },
    { id: "spice", label: "Spice Cabinet: Spices & Seasonings", status: "STOCKED" },
  ]);

  const handleInputChange = (field: keyof RequisitionFormData, value: any) => {
    onChangeForm({
      ...formData,
      [field]: value,
    });
  };

  const togglePantry = (id: string) => {
    setPantryState((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "STOCKED" ? "LOW STOCK" : "STOCKED" }
          : p
      )
    );
  };

  return (
    <div className="parchment-texture text-[#1e1b13] p-4 md:p-6 min-h-full">
      {/* Header Section */}
      <header className="mb-8 text-center">
        <p className="font-sans text-xs text-[#8b7500] uppercase tracking-[0.2em] mb-1 font-semibold">
          Luxury Dining Management
        </p>
        <h2 className="font-display text-3xl font-bold text-[#5c0b0b] border-b border-[#d4af37]/40 pb-3 inline-block px-8">
          Kitchen Budget & Planning
        </h2>
        
        <div className="flex items-center justify-center mt-3">
          <div className="h-[1px] w-12 bg-[#d4af37]/40"></div>
          <span className="text-xs text-[#8b7500] mx-3">◈</span>
          <div className="h-[1px] w-12 bg-[#d4af37]/40"></div>
        </div>
      </header>

      {/* Ledger Form */}
      <form onSubmit={onSubmitRequisition} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Daily Budget */}
          <div className="relative group">
            <label className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Daily Budget (₹)
            </label>
            <input
              type="text"
              placeholder="e.g. 5000 ₹"
              value={formData.budget}
              onChange={(e) => handleInputChange("budget", e.target.value)}
              className="w-full border-b border-[#1e1b13] bg-transparent font-serif text-lg py-1.5 focus:border-[#d4af37] focus:outline-none placeholder:opacity-20"
            />
          </div>

          {/* Number of People */}
          <div className="relative group">
            <label className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Number of Guests
            </label>
            <input
              type="number"
              placeholder="8 Guests"
              value={formData.guests || ""}
              onChange={(e) => handleInputChange("guests", parseInt(e.target.value) || 0)}
              className="w-full border-b border-[#1e1b13] bg-transparent font-serif text-lg py-1.5 focus:border-[#d4af37] focus:outline-none placeholder:opacity-20"
            />
          </div>
        </div>

        {/* Today's Occasion */}
        <div className="relative group">
          <label className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
            Dining Occasion (Mood/Theme)
          </label>
          <input
            type="text"
            placeholder="e.g. Elegant modern dinner party"
            value={formData.occasion}
            onChange={(e) => handleInputChange("occasion", e.target.value)}
            className="w-full border-b border-[#1e1b13] bg-transparent font-serif text-lg py-1.5 focus:border-[#d4af37] focus:outline-none placeholder:opacity-20 italic"
          />
        </div>

        {/* Dietary Requirements */}
        <div className="relative group">
          <label className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
            Dietary Preferences
          </label>
          <textarea
            rows={2}
            placeholder="e.g. Vegetarian, Gluten-free, custom dietary rules..."
            value={formData.diet}
            onChange={(e) => handleInputChange("diet", e.target.value)}
            className="w-full border-b border-[#1e1b13] bg-transparent font-serif text-base py-1.5 focus:border-[#d4af37] focus:outline-none placeholder:opacity-20 resize-none"
          />
        </div>

        {/* Allergies */}
        <div className="relative group">
          <label className="font-sans text-[11px] font-bold text-[#95464e] uppercase tracking-wider block mb-1">
            Allergies (Restricted Foods)
          </label>
          <input
            type="text"
            placeholder="e.g. No nuts, no shellfish..."
            value={formData.allergies}
            onChange={(e) => handleInputChange("allergies", e.target.value)}
            className="w-full border-b border-[#1e1b13] bg-transparent font-serif text-base py-1.5 text-[#95464e] placeholder:text-[#95464e]/30 focus:border-[#95464e] focus:outline-none"
          />
        </div>

        {/* Estate Divider */}
        <div className="py-4 flex items-center justify-center">
          <div className="h-[1px] flex-grow bg-[#d4af37]/35"></div>
          <span className="mx-4 text-[#d4af37] text-sm font-semibold">⚔</span>
          <div className="h-[1px] flex-grow bg-[#d4af37]/35"></div>
        </div>

        {/* Pantry Inventory Checklist */}
        <section className="border border-[#d4af37]/40 p-5 bg-[#faf3e4]/60 shadow-sm">
          <h3 className="font-sans text-xs font-bold uppercase mb-4 text-[#5c0b0b] tracking-wider">
            Kitchen Pantry Inventory
          </h3>
          
          <div className="grid grid-cols-1 gap-3.5">
            {pantryState.map((p) => (
              <label
                key={p.id}
                onClick={() => togglePantry(p.id)}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <div className="w-5 h-5 border border-[#5c0b0b] flex items-center justify-center bg-white group-hover:bg-[#f4edde] transition-colors shrink-0">
                  {p.status === "STOCKED" ? (
                    <span className="font-serif text-[10px] font-bold text-[#5c0b0b]">✕</span>
                  ) : null}
                </div>
                <span className="font-serif text-sm text-gray-800 flex-grow">
                  {p.label}
                </span>
                <span className={`font-sans text-[10px] font-bold ${
                  p.status === "STOCKED" ? "text-[#8b7500]" : "text-[#95464e]"
                }`}>
                  {p.status}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Final Requisition CTA */}
        <div className="flex flex-col items-center pt-6 pb-8">
          <button
            type="submit"
            disabled={isLoading}
            className="relative group flex flex-col items-center space-y-4 focus:outline-none focus:scale-102 hover:scale-[1.03] active:scale-98 transition-all"
          >
            <div className="w-24 h-24 rounded-full border-4 border-[#ff9da6] bg-[#95464e] flex items-center justify-center shadow-xl relative overflow-hidden wax-seal-button">
              {/* Wax seal chef knife & whisk crest image */}
              <img
                alt="Send to the Kitchen"
                className="w-20 h-20 object-contain brightness-110 contrast-125"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4ql9BiE3KIQ4dx4ITPpef8GexOCvK-nerdJKeNkfLXHC_StGp0_bc_IEO_PvL5dvgPcCJO7EA7cPYsMOgFsB5lEFSZv4C38ztce2DwOPztN2qrgf_TT2yXXso--fEOCkrmdwfauPg0_-qjFR6PspKAix2VxQKytux_cxSMRTa9fRuqZCcQ8ojOqPGHxbh_j4b52Yo7ddCqzAeJkAiI57xPu-8jB88kCji5aBdWMNVqPaFQhu1jYY2YUHiT8d2bTG7Wx1jrheFL68"
              />
              <div className="absolute inset-0 bg-[#95464e]/10 group-hover:bg-transparent transition-colors"></div>
            </div>
            
            <div className="flex flex-col items-center">
              <span className="font-display text-lg italic font-bold text-[#5c0b0b] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#d4af37] animate-pulse" />
                Submit Plan to Kitchen
              </span>
              <span className="font-sans text-[9px] uppercase text-gray-500 tracking-wider font-semibold mt-1">
                Approved by Host
              </span>
            </div>
          </button>
          
          {isLoading && (
            <p className="text-xs font-mono text-gray-500 mt-4 animate-pulse">
              * The Royal Culinary Engine is calculating the inventory and menu... *
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
