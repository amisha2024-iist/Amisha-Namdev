import React, { useState, useEffect } from "react";
import { ActiveTab, Meal, ProvisionItem, RequisitionFormData, VerdictData } from "../types";
import { IntakeForm } from "./IntakeForm";
import { ProvisionsPlan } from "./ProvisionsPlan";
import { ProvisionsList } from "./ProvisionsList";
import { HouseholdVerdict } from "./HouseholdVerdict";
import { ChefOracle } from "./ChefOracle";
import { 
  Laptop, 
  BookOpen, 
  FileText, 
  HelpCircle, 
  Layers, 
  RefreshCw, 
  X, 
  Minus, 
  Square,
  Volume2,
  Calendar,
  DollarSign,
  UserCheck,
  Award
} from "lucide-react";

// Default Initial Data matching screenshots exactly
const DEFAULT_MEALS: { breakfast: Meal; midday: Meal; evening: Meal } = {
  breakfast: {
    name: "Poached Hen's Eggs & Asparagus",
    time: "07:30 AM",
    ingredients: [
      "2 Fresh Estate Hen's Eggs",
      "Wild Asparagus Tips",
      "Hollandaise with Meyer Lemon"
    ],
    instructions: [
      "Bring water to a gentle simmer with a drop of white wine vinegar.",
      "Blanch the asparagus until tender-crisp in salted buttered water.",
      "Poach the estate hen's eggs for precisely 3 minutes and assemble with warm hollandaise."
    ]
  },
  midday: {
    name: "Chilled Lobster Tail & Gem Lettuce",
    time: "01:00 PM",
    ingredients: [
      "Poached Lobster Tail (6oz)",
      "Heirloom Gem Lettuce",
      "Shallot Vinaigrette"
    ],
    instructions: [
      "Plunge the lobster tail in ice bath after steaming.",
      "Toss gem lettuce with vinaigrette and layer with sliced lobster tail."
    ]
  },
  evening: {
    name: "Roasted Rack of Lamb with Mint Essence",
    time: "08:00 PM",
    ingredients: [
      "Aged Rack of Lamb (8 bone)",
      "Fresh Garden Mint",
      "Mint Essence",
      "Rosemary Sprigs"
    ],
    instructions: [
      "Bring rack of lamb to room temperature and sear in iron pan.",
      "Roast to medium rare and rest for 10 minutes with fresh mint reduction."
    ]
  }
};

const DEFAULT_PROVISIONS: ProvisionItem[] = [
  { id: "1", name: "Heirloom Carrots, Bunch", price: 450.00, ticked: false, category: "produce" },
  { id: "2", name: "White Truffle, 20g", price: 18500.00, ticked: true, category: "produce" },
  { id: "3", name: "Baby Spinach, Wild", price: 620.00, ticked: false, category: "produce" },
  { id: "4", name: "Wagyu Ribeye, A5", price: 21000.00, ticked: false, category: "protein" },
  { id: "5", name: "Scottish Blue Lobster", price: 7500.00, ticked: false, category: "protein" },
  { id: "6", name: "Cultured Salted Butter", price: 800.00, ticked: true, category: "dairy" },
  { id: "7", name: "Crème Fraîche, Normandy", price: 1250.00, ticked: false, category: "dairy" }
];

const DEFAULT_REQUISITION: RequisitionFormData = {
  budget: "75,000 ₹",
  guests: 8,
  occasion: "Elegant modern dinner party",
  diet: "Fresh seasonal menu focus...",
  allergies: "None reported for this seating"
};

const DEFAULT_VERDICT: VerdictData = {
  totalProvisions: 50120.00,
  estateLimit: 75000.00,
  budgetUtilization: 66.8,
  isSigned: false,
  history: []
};

