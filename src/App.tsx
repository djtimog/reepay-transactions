import { useEffect, useState } from "react";
import {
  transactions,
  type Transaction,
  type TransactionStatus,
} from "./data/transactions";
import TransactionTable from "./components/TransactionTable";
import FilterDropdown from "./components/FilterDropdown";

const filters: ("All" | TransactionStatus)[] = [
  "All",
  "Success",
  "Failed",
  "Pending",
];

function App() {
  const [statusFilter, setStatusFilter] = useState<"All" | TransactionStatus>(
    "All"
  );
  const [filteredTransactions, setFilteredTransactions] =
    useState<Transaction[]>(transactions);

  useEffect(() => {
    const filteredByStatus =
      statusFilter === "All"
        ? transactions
        : transactions.filter((t) => t.status === statusFilter);

    setFilteredTransactions(filteredByStatus);
  }, [statusFilter]);

  const setFilter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as "All" | TransactionStatus;
    if (filters.includes(value)) {
      setStatusFilter(value);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4 text-center">Transactions</h1>
      <FilterDropdown filter={statusFilter} setFilter={setFilter} />
      <TransactionTable transactions={filteredTransactions} />
    </div>
  );
}

export default App;
