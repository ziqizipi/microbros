"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, CheckCircle } from "lucide-react";

const deadlines = [
  { id: 1, type: "PPN", name: "Pajak Pertambahan Nilai", amount: 1500000, daysLeft: 6 },
  { id: 2, type: "PPh21", name: "PPh Pasal 21", amount: 850000, daysLeft: 11 },
];

export default function KepatuhanPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">Kepatuhan</h1><p className="text-[#6B7C5C]">Pastikan bisnis Anda sesuai aturan</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        {deadlines.map((d) => (
          <Card key={d.id} className="rounded-2xl border-[#E8E4D9]"><CardContent className="p-5">
            <div className="flex items-start justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white"><Calendar className="h-6 w-6 text-[#2D5016]" /></div><Badge className="bg-[#FEF3E2] text-[#D4A843]">{d.daysLeft} hari</Badge></div>
            <div className="mt-4"><Badge className="bg-[#F5ECD7] text-[#6B7C5C]">{d.type}</Badge><p className="mt-2 font-medium">{d.name}</p><p className="font-mono text-lg font-semibold">Rp {d.amount.toLocaleString("id-ID")}</p></div>
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}