"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Image as ImageIcon,
  Newspaper,
  Calendar,
  GraduationCap,
  BookOpen,
  MessageSquare,
  FileText,
  FolderOpen,
  Settings,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { adminNav } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  ClipboardList,
  Image: ImageIcon,
  Newspaper,
  Calendar,
  GraduationCap,
  BookOpen,
  MessageSquare,
  FileText,
  FolderOpen,
  Settings,
};

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-navy text-white">
      <div className="border-b border-white/10 p-6">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Gateway School Complex"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div>
            <p className="font-display text-sm font-bold">Gateway Admin</p>
            <p className="text-xs text-white/50">Content Management</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {adminNav.map((item) => {
          const Icon = iconMap[item.icon];
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          View Website
        </Link>
      </div>
    </aside>
  );
}
