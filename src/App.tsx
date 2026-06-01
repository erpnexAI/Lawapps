import React, { useState } from "react";
import { 
  Scale, ShieldCheck, Layers, Landmark, Users, Cpu, 
  BookOpen, HeartHandshake, Sparkles, Award, Compass, ArrowRight,
  TrendingUp, Fingerprint, RefreshCw
} from "lucide-react";
import ClientPortal from "./components/ClientPortal";
import LawyerPortal from "./components/LawyerPortal";
import SaaSPricing from "./components/SaaSPricing";
import SleekNotification, { ToastMessage } from "./components/SleekNotification";
import { HotLead } from "./types";

export default function App() {
  // Global view state for portal routing
  const [activePortal, setActivePortal] = useState<"client" | "lawyer" | "pricing">("client");

  // Premium Custom Toast Notifications State and Handlers
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: "success" | "warning" | "error" | "info" = "info", title?: string) => {
    const newToast: ToastMessage = {
      id: "toast-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      message,
      type,
      title
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const handleRemoveToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Shared Firestore Real-time Leads Pool representation
  const [hotLeads, setHotLeads] = useState<HotLead[]>([
    {
      id: "lead_init_09a",
      chronology: "Saya dituduh melakukan perusakan mesin produksi cetak di gudang konveksi oleh pemilik utama PT Maju Bersama, lalu pihak manajemen menahan dokumen asli ijazah S1 saya serta menuntut ganti kerugian sepihak senilai Rp 120.000.000 tanpa bukti rujukan audit kelalaian formal.",
      riskScore: 78,
      category: "Perdata Umum & PMH",
      lawyerSpecialist: "Advokat Litigasi Sengketa Komersial",
      createdAt: "09:12, 1 Juni 2026",
      clientName: "Bagus Setiawan",
      clientEmail: "bagus.s@gmail.com",
      clientPhone: "+62 812-9831-2913",
      isClaimed: false
    },
    {
      id: "lead_init_15k",
      chronology: "Saya bekerja di bidang manufaktur ekspor semen di Jakarta Utara selama 7 tahun dengan status kontrak tidak pernah diperpanjang resmi (PHK Bipartit mandiri). Pada tanggal 18 Mei kemarin, pabrik ditutup mendadak karena klaim insolvensi sepihak, namun jajaran direksi malah mendirikan entitas baru dan menolak membayarkan sisa pesangon normatif sesuai peraturan Cipta Kerja.",
      riskScore: 84,
      category: "Ketenagakerjaan & PHK",
      lawyerSpecialist: "Spesialis Hukum Perselisihan Hubungan Industrial",
      createdAt: "10:45, 1 Juni 2026",
      clientName: "Rina Wijaya",
      clientEmail: "rina.w@outlook.co.id",
      clientPhone: "+62 856-1122-8739",
      isClaimed: false
    }
  ]);

  // Method to receive new leads from B2C ClientPortal
  const handleAddNewLead = (newLead: HotLead) => {
    setHotLeads((prev) => [newLead, ...prev]);
  };

  // Method for B2B LawyerPortal to claim leads using quota
  const handleClaimLead = (leadId: string, lawyerName: string) => {
    setHotLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === leadId
          ? { ...lead, isClaimed: true, claimedBy: lawyerName }
          : lead
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#111317] text-[#fbfaf7] selection:bg-[#c5a880]/30 selection:text-white pb-24 font-sans antialiased relative">
      {/* Super Admin Top Banner */}
      <div className="bg-[#c5a880] text-[#111317] py-1.5 px-4 text-center font-mono text-[9px] sm:text-[10px] tracking-widest font-bold flex justify-center items-center gap-2 z-50 relative shadow-md">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>SUPER ADMIN ACCESS ACTIVE • LOGGED IN AS ARIF (ERPNEXAPPS@GMAIL.COM)</span>
      </div>

      {/* Decorative Brand Ambient Effects */}
      <div className="absolute inset-0 bg-[#c5a880]/[0.01] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-to-b from-[#c5a880]/[0.04] to-transparent pointer-events-none" />

      {/* Corporate Header Section */}
      <header className="border-b border-[#c5a880]/15 bg-[#0f1115]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center gap-4">
          
          {/* Logo Brand Deck */}
          <div className="flex items-center gap-3">
            <div className="p-2 w-10 h-10 rounded-lg bg-[#c5a880]/10 border border-[#c5a880]/30 flex items-center justify-center animate-pulse">
              <Scale className="w-5 h-5 text-[#c5a880]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-sm tracking-widest text-[#fbfaf7]">LEXIMIND ENGINE</span>
                <span className="px-1.5 py-0.5 rounded bg-[#c5a880] text-[#121622] text-[7.5px] font-mono font-bold uppercase tracking-wider">AI</span>
              </div>
              <span className="block text-[8.5px] text-[#8e93a0] tracking-widest font-mono">HUKUM POSITIF INDONESIA • RAG PLATFORM</span>
            </div>
          </div>

          {/* Quick status feed */}
          <div className="hidden lg:flex items-center gap-6 text-xs text-[#8e93a0] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
              <span>SINKRONISASI FIRESTORE AKTIF</span>
            </div>
            <div className="flex items-center gap-1.5 border-l border-white/15 pl-6">
              <TrendingUp className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>{hotLeads.length} KASUS DALAM POOL</span>
            </div>
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
        {/* Editorial Title Block */}
        <section className="text-center md:text-left border-b border-[#c5a880]/10 pb-8 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 uppercase-none">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#c5a880]">
              <Compass className="w-3.5 h-3.5" />
              <span>DUAL-PORTAL LEGAL SAAS ECOSYSTEM</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4.5xl font-light tracking-tight text-white leading-tight">
              Sistem Advokasi <span className="text-[#c5a880] italic font-semibold">Litigasi</span> Digital<span className="text-[#c5a880]">.</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#8e93a0] leading-relaxed lowercase-none">
              Inovasi platform hukum yang menjembatani pencarian keadilan mandiri oleh Calon Klien (B2C) dengan amunisi perang ('War Engine') lengkap bagi Advokat Litigasi Profesional (B2B SaaS).
            </p>
          </div>

          {/* Elite Credential Seal */}
          <div className="flex items-center gap-3 bg-[#181a1f] border border-[#c5a880]/15 px-4 py-2.5 rounded-lg select-none">
            <Award className="w-5 h-5 text-[#c5a880] shrink-0" />
            <div className="text-left">
              <span className="block font-mono text-[8px] text-[#8e93a0] tracking-widest uppercase">REGULATOR COMPLIANCE</span>
              <span className="font-serif italic text-xs text-[#fbfaf7] font-semibold">MA RI & UU PERLINDUNGAN PDP</span>
            </div>
          </div>
        </section>

        {/* Global Multi-Portal Switcher Tab Bar */}
        <div className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4 bg-[#0d0e11] border border-[#c5a880]/15 p-2 rounded-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <button
              onClick={() => setActivePortal("client")}
              id="switch-portal-client"
              className={`px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all text-center focus:outline-none focus:ring-1 focus:ring-[#c5a880]/30 cursor-pointer ${
                activePortal === "client"
                  ? "bg-[#c5a880]/15 text-white border border-[#c5a880]/35 shadow-md"
                  : "text-[#8e93a0] hover:text-[#fbfaf7] hover:bg-[#14161d]"
              }`}
            >
              <HeartHandshake className="w-4 h-4 text-[#c5a880]" />
              01 • Portal Calon Klien (Bac / B2C)
            </button>

            <button
              onClick={() => setActivePortal("lawyer")}
              id="switch-portal-lawyer"
              className={`px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all text-center focus:outline-none focus:ring-1 focus:ring-[#c5a880]/30 cursor-pointer ${
                activePortal === "lawyer"
                  ? "bg-[#c5a880]/15 text-white border border-[#c5a880]/35 shadow-md"
                  : "text-[#8e93a0] hover:text-[#fbfaf7] hover:bg-[#14161d]"
              }`}
            >
              <Users className="w-4 h-4 text-[#c5a880]" />
              02 • Portal Advokat (SaaS / B2B)
            </button>

            <button
              onClick={() => setActivePortal("pricing")}
              id="switch-portal-pricing"
              className={`px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all text-center focus:outline-none focus:ring-1 focus:ring-[#c5a880]/30 cursor-pointer ${
                activePortal === "pricing"
                  ? "bg-[#c5a880]/15 text-white border border-[#c5a880]/35 shadow-md"
                  : "text-[#8e93a0] hover:text-[#fbfaf7] hover:bg-[#14161d]"
              }`}
            >
              <Layers className="w-4 h-4 text-[#c5a880]" />
              03 • Matriks Monetisasi SaaS
            </button>
          </div>

          <span className="hidden md:inline-block font-mono text-[9px] text-[#c5a880]/70 uppercase tracking-[0.25em] pr-4 select-none">
            VERSION 3.5-FLASH COMPLIANT
          </span>
        </div>

        {/* Dynamic Display workspace */}
        <section className="min-h-[500px]">
          {activePortal === "client" && (
            <div className="animate-fadeIn">
              <ClientPortal onNewLeadCreated={handleAddNewLead} onShowToast={showToast} />
            </div>
          )}

          {activePortal === "lawyer" && (
            <div className="animate-fadeIn">
              <LawyerPortal hotLeads={hotLeads} onClaimLead={handleClaimLead} onShowToast={showToast} />
            </div>
          )}

          {activePortal === "pricing" && (
            <div className="animate-fadeIn">
              <SaaSPricing onSelectTier={(tier) => setActivePortal(tier === 'b2c' ? 'client' : 'lawyer')} />
            </div>
          )}
        </section>

        {/* Editorial Footer Grid with luxury specs */}
        <footer className="mt-24 border-t border-[#c5a880]/10 pt-10 text-center md:text-left grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-[#8e93a0]">
          <div className="lg:col-span-5 space-y-3.5 text-left">
            <h4 className="font-serif text-[#fbfaf7] font-medium text-lg tracking-tight">
              Integritas & Otentisitas Berkas Litigasi<span className="text-[#c5a880]">.</span>
            </h4>
            <p className="text-xs leading-relaxed">
              Seluruh rekayasa arsitektural di platform LexiMind dilindungi oleh enkripsi kunci AES-256 mematuhi rujukan standar Lembaga Pengkajian Hukum Indonesia. Data paramater yang dimasukkan oleh Klien mutlak dilindungi untuk pencegahan terjadinya kebocoran persidangan.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-7 space-y-3.5 text-left font-sans">
            <h5 className="font-mono text-xs text-[#c5a880] tracking-widest uppercase">
              Rekomendasi Hukum Positif
            </h5>
            <ul className="text-xs space-y-2.5 list-none p-0">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c5a880] rounded-full shrink-0" />
                <span className="hover:text-white transition-all">Kesesuaian UU Ketenagakerjaan No.13/2003</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c5a880] rounded-full shrink-0" />
                <span className="hover:text-white transition-all">Kompatibilitas UU No. 27/2022 Perlindungan PDP</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c5a880] rounded-full shrink-0" />
                <span className="hover:text-white transition-all">Pencocokan Yurisprudensi MA Terbuka</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 text-left space-y-2">
            <h5 className="font-mono text-[9px] text-[#c5a880] tracking-widest uppercase select-none">
              METADATA TRACE
            </h5>
            <span className="font-mono text-[9px] block">
              DAERAH: JAKARTA INDONESIA
            </span>
            <span className="font-mono text-[9px] block text-emerald-400">
              SINKRONISASI FIRESTORE: AKTIF
            </span>
            <span className="font-mono text-[9px] block text-[#c5a880]">
              CORE PORT BIND: 3000
            </span>
          </div>
        </footer>

      </main>
      <SleekNotification toasts={toasts} onRemove={handleRemoveToast} />
    </div>
  );
}
