import React from "react";
import { Check, ShieldCheck, Sparkles, Scale, HeartHandshake } from "lucide-react";

interface SaaSPricingProps {
  onSelectTier?: (tier: string) => void;
  selectedTier?: string;
}

export default function SaaSPricing({ onSelectTier, selectedTier }: SaaSPricingProps) {
  const tiers = [
    {
      id: "b2c",
      name: "Client Portal Pay-per-Use",
      subtitle: "Untuk Pelaku Usaha / Perorangan",
      priceBefore: "Gratis Analisis Awal",
      price: "Rp 50.000 - Rp 150.000",
      period: "per-unduh dokumen",
      badge: "B2C Mandiri",
      description: "Solusi cepat tanpa biaya awal tinggi. Selesaikan draf perjanjian secara instan dibantu panduan cerdas AI hukum.",
      features: [
        "Akses AI Case Screening & Analisis Pasal gratis",
        "Pemeriksaan skor risiko sengketa (<60% mandiri)",
        "Draf legal generator interaktif gratis pembuka 30%",
        "Akses bayar instan via e-wallet untuk unduh utuh (.docx)",
        "Sesuai regulasi hukum positif Indonesia terkini"
      ],
      icon: HeartHandshake,
      ctaText: "Mulai Screening Kasus",
      popular: false,
    },
    {
      id: "pro",
      name: "Lawyer Pro SaaS",
      subtitle: "Untuk Advokat Mandiri & Firma Muda",
      priceBefore: "Rp 699.000",
      price: "Rp 499.000",
      period: "per bulan",
      badge: "Paling Populer",
      description: "Tingkatkan produktivitas penanganan perkara dengan asisten litigasi digital khusus dan klaim klien premium.",
      features: [
        "Akses AI Document Scan (Maks 20 berkas/bln)",
        "Akses Smart Lead Real-time (Maks 5 klaim/bln)",
        "Generasi draf gugatan, replik, & eksepsi litigasi",
        "Pencari putusan Yurisprudensi Hukum MA",
        "Enskripsi data AES-256 mematuhi perlindungan UU PDP"
      ],
      icon: Sparkles,
      ctaText: "Langganan Pro Tier",
      popular: true,
    },
    {
      id: "elite",
      name: "Lawyer Elite SaaS",
      subtitle: "Untuk Firma Hukum Menengah-Besar",
      priceBefore: "Rp 1.999.000",
      price: "Rp 1.499.000",
      period: "per bulan",
      badge: "Kekuatan Tanpa Batas",
      description: "Amunisi perang ('War Engine') lengkap bagi tim firma yang menangani transaksi besar & litigasi bergengsi dikoordinasi bersama.",
      features: [
        "Asisten Litigasi (Gemini Pro) - Tanpa Batas berkas",
        "Prioritas Klaim Smart Lead utama (Maks 20 klaim/bln)",
        "Multi-akun kolaborasi advokat rekanan (Maks 5 User)",
        "Proteksi enkripsi mutlak corporate-grade",
        "Laporan analitik tingkat menang-kalah kasus di Pengadilan"
      ],
      icon: Scale,
      ctaText: "Langganan Elite Tier",
      popular: false,
    }
  ];

  return (
    <div className="space-y-10" id="saas-pricing-section">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a880]/10 border border-[#c5a880]/20 text-xs font-mono text-[#c5a880]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>TRANSPARAN • ADIL • AMAN SENSITIF</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-tight">
          Matriks Monetisasi & Skema <span className="text-[#c5a880] italic font-semibold">Prestige Pricing</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#8e93a0] leading-relaxed">
          Dirancang untuk memberikan nilai ekonomis bagi klien umum serta daya gempur litigasi tak terbatas dengan pasokan klien berkulifikasi bagi para advokat profesional.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {tiers.map((t) => {
          const IconComp = t.icon;
          const isSelected = selectedTier === t.id;
          return (
            <div
              key={t.id}
              id={`pricing-card-${t.id}`}
              className={`relative overflow-hidden rounded-xl border p-6 flex flex-col justify-between transition-all duration-300 ${
                t.popular 
                  ? "bg-[#181a21] border-[#c5a880]/50 shadow-2xl shadow-[#c5a880]/5" 
                  : "bg-[#0f1115] border-white/5 hover:border-white/10"
              } ${isSelected ? "ring-2 ring-[#c5a880]/80 border-transparent" : ""}`}
            >
              {t.popular && (
                <div className="absolute top-0 right-0 bg-[#c5a880] text-[#121622] text-[10px] uppercase font-mono font-bold tracking-widest px-3.5 py-1 rounded-bl-lg">
                  {t.badge}
                </div>
              )}
              {!t.popular && (
                <div className="absolute top-3 right-3 text-[10px] uppercase font-mono font-semibold tracking-wider text-[#8e93a0] bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  {t.badge}
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className="p-2 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                    <IconComp className="w-5 h-5 text-[#c5a880]" />
                  </div>
                  <h4 className="font-serif text-lg text-white font-medium">{t.name}</h4>
                  <p className="text-xs text-[#8e93a0]">{t.subtitle}</p>
                </div>

                {/* Price tag */}
                <div className="py-4 border-y border-white/5">
                  <div className="text-xs line-through text-[#8e93a0]/70 font-mono mb-1">{t.priceBefore}</div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#c5a880]">
                      {t.price}
                    </span>
                    <span className="text-xs text-[#8e93a0]">/{t.period}</span>
                  </div>
                </div>

                <p className="text-xs text-[#8e93a0] leading-relaxed min-h-[48px]">{t.description}</p>

                {/* Features list */}
                <ul className="space-y-2.5 my-6 p-0 list-none">
                  {t.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#fbfaf7]/90 leading-normal">
                      <Check className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectTier?.(t.id)}
                id={`pricing-action-${t.id}`}
                className={`w-full py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#c5a880]/30 cursor-pointer ${
                  t.popular
                    ? "bg-[#c5a880] text-[#121622] hover:bg-[#b0936f]"
                    : "bg-white/5 text-[#fbfaf7] border border-white/10 hover:bg-white/10"
                }`}
              >
                {ctaTextOf(t.id, isSelected, t.ctaText)}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ctaTextOf(id: string, isSelected: boolean, defaultText: string) {
  if (isSelected) {
    return `Aktif: ${id === 'b2c' ? "Client Mode" : "SaaS Mode Active"}`;
  }
  return defaultText;
}
