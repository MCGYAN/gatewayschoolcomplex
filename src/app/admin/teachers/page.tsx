import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "name", label: "Name" },
  { key: "subject", label: "Subject" },
  { key: "division", label: "Division" },
  { key: "status", label: "Status" },
];

const data = [
  { name: "Mr. Samuel Boateng", subject: "Mathematics", division: "JHS", status: "Active" },
  { name: "Mrs. Efua Nyarko", subject: "English", division: "SHS", status: "Active" },
  { name: "Dr. Grace Akuffo", subject: "Science", division: "SHS", status: "Active" },
  { name: "Mr. Kwesi Appiah", subject: "ICT", division: "Primary", status: "Active" },
  { name: "Ms. Abena Ofori", subject: "Early Childhood", division: "Preschool", status: "Active" },
];

export default function AdminTeachersPage() {
  return (
    <>
      <AdminHeader
        title="Teachers"
        description="Manage faculty and staff records"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <DataTable title="Faculty" columns={columns} data={data} showAdd />
      </div>
    </>
  );
}
