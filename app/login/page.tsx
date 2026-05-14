"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2D5016]"><span className="text-2xl font-bold text-white">W</span></div>
          <div className="text-center"><h1 className="text-2xl font-bold text-[#1A2E1A]">WAIB</h1><p className="text-sm text-[#6B7C5C]">Bisnis lancar, owner bebas</p></div>
        </div>
        <Card className="rounded-2xl border-[#E8E4D9] bg-white shadow-lg">
          <CardHeader className="space-y-1 pb-4"><CardTitle className="text-xl font-semibold text-center">Masuk ke Dashboard</CardTitle><p className="text-center text-sm text-[#6B7C5C]">Masukkan email dan password</p></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="nama@email.com" className="border-[#E8E4D9] rounded-xl h-12" /></div>
            <div className="space-y-2"><Label htmlFor="password">Password</Label><div className="relative"><Input id="password" type={showPassword ? "text" : "password"} placeholder="......" className="border-[#E8E4D9] rounded-xl h-12 pr-10 font-mono" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7C5C]">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div></div>
            <Button className="w-full h-12 bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl font-medium">Masuk</Button>
            <p className="text-center text-sm text-[#6B7C5C]">Belum punya akun? <a href="#" className="font-medium text-[#2D5016]">Daftar sekarang</a></p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
