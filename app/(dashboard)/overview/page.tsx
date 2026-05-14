"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, TrendingUp, TrendingDown, Package, Users, AlertCircle } from "lucide-react";
import Link from "next/link";

const todayStats = { income: 1250000, expenses: 450000, stockAlerts: 3, absentEmployees: 1 };
const weeklyData = [
  { day: "Sen", income: 800000, expense: 300000 },
  { day: "Sel", income: 1200000, expense: 400000 },
  { day: "Rab", income: 600000, expense: 250000 },
  { day: "Kam", income: 1500000, expense: 500000 },
  { day: "Jum", income: 1800000, expense: 600000 },
  { day: "Sab", income: 2200000, expense: 800000 },
  { day: "Min", income: 900000, expense: 350000 },
];
const recentAlerts = [
  { id: 1, type: "stock", message: "Stok tahu tinggal 5 pcs", time: "2 jam lalu" },
  { id: 2, type: "tax", message: "Deadline PPN 3 hari lagi", time: "5 jam lalu" },
  { id: 3, type: "employee", message: "Andi tidak absen kemarin", time: "1 hari lalu" },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);
}

export default function OverviewPage() {
  const maxValue = Math.max(...weeklyData.flatMap((d) => [d.income, d.expense]));
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-[#1A2E1A]">Selamat Pagi, Budi</h1>
        <p className="text-[#6B7C5C]">Ini ringkasan bisnis Anda hari ini</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/keuangan"><Button className="h-12 gap-2 px-6 text-white font-medium rounded-xl bg-[#2D5016] hover:bg-[#3D6B20]"><Plus className="h-4 w-4" />Catat Penjualan</Button></Link>
        <Link href="/persediaan"><Button className="h-12 gap-2 px-6 text-white font-medium rounded-xl bg-[#D4A843] hover:opacity-90"><Package className="h-4 w-4" />Cek Stok</Button></Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F5E3]"><TrendingUp className="h-6 w-6 text-[#3D7A20]" /></div><Badge className="bg-[#E8F5E3] text-[#3D7A20]">Hari ini</Badge></div><div className="mt-4"><p className="text-sm text-[#6B7C5C]">Pemasukan</p><p className="text-2xl font-bold text-[#1A2E1A]">{formatCurrency(todayStats.income)}</p></div></CardContent></Card>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3E2]"><TrendingDown className="h-6 w-6 text-[#D4A843]" /></div><Badge className="bg-[#FEF3E2] text-[#8B6914]">Hari ini</Badge></div><div className="mt-4"><p className="text-sm text-[#6B7C5C]">Pengeluaran</p><p className="text-2xl font-bold text-[#1A2E1A]">{formatCurrency(todayStats.expenses)}</p></div></CardContent></Card>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEE2E2]"><Package className="h-6 w-6 text-[#DC2626]" /></div><Badge className="bg-[#FEE2E2] text-[#DC2626]">Perlu perhatian</Badge></div><div className="mt-4"><p className="text-sm text-[#6B7C5C]">Peringatan Stok</p><p className="text-2xl font-bold text-[#1A2E1A]">{todayStats.stockAlerts} item</p></div></CardContent></Card>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3E2]"><Users className="h-6 w-6 text-[#D4A843]" /></div><Badge className="bg-[#FEF3E2] text-[#8B6914]">Kemarin</Badge></div><div className="mt-4"><p className="text-sm text-[#6B7C5C]">Tidak Hadir</p><p className="text-2xl font-bold text-[#1A2E1A]">{todayStats.absentEmployees} orang</p></div></CardContent></Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardHeader className="pb-2"><CardTitle className="text-base font-semibold text-[#1A2E1A]">Grafik 7 Hari</CardTitle></CardHeader><CardContent><div className="flex items-end justify-between gap-2 h-40">{weeklyData.map((day, i) => (<div key={i} className="flex flex-col items-center gap-2 flex-1"><div className="flex gap-1 w-full justify-center h-32 items-end"><div className="w-5 rounded-t-md bg-[#3D7A20]" style={{ height: (day.income / maxValue) * 100 + "%" }} /><div className="w-5 rounded-t-md bg-[#D4A843]" style={{ height: (day.expense / maxValue) * 100 + "%" }} /></div><span className="text-xs text-[#6B7C5C]">{day.day}</span></div>))}</div></CardContent></Card>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardHeader className="pb-2"><CardTitle className="text-base font-semibold text-[#1A2E1A]">Pemberitahuan Terkini</CardTitle></CardHeader><CardContent className="space-y-3">{recentAlerts.map((alert) => (<div key={alert.id} className="flex items-start gap-3 rounded-xl bg-[#F5ECD7] p-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">{alert.type === "stock" && <Package className="h-4 w-4 text-[#DC2626]" />}{alert.type === "tax" && <AlertCircle className="h-4 w-4 text-[#D4A843]" />}{alert.type === "employee" && <Users className="h-4 w-4 text-[#6B7C5C]" />}</div><div className="flex-1"><p className="text-sm font-medium text-[#1A2E1A]">{alert.message}</p><p className="text-xs text-[#6B7C5C]">{alert.time}</p></div></div>))}</CardContent></Card>
      </div>
    </div>
  );
}
