"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Package, AlertTriangle } from "lucide-react";

const products = [
  { id: 1, name: "Tahu", quantity: 5, unit: "pcs", status: "low" },
  { id: 2, name: "Tempe", quantity: 45, unit: "pcs", status: "ok" },
  { id: 3, name: "Kedelai", quantity: 8, unit: "kg", status: "low" },
];

export default function PersediaanPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">Persediaan</h1><p className="text-[#6B7C5C]">Kelola stok</p></div>
      <Card className="rounded-2xl border-[#D4A843] bg-[#FEF3E2]"><CardContent className="flex items-center gap-4 p-4"><AlertTriangle className="h-6 w-6 text-[#D4A843]" /><div className="flex-1"><p className="font-medium">3 item perlu perhatian</p></div><Button className="bg-[#2D5016] text-white rounded-xl"><Plus className="h-4 w-4" />Restok</Button></CardContent></Card>
      <Card className="rounded-2xl border-[#E8E4D9]"><CardHeader><div className="flex justify-between"><CardTitle>Produk</CardTitle><Button className="bg-[#2D5016] text-white rounded-xl"><Plus className="h-4 w-4" />Tambah</Button></div></CardHeader><CardContent className="p-0"><Table><TableHeader><TableRow><TableHead>Produk</TableHead><TableHead>Stok</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>{products.map((p) => (<TableRow key={p.id}><TableCell><div className="flex items-center gap-3"><Package className="h-5 w-5 text-[#6B7C5C]" /><span>{p.name}</span></div></TableCell><TableCell className="font-mono">{p.quantity} {p.unit}</TableCell><TableCell><Badge className={p.status === "ok" ? "bg-[#E8F5E3] text-[#3D7A20]" : "bg-[#FEF3E2] text-[#D4A843]"}>{p.status}</Badge></TableCell></TableRow>))}</TableBody></Table></CardContent></Card>
    </div>
  );
}