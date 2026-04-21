"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Users, Calendar, Settings } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Clubs", href: "/clubs", icon: Users },
  ];

  return (
    <aside className="w-64 bg-black-near h-screen fixed left-0 top-0 flex flex-col p-6 overflow-y-auto">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 rounded-[50%] bg-green-spotify flex items-center justify-center text-black-near font-bold text-lg">
          S
        </div>
        <span className="text-text-white font-bold text-[18px]">SIT Community</span>
      </div>

      <nav className="flex flex-col gap-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 text-[14px] transition-colors duration-200",
                isActive ? "text-text-white font-bold" : "text-text-silver font-normal hover:text-text-white"
              )}
            >
              <item.icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <Link
          href="/settings"
          className="flex items-center gap-4 text-[14px] text-text-silver font-normal hover:text-text-white transition-colors duration-200"
        >
          <Settings className="w-6 h-6" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
