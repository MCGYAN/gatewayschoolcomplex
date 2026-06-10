import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "applicant", label: "Applicant" },
  { key: "division", label: "Division" },
  { key: "date", label: "Applied" },
  { key: "status", label: "Status" },
];

const data = [
  { applicant: "Kofi Mensah", division: "Primary", date: "Jun 8, 2026", status: "Pending" },
  { applicant: "Ama Serwaa", division: "Preschool", date: "Jun 7, 2026", status: "Approved" },
  { applicant: "Yaw Boateng", division: "SHS", date: "Jun 6, 2026", status: "Under Review" },
  { applicant: "Efua Addo", division: "JHS", date: "Jun 5, 2026", status: "Approved" },
  { applicant: "Samuel Tetteh", division: "Primary", date: "Jun 4, 2026", status: "Rejected" },
];

export default function AdmissionsPage() {
  return (
    <>
      <AdminHeader
        title="Admissions"
        description="Review and manage admission applications"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          {[
            { label: "Total Applications", value: "47" },
            { label: "Pending Review", value: "18" },
            { label: "Approved", value: "22" },
            { label: "Rejected", value: "7" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white p-4 shadow ring-1 ring-navy/5"
            >
              <p className="text-sm text-text">{stat.label}</p>
              <p className="font-display text-2xl font-bold text-navy">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        <DataTable title="Applications" columns={columns} data={data} />
      </div>
    </>
  );
}
