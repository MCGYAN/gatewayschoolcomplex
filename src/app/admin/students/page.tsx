import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "id", label: "Student ID" },
  { key: "name", label: "Name" },
  { key: "division", label: "Division" },
  { key: "class", label: "Class" },
  { key: "status", label: "Status" },
];

const data = [
  { id: "GS-2024-001", name: "Kwame Asante", division: "SHS", class: "Form 3", status: "Active" },
  { id: "GS-2024-002", name: "Ama Darko", division: "JHS", class: "JHS 3", status: "Active" },
  { id: "GS-2024-003", name: "Kofi Mensah", division: "Primary", class: "P6", status: "Active" },
  { id: "GS-2024-004", name: "Efua Serwaa", division: "Preschool", class: "KG 2", status: "Active" },
  { id: "GS-2024-005", name: "Yaw Osei", division: "SHS", class: "Form 1", status: "Active" },
];

export default function StudentsPage() {
  return (
    <>
      <AdminHeader
        title="Students"
        description="Manage student records across all divisions"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <DataTable title="All Students" columns={columns} data={data} showAdd />
      </div>
    </>
  );
}
