import { type Transaction } from "../data/transactions";
import StatusBadge from "./StatusBadge";

interface Props {
  transactions: Transaction[];
}

export default function TransactionTable({ transactions }: Props) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b text-left">
          <th className="py-2">Transaction ID</th>
          <th>Amount (₦)</th>
          <th>Status</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((tx) => (
          <tr key={tx.id} className="border-b">
            <td className="py-2">{tx.id}</td>
            <td>₦{tx.amount.toLocaleString()}</td>
            <td>
              <StatusBadge status={tx.status} />
            </td>
            <td>{tx.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
