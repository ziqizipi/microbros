"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { User, MessageCircle, Bell, Shield, Settings as SettingsIcon } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8 max-w-4xl">
      <div><h1 className="text-2xl font-semibold text-[#1A2E1A]">Pengaturan</h1><p className="text-[#6B7C5C]">Kelola profil bisnis dan preferensi</p></div>
      
      <Card className="rounded-2xl border-[#E8E4D9] bg-white">
        <CardHeader><div className="flex items-center gap-3"><User className="h-5 w-5 text-[#2D5016]" /><div><CardTitle className="text-base">Profil Bisnis</CardTitle><CardDescription>Informasi dasar</CardDescription></div></div></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2"><div className="space-y-2"><Label> Nama Bisnis</Label><Input defaultValue="Warung Budi" className="border-[#E8E4D9] rounded-xl" /></div><div className="space-y-2"><Label> WhatsApp</Label><Input defaultValue="6281234567890" className="border-[#E8E4D9] rounded-xl font-mono" /></div></div>
          <Button className="bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl">Simpan</Button>
        </CardContent>
      </Card>
      
      <Card className="rounded-2xl border-[#E8E4D9] bg-white">
        <CardHeader><div className="flex items-center gap-3"><Bell className="h-5 w-5 text-[#D4A843]" /><div><CardTitle className="text-base">Notifikasi</CardTitle><CardDescription>Pengaturan alert</CardDescription></div></div></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between"><div><p className="font-medium text-[#1A2E1A]">Low Stock Alert</p><p className="text-sm text-[#6B7C5C]">Peringatan via WhatsApp</p></div><Switch defaultChecked /></div>
          <Separator />
          <div className="flex items-center justify-between"><div><p className="font-medium text-[#1A2E1A]">Daily Summary</p><p className="text-sm text-[#6B7C5C]">Ringkasan harian</p></div><Switch defaultChecked /></div>
          <Separator />
          <div className="flex items-center justify-between"><div><p className="font-medium text-[#1A2E1A]">Tax Deadline Reminder</p><p className="text-sm text-[#6B7C5C]">Pengingat pajak</p></div><Switch defaultChecked /></div>
        </CardContent>
      </Card>
    </div>
  );
}