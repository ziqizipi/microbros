"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  Wallet,
  Package,
  Megaphone,
  ShieldCheck,
  Users,
  Headphones,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/overview", label: "Beranda", icon: LayoutDashboard },
  { href: "/keuangan", label: "Keuangan", icon: Wallet },
  { href: "/persediaan", label: "Persediaan", icon: Package },
  { href: "/pemasaran", label: "Pemasaran", icon: Megaphone },
  { href: "/kepatuhan", label: "Kepatuhan", icon: ShieldCheck },
  { href: "/sdm", label: "SDM", icon: Users },
  { href: "/layanan-pelanggan", label: "Layanan", icon: Headphones },
  { href: "/settings", label: "Pengaturan", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r border-[#E8E4D9] bg-[#FDFBF7] transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-[#E8E4D9] px-4">
        <Link href="/overview" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2D5016]">
            <span className="text-sm font-bold text-white">W</span>
          </div>
          {!collapsed && (
            <span className="text-lg font-semibold text-[#1A2E1A]">WAIB</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-11 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#2D5016] text-white hover:bg-[#3D6B20]"
                    : "text-[#1A2E1A] hover:bg-[#F5ECD7]",
                  collapsed && "justify-center px-2"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* Collapse Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 z-10 h-6 w-6 rounded-full border border-[#E8E4D9] bg-white shadow-sm hover:bg-[#F5ECD7]"
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3 text-[#6B7C5C]" />
        ) : (
          <ChevronLeft className="h-3 w-3 text-[#6B7C5C]" />
        )}
      </Button>

      {/* User */}
      <div className="border-t border-[#E8E4D9] p-4">
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl p-2 hover:bg-[#F5ECD7] transition-colors",
              collapsed && "justify-center"
            )}
          >
            <Avatar className="h-9 w-9 rounded-lg bg-[#2D5016]">
              <AvatarFallback className="bg-[#2D5016] text-sm font-semibold text-white">
                B
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col items-start text-left">
                <span className="text-sm font-medium text-[#1A2E1A]">Budi</span>
                <span className="text-xs text-[#6B7C5C]">Warung Budi</span>
              </div>
            )}
          </button>
          {showUserMenu && (
            <div className="absolute bottom-full left-0 right-0 mb-2 rounded-xl border border-[#E8E4D9] bg-white py-2 shadow-lg">
              <div className="px-3 py-2">
                <p className="text-sm font-medium text-[#1A2E1A]">Akun Saya</p>
              </div>
              <div className="border-t border-[#E8E4D9]" />
              <button className="flex w-full items-center gap-3 px-3 py-2 text-sm text-[#1A2E1A] hover:bg-[#F5ECD7]">
                <Settings className="h-4 w-4" />
                Pengaturan
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2 text-sm text-[#DC2626] hover:bg-[#FEE2E2]">
                <LogOut className="h-4 w-4" />
                Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}