"use client";

import { Bell, Search, User } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  description?: string;
}

export function AdminHeader({ title, description }: AdminHeaderProps) {
  return (
    <header className="border-b border-navy/10 bg-white px-8 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-text">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/50" />
            <input
              type="search"
              placeholder="Search..."
              className="w-64 rounded-xl border border-navy/10 bg-background py-2 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button className="relative rounded-lg p-2 text-text hover:bg-navy/5">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          </button>
          <div className="flex items-center gap-3 rounded-xl bg-background px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              A
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-navy">Admin User</p>
              <p className="text-xs text-text">Super Admin</p>
            </div>
            <User className="h-4 w-4 text-text sm:hidden" />
          </div>
        </div>
      </div>
    </header>
  );
}
