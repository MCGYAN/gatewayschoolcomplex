import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "title", label: "Title" },
  { key: "category", label: "Category" },
  { key: "date", label: "Published" },
  { key: "status", label: "Status" },
];

const data = [
  { title: "Outstanding WASSCE Results 2025", category: "Academics", date: "Mar 15, 2026", status: "Published" },
  { title: "New STEM Innovation Lab", category: "Facilities", date: "Feb 28, 2026", status: "Published" },
  { title: "Annual Sports Competition", category: "Sports", date: "Feb 10, 2026", status: "Published" },
  { title: "Admissions Open 2026/2027", category: "Admissions", date: "Jan 20, 2026", status: "Draft" },
];

export default function AdminNewsPage() {
  return (
    <>
      <AdminHeader
        title="News"
        description="Create and manage news articles and announcements"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <DataTable title="Articles" columns={columns} data={data} showAdd />
      </div>
    </>
  );
}
