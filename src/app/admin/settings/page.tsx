import { AdminHeader } from "@/components/admin/AdminHeader";

export default function AdminSettingsPage() {
  return (
    <>
      <AdminHeader
        title="Settings"
        description="Configure system preferences and account settings"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
            <h2 className="font-display text-lg font-bold text-navy">
              General Settings
            </h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy">
                  School Name
                </label>
                <input
                  type="text"
                  defaultValue="Gateway School Complex"
                  className="w-full rounded-xl border border-navy/10 bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy">
                  Senior Division Name
                </label>
                <input
                  type="text"
                  defaultValue="Trusted Gate High School"
                  className="w-full rounded-xl border border-navy/10 bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy">
                  Academic Year
                </label>
                <input
                  type="text"
                  defaultValue="2026/2027"
                  className="w-full rounded-xl border border-navy/10 bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
            <h2 className="font-display text-lg font-bold text-navy">
              Account
            </h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy">
                  Admin Email
                </label>
                <input
                  type="email"
                  defaultValue="admin@gatewayschool.edu.gh"
                  className="w-full rounded-xl border border-navy/10 bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-navy/10 bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
            <h2 className="font-display text-lg font-bold text-navy">
              Notifications
            </h2>
            <div className="mt-6 space-y-4">
              {[
                "New admission applications",
                "Contact form submissions",
                "System updates",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-text">{item}</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded border-navy/20 text-primary focus:ring-primary"
                  />
                </label>
              ))}
            </div>
          </div>

          <button className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-navy">
            Save Settings
          </button>
        </div>
      </div>
    </>
  );
}
