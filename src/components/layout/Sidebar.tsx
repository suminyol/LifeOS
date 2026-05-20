"use client";

import {
  LayoutDashboard,
  Goal,
  NotebookPen,
  BarChart3,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/goals",
      label: "Goals",
      icon: Goal,
    },
    {
      href: "/dashboard/journal",
      label: "Journal",
      icon: NotebookPen,
    },
    {
      href: "/dashboard/analytics",
      label: "Analytics",
      icon: BarChart3,
    },
  ];

  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border p-6">
      <h2 className="text-4xl font-bold tracking-tight">
        LifeOS
      </h2>

      <nav className="mt-12 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200
                ${
                  isActive
                    ? "bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40"
                }
              `}
            >
              <item.icon size={20} />
              <p className="font-medium">{item.label}</p>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}