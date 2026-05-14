"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, TrendingUp, TrendingDown, PieChart } from "lucide-react";

const transactions = [
  { id: 1, date: "14 Mei 2026", type: "income", category: "Penjualan", amount: 250000, notes: "Tahu 20pcs" },
  { id: 2, date: "14 Mei 2026", type: "expense", category: "Bahan Baku", amount: 80000, notes: "Kedelai 10kg" },
];

function fmt(amount: number) { return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount); }

export default function KeuanganPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">Keuangan</h1><p className="text-[#6B7C5C]">Kelola transaksi</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F5E3]"><TrendingUp className="h-6 w-6 text-[#3D7A20]" /></div><div><p className="text-sm text-[#6B7C5C]">Pemasukan</p><p className="text-xl font-bold">Rp 15.000.000</p></div></div></CardContent></Card>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEE2E2]"><TrendingDown className="h-6 w-6 text-[#DC2626]" /></div><div><p className="text-sm text-[#6B7C5C]">Pengeluaran</p><p className="text-xl font-bold">Rp 8.500.000</p></div></div></CardContent></Card>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm"><CardContent className="p-5"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F5E3]"><PieChart className="h-6 w-6 text-[#2D5016]" /></div><div><p className="text-sm text-[#6B7C5C]">Keuntungan</p><p className="text-xl font-bold text-[#3D7A20]">Rp 6.500.000</p></div></div></CardContent></Card>
      </div>
      <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-sm">
        <CardHeader className="border-b border-[#E8E4D9] pb-4"><div className="flex justify-between"><CardTitle className="text-base font-semibold">Transaksi</CardTitle><Button className="bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl"><Plus className="h-4 w-4" />Tambah</Button></div></CardHeader>
        <CardContent className="p-0"><Table><TableHeader><TableRow><TableHead> Tanggal</TableHead><TableHead>Tipe</TableHead><TableHead>Jumlah</TableHead></TableRow></TableHeader><TableBody>{transactions.map((t) => (<TableRow key={t.id}><TableCell>{t.date}</TableCell><TableCell><Badge className={t.type === "income" ? "bg-[#E8F5E3] text-[#3D7A20]" : "bg-[#FEE2E2] text-[#DC2626]"}>{t.type}</Badge></TableCell><TableCell className="font-mono">{fmt(t.amount)}</TableCell></TableRow>))}</TableBody></Table></CardContent>
      </Card>
    </div>
  );
}