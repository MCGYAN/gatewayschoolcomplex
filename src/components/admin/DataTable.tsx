"use client";

import { MoreHorizontal, Plus } from "lucide-react";

interface Column {
  key: string;
  label: string;
}

interface DataTableProps {
  title: string;
  columns: Column[];
  data: Record<string, string>[];
  showAdd?: boolean;
}

export function DataTable({ title, columns, data, showAdd }: DataTableProps) {
  return (
    <div className="rounded-2xl bg-white shadow-lg shadow-navy/5 ring-1 ring-navy/5">
      <div className="flex items-center justify-between border-b border-navy/5 px-6 py-4">
        <h2 className="font-display text-lg font-bold text-navy">{title}</h2>
        {showAdd && (
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy"
          >
            <Plus className="h-4 w-4" />
            Add New
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy/5 bg-background/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-3 text-left font-medium text-navy"
                >
                  {col.label}
                </th>
              ))}
              <th className="px-6 py-3 text-right font-medium text-navy">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                className="border-b border-navy/5 transition-colors hover:bg-background/50"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4 text-text">
                    {row[col.key]}
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  <button className="rounded-lg p-1.5 text-text hover:bg-navy/5">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
