import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check, Star, Zap, MessageCircle, Wallet, Package, Users } from "lucide-react";

const features = [
  { icon: Wallet, title: "Keuangan", desc: "Catat transaksi dengan mudah" },
  { icon: Package, title: "Persediaan", desc: "Kelola stok barang" },
  { icon: Users, title: "SDM", desc: "Kelola karyawan" },
];

const testimonials = [
  { name: "Ibu Sari", business: "Warung Kopi", quote: "Dulu bingung harus catat di mana, sekarang tinggal chat WAIB!" },
  { name: "Pak Budi", business: "Toko Bangunan", quote: "Peringatan stok sangat membantu." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <nav className="sticky top-0 z-50 border-b border-[#E8E4D9] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5016]"><span className="text-lg font-bold text-white">W</span></div><span className="text-xl font-semibold text-[#1A2E1A]">WAIB</span></div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-[#1A2E1A]">Masuk</Button>
            <Button className="bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl">Mulai Gratis</Button>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5ECD7]/50 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#F5ECD7] px-4 py-2"><Zap className="h-4 w-4 text-[#D4A843]" /><span className="text-sm font-medium text-[#1A2E1A]">AI-powered business assistant</span></div>
          <h1 className="mb-6 text-4xl font-bold text-[#1A2E1A] lg:text-6xl">Bisnis lancar,<br /><span className="text-[#2D5016]">owner bebas</span></h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-[#6B7C5C]">Kelola bisnis Anda langsung dari WhatsApp. Catat transaksi, cek stok, dapat laporan — semua tanpa harus buka laptop.</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button className="h-12 px-8 bg-[#2D5016] text-white hover:bg-[#3D6B20] rounded-xl font-medium gap-2">Mulai Gratis 14 Hari <ArrowRight className="h-4 w-4" /></Button>
            <Button variant="outline" className="h-12 px-8 border-[#E8E4D9] rounded-xl font-medium">Lihat Demo</Button>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E8E4D9] bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-8 px-4">
          <div className="text-center"><p className="text-3xl font-bold text-[#2D5016]">10rb+</p><p className="text-sm text-[#6B7C5C]">Pemilik Bisnis</p></div>
          <div className="text-center"><p className="text-3xl font-bold text-[#2D5016]">98%</p><p className="text-sm text-[#6B7C5C]">Akurasi</p></div>
          <div className="text-center"><p className="text-3xl font-bold text-[#2D5016]">2 Jam</p><p className="text-sm text-[#6B7C5C]">Hemat Waktu/Hari</p></div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center"><h2 className="mb-4 text-3xl font-bold text-[#1A2E1A]">6 Pilar Bisnis dalam Genggaman</h2><p className="mx-auto max-w-2xl text-[#6B7C5C]">Semua yang Anda butuhkan untuk mengelola bisnis</p></div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (<Card key={f.title} className="rounded-2xl border-[#E8E4D9]"><CardContent className="p-6"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5ECD7]"><f.icon className="h-6 w-6 text-[#2D5016]" /></div><h3 className="mb-2 text-lg font-semibold text-[#1A2E1A]">{f.title}</h3><p className="text-sm text-[#6B7C5C]">{f.desc}</p></CardContent></Card>))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5ECD7] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center"><h2 className="mb-4 text-3xl font-bold text-[#1A2E1A]">Kata Mereka</h2></div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (<Card key={t.name} className="rounded-2xl border-[#E8E4D9]"><CardContent className="p-6"><div className="mb-4 flex gap-1">{[...Array(5)].map((_, i) => (<Star key={i} className="h-4 w-4 fill-[#D4A843] text-[#D4A843]" />))}</div><p className="mb-4 text-[#1A2E1A]">"{t.quote}"</p><div><p className="font-semibold text-[#1A2E1A]">{t.name}</p><p className="text-sm text-[#6B7C5C]">{t.business}</p></div></CardContent></Card>))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#2D5016] to-[#3D7A20] py-16">
        <div className="mx-auto max-w-7xl px-4 text-center"><h2 className="mb-4 text-3xl font-bold text-white">Siap kelola bisnis dengan lebih mudah?</h2><p className="mb-8 text-white/80">Mulai gratis 14 hari — tanpa kartu kredit</p><Button className="h-12 px-8 bg-white text-[#2D5016] hover:bg-[#F5ECD7] rounded-xl font-medium gap-2">Mulai Sekarang <ArrowRight className="h-4 w-4" /></Button></div>
      </section>

      <footer className="border-t border-[#E8E4D9] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-[#6B7C5C]">© 2026 WAIB. Semua hak dilindungi.</div>
      </footer>
    </div>
  );
}
