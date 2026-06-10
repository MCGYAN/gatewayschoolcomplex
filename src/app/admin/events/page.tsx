import { AdminHeader } from "@/components/admin/AdminHeader";
import { DataTable } from "@/components/admin/DataTable";

const columns = [
  { key: "title", label: "Event" },
  { key: "date", label: "Date" },
  { key: "time", label: "Time" },
  { key: "status", label: "Status" },
];

const data = [
  { title: "Open Day & Campus Tour", date: "Jun 21, 2026", time: "9:00 AM", status: "Upcoming" },
  { title: "Parent-Teacher Conference", date: "Jul 5, 2026", time: "2:00 PM", status: "Upcoming" },
  { title: "Cultural Heritage Week", date: "Aug 12, 2026", time: "All Day", status: "Upcoming" },
  { title: "End of Term Ceremony", date: "Apr 2, 2026", time: "10:00 AM", status: "Completed" },
];

export default function AdminEventsPage() {
  return (
    <>
      <AdminHeader
        title="Events"
        description="Schedule and manage school events"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <DataTable title="Events" columns={columns} data={data} showAdd />
      </div>
    </>
  );
}
