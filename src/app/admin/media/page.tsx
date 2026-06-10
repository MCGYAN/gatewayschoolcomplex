import Image from "next/image";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Upload, FolderOpen } from "lucide-react";
import { images } from "@/lib/images";

const folders = [
  { name: "Campus Photos", count: 24 },
  { name: "Academics", count: 18 },
  { name: "Sports", count: 32 },
  { name: "Events", count: 15 },
  { name: "Graduation", count: 45 },
];

export default function AdminMediaPage() {
  return (
    <>
      <AdminHeader
        title="Media Library"
        description="Upload and organise images, documents, and media assets"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex gap-2">
            {folders.map((folder) => (
              <button
                key={folder.name}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-navy ring-1 ring-navy/10 hover:bg-primary/5"
              >
                <FolderOpen className="h-4 w-4" />
                {folder.name}
                <span className="rounded-full bg-navy/10 px-2 py-0.5 text-xs">
                  {folder.count}
                </span>
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">
            <Upload className="h-4 w-4" />
            Upload Files
          </button>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-navy/20 bg-white p-12 text-center">
          <Upload className="mx-auto h-10 w-10 text-navy/30" />
          <p className="mt-4 font-medium text-navy">
            Drag and drop files here
          </p>
          <p className="mt-1 text-sm text-text">
            or click to browse. Supports JPG, PNG, PDF up to 10MB.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {images.gallery.map((src, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-lg ring-1 ring-navy/10"
            >
              <Image
                src={src}
                alt={`Media ${i + 1}`}
                fill
                className="object-cover"
                sizes="16vw"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
