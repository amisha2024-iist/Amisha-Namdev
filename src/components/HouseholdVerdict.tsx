import React, { useState } from "react";
import { VerdictData, HistoricalRecord } from "../types";
import { Award, ShieldAlert, Archive, FileText, CheckCircle } from "lucide-react";

interface HouseholdVerdictProps {
  verdict: VerdictData;
  onArchive: () => void;
  isLoading: boolean;
}

export const HouseholdVerdict: React.FC<HouseholdVerdictProps> = ({
  verdict,
  onArchive,
  isLoading,
}) => {
  const [archived, setArchived] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const handleSealAndArchive = () => {
    onArchive();
    setArchived(true);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 4000);
  };

  const handleDownloadPDF = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Simulating print spooling...\nFile: BUDGET_REPORT.PDF is being prepared for printing!");
  };

  return (
    <div className="parchment-texture text-[#1e1b13] p-4 md:p-6 min-h-full relative">
      {/* 90s Notification Alert */}
      {showNotification && (
        <div className="absolute top-4 left-4 right-4 bg-[#fff9ee] border-2 border-[#8b7500] p-4 shadow-lg retro-bevel-out z-50 animate-fadeIn">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-[#5c0b0b]" />
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5c0b0b]">System Notification</p>
              <p className="font-serif text-xs text-gray-700">"This budget statement has been approved and saved in the archives."</p>
            </div>
          </div>
        </div>
      )}

      {/* Section Header */}
      <div className="text-center mb-8">
        <span className="font-sans text-xs text-[#717974] uppercase tracking-widest font-semibold mb-1 block">
          Monthly Statement
        </span>
        <h2 className="font-display text-4xl font-bold text-[#5c0b0b]">Household Budget</h2>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent w-2/3 mx-auto mt-3"></div>
      </div>

      {/* Ledger Container */}
      <div className="border border-[#c0c8c3] p-6 md:p-8 bg-[#fff9ee] relative shadow-sm">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 md:gap-8 mb-10">
          <div className="flex flex-col">
            <span className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
              Total Expenses
            </span>
            <div className="font-display text-3xl font-bold text-[#1e1b13]">
              ₹{verdict.totalProvisions.toFixed(2)}
            </div>
          </div>
          <div className="flex flex-col text-right">
            <span className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
              Budget Limit
            </span>
            <div className="font-display text-3xl font-bold text-[#1e1b13]">
              ₹{verdict.estateLimit.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Windows 95 Style Budget Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-2">
            <span className="font-sans text-xs font-semibold text-[#95464e] uppercase italic tracking-wider">
              Budget Utilization
            </span>
            <span className="font-sans text-xs font-bold text-[#1e1b13]">
              {verdict.budgetUtilization.toFixed(1)}%
            </span>
          </div>
          
          {/* Beveled Win95 container */}
          <div className="h-6 w-full bg-[#3e030f] relative border-2 border-[#1e1b13] p-[2px]">
            <div
              className="h-full bg-[#d4af37] border-r border-[#ffe08e]/50"
              style={{ width: `${Math.min(verdict.budgetUtilization, 100)}%` }}
            ></div>
            
            {/* Skeuomorphic segmented overlay dividers */}
            <div className="absolute inset-0 flex justify-between pointer-events-none px-2">
              <div className="w-[1px] h-full bg-black/10"></div>
              <div className="w-[1px] h-full bg-black/10"></div>
              <div className="w-[1px] h-full bg-black/10"></div>
              <div className="w-[1px] h-full bg-black/10"></div>
            </div>
          </div>
        </div>

        {/* Verdict Stamp */}
        <div className="flex flex-col items-center justify-center py-6 border-y border-[#c0c8c3]/40">
          <div className="relative mb-4 group cursor-pointer hover:scale-102 transition-transform duration-200">
            {/* Wax seal image */}
            <img
              alt="Budget Approved Wax Seal"
              className="w-40 h-40 object-contain drop-shadow-md wax-seal-button"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4ql9BiE3KIQ4dx4ITPpef8GexOCvK-nerdJKeNkfLXHC_StGp0_bc_IEO_PvL5dvgPcCJO7EA7cPYsMOgFsB5lEFSZv4C38ztce2DwOPztN2qrgf_TT2yXXso--fEOCkrmdwfauPg0_-qjFR6PspKAix2VxQKytux_cxSMRTa9fRuqZCcQ8ojOqPGHxbh_j4b52Yo7ddCqzAeJkAiI57xPu-8jB88kCji5aBdWMNVqPaFQhu1jYY2YUHiT8d2bTG7Wx1jrheFL68"
            />
            {/* Diagonal handwritten overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none rotate-[-8deg] select-none">
              <span className="font-display text-sm font-bold text-white/95 text-center drop-shadow px-4 leading-tight">
                Within the <br /> Household Budget
              </span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="font-sans text-[11px] font-bold text-[#5c0b0b] tracking-[0.2em] uppercase">
              Approved &amp; Verified
            </p>
            <p className="font-serif text-xs italic text-gray-500 mt-1">
              Approved by Host
            </p>
          </div>
        </div>

        {/* Historical Records */}
        <div className="mt-8">
          <h3 className="font-sans text-[11px] font-bold text-[#5c0b0b] uppercase border-b border-[#5c0b0b] mb-4 pb-1 tracking-wider">
            Historical Records
          </h3>
          
          <div className="space-y-4 font-serif text-sm">
            <div className="flex justify-between items-baseline ledger-line py-1">
              <span className="bg-[#fff9ee] pr-2">Catering & Grocery Expenses</span>
              <span className="bg-[#fff9ee] pl-2 font-bold text-[#1e1b13]">₹1,24,050.00</span>
            </div>
            
            <div className="flex justify-between items-baseline ledger-line py-1">
              <span className="bg-[#fff9ee] pr-2">Beverages & Pantry Restocking</span>
              <span className="bg-[#fff9ee] pl-2 font-bold text-[#1e1b13]">₹89,000.00</span>
            </div>
            
            <div className="flex justify-between items-baseline ledger-line py-1">
              <span className="bg-[#fff9ee] pr-2">Staff & Catering Expenses</span>
              <span className="bg-[#fff9ee] pl-2 font-bold text-[#1e1b13]">₹1,28,150.00</span>
            </div>

            {verdict.history && verdict.history.map((record, index) => (
              <div key={index} className="flex justify-between items-baseline ledger-line py-1 animate-fadeIn">
                <span className="bg-[#fff9ee] pr-2">Archive ({record.date})</span>
                <span className="bg-[#fff9ee] pl-2 font-bold text-[#1e1b13]">₹{record.totalProvisions.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Estate Divider */}
      <div className="flex items-center justify-center my-8">
        <div className="h-[1px] bg-[#d4af37] flex-grow"></div>
        <span className="text-xs text-[#8b7500] mx-4">◈</span>
        <div className="h-[1px] bg-[#d4af37] flex-grow"></div>
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center space-y-4">
        <button
          onClick={handleSealAndArchive}
          disabled={archived}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-sans text-xs uppercase tracking-widest font-bold transition-all ${
            archived
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-[#95464e] hover:bg-[#7a313a] text-white wax-seal-button hover:scale-102"
          }`}
        >
          <Archive className="w-4 h-4" />
          {archived ? "Statement Saved & Archived" : "Approve & Archive Statement"}
        </button>
        
        <a
          href="#"
          onClick={handleDownloadPDF}
          className="font-sans text-xs font-bold text-gray-500 hover:text-[#5c0b0b] transition-colors underline decoration-gray-300 underline-offset-4 flex items-center gap-1"
        >
          <FileText className="w-3.5 h-3.5" />
          Download Formal Report (PDF)
        </a>
      </div>
    </div>
  );
};
