import Image from "next/image";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Plus } from "lucide-react";
import { images } from "@/lib/images";

export default function AdminGalleryPage() {
  return (
    <>
      <AdminHeader
        title="Gallery"
        description="Manage website gallery images and categories"
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2">
            {["All", "Campus", "Academics", "Sports", "Events"].map((cat) => (
              <button
                key={cat}
                className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-navy ring-1 ring-navy/10 hover:bg-primary/5"
              >
                {cat}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">
            <Plus className="h-4 w-4" />
            Upload Images
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {images.gallery.map((src, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-xl ring-1 ring-navy/10"
            >
              <Image
                src={src}
                alt={`Gallery image ${i + 1}`}
                fill
                className="object-cover"
                sizes="25vw"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/60 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="flex w-full justify-between">
                  <span className="text-xs text-white">Image {i + 1}</span>
                  <button className="text-xs text-white underline">Edit</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
