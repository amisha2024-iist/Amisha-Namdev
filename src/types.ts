export interface Meal {
  name: string;
  time: string;
  ingredients: string[];
  instructions: string[];
}

export interface ProvisionItem {
  id: string;
  name: string;
  price: number;
  ticked: boolean;
  category: "produce" | "protein" | "dairy";
}

export interface RequisitionFormData {
  budget: string;
  guests: number;
  occasion: string;
  diet: string;
  allergies: string;
}

export interface HistoricalRecord {
  date: string;
  totalProvisions: number;
  estateLimit: number;
  status: "Settled & Verified" | "Pending Approval";
}

export interface VerdictData {
  totalProvisions: number;
  estateLimit: number;
  budgetUtilization: number;
  isSigned: boolean;
  history: HistoricalRecord[];
}

export type ActiveTab = "intake" | "plan" | "provisions" | "notes" | "verdict";
