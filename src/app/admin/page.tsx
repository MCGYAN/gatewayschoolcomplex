import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatCard } from "@/components/admin/StatCard";
import {
  Users,
  ClipboardList,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

const recentAdmissions = [
  { name: "Kofi Mensah", division: "Primary", date: "Jun 8, 2026", status: "Pending" },
  { name: "Ama Serwaa", division: "Preschool", date: "Jun 7, 2026", status: "Approved" },
  { name: "Yaw Boateng", division: "SHS", date: "Jun 6, 2026", status: "Under Review" },
  { name: "Efua Addo", division: "JHS", date: "Jun 5, 2026", status: "Approved" },
];

export default function AdminDashboardPage() {
  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Overview of Gateway School Complex & Trusted Gate High School"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total Students"
            value="2,412"
            change="+3.2% from last term"
            icon={Users}
          />
          <StatCard
            label="Pending Admissions"
            value="47"
            change="12 new this week"
            icon={ClipboardList}
            color="bg-accent/10 text-accent"
          />
          <StatCard
            label="Active Teachers"
            value="186"
            icon={GraduationCap}
            color="bg-secondary/20 text-navy"
          />
          <StatCard
            label="Enrollment Rate"
            value="94%"
            change="+2% YoY"
            icon={TrendingUp}
            color="bg-green-100 text-green-700"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
            <h2 className="font-display text-lg font-bold text-navy">
              Recent Admissions
            </h2>
            <div className="mt-4 space-y-3">
              {recentAdmissions.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl bg-background p-4"
                >
                  <div>
                    <p className="font-medium text-navy">{item.name}</p>
                    <p className="text-xs text-text">
                      {item.division} · {item.date}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
            <h2 className="font-display text-lg font-bold text-navy">
              Quick Actions
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                "Add Student",
                "Review Admissions",
                "Publish News",
                "Upload Photos",
                "Manage Events",
                "Update Content",
              ].map((action) => (
                <button
                  key={action}
                  className="rounded-xl border border-navy/10 bg-background px-4 py-3 text-left text-sm font-medium text-navy transition-colors hover:border-primary hover:bg-primary/5"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
