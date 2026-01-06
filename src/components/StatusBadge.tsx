import { type TransactionStatus } from "../data/transactions";

const statusStyles: Record<TransactionStatus, string> = {
  Success: "bg-green-500",
  Failed: "bg-red-500",
  Pending: "bg-yellow-500",
};

export default function StatusBadge({ status }: { status: TransactionStatus }) {
  return (
    <span
      className={`${statusStyles[status]} w-full text-white px-2 py-1 rounded-2xl`}
    >
      {status}
    </span>
  );
}
