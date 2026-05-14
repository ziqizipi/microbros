"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Users } from "lucide-react";

const customers = [
  { id: 1, name: "Siti Rahayu", phone: "081234567890", type: "regular" },
  { id: 2, name: "Joko Wijono", phone: "081234567891", type: "vip" },
];

export default function PemasaranPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">Pemasaran</h1><p className="text-[#6B7C5C]">Kelola pelanggan</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-2xl border-[#E8E4D9]"><CardContent className="flex items-center gap-3 p-4"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E3]"><Users className="h-5 w-5 text-[#3D7A20]" /></div><div><p className="text-sm text-[#6B7C5C]">Pelanggan</p><p className="text-xl font-bold">{customers.length}</p></div></CardContent></Card>
      </div>
      <Card className="rounded-2xl border-[#E8E4D9]"><CardHeader><div className="flex justify-between"><CardTitle>Pelanggan</CardTitle><Button className="bg-[#2D5016] text-white rounded-xl"><Plus className="h-4 w-4" />Tambah</Button></div></CardHeader><CardContent className="p-0"><Table><TableHeader><TableRow><TableHead>Nama</TableHead><TableHead>Telepon</TableHead><TableHead>Tipe</TableHead></TableRow></TableHeader><TableBody>{customers.map((c) => (<TableRow key={c.id}><TableCell><div className="flex items-center gap-3"><Avatar className="h-9 w-9 rounded-lg bg-[#F5ECD7]"><AvatarFallback>{c.name.charAt(0)}</AvatarFallback></Avatar>{c.name}</div></TableCell><TableCell className="font-mono">{c.phone}</TableCell><TableCell><Badge className={c.type === "vip" ? "bg-[#D4A843] text-white" : "bg-[#F5ECD7]"}>{c.type}</Badge></TableCell></TableRow>))}</TableBody></Table></CardContent></Card>
    </div>
  );
}