import React from "react";

export default function FilterDropdown({
  filter,
  setFilter,
}: {
  filter: string;
  setFilter: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <select
      title="select status filter"
      name="filter"
      id="filter"
      value={filter}
      onChange={setFilter}
      className="border border-black rounded-md p-1 mb-4 text-lg"
    >
      <option value="All" defaultValue={"All"}>
        All
      </option>
      <option value="Success">Success</option>
      <option value="Failed">Failed</option>
      <option value="Pending">Pending</option>
    </select>
  );
}
