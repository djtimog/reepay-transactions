export type TransactionStatus = "Success" | "Failed" | "Pending";

export interface Transaction {
  id: string;
  amount: number;
  status: TransactionStatus;
  date: string;
}

export const transactions: Transaction[] = [
  { id: "TXN-001", amount: 2500, status: "Success", date: "2024-01-10" },
  { id: "TXN-002", amount: 1500, status: "Pending", date: "2024-01-11" },
  { id: "TXN-003", amount: 5000, status: "Failed", date: "2024-01-12" },
  { id: "TXN-004", amount: 3200, status: "Success", date: "2024-01-13" },
  { id: "TXN-005", amount: 800, status: "Pending", date: "2024-01-14" },
  { id: "TXN-006", amount: 12000, status: "Success", date: "2024-01-15" },
  { id: "TXN-007", amount: 4000, status: "Failed", date: "2024-01-16" },
  { id: "TXN-008", amount: 2200, status: "Success", date: "2024-01-17" },
  { id: "TXN-009", amount: 600, status: "Pending", date: "2024-01-18" },
  { id: "TXN-010", amount: 7500, status: "Success", date: "2024-01-19" },
];