export const DesktopWorkstation: React.FC = () => {
  // Application Mode State
  const [isCrtMode, setIsCrtMode] = useState<boolean>(true); // Toggle between CRT Desktop OS vs Handheld Ledger
  const [activeTab, setActiveTab] = useState<ActiveTab>("plan"); // Left tabs or desktop active window
  
  // Start Menu Popup
  const [startMenuOpen, setStartMenuOpen] = useState<boolean>(false);
  const [fileMenuOpen, setFileMenuOpen] = useState<string | null>(null);

  // Time clock ticker
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Core Data States
  const [meals, setMeals] = useState(DEFAULT_MEALS);
  const [provisions, setProvisions] = useState<ProvisionItem[]>(DEFAULT_PROVISIONS);
  const [requisition, setRequisition] = useState<RequisitionFormData>(DEFAULT_REQUISITION);
  const [verdict, setVerdict] = useState<VerdictData>(DEFAULT_VERDICT);
  const [provisionsStatus, setProvisionsStatus] = useState<"SETTLED" | "PENDING">("SETTLED");
  const [isSigned, setIsSigned] = useState<boolean>(false);
  const [isOracleGenerating, setIsOracleGenerating] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Recalculate cost totals
  const recalculateTotal = (updatedProvisions: ProvisionItem[]) => {
    const total = updatedProvisions.reduce((sum, item) => sum + item.price, 0);
    const limit = verdict.estateLimit;
    const utilization = (total / limit) * 100;
    setVerdict((prev) => ({
      ...prev,
      totalProvisions: total,
      budgetUtilization: utilization,
    }));
  };

  // 1. Provisions Handlers
  const handleToggleTick = (id: string) => {
    const updated = provisions.map((item) =>
      item.id === id ? { ...item, ticked: !item.ticked } : item
    );
    setProvisions(updated);
    setProvisionsStatus("PENDING");
    recalculateTotal(updated);
  };

  const handleAddProvision = (name: string, price: number, category: "produce" | "protein" | "dairy") => {
    const newItem: ProvisionItem = {
      id: Date.now().toString(),
      name,
      price,
      ticked: false,
      category,
    };
    const updated = [...provisions, newItem];
    setProvisions(updated);
    setProvisionsStatus("PENDING");
    recalculateTotal(updated);
  };

  const handleDeleteProvision = (id: string) => {
    const updated = provisions.filter((item) => item.id !== id);
    setProvisions(updated);
    setProvisionsStatus("PENDING");
    recalculateTotal(updated);
  };

  const handleAuthorizeProvisions = () => {
    setProvisionsStatus("SETTLED");
    // Play a retro click / bell sound simulation
    alert("SYSTEM: [Dot-Matrix Spooler] Provisions dispatch request sent to external purveyors. Sealed!");
  };

  // 2. Sign Plan Handler
  const handleSignPlan = () => {
    setIsSigned(true);
    setVerdict((prev) => ({ ...prev, isSigned: true }));
  };

  // 3. Submit Requisition - CALL BACKEND GEMINI API
  const handleSubmitRequisition = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsOracleGenerating(true);
    setActiveTab("plan"); // Redirect to Provisions Plan to show scanning state

    try {
      const response = await fetch("/api/chef/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: requisition.budget,
          guests: requisition.guests,
          occasion: requisition.occasion,
          diet: requisition.diet,
          allergies: requisition.allergies,
          pantryStatus: {
            coldStorage: "SETTLED",
            rootCellar: "PENDING",
            spiceLarder: "SETTLED"
          }
        }),
      });

      if (!response.ok) {
        throw new Error("Vapor channels failed. Server Chef is offline.");
      }

      const data = await response.json();
      
      // Update meals
      setMeals({
        breakfast: data.breakfast,
        midday: data.midday,
        evening: data.evening,
      });

      // Map generated provisions to items with unique IDs
      const mappedProvisions: ProvisionItem[] = [
        ...data.provisions.produce.map((p: any, idx: number) => ({
          id: `prod-gen-${idx}`,
          name: p.name,
          price: p.price,
          ticked: false,
          category: "produce" as const
        })),
        ...data.provisions.protein.map((p: any, idx: number) => ({
          id: `prot-gen-${idx}`,
          name: p.name,
          price: p.price,
          ticked: false,
          category: "protein" as const
        })),
        ...data.provisions.dairy.map((p: any, idx: number) => ({
          id: `dairy-gen-${idx}`,
          name: p.name,
          price: p.price,
          ticked: false,
          category: "dairy" as const
        }))
      ];

      setProvisions(mappedProvisions);
      setIsSigned(false); // Reset signatures for new plan
      setProvisionsStatus("PENDING");
      recalculateTotal(mappedProvisions);

    } catch (err: any) {
      console.error(err);
      alert(`Culinary Engine Error: ${err.message || "Failed to parse high-speed scroll."}\nUsing fallback local menus.`);
    } finally {
      setIsOracleGenerating(false);
    }
  };

  // 4. Archive Handler
  const handleArchiveLedger = () => {
    const dateStr = currentTime.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short"
    });
    setVerdict((prev) => ({
      ...prev,
      history: [
        ...prev.history,
        {
          date: dateStr,
          totalProvisions: prev.totalProvisions,
          estateLimit: prev.estateLimit,
          status: "Settled & Verified"
        }
      ]
    }));
  };

  const resetAllLedgers = () => {
    setMeals(DEFAULT_MEALS);
    setProvisions(DEFAULT_PROVISIONS);
    setRequisition(DEFAULT_REQUISITION);
    setVerdict(DEFAULT_VERDICT);
    setProvisionsStatus("SETTLED");
    setIsSigned(false);
    setStartMenuOpen(false);
  };

  // Dropdown actions simulation
  const handleDropdownAction = (action: string) => {
    setFileMenuOpen(null);
    if (action === "print") {
      window.print();
    } else if (action === "reset") {
      resetAllLedgers();
    } else if (action === "floppy") {
      alert("SYSTEM: [A:] Saving LEDGER.DAT to 3.5\" floppy disk...\nWrite-protection off. Sector save 100%!");
    } else if (action === "about") {
      alert("MISE — The Royal Table Ledger Workstation\nStewardOS 95 Professional Edition (v1.04)\n(C) Copyright 1995 Royal Digital Systems.\nPowered by Google Gemini 3.5-Flash Core.");
    }
  };

  return (
    <div className={`min-h-screen select-none relative flex flex-col font-sans ${
      isCrtMode ? "desktop-wallpaper-royal p-2 md:p-6" : "bg-[#fff9ee]"
    }`}>
      
      {/* ==================== 1. DESKTOP CRT OPERATING SYSTEM WORKSTATION ==================== */}
      {isCrtMode ? (
        <div className="flex-grow flex flex-col justify-between h-full relative max-w-[1400px] mx-auto w-full">
          
          {/* Top Desktop Shortcuts & Main Window */}
          <div className="flex-grow grid grid-cols-12 gap-4 items-start relative pb-16">
            
            {/* Desktop Left Side Icons */}
            <div className="col-span-12 lg:col-span-2 flex lg:flex-col flex-wrap gap-4 py-2 justify-start shrink-0">
              
              <button 
                onClick={() => setActiveTab("plan")}
                className={`flex flex-col items-center p-2 w-20 md:w-24 border rounded ${
                  activeTab === "plan" ? "border-white/50 bg-white/10" : "border-transparent"
                } hover:bg-white/5 cursor-pointer text-white focus:outline-none`}
              >
                <div className="royal-bevel-out w-12 h-12 flex items-center justify-center text-[#95464e] mb-1.5 shrink-0">
                  <Calendar className="w-6 h-6 text-[#95464e]" />
                </div>
                <span className="font-mono text-[9px] text-center uppercase tracking-wide text-amber-100 font-bold drop-shadow">
                  Provisions Plan
                </span>
              </button>

              <button 
                onClick={() => setActiveTab("provisions")}
                className={`flex flex-col items-center p-2 w-20 md:w-24 border rounded ${
                  activeTab === "provisions" ? "border-white/50 bg-white/10" : "border-transparent"
                } hover:bg-white/5 cursor-pointer text-white focus:outline-none`}
              >
                <div className="royal-bevel-out w-12 h-12 flex items-center justify-center text-[#5c0b0b] mb-1.5 shrink-0">
                  <FileText className="w-6 h-6 text-[#5c0b0b]" />
                </div>
                <span className="font-mono text-[9px] text-center uppercase tracking-wide text-amber-100 font-bold drop-shadow">
                  Inventory Ledger
                </span>
              </button>

              <button 
                onClick={() => setActiveTab("intake")}
                className={`flex flex-col items-center p-2 w-20 md:w-24 border rounded ${
                  activeTab === "intake" ? "border-white/50 bg-white/10" : "border-transparent"
                } hover:bg-white/5 cursor-pointer text-white focus:outline-none`}
              >
                <div className="royal-bevel-out w-12 h-12 flex items-center justify-center text-[#d4af37] mb-1.5 shrink-0">
                  <UserCheck className="w-6 h-6 text-[#8b7500]" />
                </div>
                <span className="font-mono text-[9px] text-center uppercase tracking-wide text-amber-100 font-bold drop-shadow">
                  Requisition
                </span>
              </button>

              <button 
                onClick={() => setActiveTab("verdict")}
                className={`flex flex-col items-center p-2 w-20 md:w-24 border rounded ${
                  activeTab === "verdict" ? "border-white/50 bg-white/10" : "border-transparent"
                } hover:bg-white/5 cursor-pointer text-white focus:outline-none`}
              >
                <div className="royal-bevel-out w-12 h-12 flex items-center justify-center text-[#95464e] mb-1.5 shrink-0">
                  <Award className="w-6 h-6 text-[#95464e]" />
                </div>
                <span className="font-mono text-[9px] text-center uppercase tracking-wide text-amber-100 font-bold drop-shadow">
                  Steward Verdict
                </span>
              </button>

              <button 
                onClick={() => setActiveTab("notes")}
                className={`flex flex-col items-center p-2 w-20 md:w-24 border rounded ${
                  activeTab === "notes" ? "border-white/50 bg-white/10" : "border-transparent"
                } hover:bg-white/5 cursor-pointer text-white focus:outline-none`}
              >
                <div className="royal-bevel-out w-12 h-12 flex items-center justify-center text-[#5c0b0b] mb-1.5 shrink-0">
                  <span className="font-pixel text-xs font-bold text-[#5c0b0b]">AI</span>
                </div>
                <span className="font-mono text-[9px] text-center uppercase tracking-wide text-[#00ff66] font-bold drop-shadow animate-pulse">
                  CHEF_AI.EXE
                </span>
              </button>
            </div>

            {/* Desktop Center Active Window */}
            <div className="col-span-12 lg:col-span-10 flex flex-col h-full max-w-[850px] mx-auto w-full">
              
              {/* Retro Win95 Style Window Frame */}
              <div className="retro-bevel-out bg-[#e9e2d3] flex flex-col h-[calc(100vh-140px)] min-h-[550px] max-h-[800px] w-full shadow-2xl overflow-hidden">
                
                {/* Title Bar - Gradient Burgundy to deep red */}
                <div className="bg-gradient-to-r from-[#95464e] via-[#7a313a] to-[#5c0b0b] p-1.5 flex items-center justify-between shrink-0 border-b-2 border-[#1e1b13]">
                  <div className="flex items-center gap-2 px-1 text-amber-100 font-bold">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZir0yEw9n_h2iyibS3sBpgKokRoPd4odg9Tc3Epf_TxEapt6wuFZY9O8J_QI4ZAu_yiGbrovz1mAzFkfkYMHrIGYQ7SYebwPgFjudD57VqkWGjY_Pa7n7uAOatoPcjELLZ-wI14oTosZqszPRA4vHKPO9RRq6U3GqfLrM1bjcIYGTRJpIYWkA83jMbwCVIUiOBvDw8fT_biPjcVbSUjsSytkmBUCFdrP8TqADP0_1WzIebOLoQ-VG3APtlG6mbzvpbBGlrbzq15g"
                      alt="The Royal Table"
                      className="w-5 h-5 rounded-full border border-[#d4af37]"
                    />
                    <span className="text-xs uppercase tracking-wider font-mono">
                      Steward Workbench - Oct 1995 LEDGER
                    </span>
                  </div>
                  
                  {/* Square Windows Buttons */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button className="retro-bevel-out bg-[#e9e2d3] text-[#1e1b13] p-0.5 hover:bg-gray-100 shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs select-none">
                      <Minus className="w-3 h-3" />
                    </button>
                    <button className="retro-bevel-out bg-[#e9e2d3] text-[#1e1b13] p-0.5 hover:bg-gray-100 shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs select-none">
                      <Square className="w-2.5 h-2.5" />
                    </button>
                    <button className="retro-bevel-out bg-[#e9e2d3] text-[#1e1b13] p-0.5 hover:bg-red-200 shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs select-none">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Drop-down Menu Bar */}
                <div className="flex bg-[#e9e2d3] border-b border-[#717974] px-1 py-0.5 gap-4 relative text-xs font-mono text-[#1e1b13] shrink-0">
                  <div className="relative">
                    <button 
                      onClick={() => setFileMenuOpen(fileMenuOpen === "file" ? null : "file")}
                      className={`px-2 py-0.5 hover:bg-[#5c0b0b] hover:text-white focus:outline-none cursor-pointer ${
                        fileMenuOpen === "file" ? "bg-[#5c0b0b] text-white" : ""
                      }`}
                    >
                      File
                    </button>
                    {fileMenuOpen === "file" && (
                      <div className="absolute left-0 top-full mt-1 w-44 bg-[#e9e2d3] border-2 border-[#717974] retro-bevel-out z-40 text-[#1e1b13] flex flex-col p-1">
                        <button onClick={() => handleDropdownAction("floppy")} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Save Statement</button>
                        <button onClick={() => handleDropdownAction("print")} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Print Statement</button>
                        <div className="h-[1px] bg-gray-400 my-1"></div>
                        <button onClick={() => handleDropdownAction("reset")} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Reset Statement</button>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <button 
                      onClick={() => setFileMenuOpen(fileMenuOpen === "stewardship" ? null : "stewardship")}
                      className={`px-2 py-0.5 hover:bg-[#5c0b0b] hover:text-white focus:outline-none cursor-pointer ${
                        fileMenuOpen === "stewardship" ? "bg-[#5c0b0b] text-white" : ""
                      }`}
                    >
                      Management
                    </button>
                    {fileMenuOpen === "stewardship" && (
                      <div className="absolute left-0 top-full mt-1 w-48 bg-[#e9e2d3] border-2 border-[#717974] retro-bevel-out z-40 text-[#1e1b13] flex flex-col p-1">
                        <button onClick={() => { setActiveTab("intake"); setFileMenuOpen(null); }} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Kitchen Budget &amp; Intake</button>
                        <button onClick={() => { setActiveTab("plan"); setFileMenuOpen(null); }} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Daily Meal Plan</button>
                        <button onClick={() => { setActiveTab("provisions"); setFileMenuOpen(null); }} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Groceries &amp; Pantry</button>
                        <button onClick={() => { setActiveTab("verdict"); setFileMenuOpen(null); }} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">Household Budget</button>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <button 
                      onClick={() => setFileMenuOpen(fileMenuOpen === "help" ? null : "help")}
                      className={`px-2 py-0.5 hover:bg-[#5c0b0b] hover:text-white focus:outline-none cursor-pointer ${
                        fileMenuOpen === "help" ? "bg-[#5c0b0b] text-white" : ""
                      }`}
                    >
                      Help
                    </button>
                    {fileMenuOpen === "help" && (
                      <div className="absolute left-0 top-full mt-1 w-44 bg-[#e9e2d3] border-2 border-[#717974] retro-bevel-out z-40 text-[#1e1b13] flex flex-col p-1">
                        <button onClick={() => handleDropdownAction("about")} className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white">About System</button>
                        <button 
                          onClick={() => {
                            setFileMenuOpen(null);
                            alert("INSTRUCTIONS:\n1. Fill out Kitchen Budget & Intake details.\n2. Click 'Submit Plan to Kitchen' to run the AI culinary calculations.\n3. Verify items in Groceries & Pantry.\n4. Approve the statement in Household Budget!");
                          }}
                          className="px-3 py-1 text-left hover:bg-[#5c0b0b] hover:text-white"
                        >
                          Workstation Manual
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Inner Beveled Window Content Canvas - Parchment Styled scroll area */}
                <div className={`flex-grow ${activeTab === "notes" ? "flex flex-col overflow-hidden" : "overflow-y-auto"} bg-[#fff9ee] retro-bevel-in relative`}>
                  {activeTab === "intake" && (
                    <IntakeForm
                      formData={requisition}
                      onChangeForm={setRequisition}
                      onSubmitRequisition={handleSubmitRequisition}
                      isLoading={isOracleGenerating}
                    />
                  )}
                  {activeTab === "plan" && (
                    <ProvisionsPlan
                      meals={meals}
                      isSigned={isSigned}
                      onSign={handleSignPlan}
                      isLoading={isOracleGenerating}
                    />
                  )}
                  {activeTab === "provisions" && (
                    <ProvisionsList
                      provisions={provisions}
                      status={provisionsStatus}
                      onToggleTick={handleToggleTick}
                      onAddProvision={handleAddProvision}
                      onDeleteProvision={handleDeleteProvision}
                      onAuthorize={handleAuthorizeProvisions}
                      isLoading={isOracleGenerating}
                    />
                  )}
                  {activeTab === "verdict" && (
                    <HouseholdVerdict
                      verdict={verdict}
                      onArchive={handleArchiveLedger}
                      isLoading={isOracleGenerating}
                    />
                  )}
                  {activeTab === "notes" && (
                    <ChefOracle />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Taskbar at bottom */}
          <div className="fixed bottom-0 left-0 w-full bg-[#e9e2d3] border-t-2 border-[#fff] py-1 px-3 flex items-center justify-between z-50 h-12 shadow-[0_-2px_10px_rgba(0,0,0,0.2)]">
            
            {/* Start Button */}
            <div className="relative flex items-center gap-3">
              <button
                onClick={() => setStartMenuOpen(!startMenuOpen)}
                className={`retro-bevel-out flex items-center gap-1.5 px-3 py-1 bg-[#95464e] text-amber-100 font-mono font-bold cursor-pointer select-none focus:outline-none hover:bg-[#7a313a] ${
                  startMenuOpen ? "border-color-[#333026] shadow-[inset_1px_1px_#000]" : ""
                }`}
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZir0yEw9n_h2iyibS3sBpgKokRoPd4odg9Tc3Epf_TxEapt6wuFZY9O8J_QI4ZAu_yiGbrovz1mAzFkfkYMHrIGYQ7SYebwPgFjudD57VqkWGjY_Pa7n7uAOatoPcjELLZ-wI14oTosZqszPRA4vHKPO9RRq6U3GqfLrM1bjcIYGTRJpIYWkA83jMbwCVIUiOBvDw8fT_biPjcVbSUjsSytkmBUCFdrP8TqADP0_1WzIebOLoQ-VG3APtlG6mbzvpbBGlrbzq15g"
                  alt="MISE"
                  className="w-4 h-4 rounded-full"
                />
                <span className="text-xs uppercase tracking-widest font-pixel text-[10px]">HOST</span>
              </button>

              {/* Start Menu Popup */}
              {startMenuOpen && (
                <div className="absolute bottom-full left-0 mb-1 w-64 bg-[#e9e2d3] border-2 border-[#717974] retro-bevel-out p-1 z-50 flex flex-col text-xs font-mono text-[#1e1b13]">
                  <div className="bg-[#5c0b0b] p-3 text-white font-bold text-center border-b border-[#717974] shrink-0 mb-1">
                    👑 HOST_OS v1.0
                  </div>
                  
                  <button
                    onClick={() => { setActiveTab("intake"); setStartMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#5c0b0b] hover:text-white"
                  >
                    <span>🧾</span> Kitchen Budget &amp; Intake
                  </button>
                  <button
                    onClick={() => { setActiveTab("plan"); setStartMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#5c0b0b] hover:text-white"
                  >
                    <span>📅</span> Daily Meal Plan
                  </button>
                  <button
                    onClick={() => { setActiveTab("provisions"); setStartMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#5c0b0b] hover:text-white"
                  >
                    <span>📦</span> Groceries &amp; Pantry
                  </button>
                  <button
                    onClick={() => { setActiveTab("verdict"); setStartMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#5c0b0b] hover:text-white"
                  >
                    <span>⚖</span> Household Budget
                  </button>
                  <button
                    onClick={() => { setActiveTab("notes"); setStartMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#00ff66] hover:text-[#000]"
                  >
                    <span>📟</span> CHEF_AI Console
                  </button>

                  <div className="h-[1px] bg-gray-400 my-1"></div>

                  {/* Mode switcher - dynamic experience */}
                  <button
                    onClick={() => { setIsCrtMode(false); setStartMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#95464e] hover:text-white font-bold text-[#95464e]"
                  >
                    <span>📖</span> Switch to Handheld Mode
                  </button>

                  <button
                    onClick={resetAllLedgers}
                    className="flex items-center gap-2 px-3 py-2 text-left hover:bg-[#95464e] hover:text-white"
                  >
                    <span>⚙</span> Clear Storage Reset
                  </button>
                </div>
              )}

              {/* Active Tab task item visualizer */}
              <div className="hidden sm:flex items-center gap-1">
                <div className="retro-bevel-in bg-white/25 text-[#1e1b13] px-3 py-1 font-mono text-[10px] uppercase font-bold shrink-0">
                  {activeTab} active_window
                </div>
              </div>
            </div>

            {/* Taskbar Right side clock with date */}
            <div className="retro-bevel-in bg-[#f4edde] px-3 py-1 font-mono text-[11px] text-[#1e1b13] font-bold select-none shrink-0">
              {currentTime.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              })}{" "}
              {currentTime.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
              })}
            </div>
          </div>

        </div>
      ) : (
        
        // ==================== 2. MOBILE HANDHELD PARCHMENT LEDGER MODE ====================
        <div className="w-full max-w-[680px] mx-auto bg-[#fff9ee] text-[#1e1b13] parchment-texture min-h-screen pb-24 relative shadow-2xl">
          
          {/* TopAppBar */}
          <header className="bg-[#fff9ee] sticky top-0 z-40 border-b border-[#d4af37] px-4 py-3 flex justify-between items-center select-none shadow-sm">
            <div className="flex items-center gap-3">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZir0yEw9n_h2iyibS3sBpgKokRoPd4odg9Tc3Epf_TxEapt6wuFZY9O8J_QI4ZAu_yiGbrovz1mAzFkfkYMHrIGYQ7SYebwPgFjudD57VqkWGjY_Pa7n7uAOatoPcjELLZ-wI14oTosZqszPRA4vHKPO9RRq6U3GqfLrM1bjcIYGTRJpIYWkA83jMbwCVIUiOBvDw8fT_biPjcVbSUjsSytkmBUCFdrP8TqADP0_1WzIebOLoQ-VG3APtlG6mbzvpbBGlrbzq15g"
                alt="MISE Logo"
                className="w-10 h-10 rounded-full object-cover border border-[#8b7500] shadow-sm shrink-0"
              />
              <span className="font-display text-2xl italic font-bold text-[#5c0b0b]">
                The Host Table
              </span>
            </div>
            
            <button 
              onClick={() => setIsCrtMode(true)}
              className="text-[#5c0b0b] hover:text-[#95464e] p-1.5 focus:outline-none"
              title="Switch to 90's Workstation Desktop OS"
            >
              <Laptop className="w-6 h-6" />
            </button>
          </header>

          {/* Active Ledger Content Area */}
          <main className="animate-fadeIn">
            {activeTab === "intake" && (
              <IntakeForm
                formData={requisition}
                onChangeForm={setRequisition}
                onSubmitRequisition={handleSubmitRequisition}
                isLoading={isOracleGenerating}
              />
            )}
            {activeTab === "plan" && (
              <ProvisionsPlan
                meals={meals}
                isSigned={isSigned}
                onSign={handleSignPlan}
                isLoading={isOracleGenerating}
              />
            )}
            {activeTab === "provisions" && (
              <ProvisionsList
                provisions={provisions}
                status={provisionsStatus}
                onToggleTick={handleToggleTick}
                onAddProvision={handleAddProvision}
                onDeleteProvision={handleDeleteProvision}
                onAuthorize={handleAuthorizeProvisions}
                isLoading={isOracleGenerating}
              />
            )}
            {activeTab === "verdict" && (
              <HouseholdVerdict
                verdict={verdict}
                onArchive={handleArchiveLedger}
                isLoading={isOracleGenerating}
              />
            )}
            {activeTab === "notes" && (
              <div className="p-4">
                <p className="font-sans text-[11px] font-bold text-gray-500 uppercase tracking-wider text-center mb-4">
                  Culinary Consultation
                </p>
                <ChefOracle />
              </div>
            )}
          </main>

          {/* Bottom Navigation Bar */}
          <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-2 bg-[#fff9ee] border-t border-[#d4af37] h-16 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] select-none">
            
            <button
              onClick={() => setActiveTab("intake")}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 focus:outline-none ${
                activeTab === "intake" 
                  ? "text-[#95464e] font-bold border-t-2 border-[#95464e] -mt-[1px]" 
                  : "text-gray-500 hover:text-[#5c0b0b]"
              }`}
            >
              <span className="text-xl mb-0.5">🧾</span>
              <span className="font-sans text-[9px] uppercase tracking-wider">Budget</span>
            </button>

            <button
              onClick={() => setActiveTab("plan")}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 focus:outline-none ${
                activeTab === "plan" 
                  ? "text-[#95464e] font-bold border-t-2 border-[#95464e] -mt-[1px]" 
                  : "text-gray-500 hover:text-[#5c0b0b]"
              }`}
            >
              <span className="text-xl mb-0.5">📅</span>
              <span className="font-sans text-[9px] uppercase tracking-wider">Meals</span>
            </button>

            <button
              onClick={() => setActiveTab("provisions")}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 focus:outline-none ${
                activeTab === "provisions" 
                  ? "text-[#95464e] font-bold border-t-2 border-[#95464e] -mt-[1px]" 
                  : "text-gray-500 hover:text-[#5c0b0b]"
              }`}
            >
              <span className="text-xl mb-0.5">📦</span>
              <span className="font-sans text-[9px] uppercase tracking-wider">Pantry</span>
            </button>

            <button
              onClick={() => setActiveTab("notes")}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 focus:outline-none ${
                activeTab === "notes" 
                  ? "text-[#95464e] font-bold border-t-2 border-[#95464e] -mt-[1px]" 
                  : "text-gray-500 hover:text-[#5c0b0b]"
              }`}
            >
              <span className="text-xl mb-0.5">📟</span>
              <span className="font-sans text-[9px] uppercase tracking-wider">Chef AI</span>
            </button>

            <button
              onClick={() => setActiveTab("verdict")}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 focus:outline-none ${
                activeTab === "verdict" 
                  ? "text-[#95464e] font-bold border-t-2 border-[#95464e] -mt-[1px]" 
                  : "text-gray-500 hover:text-[#5c0b0b]"
              }`}
            >
              <span className="text-xl mb-0.5">⚖</span>
              <span className="font-sans text-[9px] uppercase tracking-wider">Budget</span>
            </button>
            
          </nav>
        </div>
      )}
    </div>
  );
};
