"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Users, Calendar, Check, X } from "lucide-react";

const employees = [
  { id: 1, name: "Andi Prasetyo", role: "Produksi", salary: 3500000, leaveBalance: 12 },
  { id: 2, name: "Siti Aminah", role: "Kasir", salary: 3000000, leaveBalance: 8 },
];

function fmt(amount: number) { return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount); }

export default function SDMPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">SDM</h1><p className="text-[#6B7C5C]">Kelola karyawan</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-2xl border-[#E8E4D9]"><CardContent className="flex items-center gap-3 p-4"><Users className="h-5 w-5 text-[#3D7A20]" /><div><p className="text-sm text-[#6B7C5C]">Karyawan</p><p className="text-xl font-bold">{employees.length}</p></div></CardContent></Card>
      </div>
      <Card className="rounded-2xl border-[#E8E4D9]">
        <CardHeader><div className="flex justify-between"><CardTitle>Karyawan</CardTitle><Button className="bg-[#2D5016] text-white rounded-xl"><Plus className="h-4 w-4" />Tambah</Button></div></CardHeader>
        <CardContent className="p-0"><Table><TableHeader><TableRow><TableHead>Nama</TableHead><TableHead>Jabatan</TableHead><TableHead>Gaji</TableHead></TableRow></TableHeader><TableBody>{employees.map((e) => (<TableRow key={e.id}><TableCell><div className="flex items-center gap-3"><Avatar className="h-9 w-9 rounded-lg"><AvatarFallback>{e.name.charAt(0)}</AvatarFallback></Avatar>{e.name}</div></TableCell><TableCell><Badge className="bg-[#F5ECD7]">{e.role}</Badge></TableCell><TableCell className="font-mono">{fmt(e.salary)}</TableCell></TableRow>))}</TableBody></Table></CardContent>
      </Card>
    </div>
  );
}