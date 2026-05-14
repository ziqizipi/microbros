"use client";

import { useState, useEffect, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Wallet,
  Megaphone,
  Package,
  ShieldCheck,
  Users,
  Headphones,
  ArrowRight,
  Check,
  Zap,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";

// Animated Section component for smooth entrance animations
function AnimatedSection({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const features = [
  {
    icon: Wallet,
    title: "Keuangan",
    description: "Catat semua transaksi dengan mudah. Lihat laporan harian, mingguan, dan bulanan.",
  },
  {
    icon: Package,
    title: "Persediaan",
    description: "Kelola stok barang. Dapat pemberitahuan otomatis saat stok hampir habis.",
  },
  {
    icon: Megaphone,
    title: "Pemasaran",
    description: "Kirim broadcast ke semua pelanggan sekali klik. Lacak kampanye Anda.",
  },
  {
    icon: ShieldCheck,
    title: "Kepatuhan",
    description: "Tidak ada lagi lupa deadline pajak. Pengingat otomatis untuk semua kewajiban.",
  },
  {
    icon: Users,
    title: "SDM",
    description: "Kelola karyawan dan absensi dengan mudah. Generate slip gaji otomatis.",
  },
  {
    icon: Headphones,
    title: "Layanan Pelanggan",
    description: "Auto-reply untuk pertanyaan umum. Konsumen senang, owner pun santai.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "Gratis",
    period: "selamanya",
    description: "Untuk usaha baru yang ingin mencoba",
    features: ["Catat transaksi", "Kelola stok", "Reminder WhatsApp"],
  },
  {
    name: "Pro",
    price: "Rp 199rb",
    period: "per bulan",
    description: "Untuk usaha yang berkembang",
    features: ["Semua fitur Starter", "Kelola karyawan", "Kirim broadcast", "Laporan keuangan"],
    popular: true,
  },
  {
    name: "Business",
    price: "Hubungi kami",
    period: "",
    description: "Untuk perusahaan dengan banyak karyawan",
    features: ["Semua fitur Pro", "Multi-user", "API access", "Priority support"],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#E8E4D9] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5016]">
              <span className="text-lg font-bold text-white">W</span>
            </div>
            <span className="text-xl font-semibold text-[#1A2E1A] font-heading">WAIB</span>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="text-sm text-[#6B7C5C] hover:text-[#1A2E1A] transition-colors">
              Fitur
            </Link>
            <Link href="#pricing" className="text-sm text-[#6B7C5C] hover:text-[#1A2E1A] transition-colors">
              Harga
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-[#1A2E1A]">
              Masuk
            </Button>
            <Button className="bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl transition-colors">
              Mulai Gratis
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5ECD7]/50 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <AnimatedSection delay={0}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#F5ECD7] px-4 py-2 transition-transform hover:scale-105">
              <Zap className="h-4 w-4 text-[#D4A843]" />
              <span className="text-sm font-medium text-[#1A2E1A]">AI-powered business assistant</span>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h1 className="mb-6 text-4xl font-bold text-[#1A2E1A] lg:text-6xl font-heading">
              Bisnis lancar,
              <br />
              <span className="text-[#2D5016]">owner bebas</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-[#6B7C5C]">
              Kelola bisnis Anda langsung dari WhatsApp. Catat transaksi, cek stok, dapat laporan —
              semua tanpa harus buka laptop.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={300}>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button className="h-12 px-8 bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl font-medium gap-2 transition-all hover:scale-105">
                Mulai Gratis 14 Hari
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="h-12 px-8 border-[#E8E4D9] rounded-xl font-medium transition-all hover:scale-105 hover:bg-[#F5ECD7]">
                Lihat Demo
              </Button>
            </div>
          </AnimatedSection>

          {/* WhatsApp Mockup */}
          <AnimatedSection delay={400}>
            <div className="mx-auto mt-16 max-w-lg">
              <div className="rounded-3xl border border-[#E8E4D9] bg-white p-6 shadow-xl transition-all hover:shadow-2xl hover:scale-[1.02]">
                <div className="mb-4 flex items-center gap-3 border-b border-[#E8E4D9] pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A2E1A]">WAIB Assistant</p>
                    <p className="text-xs text-[#6B7C5C]">Online</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-end">
                    <div className="rounded-2xl rounded-tr-sm bg-[#2D5016] px-4 py-2 text-white transition-transform hover:scale-105">
                      <p className="text-sm">stok tahu tinggal berapa?</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="rounded-2xl rounded-tl-sm bg-[#F5ECD7] px-4 py-2 text-[#1A2E1A] transition-transform hover:scale-105">
                      <p className="text-sm">Stok tahu tinggal 5 pcs. Min. 20 pcs. Mau restok?</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="rounded-2xl rounded-tr-sm bg-[#2D5016] px-4 py-2 text-white transition-transform hover:scale-105">
                      <p className="text-sm">iya, restok 30 pcs</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="rounded-2xl rounded-tl-sm bg-[#E8F5E3] px-4 py-2 text-[#3D7A20] transition-transform hover:scale-105">
                      <p className="text-sm flex items-center gap-1">
                        <Check className="h-3 w-3" />
                        Oke, dicatat! Stok tahu +30 pcs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <AnimatedSection>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#1A2E1A] font-heading">6 Pilar Bisnis dalam Genggaman</h2>
              <p className="mx-auto max-w-2xl text-[#6B7C5C]">
                Semua yang Anda butuhkan untuk mengelola bisnis — keuangan, stok, marketing,
                pajak, karyawan, dan pelanggan — dalam satu platform.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 100}>
                <Card className="rounded-2xl border-[#E8E4D9] bg-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5ECD7] transition-transform group-hover:scale-110">
                      <feature.icon className="h-6 w-6 text-[#2D5016]" />
                    </div>
                    <CardTitle className="mb-2 text-lg font-semibold text-[#1A2E1A] font-heading">
                      {feature.title}
                    </CardTitle>
                    <p className="text-sm text-[#6B7C5C]">{feature.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#F5ECD7] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <AnimatedSection>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#1A2E1A] font-heading">Cara Kerja WAIB</h2>
              <p className="mx-auto max-w-2xl text-[#6B7C5C]">
                Tiga langkah mudah untuk mengelola bisnis Anda
              </p>
            </div>
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { num: "1", title: "Hubungkan WhatsApp", desc: "Scan QR atau masukkan nomor WhatsApp bisnis Anda" },
              { num: "2", title: "Kelola dari Dashboard", desc: "Atur transaksi, stok, karyawan, dan lainnya lewat dashboard" },
              { num: "3", title: "Bisnis Terkelola", desc: "Dapat notifikasi dan laporan otomatis via WhatsApp" },
            ].map((item, index) => (
              <AnimatedSection key={item.num} delay={index * 150}>
                <div className="text-center group">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#2D5016] text-white transition-transform group-hover:scale-110">
                    <span className="text-2xl font-bold">{item.num}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-[#1A2E1A] font-heading">{item.title}</h3>
                  <p className="text-[#6B7C5C]">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <AnimatedSection>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#1A2E1A] font-heading">Pilih Paket yang Tepat</h2>
              <p className="mx-auto max-w-2xl text-[#6B7C5C]">
                Mulai gratis, upgrade kapan saja sesuai kebutuhan bisnis Anda
              </p>
            </div>
          </AnimatedSection>
          <div className="grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <AnimatedSection key={plan.name} delay={index * 100}>
                <Card
                  className={`rounded-2xl border-[#E8E4D9] bg-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${
                    plan.popular ? "ring-2 ring-[#D4A843]" : ""
                  }`}
                >
                  <CardContent className="p-6">
                    {plan.popular && (
                      <div className="mb-4 inline-block rounded-full bg-[#D4A843] px-3 py-1 text-xs font-medium text-white">
                        Populer
                      </div>
                    )}
                    <h3 className="mb-2 text-xl font-semibold text-[#1A2E1A] font-heading">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-[#2D5016]">{plan.price}</span>
                      {plan.period && (
                        <span className="text-sm text-[#6B7C5C]">/{plan.period}</span>
                      )}
                    </div>
                    <p className="mb-4 text-sm text-[#6B7C5C]">{plan.description}</p>
                    <ul className="mb-6 space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-[#1A2E1A]">
                          <Check className="h-4 w-4 text-[#3D7A20]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full rounded-xl transition-all hover:scale-105 ${
                        plan.popular
                          ? "bg-[#2D5016] text-white hover:bg-[#3D6B20]"
                          : "bg-[#F5ECD7] text-[#1A2E1A] hover:bg-[#E8E4D9]"
                      }`}
                    >
                      {plan.name === "Business" ? "Hubungi Kami" : "Mulai Sekarang"}
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#2D5016] to-[#3D7A20] py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <AnimatedSection>
            <h2 className="mb-4 text-3xl font-bold text-white font-heading">
              Siap kelola bisnis dengan lebih mudah?
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <Button className="h-12 px-8 bg-white text-[#2D5016] hover:bg-[#F5ECD7] rounded-xl font-medium gap-2 transition-all hover:scale-105">
              Mulai Sekarang
              <ArrowRight className="h-4 w-4" />
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8E4D9] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5016]">
                  <span className="text-lg font-bold text-white">W</span>
                </div>
                <span className="text-xl font-semibold text-[#1A2E1A] font-heading">WAIB</span>
              </div>
              <p className="text-sm text-[#6B7C5C]">
                Bisnis lancar, owner bebas. AI-powered business assistant untuk UMKM Indonesia.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-[#1A2E1A]">Fitur</h4>
              <ul className="space-y-2 text-sm text-[#6B7C5C]">
                <li>Keuangan</li>
                <li>Persediaan</li>
                <li>Pemasaran</li>
                <li>Kepatuhan</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-[#1A2E1A]">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-[#6B7C5C]">
                <li>Tentang Kami</li>
                <li>Blog</li>
                <li>Karir</li>
                <li>Kontak</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-[#1A2E1A]">Legal</h4>
              <ul className="space-y-2 text-sm text-[#6B7C5C]">
                <li>Kebijakan Privasi</li>
                <li>Syarat & Ketentuan</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-[#E8E4D9] pt-8 text-center text-sm text-[#6B7C5C]">
            © 2026 WAIB. Semua hak dilindungi.
          </div>
        </div>
      </footer>
    </div>
  );
}