import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "name", label: "Program" },
  { key: "division", label: "Division" },
  { key: "students", label: "Enrolled" },
  { key: "status", label: "Status" },
];

const data = [
  { name: "General Science", division: "SHS", students: "320", status: "Active" },
  { name: "General Arts", division: "SHS", students: "280", status: "Active" },
  { name: "Business", division: "SHS", students: "195", status: "Active" },
  { name: "STEM Club", division: "JHS", students: "85", status: "Active" },
  { name: "Early Literacy", division: "Preschool", students: "120", status: "Active" },
];

export default function AdminProgramsPage() {
  return (
    <>
      <AdminHeader
        title="Programs"
        description="Manage academic programmes and extracurricular activities"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <DataTable title="Programs" columns={columns} data={data} showAdd />
      </div>
    </>
  );
}
