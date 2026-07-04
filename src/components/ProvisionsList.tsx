import React, { useState } from "react";
import { ProvisionItem } from "../types";
import { Plus, Check, Trash } from "lucide-react";

interface ProvisionsListProps {
  provisions: ProvisionItem[];
  status: "SETTLED" | "PENDING";
  onToggleTick: (id: string) => void;
  onAddProvision: (name: string, price: number, category: "produce" | "protein" | "dairy") => void;
  onDeleteProvision: (id: string) => void;
  onAuthorize: () => void;
  isLoading: boolean;
}

export const ProvisionsList: React.FC<ProvisionsListProps> = ({
  provisions,
  status,
  onToggleTick,
  onAddProvision,
  onDeleteProvision,
  onAuthorize,
  isLoading,
}) => {
  const [newItemName, setNewItemName] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<"produce" | "protein" | "dairy">("produce");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const price = parseFloat(newItemPrice) || 0;
    onAddProvision(newItemName.trim(), price, newItemCategory);
    setNewItemName("");
    setNewItemPrice("");
  };

  const totalCost = provisions.reduce((sum, item) => sum + item.price, 0);

  const categories: { key: "produce" | "protein" | "dairy"; label: string }[] = [
    { key: "produce", label: "Produce" },
    { key: "protein", label: "Protein" },
    { key: "dairy", label: "Dairy" },
  ];

  return (
    <div className="parchment-texture text-[#1e1b13] p-4 md:p-6 min-h-full">
      {/* Screen Header */}
      <div className="mb-8 text-center">
        <p className="font-sans text-xs text-[#8b7500] uppercase tracking-[0.2em] mb-1 font-semibold">
          Inventory Management
        </p>
        <h2 className="font-display text-4xl font-bold text-[#5c0b0b]">Groceries &amp; Pantry</h2>
        
        <div className="flex justify-center items-center gap-4 mt-5">
          <div className="flex flex-col items-center">
            <span className="font-sans text-[10px] text-gray-500 uppercase tracking-wider">Period</span>
            <span className="font-serif text-sm text-[#5c0b0b] font-bold">Current Week</span>
          </div>
          <div className="w-[1px] h-8 bg-[#d4af37]/40"></div>
          <div className="flex flex-col items-center">
            <span className="font-sans text-[10px] text-gray-500 uppercase tracking-wider">Status</span>
            <span className={`font-sans text-[10px] px-2 py-0.5 border font-semibold tracking-wider ${
              status === "SETTLED" 
                ? "bg-[#7a1111]/10 text-[#5c0b0b] border-[#5c0b0b]" 
                : "bg-[#95464e]/10 text-[#95464e] border-[#95464e]"
            }`}>
              {status === "SETTLED" ? "APPROVED" : "PENDING"}
            </span>
          </div>
        </div>
      </div>
 
      {/* Supplier Sheet Container */}
      <section className="bg-[#faf3e4]/80 border border-[#d4af37]/30 p-5 md:p-6 mb-8 shadow-sm">
        {categories.map((cat) => {
          const catItems = provisions.filter((item) => item.category === cat.key);
          return (
            <div key={cat.key} className="mb-8 last:mb-0">
              <h3 className="font-display text-xl text-[#5c0b0b] mb-3 border-b border-[#d4af37]/40 pb-1 italic font-semibold">
                {cat.label}
              </h3>
              
              <div className="space-y-3">
                {catItems.length === 0 ? (
                  <p className="font-serif text-xs italic text-gray-400 py-1">No items in this category</p>
                ) : (
                  catItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-1.5 px-2 hover:bg-[#5c0b0b]/5 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <button
                          aria-label={`Mark ${item.name}`}
                          onClick={() => onToggleTick(item.id)}
                          className={`w-5 h-5 border border-[#717974] flex items-center justify-center transition-all cursor-pointer ${
                            item.ticked ? "bg-[#1e1b13] border-[#1e1b13] text-[#fff9ee]" : "bg-transparent hover:border-[#5c0b0b]"
                          }`}
                        >
                          {item.ticked && <span className="font-serif text-[10px] font-bold">✕</span>}
                        </button>
                        <span className={`font-serif text-base text-[#1e1b13] ${item.ticked ? "line-through text-gray-400" : ""}`}>
                          {item.name}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-sm font-bold text-gray-600">
                          ₹{item.price.toFixed(2)}
                        </span>
                        <button
                          onClick={() => onDeleteProvision(item.id)}
                          title="Discard item"
                          className="opacity-0 group-hover:opacity-100 text-red-700 hover:text-red-900 transition-opacity p-0.5 focus:opacity-100"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}

        {/* New Entry Line */}
        <div className="mt-8 pt-6 border-t border-[#d4af37]/30">
          <label className="font-sans text-[11px] font-bold text-[#95464e] uppercase block mb-2 tracking-wider">
            Add New Item
          </label>
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Item description (e.g. Fresh Tomatoes)..."
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              className="flex-grow border-b border-[#717974] bg-transparent font-serif italic text-sm text-[#1e1b13] focus:border-[#5c0b0b] focus:outline-none py-1 placeholder:opacity-40"
            />
            
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="text"
                placeholder="Price (₹)"
                value={newItemPrice}
                onChange={(e) => setNewItemPrice(e.target.value)}
                className="w-20 border-b border-[#717974] bg-transparent font-sans font-bold text-sm text-[#1e1b13] focus:border-[#5c0b0b] focus:outline-none py-1 placeholder:opacity-40 text-right"
              />
              
              <select
                value={newItemCategory}
                onChange={(e) => setNewItemCategory(e.target.value as any)}
                className="border-b border-[#717974] bg-transparent font-serif italic text-xs text-gray-600 focus:outline-none focus:border-[#5c0b0b] py-1 cursor-pointer"
              >
                <option value="produce">Produce</option>
                <option value="protein">Protein</option>
                <option value="dairy">Dairy</option>
              </select>

              <button
                type="submit"
                className="bg-[#95464e] hover:bg-[#7a313a] text-white rounded-full w-9 h-9 flex items-center justify-center wax-seal-button focus:outline-none hover:scale-105 active:scale-95 transition-all ml-1 shrink-0"
              >
                <Plus className="w-5 h-5 text-white" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Total Estimated Expenditure Card */}
      <div className="border border-[#8b7500] border-dashed p-6 text-center mb-10 bg-[#faf3e4]/30">
        <span className="font-sans text-xs text-[#8b7500] uppercase tracking-widest font-semibold block mb-1">
          Total Estimated Cost
        </span>
        <div className="font-display text-4xl font-bold text-[#5c0b0b]">
          ₹{totalCost.toFixed(2)}
        </div>
        
        <button
          onClick={onAuthorize}
          disabled={status === "SETTLED"}
          className={`mt-5 px-8 py-3 font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
            status === "SETTLED"
              ? "bg-[#7a1111]/20 text-gray-400 border border-gray-300 cursor-not-allowed"
              : "bg-[#5c0b0b] hover:bg-[#95464e] text-[#fff9ee] hover:shadow-md cursor-pointer hover:scale-[1.02]"
          }`}
        >
          {status === "SETTLED" ? "Provisions Approved" : "Approve Provisions"}
        </button>
      </div>
    </div>
  );
};
