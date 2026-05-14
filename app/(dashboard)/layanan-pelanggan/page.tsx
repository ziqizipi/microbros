"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MessageCircle, Clock, CheckCircle } from "lucide-react";

const conversations = [
  { id: 1, customer: "Siti Rahayu", lastMessage: "Terima kasih!", time: "10 menit lalu", status: "resolved" },
  { id: 2, customer: "Joko Wijono", lastMessage: "Kapan dikirim?", time: "30 menit lalu", status: "pending" },
];

export default function LayananPelangganPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">Layanan Pelanggan</h1><p className="text-[#6B7C5C]">Kelola percakapan</p></div>
      <Card className="rounded-2xl border-[#E8E4D9]">
        <CardHeader><CardTitle>Percakapan</CardTitle></CardHeader>
        <CardContent className="p-0">{conversations.map((c) => (
          <div key={c.id} className="flex items-center gap-4 border-b border-[#E8E4D9] p-4">
            <Avatar className="h-12 w-12 rounded-xl"><AvatarFallback>{c.customer.charAt(0)}</AvatarFallback></Avatar>
            <div className="flex-1"><div className="flex justify-between"><span className="font-medium">{c.customer}</span><span className="text-xs text-[#6B7C5C]">{c.time}</span></div><p className="text-sm text-[#6B7C5C]">{c.lastMessage}</p></div>
            <Badge className={c.status === "resolved" ? "bg-[#E8F5E3] text-[#3D7A20]" : "bg-[#FEF3E2] text-[#D4A843]"}>{c.status}</Badge>
          </div>
        ))}</CardContent>
      </Card>
    </div>
  );
}