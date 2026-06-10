import { AdminHeader } from "@/components/admin/AdminHeader";
import { siteConfig } from "@/lib/content";

const pages = [
  { name: "Homepage", sections: 9, lastUpdated: "Jun 8, 2026" },
  { name: "About Us", sections: 6, lastUpdated: "Jun 5, 2026" },
  { name: "Schools", sections: 5, lastUpdated: "Jun 3, 2026" },
  { name: "Academics", sections: 5, lastUpdated: "Jun 1, 2026" },
  { name: "Admissions", sections: 3, lastUpdated: "May 28, 2026" },
  { name: "Student Life", sections: 6, lastUpdated: "May 25, 2026" },
  { name: "Contact", sections: 2, lastUpdated: "May 20, 2026" },
];

export default function AdminContentPage() {
  return (
    <>
      <AdminHeader
        title="Website Content"
        description="Edit page content, headlines, and copy across the website"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <div
              key={page.name}
              className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5 transition-shadow hover:shadow-xl"
            >
              <h3 className="font-display text-lg font-bold text-navy">
                {page.name}
              </h3>
              <p className="mt-2 text-sm text-text">
                {page.sections} sections · Updated {page.lastUpdated}
              </p>
              <button className="mt-4 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white">
                Edit Content
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
          <h2 className="font-display text-lg font-bold text-navy">
            Global Settings
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              { label: "Site Tagline", value: "Building Foundations. Shaping Futures." },
              { label: "Contact Phone", value: "+233 30 123 4567" },
              { label: "Contact Email", value: "info@gatewayschool.edu.gh" },
              { label: "Address", value: siteConfig.address },
            ].map((field) => (
              <div key={field.label}>
                <label className="mb-1.5 block text-sm font-medium text-navy">
                  {field.label}
                </label>
                <input
                  type="text"
                  defaultValue={field.value}
                  className="w-full rounded-xl border border-navy/10 bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            ))}
          </div>
          <button className="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-navy">
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}
