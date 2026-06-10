import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "type", label: "Type" },
  { key: "status", label: "Status" },
];

const data = [
  { name: "Mrs. Adwoa Mensah", role: "Parent, Primary", type: "Parent", status: "Published" },
  { name: "Kwame Asante", role: "SHS Student", type: "Student", status: "Published" },
  { name: "Mr. Emmanuel Osei", role: "Parent", type: "Parent", status: "Published" },
  { name: "Ama Darko", role: "Alumni", type: "Student", status: "Draft" },
];

export default function AdminTestimonialsPage() {
  return (
    <>
      <AdminHeader
        title="Testimonials"
        description="Manage parent and student testimonials displayed on the website"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <DataTable title="Testimonials" columns={columns} data={data} showAdd />
      </div>
    </>
  );
}
