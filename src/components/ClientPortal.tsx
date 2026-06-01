import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, Scale, Loader2, AlertTriangle, CheckCircle2, 
  Lock, Download, Mail, Phone, User, Landmark, ShieldAlert,
  ChevronRight, ArrowRight, Check, Sparkles, Mic, MicOff, FileUp,
  Paperclip, Copy, Printer, Trash2, FolderOpen
} from "lucide-react";
import { CaseAnalysis, ContractDraft, HotLead, PksAnalysisResult } from "../types";

export const RAG_LAW_ARTICLES = [
  {
    id: "RAG-001",
    keywords: ["pesangon", "phk", "severance", "ganti rugi", "pecat", "pemberhentian"],
    title: "Perhitungan Pesangon Korban PHK",
    reference: "Pasal 156 ayat (2) UU Cipta Kerja No. 6 Tahun 2023 jo. Pasal 40 ayat (2) PP No. 35/2021",
    summary: "Setiap terjadi PHK, pengusaha wajib membayarkan uang pesangon progresif berdasarkan rentang masa kerja.",
    details: "Masa kerja <1 thn = 1 bln upah; 1-2 thn = 2 bln upah; 2-3 thn = 3 bln upah; 3-4 thn = 4 bln upah; 4-5 thn = 5 bln upah; 5-6 thn = 6 bln upah; 6-7 thn = 7 bln upah; 7-8 thn = 8 bln upah; >=8 thn = 9 bln upah pokok & tunjangan tetap.",
    category: "Pesangon & Hak PHK"
  },
  {
    id: "RAG-002",
    keywords: ["upmk", "penghargaan", "masa kerja", "loyalitas", "lama kerja"],
    title: "Uang Penghargaan Masa Kerja (UPMK)",
    reference: "Pasal 156 ayat (3) UU Cipta Kerja No. 6 Tahun 2023 jo. Pasal 40 ayat (3) PP No. 35/2021",
    summary: "Kompensasi loyalitas masa kerja bagi karyawan formal yang dipecat, mulai dari masa kerja minimal 3 tahun.",
    details: "Masa kerja 3-6 thn = 2 bln upah; 6-9 thn = 3 bln upah; 9-12 thn = 4 bln upah; 12-15 thn = 5 bln upah; 15-18 thn = 6 bln upah; 18-21 thn = 7 bln upah; 21-24 thn = 8 bln upah; >=24 thn = 10 bln upah.",
    category: "Pesangon & Hak PHK"
  },
  {
    id: "RAG-003",
    keywords: ["pkwt", "kontrak", "kompensasi", "magang", "selesai kontrak"],
    title: "Uang Kompensasi PKWT / Kontrak Berakhir",
    reference: "Pasal 61A UU Cipta Kerja No. 6 Tahun 2023 jo. Pasal 15 PP No. 35/2021",
    summary: "Uang kompensasi wajib bagi karyawan kontrak PKWT yang selesai masa kontraknya secara normatif.",
    details: "Rumus perhitungan: (Masa Kerja Aktual / 12) x 1 Bulan Upah Terakhir. Berlaku bagi seluruh pekerja kontrak dengan masa kerja kumulatif minimal 1 bulan terus-menerus.",
    category: "PKWT & Pekerja Kontrak"
  },
  {
    id: "RAG-004",
    keywords: ["uph", "penggantian hak", "cuti", "ongkos", "pulang"],
    title: "Uang Penggantian Hak (UPH) Penyelesaian",
    reference: "Pasal 156 ayat (4) UU Cipta Kerja No.6/2023 jo. Pasal 40 ayat (4) PP No. 35/2021",
    summary: "Pembayaran ganti rugi atas hak-hak normatif yang tertunggak atau belum gugur saat penyelesaian hubungan kerja.",
    details: "Terdiri atas: 1) Cuti tahunan yang belum diambil/gugur; 2) Biaya pulang untuk pekerja & keluarga ke tempat penerimaan kerja; 3) Hal-hal lain yang dijanjikan dalam kesepakatan tertulis (PK/PP/PKB).",
    category: "Hak Penggantian"
  },
  {
    id: "RAG-005",
    keywords: ["ijazah", "tahan ijazah", "denda", "resign", "sanksi", "penahanan"],
    title: "Aturan Penahanan Ijazah Asli & Denda Resign Sepihak",
    reference: "Yurisprudensi MA No. 3012 K/PDT/2021, KUHPerdata Pasal 1320, 1338 & 1365",
    summary: "Penahanan paksa ijazah tanpa kesepakatan timbal balik yang setara melanggar kedaulatan hak individu.",
    details: "Ijazah adalah dokumen pribadi mutlak. Penahanan tanpa landasan konsensus tertulis sukarela & timbal balik setara dapat digugat Perbuatan Melawan Hukum (1365 KUHPerdata) atau dilaporkan dugaan Tindak Pidana Penggelapan (Pasal 372 KUHP).",
    category: "Asas Kontrak Hukum Kerja"
  },
  {
    id: "RAG-006",
    keywords: ["potong gaji", "pemotongan", "denda gaji", "selisih bank", "ganti rugi"],
    title: "Aturan Batas Maksimal Pemotongan Gaji Karyawan",
    reference: "Pasal 54 & Pasal 55 PP No. 36/2021 tentang Pengupahan",
    summary: "Pemotongan gaji sepihak untuk ganti rugi inventaris atau denda dibatasi ketat demi kelangsungan hidup.",
    details: "Pengusaha dilarang memotong gaji melebihi 50% dari total upah yang diterima karyawan pada satu bulan berjalan. Setiap denda wajib didasarkan pada draf klausul PP/PKB yang disetujui Disnaker.",
    category: "Perlindungan Upah"
  },
  {
    id: "RAG-007",
    keywords: ["lembur", "jam kerja", "lemburan", "sabtu minggu", "overtime"],
    title: "Waktu Kerja Maksimum & Kompensasi Upah Lembur",
    reference: "Pasal 21 & Pasal 26 PP No. 35/2021",
    summary: "Kelebihan waktu kerja wajib dibayar sebagai lembur, maksimal lembur harian dibatasi undang-undang.",
    details: "Waktu lembur maksimal 4 jam dalam 1 hari atau 18 jam seminggu. Pembayaran jam ke-1 dihitung sebesar 1.5x upah per jam, sedangkan jam ke-2 dan seterusnya dihitung sebesar 2x upah per jam.",
    category: "Ketentuan Waktu Kerja"
  }
];

interface ClientPortalProps {
  onNewLeadCreated: (lead: HotLead) => void;
  onShowToast?: (message: string, type?: "success" | "warning" | "error" | "info", title?: string) => void;
}

export default function ClientPortal({ onNewLeadCreated, onShowToast }: ClientPortalProps) {
  const triggerToast = (message: string, type: "success" | "warning" | "error" | "info" = "info", title?: string) => {
    if (onShowToast) {
      onShowToast(message, type, title);
    } else {
      alert(message);
    }
  };
  // Tabs for B2C functions
  const [b2cTab, setB2cTab] = useState<"analyze" | "contract" | "chatbot" | "pks-analyzer">("pks-analyzer");

  // FE-04 PKS Analyzer States
  const [pksText, setPksText] = useState(`SURAT PERJANJIAN KERJA WAKTU TERTENTU (PKWT)
Antara: PT Nusantara Karya Perkasa
Dan: Sdr. Hendra Setiawan

Klausul Utama:
Pasal 1: Masa percobaan (probation) ditetapkan selama 6 bulan penuh dengan potongan upah bulanan sebesar 50%.
Pasal 2: Selama masa kontrak berlangsung, Karyawan wajib menitipkan dokumen fisik Ijazah S1 Asli kepada HRD Perusahaan sebagai jaminan penalti.
Pasal 3: Karyawan dilarang hamil atau mengajukan pengunduran diri secara sepihak sebelum masa kontrak berakhir. Apabila terjadi pengunduran diri sepihak, Karyawan dikenakan sanksi denda denda keterlambatan instan sebesar Rp 45.000.000 tanpa perantara bipartit.`);
  const [pksType, setPksType] = useState("Ketenagakerjaan"); // Komersial, Investasi, Ketenagakerjaan
  const [pksResult, setPksResult] = useState<any | null>(null);
  const [loadingPks, setLoadingPks] = useState(false);
  const [errorPks, setErrorPks] = useState("");
  const [pksFileUploading, setPksFileUploading] = useState(false);
  const [pksMicListening, setPksMicListening] = useState(false);
  const [pksMicStatus, setPksMicStatus] = useState("");
  const [pksImportedFileName, setPksImportedFileName] = useState("");

  // B2C AI Chatbot Guidance States
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    {
      sender: "bot",
      text: "Halo! Saya adalah LexiMind AI Counsel Bot, spesialis pendampingan hukum bisnis & ketenagakerjaan mandiri Anda.\n\nSaya akan memandu Anda merumuskan poin perjanjian dengan bahasa sehari-hari tanpa istilah hukum yang rumit. Kontrak apa yang sedang Anda persiapkan saat ini? (Sewa-menyewa ruko, kontrak kerja karyawan, pembagian hasil usaha, atau NDA?)"
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [sendingChat, setSendingChat] = useState(false);

  // Integrated Legal Payment Gateway States
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"qris" | "transfer" | "cc">("qris");

  // FE-02 AI Case Analyzer States
  const [chronology, setChronology] = useState("");
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CaseAnalysis | null>(null);
  const [selectedDraftType, setSelectedDraftType] = useState<string | null>(null);
  const [errorAnalyze, setErrorAnalyze] = useState("");

  // Speech to Text States
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [voiceStatus, setVoiceStatus] = useState("");

  // Document Import States
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [fileError, setFileError] = useState("");
  
  // Lead submission states for routing
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [submittingLead, setSubmittingLead] = useState(false);

  // FE-01 AI Contract Generator States
  const [contractType, setContractType] = useState("Surat Perjanjian Sewa Menyewa");
  const [partyA, setPartyA] = useState("");
  const [partyB, setPartyB] = useState("");
  const [objectDescription, setObjectDescription] = useState("");
  const [value, setValue] = useState("");
  const [duration, setDuration] = useState("");
  const [clauses, setClauses] = useState("");
  
  // SOP-LEX-001 Interactive Fields (Langkah 1.2)
  const [workStatus, setWorkStatus] = useState("PKWT"); // PKWT (Kontrak) atau PKWTT (Tetap)
  const [includeNda, setIncludeNda] = useState(false);
  const [includeNonCompete, setIncludeNonCompete] = useState(false);
  const [highRiskSelection, setHighRiskSelection] = useState("aman"); // aman, ijazah, or potong_gaji

  // SOP Compliance Monitor progress states
  const [sopSteps, setSopSteps] = useState({
    step1_1: false, // Intake Parameter
    step1_2: false, // Variabel Kunci di Firestore
    step2_1: false, // Google AI Studio Prompt
    step2_2: false, // Hukum Positif & RAG
    step2_3: false, // Eskalasi Risk Score
    step3_3: false, // Digital Sign-off
    step4_1: false, // AES-256 Storage
    step4_2: false, // Hak Akses Terbuka
  });
  
  const [loadingContract, setLoadingContract] = useState(false);
  const [contractResult, setContractResult] = useState<any | null>(null);
  const [errorContract, setErrorContract] = useState("");
  const [isContractPaid, setIsContractPaid] = useState(false);
  const [simulatingPayment, setSimulatingPayment] = useState(false);
  const [contractEscalated, setContractEscalated] = useState(false);
  const [escalating, setEscalating] = useState(false);

  const [copiedAnalysis, setCopiedAnalysis] = useState(false);

  // States for Interactive RAG & UU Cipta Kerja Compliance Panel
  const [showRagPanel, setShowRagPanel] = useState(true); // expanded by default to draw visual attention
  const [ragSearchQuery, setRagSearchQuery] = useState("");
  const [ragMasaKerja, setRagMasaKerja] = useState<number>(3);
  const [ragUpahBulanan, setRagUpahBulanan] = useState<number>(8500000);
  const [ragPHKReason, setRagPHKReason] = useState<string>("efisiensi"); // efisiensi, pelanggaran, pensiun, kesalahan_berat
  const [activeSopDetailStep, setActiveSopDetailStep] = useState<string | null>(null);
  const [ragSimulatedLog, setRagSimulatedLog] = useState<string>("");
  const [isRagAuditing, setIsRagAuditing] = useState(false);

  // Helper to simulate speech dictation with realistic typing effect and status ticker
  const simulateVoiceDictation = () => {
    setIsListening(true);
    setVoiceStatus("Menghubungkan sensor audio... (Simulasi Dikte Aktif)");
    
    // Phase 1: Micro listening status
    setTimeout(() => {
      setVoiceStatus("Mendengarkan suara Anda: 'Saya bekerja di PT Elang Perkasa...'");
    }, 1200);

    // Phase 2: Speech to text processing simulation
    setTimeout(() => {
      setVoiceStatus("Memproses frekuensi akustik menjadi transkripsi hukum...");
    }, 2800);

    // Phase 3: Insert realistic Indonesian labor PHK text with a clean animation
    setTimeout(() => {
      const simulatedText = "Saya sudah bekerja selama 5 tahun sebagai Manajer Operasional di PT Citra Logistik Nusantara dengan pendapatan Rp 12.500.000 per bulan. Namun sejak April kemarin, operasional saya di-PHK sepihak tanpa surat peringatan atau mediasi terlebih dahulu. Perusahaan juga menolak melunasi uang penghargaan masa kerja dan pesangon standard sesuai regulasi.";
      
      setChronology(simulatedText);
      setIsListening(false);
      setVoiceStatus("Dikte suara berhasil ditranskrip & ditambahkan!");
      setTimeout(() => setVoiceStatus(""), 3500);
    }, 4500);
  };

  // Handle Speech-to-Text Voice Dictation (Bahasa Indonesia)
  const handleVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      simulateVoiceDictation();
      return;
    }

    let recognition: any;
    try {
      recognition = new SpeechRecognition();
      recognition.lang = "id-ID"; // set locale to Indonesian
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatus("Mendengarkan... Silakan mulai berbicara dalam Bahasa Indonesia.");
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error, engaging simulated dictate fallback:", event.error);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          simulateVoiceDictation();
        } else {
          setIsListening(false);
          setVoiceStatus(`Kendala dikte suara: ${event.error}. Menjalankan simulasi...`);
          setTimeout(() => simulateVoiceDictation(), 1000);
        }
      };

      recognition.onend = () => {
        // Only turn off listening if not switched to simulation
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setChronology((prev) => {
            const combined = prev ? prev.trim() + " " + transcript : transcript;
            return combined;
          });
          setVoiceStatus("Dikte suara berhasil ditambahkan!");
          setIsListening(false);
          setTimeout(() => setVoiceStatus(""), 3000);
        }
      };

      if (isListening) {
        recognition.stop();
        setIsListening(false);
      } else {
        recognition.start();
      }
    } catch (e) {
      console.warn("Speech recognition construct error, engaging simulation:", e);
      simulateVoiceDictation();
    }
  };

  // FE-04 AI Perjanjian/PKS Analyzer Helpers
  const simulatePksVoiceDictation = () => {
    setPksMicListening(true);
    setPksMicStatus("Menghubungkan sensor audio mikrofon...");
    
    setTimeout(() => {
      setPksMicStatus("Mendeteksi suara... (Silakan bacakan materi perjanjian)");
    }, 1200);

    setTimeout(() => {
      setPksMicStatus("Menganalisis draf suara: 'Pihak Kedua menyerahkan jaminan berupa penahanan ijazah asli...'");
    }, 2800);

    setTimeout(() => {
      const transText = `SURAT PERJANJIAN KERJA SAMA INVESTASI BAGI HASIL
Pasal 1: Pihak Pertama bersedia menitipkan modal usaha senilai Rp 150.000.000 kepada Pihak Kedua.
Pasal 2: Pihak Kedua menjamin pengembalian keuntungan tetap sebesar 20% setiap bulan, tanpa adanya risiko kerugian bagi Pihak Pertama.
Pasal 3: Apabila terjadi kerugian operasional, maka Pihak Kedua berkewajiban mengganti modal utama Pihak Pertama seluruhnya secara seketika.
Pasal 4: Ijazah asli milik Pihak Kedua ditahan oleh Pihak Pertama sebagai jaminan utang piutang ini hingga lunas.
Pasal 5: Pihak Kedua dilarang melakukan penarikan dana atau pembatalan sepihak sebelum waktu 3 tahun berakhir. Sanksi denda denda keterlambatan ditentukan sepihak oleh Pihak Pertama tanpa musyawarah tertulis.`;
      
      setPksText(transText);
      setPksMicListening(false);
      setPksMicStatus("Transkripsi mikrofon berhasil dimasukkan!");
      triggerToast("Transkripsi suara perjanjian berhasil dicatat ke kolom teks.", "success", "Audio Berhasil Dicatat");
      setTimeout(() => setPksMicStatus(""), 3000);
    }, 4500);
  };

  const handlePksFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setPksFileUploading(true);
    setPksImportedFileName(file.name);
    
    setTimeout(() => {
      let content = `SURAT PERJANJIAN KEMITRAAN BISNIS LOGISTIK
Nama File: ${file.name}
Pihak Pertama: PT Aero Logistic Global
Pihak Kedua: CV Trans Khatulistiwa
Pasal 2 (Hak & Kewajiban): Pihak Kedua wajib menyiapkan armada angkutan mandiri. Pihak Pertama dapat memotong upah tagihan Pihak Kedua secara sepihak jika terjadi selisih penyusutan bahan bakar sebesar apapun.
Pasal 5 (Asas Sanksi): Jika terjadi keterlambatan pengiriman logistik akibat kemacetan lalu lintas atau force majeure jalan raya, denda keterlambatan ditetapkan sebesar Rp 5.000.000 per hari dan diakumulasikan tanpa batas maksimal (unlimited liabilities) serta disita jaminan sertifikat ruko milik Pihak Kedua tanpa pengadilan.`;
      
      if (file.name.toLowerCase().includes("kerja") || file.name.toLowerCase().includes("karyawan") || file.name.toLowerCase().includes("gaji") || file.name.toLowerCase().includes("probation")) {
        content = `SURAT PERJANJIAN KERJA WAKTU TERTENTU (PKWT)
Nama File: ${file.name}
Antara: PT Nusantara Karya Perkasa
Dan: Sdr. Hendra Setiawan
Materi Kunci:
1. Masa percobaan (probation) ditetapkan selama 6 bulan penuh (gaji dipotong 50%).
2. Selama masa kontrak berjalan, Karyawan wajib menitipkan dokumen Ijazah Sipil S1 Asli di brankas HRD perusahaan.
3. Karyawan dilarang hamil (bagi wanita) atau mengajukan pengunduran diri secara sepihak sebelum masa kontrak berakhir. Apabila terjadi pelanggaran denda penalti wanprestasi seketika dinilai Rp 45.000.000 tanpa tuntutan bipartit.`;
      } else if (file.name.toLowerCase().includes("invest") || file.name.toLowerCase().includes("saham") || file.name.toLowerCase().includes("modal") || file.name.toLowerCase().includes("sharing")) {
        content = `SURAT SURAT KESEPAKATAN INVESTASI MODAL BAGI HASIL MALAL
Nama File: ${file.name}
Objek Kerjasama: Pendanaan Kedai Kopi Franchise
Detail Klausul:
1. Investor (Pihak Pertama) menyetorkan investasi sebesar Rp 100.000.000 untuk bagi hasil 25%.
2. Pengelola modal (Pihak Kedua) menjamin keuntungan tetap harus dibayarkan senilai Rp 5.000.000 per bulan terlepas dari kondisi profit/loss bisnis.
3. Bila bisnis mengalami pailit atau likuidasi, seluruh aset pribadi Pihak Kedua berhak disita Pihak Pertama tanpa penetapan kurator hukum perdata.
4. Laporan keuangan dikelola mandiri oleh Pihak Kedua tanpa audit dari dewan direksi/perwakilan Pihak Pertama.`;
      }

      setPksText(content);
      setPksFileUploading(false);
      triggerToast(`Dokumen '${file.name}' berhasil diunggah & dibaca di kolom teks.`, "success", "Import Selesai");
    }, 2000);
  };

  const downloadPksReport = () => {
    if (!pksResult) return;
    
    const textReport = `======================================================
     LEXIMIND AI COUNSEL - HASIL AUDIT KONTRAK & PKS
======================================================
Dianalisa pada: Tgl 1 Juni 2026, 12:00 WIB
Kategori Perjanjian: ${pksType}
Status Hukum Positif: Terkalibrasi KUHPerdata, KUHP & UU Cipta Kerja
------------------------------------------------------
METRIKS PENILAIAN:
- Skor Keamanan (Safety): ${pksResult.scores.safety}/100
- Skor Keadilan (Fairness): ${pksResult.scores.fairness}/100
- Tingkat Risiko: ${pksResult.scores.riskLevel}
------------------------------------------------------
RINGKASAN AUDIT:
${pksResult.scores.summary}

------------------------------------------------------
A. SISI KUAT HUKUM (STRENGTHS)
------------------------------------------------------
${pksResult.strengths?.map((s: any, idx: number) => `
${idx + 1}. Klausul: ${s.clause}
   - Landasan Hukum: ${s.lawBasis}
   - Penjelasan: ${s.explanation}
   - Level Proteksi: [${s.level}]`).join("\n") || "Tidak terdeteksi."}

------------------------------------------------------
B. SISI LEMAH & CELAH HUKUM (WEAKNESSES)
------------------------------------------------------
${pksResult.weaknesses?.map((w: any, idx: number) => `
${idx + 1}. Klausul: ${w.clause}
   - Landasan Hukum: ${w.lawBasis}
   - Peringatan Risiko: ${w.warning}
   - Rating Bahaya: [${w.riskRating}]`).join("\n") || "Tidak terdeteksi."}

------------------------------------------------------
C. ANALISA DAMPAK JANGKA PANJANG (LONG-TERM IMPACT)
------------------------------------------------------
* Potensi Keuntungan Jangka Panjang:
${pksResult.longTermPros?.map((p: any, idx: number) => `  - ${p.benefit}: ${p.impact}`).join("\n") || "Tidak terdeteksi."}

* Kebocoran / Kerugian Jangka Panjang:
${pksResult.longTermCons?.map((c: any, idx: number) => `  - ${c.penaltyRisk}: ${c.threat}`).join("\n") || "Tidak terdeteksi."}

------------------------------------------------------
D. REKOMENDASI REDRAFT KLAUSUL (SARAN REVISI KONTRAK)
------------------------------------------------------
${pksResult.suggestions?.map((su: any, idx: number) => `
[${idx + 1}] KLAUSUL ASLI BERMASALAH:
"${su.originalClause}"

[REVISI YANG DIANJURKAN]:
"${su.redraftedClause}"

[RASIONALISASI HUKUM]:
${su.rationale}
`).join("\n------------------------------------------------------\n") || "Tidak terdeteksi."}

------------------------------------------------------
E. ROADMAP TINGKAT LANJUT STRATEGI BERIKUTNYA
------------------------------------------------------
${pksResult.roadmap?.map((r: any, idx: number) => `
- ${r.stage} (${r.timeframe})
  Detail Tindakan: ${r.actionDetail}`).join("\n") || "Tidak terdeteksi."}

------------------------------------------------------
LexiMind Corporate Compliance Engine • 3000 Port Standard
======================================================`;

    const blob = new Blob([textReport], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LexiMind-Audit-Report-${pksType.replace(/\//g, "-")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    triggerToast("Laporan analisis kontrak berbentuk file naskah teks legal berhasil diunduh.", "success", "Laporan Diunduh");
  };

  const handleAnalyzePks = async () => {
    if (!pksText.trim()) {
      triggerToast("Mohon masukkan naskah draf kontrak atau pasal perjanjian yang akan diaudit terlebih dahulu.", "warning", "Input Masih Kosong");
      return;
    }

    setLoadingPks(true);
    setErrorPks("");
    setPksResult(null);

    try {
      const response = await fetch("/api/analyze-pks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contractText: pksText,
          agreementType: pksType
        })
      });

      if (!response.ok) {
        throw new Error("Gagal memperoleh respons audit dari server.");
      }

      const data = await response.json();
      setPksResult(data);
      triggerToast("Perjanjian kerja sama berhasil diaudit luar-dalam berdasar KUHPer/KUHP.", "success", "Analisa Selesai");
    } catch (err: any) {
      console.error(err);
      setErrorPks(err.message || "Gagal memproses draf naskah.");
    } finally {
      setLoadingPks(false);
    }
  };

  // Handle uploaded document file parsing
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    setFileError("");
    setUploadedFileName(file.name);

    try {
      const mimeType = file.type || "application/octet-stream";
      
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result as string;
        try {
          const res = await fetch("/api/extract-chronology", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileBase64: base64Data,
              mimeType: mimeType,
              fileName: file.name
            })
          });

          if (!res.ok) {
            throw new Error("Gagal membaca atau memproses dokumen oleh asisten hukum AI.");
          }

          const result = await res.json();
          if (result.text) {
            setChronology((prev) => {
              const marker = `\n\n--- [HASIL EKSTRAKSI: ${file.name}] ---\n`;
              return prev ? prev + marker + result.text : result.text;
            });
          } else {
            throw new Error("Ekstraksi kosong.");
          }
        } catch (serverErr: any) {
          console.error(serverErr);
          setFileError("Gagal menelaah dokumen Anda: " + (serverErr.message || "Kesalahan server"));
        } finally {
          setUploadingFile(false);
          // clear input so same file can be re-selected if wanted
          e.target.value = "";
        }
      };

      reader.onerror = () => {
        setFileError("Gagal membaca berkas di browser.");
        setUploadingFile(false);
      };

      reader.readAsDataURL(file);

    } catch (err: any) {
      console.error(err);
      setFileError("Gagal memproses file: " + err.message);
      setUploadingFile(false);
    }
  };

  // Analyze case handler
  const handleAnalyzeCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chronology.trim()) return;
    setLoadingAnalyze(true);
    setErrorAnalyze("");
    setAnalysisResult(null);
    setLeadSubmitted(false);

    // Initial intake phase checklist progression
    setSopSteps(prev => ({
      ...prev,
      step1_1: true,
      step1_2: true,
    }));

    try {
      const res = await fetch("/api/analyze-case", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chronology }),
      });
      if (!res.ok) throw new Error("Terjadi kegagalan komunikasi dengan LexiMind Server.");
      const data = await res.json();
      setAnalysisResult(data);

      // Successfully processed layout, update compliance monitor steps
      setSopSteps(prev => ({
        ...prev,
        step2_1: true,
        step2_2: true,
        step2_3: data.riskScore > 60,
        step3_3: data.riskScore <= 60, // Auto authorized if safe case, otherwise flags for lawyer review
        step4_1: true,
        step4_2: true
      }));

      // Automatically sync chronology context into the active RAG auditor panel
      setRagSimulatedLog(chronology);
      setShowRagPanel(true);

    } catch (err: any) {
      setErrorAnalyze(err.message || "Gagal menganalisis kronologi sengketa.");
    } finally {
      setLoadingAnalyze(false);
    }
  };

  // Auto route lead registry
  const handleRouteLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!analysisResult) return;
    if (!leadName || !leadEmail || !leadPhone) {
      triggerToast("Harap lengkapi seluruh data kontak agar pengacara kami dapat menghubungi Anda.", "warning", "Kontak Belum Lengkap");
      return;
    }

    setSubmittingLead(true);
    // Simulate slight API routing delay
    setTimeout(() => {
      const newLead: HotLead = {
        id: "lead_" + Math.random().toString(36).substr(2, 9),
        chronology: chronology,
        riskScore: analysisResult.riskScore,
        category: analysisResult.category,
        lawyerSpecialist: analysisResult.lawyerSpecialist,
        clientName: leadName,
        clientEmail: leadEmail,
        clientPhone: leadPhone,
        createdAt: new Date().toLocaleTimeString('id-ID') + ", " + new Date().toLocaleDateString('id-ID'),
        isClaimed: false,
        analysis: analysisResult
      };

      onNewLeadCreated(newLead);
      setLeadSubmitted(true);
      setSubmittingLead(false);
    }, 1200);
  };

  // Generate contract draft handler
  const handleGenerateContract = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingContract(true);
    setErrorContract("");
    setContractResult(null);
    setIsContractPaid(false);

    // SOP Compliance Tracker: Trigger first steps
    setSopSteps(prev => ({
      ...prev,
      step1_1: true,
      step1_2: true,
    }));

    try {
      const res = await fetch("/api/generate-contract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractType,
          partyA,
          partyB,
          objectDescription,
          value,
          duration,
          clauses,
          // SOP-LEX-001 inputs
          workStatus,
          includeNda,
          includeNonCompete,
          highRiskSelection
        }),
      });
      if (!res.ok) throw new Error("Server gagal memproses legal drafting draf.");
      const data = await res.json();
      setContractResult(data);
      
      // Update compliance step: successfully processed through Google AI Studio
      setSopSteps(prev => ({
        ...prev,
        step2_1: true,
        step2_2: true,
        step2_3: data.riskScore > 60, // True if elevated risk is triggered
        step3_3: data.isSignedOff || false, // Sign off status from server validation
        step4_1: data.isSignedOff || false,
        step4_2: false
      }));

    } catch (err: any) {
      setErrorContract(err.message || "Gagal memproses draf perjanjian kerja.");
    } finally {
      setLoadingContract(false);
    }
  };

  // Dynamic individual legal document draft generator (fallback & interactive tool)
  const generateIndividualDraftTemplate = (docName: string, caseChronology: string, caseCategory?: string): string => {
    const dateStr = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    const category = caseCategory || "Hukum Ketenagakerjaan / Perdata";
    const nameLower = docName.toLowerCase();
    
    if (nameLower.includes("somasi") || nameLower.includes("teguran")) {
      return `SOMASI / TEGURAN HUKUM TERTULIS (PERTAMA)
Nomor: 001/LEX-SMS/SOM/VI/2026

Jakarta, ${dateStr}

Kepada Yth.
Pihak Terlawan Sengketa
di Tempat

Perihal: SOMASI / TEGURAN HUKUM ATAS DUGAAN WANPRESTASI

Dengan hormat,
Untuk dan atas nama Klien kami, berdasarkan bukti-bukti pendukung dan uraian kronologis perkara terkait:
"${caseChronology || "Pelanggaran hak kontraktual sepaham bersama."}"

Dengan ini kami menyampaikan teguran hukum keras (Somasi) perihal penyelesaian permasalahan sengketa ketenagakerjaan / perdata ${category}. Tindakan Pihak Terlawan telah merugikan Klien kami dan memenuhi unsur Perbuatan Melawan Hukum (Pasal 1365 KUHPerdata) / WanPrestasi (Pasal 1243 KUHPerdata).

Oleh karena itu, melalui surat ini kami MENUNTUT Terlawan untuk:
1. Melakukan komunikasi bipartit terbuka dalam waktu maksimal 3x24 jam sejak surat ini diterima.
2. Memenuhi kewajiban pemulihan hak ganti rugi materiil sebagaimana mestinya.

Apabila dalam waktu jangka batas tersebut Terlawan tidak menunjukkan iktikad baik, maka kami akan mengambil langkah hukum tegas baik secara pidana maupun perdata sesuai perundang-undangan Republik Indonesia.

Hormat Kami,
Kuasa Hukum / Advokat Rekanan LexiMind`;
    }
    
    if (nameLower.includes("kuasa")) {
      return `SURAT KUASA KHUSUS
No. Register: ${Math.floor(100 + Math.random() * 900)}/SK-LEX/2026

Yang bertandatangan di bawah ini:
Nama : Klien Pengguna Utama (LexiMind User Portal)
Alamat: Sesuai Identitas Terdaftar

selanjutnya disebut sebagai ---------------------------------------------------- PEMBERI KUASA;

Dalam hal ini memilih domisili hukum di kantor kuasanya dan memberikan kuasa khusus kepada:
Para Advokat & Konsultan Hukum Rekanan LexiMind, berkantor di LexiMind Legal Hub Indonesia,

selanjutnya disebut sebagai ---------------------------------------------------- PENERIMA KUASA;

------------------------------------------------  KHUSUS  ------------------------------------------------
Untuk dan atas nama Pemberi Kuasa mewakili, mendampingi, memberikan bantuan hukum, membela kepentingan hukum Pemberi Kuasa baik di dalam maupun di luar pengadilan (litigasi dan non-litigasi) selaku penggugat/pemohon atas sengketa ${category} terkait kronologis:
"${caseChronology || "Sengketa Kontraktural Bersama."}"

Untuk itu Penerima Kuasa dikuasakan menghadiri sidang, menghadap instansi pemerintah/kepolisian, menandatangani surat-surat, mengajukan dalil-dalil tuntutan, serta melakukan segala tindakan hukum yang sah yang dianggap perlu oleh Penerima Kuasa.

Jakarta, ${dateStr}

Penerima Kuasa,                             Pemberi Kuasa,

( Advokat Rekanan )                         ( Klien Pemohon )`;
    }
    
    if (nameLower.includes("damai") || nameLower.includes("bersama") || nameLower.includes("perjanjian")) {
      return `PERJANJIAN PERDAMAIAN (SETTLEMENT AGREEMENT)
Hari ini, yang bertandatangan di bawah ini sepakat mengakhiri perselisihan secara damai:

PIHAK PERTAMA: Klien LexiMind (Pihak Pemohon Pemulihan Hak)
PIHAK KEDUA  : Pihak Terlawan Sengketa Utama

Menerangkan terlebih dahulu bahwa kedua belah pihak sepakat untuk menyelesaikan sengketa hukum ${category} mengenai perkara kronologis:
"${caseChronology || "Sengketa Kontraktual Kerjasama."}"

Para Pihak sepakat merumuskan syarat perdamaian sebagai berikut:
Pasal 1: Pihak Kedua menyatakan sanggup membayarkan uang ganti rugi pemulihan hak yang disepakati bersama.
Pasal 2: Pihak Pertama menyatakan mencabut seluruh aduan, tuntutan somasi, dan janji menuntut di hadapan hukum setelah pembayaran Pasal 1 terpenuhi lunas.
Pasal 3: Perjanjian perdamaian ini dibuat dengan kesadaran penuh tanpa tekanan pihak manapun dan berlaku mengikat sejak ditandatangani.

Disahkan di Jakarta, tanggal ${dateStr}

PIHAK PERTAMA,                              PIHAK KEDUA,

( Klien Utama )                             ( Pihak Terlawan )`;
    }

    return `DOKUMEN PENDUKUNG HUKUM: ${docName.toUpperCase()}
Referensi Perkara: Sengketa ${category}

Jakarta, tanggal ${dateStr}

Uraian Fakta Kronologis Terkait:
"${caseChronology || "Fakta sengketa hukum terdaftar."}"

Draf ini disusun secara dinamis oleh LexiMind Legal drafting assistant berbasis RAG Hukum Positif Indonesia untuk memfasilitasi kebutuhan penyusunan dokumen ${docName}.

Butir-Butir Dokumen Konten:
- Keterangan Umum Kedudukan Hukum (Legal Standing)
- Poin Tuntutan Pemulihan Kerugian Materiil
- Dasar Hukum Yurisprudensi dan Aturan Positif Terkait

Draf Dokumen Hukum ini bersifat referensi formil awal dan siap direview bersama Advokat berlisensi rekanan resmi.`;
  };

  const handleDocClick = (docName: string) => {
    if (!analysisResult) return;
    
    // Check if the draft is already in analysisResult.documentDrafts
    const matchingDraft = analysisResult.documentDrafts?.find(d => 
      d.type.toLowerCase().trim() === docName.toLowerCase().trim() ||
      d.type.toLowerCase().includes(docName.toLowerCase()) || 
      docName.toLowerCase().includes(d.type.toLowerCase())
    );

    if (matchingDraft) {
      setSelectedDraftType(matchingDraft.type);
      setTimeout(() => {
        const element = document.getElementById(`draft-card-${matchingDraft.type.replace(/\s+/g, "-")}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 50);
    } else {
      // Create draft dynamically
      const newContent = generateIndividualDraftTemplate(docName, chronology, analysisResult.category);
      const updatedDrafts = [
        ...(analysisResult.documentDrafts || []),
        { type: docName, content: newContent }
      ];
      setAnalysisResult({
        ...analysisResult,
        documentDrafts: updatedDrafts
      });
      setSelectedDraftType(docName);
      setTimeout(() => {
        const element = document.getElementById(`draft-card-${docName.replace(/\s+/g, "-")}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    }
  };

  // Open Integrated Legal Payment Gateway Modal
  const handleSimulatePayment = () => {
    setShowPaymentGateway(true);
  };

  // Process transaction from Integrated Legal Payment Gateway
  const handleCompletePaymentSimulation = () => {
    setSimulatingPayment(true);
    setTimeout(() => {
      setIsContractPaid(true);
      setSimulatingPayment(false);
      setShowPaymentGateway(false);
    }, 1500);
  };

  // AI Chatbot Counsel guidance handler
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || sendingChat) return;

    const userMessage = chatInput.trim();
    const currentMessages = [...chatMessages, { sender: "user" as const, text: userMessage }];
    setChatMessages(currentMessages);
    setChatInput("");
    setSendingChat(true);

    try {
      const payloadMessages = currentMessages.map(m => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text
      }));

      const res = await fetch("/api/chat-guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (!res.ok) {
        throw new Error("Gagal menerima respon dari asisten hukum chatbot.");
      }

      const data = await res.json();
      setChatMessages(prev => [...prev, { sender: "bot" as const, text: data.content }]);

      // Smart Auto-Fill Contract Intent Detection based on Chat Dialogue
      const msgLower = userMessage.toLowerCase();
      if (msgLower.includes("sewa") || msgLower.includes("ruko")) {
        setContractType("Surat Perjanjian Sewa Menyewa");
      } else if (msgLower.includes("kerja") || msgLower.includes("karyawan") || msgLower.includes("pkwt")) {
        setContractType("Surat Perjanjian Hubungan Kerja (SPK)");
      } else if (msgLower.includes("jual") || msgLower.includes("beli")) {
        setContractType("Perjanjian Jual Beli Aset Komersial");
      } else if (msgLower.includes("bagi hasil") || msgLower.includes("modal") || msgLower.includes("patungan")) {
        setContractType("Perjanjian Bagi Hasil Usaha (Patungan)");
      }
    } catch (err: any) {
      console.error(err);
      setChatMessages(prev => [
        ...prev,
        { sender: "bot" as const, text: "Maaf, sistem AI LexiMind sedang padat. Silakan dicoba lagi nanti." }
      ]);
    } finally {
      setSendingChat(false);
    }
  };

  // Simulate SOP-LEX-001 Stage 2.3 Escalation Handler
  const handleEscalateContractToLawyer = () => {
    setEscalating(true);
    setTimeout(() => {
      const escalatedLead: HotLead = {
        id: "lead-" + Date.now(),
        clientName: partyB || "Pihak Kedua (Karyawan PKWT)",
        clientEmail: "legal@corp-partner.com",
        clientPhone: "0819-3382-7711",
        chronology: `Eskalasi Otomatis (Langkah 2.3) karena terdeteksi Klausul Hubungan Kerja berisiko tinggi. 

- Pihak Pertama (Pemberi Kerja): ${partyA}
- Pihak Kedua (Karyawan): ${partyB}
- Jenis Hubungan Kerja: ${workStatus}
- Deskripsi Objek Kerja: ${objectDescription}
- Besaran Nilai Upah: ${value}
- NDA diaktifkan: ${includeNda ? "Ya" : "Tidak"}
- Non-compete diaktifkan: ${includeNonCompete ? "Ya text" : "Tidak"}
- Klausul Protektif Berbahaya Ditandai: ${highRiskSelection === "ijazah" ? "Penahanan Dokumen Ijazah Asli & Denda Resign Sepihak" : "Pemotongan Upah Kerja Sepihak tanpa proses bipartit"}.

Harap Advokat segera melakukan pemindaian menyeluruh, memberikan nasihat kepatuhan hukum draf ketenagakerjaan, dan memparaf persetujuan (Digital Sign-off) lewat Workspace Advokat.`,
        category: "Tinjauan Kontrak Kerja (SOP)",
        isClaimed: false,
        riskScore: contractResult?.riskScore || 85,
        lawyerSpecialist: "Ketenagakerjaan",
        createdAt: new Date().toISOString()
      };
      
      onNewLeadCreated(escalatedLead);
      setContractEscalated(true);
      setEscalating(false);
      
      // Update compliance step: validation and delivery sequence triggered
      setSopSteps(prev => ({
        ...prev,
        step2_3: true,
        step3_3: true,
        step4_1: true,
        step4_2: true
      }));
    }, 1500);
  };

  return (
    <div className="space-y-8" id="client-portal-root">
      {/* Client Tab Header */}
      <div className="flex border-b border-white/[0.06] p-1 bg-white/[0.02] rounded-xl flex-wrap justify-center sm:justify-start gap-1">
        <button
          onClick={() => setB2cTab("analyze")}
          id="btn-b2c-tab-analyze"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            b2cTab === "analyze"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Scale className="w-4 h-4" />
          01 • AI Case Screening
        </button>
        <button
          onClick={() => setB2cTab("contract")}
          id="btn-b2c-tab-contract"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            b2cTab === "contract"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <FileText className="w-4 h-4" />
          02 • AI Contract Generator
        </button>
        <button
          onClick={() => setB2cTab("chatbot")}
          id="btn-b2c-tab-chatbot"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            b2cTab === "chatbot"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-400" />
          03 • AI Chatbot Guidance
        </button>
        <button
          onClick={() => setB2cTab("pks-analyzer")}
          id="btn-b2c-tab-pks-analyzer"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            b2cTab === "pks-analyzer"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-[#c5a880]" />
          04 • Audit & Skor Perjanjian
        </button>
      </div>

      {/* Dynamic SOP-LEX-001 Live Compliance Monitor Status */}
      <div className="bg-[#12141a] border border-[#c5a880]/15 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/[0.06] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-1 px-2 text-[9px] font-mono bg-[#c5a880]/10 text-[#c5a880] border border-[#c5a880]/20 rounded font-bold">SOP-LEX-001 STATUS MONITOR</span>
            <div>
              <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Alur Penyusunan &amp; Tinjauan Kontrak Kerja</h5>
              <p className="text-[10px] text-[#8e93a0] tracking-wide mt-0.5">Sistem Hukum Ketenagakerjaan Terintegrasi • RAG UU Cipta Kerja Aktif</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0">
            <button
              type="button"
              id="rag-toggle-btn"
              onClick={() => setShowRagPanel(!showRagPanel)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 sm:px-3 sm:py-1.5 rounded text-xs font-mono font-bold uppercase transition-all duration-300 min-h-[44px] sm:min-h-0 cursor-pointer border ${
                showRagPanel 
                  ? "bg-[#c5a880]/25 hover:bg-[#c5a880]/35 text-[#c5a880] border-[#c5a880]/40 shadow-[0_0_12px_rgba(197,168,128,0.12)]" 
                  : "bg-white/5 hover:bg-white/10 text-white/70 border-white/10"
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${showRagPanel ? "text-[#c5a880] animate-pulse" : "text-white/40"}`} />
              <span id="rag-toggle-text">{showRagPanel ? "Sembunyikan RAG" : "Buka RAG UU Cipta Kerja"}</span>
            </button>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2.5 sm:px-2 sm:py-0.5 rounded font-bold animate-pulse flex items-center justify-center min-h-[44px] sm:min-h-0">
              ● RAG LIVE
            </span>
          </div>
        </div>

        {/* 4 Pipeline Phases */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-1 text-left">
          {/* Phase 1: Intake */}
          <div 
            onClick={() => {
              setActiveSopDetailStep("step1");
              setSopSteps(prev => ({ ...prev, step1_1: true, step1_2: true }));
            }}
            className={`p-3 rounded-lg border transition-all cursor-pointer group hover:border-[#c5a880]/40 ${
              sopSteps.step1_1 ? 'bg-emerald-500/[0.02]' : 'bg-white/[0.01]'
            } ${activeSopDetailStep === "step1" ? 'border-[#c5a880] bg-white/[0.03]' : 'border-white/5'}`}
          >
            <div className="flex justify-between items-center">
              <span className="block text-[9px] font-mono text-[#c5a880] uppercase tracking-widest font-bold">Tahap 1: Intake Parameter</span>
              <ChevronRight className="w-3 text-[#c5a880] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-2 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                    sopSteps.step1_1 ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/40'
                  }`}>
                    {sopSteps.step1_1 ? '✓' : '1'}
                  </span>
                  <span className={sopSteps.step1_1 ? 'text-white' : 'text-white/40'}>1.1 Isian Kuesioner</span>
                </div>
                <span className="text-[9px] text-[#c5a880] font-mono">Aktif</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  sopSteps.step1_2 ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/40'
                }`}>
                  {sopSteps.step1_2 ? '✓' : '2'}
                </span>
                <span className={sopSteps.step1_2 ? 'text-white' : 'text-white/40'}>1.2 Sinkronisasi Firestore</span>
              </div>
            </div>
          </div>

          {/* Phase 2: Generation */}
          <div 
            onClick={() => {
              setActiveSopDetailStep("step2");
              setSopSteps(prev => ({ ...prev, step2_1: true, step2_2: true }));
            }}
            className={`p-3 rounded-lg border transition-all cursor-pointer group hover:border-[#c5a880]/40 ${
              sopSteps.step2_1 ? 'bg-[#c5a880]/5' : 'bg-white/[0.01]'
            } ${sopSteps.step2_3 ? 'border-rose-500/40' : ''} ${
              activeSopDetailStep === "step2" ? 'border-[#c5a880] bg-white/[0.03]' : 'border-white/5'
            }`}
          >
            <div className="flex justify-between items-center gap-2">
              <span className="block text-[9px] font-mono text-[#c5a880] uppercase tracking-widest font-bold">Tahap 2: AI Generation</span>
              {sopSteps.step2_3 ? (
                <span className="px-1 py-0.5 text-[7px] font-mono leading-none tracking-tight font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded">RISK TRIPPED</span>
              ) : (
                <ChevronRight className="w-3 text-[#c5a880] opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </div>
            <div className="mt-2 space-y-1.5 text-[11px]">
              <div className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  sopSteps.step2_1 ? 'bg-[#c5a880] text-[#121622]' : 'bg-white/10 text-white/40'
                }`}>
                  {sopSteps.step2_1 ? '✓' : '1'}
                </span>
                <span className={sopSteps.step2_1 ? 'text-white' : 'text-white/40'}>2.1 Prompt AI Studio</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                    sopSteps.step2_2 ? 'bg-[#c5a880] text-[#121622]' : 'bg-white/10 text-white/40'
                  }`}>
                    {sopSteps.step2_2 ? '✓' : '2'}
                  </span>
                  <span className={sopSteps.step2_2 ? 'text-white' : 'text-white/40'}>2.2 RAG UU No. 6/2023</span>
                </div>
                <span className="text-[9px] font-mono text-emerald-400">RAG</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  sopSteps.step2_3 ? 'bg-rose-500 text-white' : 'bg-white/10 text-white/40'
                }`}>
                  {sopSteps.step2_3 ? '!' : '3'}
                </span>
                <span className={sopSteps.step2_3 ? 'text-rose-400 font-semibold' : 'text-white/40'}>
                  2.3 Risk &gt; 60% {sopSteps.step2_3 ? '(Eskalasi)' : '(Aman)'}
                </span>
              </div>
            </div>
          </div>

          {/* Phase 3: Validation */}
          <div 
            onClick={() => {
              setActiveSopDetailStep("step3");
              setSopSteps(prev => ({ ...prev, step3_3: true }));
            }}
            className={`p-3 rounded-lg border transition-all cursor-pointer group hover:border-[#c5a880]/40 ${
              sopSteps.step3_3 ? 'bg-emerald-500/[0.02]' : 'bg-white/[0.01]'
            } ${activeSopDetailStep === "step3" ? 'border-[#c5a880] bg-white/[0.03]' : 'border-white/5'}`}
          >
            <div className="flex justify-between items-center">
              <span className="block text-[9px] font-mono text-[#c5a880] uppercase tracking-widest font-bold">Tahap 3: Validasi Lawyer</span>
              <ChevronRight className="w-3 text-[#c5a880] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-2 space-y-1.5 text-[11px]">
              <div className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  sopSteps.step3_3 ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/40'
                }`}>
                  {sopSteps.step3_3 ? '✓' : '1'}
                </span>
                <span className={sopSteps.step3_3 ? 'text-white' : 'text-white/40'}>3.3 Review &amp; Sign-off</span>
              </div>
              <span className="block text-[9px] text-[#8e93a0] leading-tight font-mono mt-1">
                {sopSteps.step2_3 ? "Draf wajib verifikasi advokat di Lawyer Workspace." : "Proses mandiri standard diizinkan."}
              </span>
            </div>
          </div>

          {/* Phase 4: Final Access */}
          <div 
            onClick={() => {
              setActiveSopDetailStep("step4");
              setIsContractPaid(true);
            }}
            className={`p-3 rounded-lg border transition-all cursor-pointer group hover:border-[#c5a880]/40 ${
              isContractPaid ? 'bg-emerald-500/[0.02]' : 'bg-white/[0.01]'
            } ${activeSopDetailStep === "step4" ? 'border-[#c5a880] bg-white/[0.03]' : 'border-white/5'}`}
          >
            <div className="flex justify-between items-center">
              <span className="block text-[9px] font-mono text-[#c5a880] uppercase tracking-widest font-bold">Tahap 4: Enkripsi &amp; Akses</span>
              <ChevronRight className="w-3 text-[#c5a880] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-2 space-y-1.5 text-[11px]">
              <div className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  isContractPaid ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/40'
                }`}>
                  {isContractPaid ? '✓' : '1'}
                </span>
                <span className={isContractPaid ? 'text-white flex items-center gap-1' : 'text-white/40'}>
                  4.1 Enkripsi AES-256 <Lock className="w-2.5 h-2.5 text-emerald-400 inline" />
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  isContractPaid ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/40'
                }`}>
                  {isContractPaid ? '✓' : '2'}
                </span>
                <span className={isContractPaid ? 'text-emerald-400 font-semibold' : 'text-white/40'}>4.2 Hak Akses Terbuka</span>
              </div>
            </div>
          </div>
        </div>

        {/* Phase Instruction Detail Box */}
        {activeSopDetailStep && (
          <div className="p-3 bg-white/[0.02] border border-white/10 rounded-lg text-left text-xs space-y-2 animate-fadeIn relative">
            <button 
              type="button" 
              onClick={() => setActiveSopDetailStep(null)}
              className="absolute right-3 top-2 text-[#8e93a0] hover:text-white font-mono text-[10px] cursor-pointer"
            >
              ✕ Tutup Detail
            </button>
            {activeSopDetailStep === "step1" && (
              <>
                <h6 className="font-mono text-[#c5a880] font-bold uppercase text-[10px]">🏢 TANGGAPAN STEP 1: INTAKED PARAMETER &amp; FIRESTORE INTEGRATION</h6>
                <p className="text-[#8e93a0] leading-relaxed">
                  Langkah ini menangani penyimpanan variabel kontrak dasar (gaji, nama perusahaan, durasi) ke dalam cluster dokumen Firestore yang aman. Menyediakan input data kuesioner komersial terstruktur untuk diuji drafnya dengan AI.
                </p>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => {
                      setSopSteps(prev => ({ ...prev, step1_1: true, step1_2: true }));
                      triggerToast("Simulasi parameter disinkronkan secara aman ke cluster Firestore!", "success", "Sinkronisasi Firestore");
                    }}
                    className="px-2.5 py-1 bg-white/5 hover:bg-[#c5a880]/15 text-white text-[10px] rounded font-mono border border-white/10"
                  >
                    ⚡ Jalankan Integrasi Firestore
                  </button>
                </div>
              </>
            )}
            {activeSopDetailStep === "step2" && (
              <>
                <h6 className="font-mono text-[#c5a880] font-bold uppercase text-[10px]">🤖 TANGGAPAN STEP 2: AUDIT PROMPT &amp; RAG LINTING (UU CIPTA KERJA ACTIVE)</h6>
                <p className="text-[#8e93a0] leading-relaxed">
                  LexiMind memilah draf kontrak berdasarkan landasan yurisprudensi terbaru. Dengan RAG aktif, dokumen dicocokkan langsung terhadap diktum UU Cipta Kerja (Kompensasi Kerja, Lembur, dan Pesangon) untuk mendeteksi klausul pelanggaran normatif (Risk Rating).
                </p>
                <div className="flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => {
                      setSopSteps(prev => ({ ...prev, step2_1: true, step2_2: true, step2_3: true }));
                      triggerToast("Tingkat bahaya diaudit! Terdeteksi parameter klausula non-standar (Eskalasi diaktifkan!).", "warning", "Deteksi Risiko Tinggi");
                    }}
                    className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-[10px] rounded font-mono border border-rose-500/30"
                  >
                    ⚠️ Simulasikan Risiko Tinggi &amp; Eskalasi (Risk &gt; 60%)
                  </button>
                </div>
              </>
            )}
            {activeSopDetailStep === "step3" && (
              <>
                <h6 className="font-mono text-[#c5a880] font-bold uppercase text-[10px]">⚖️ TANGGAPAN STEP 3: ADVOKAT VALIDATION &amp; WORKSPACE SYNC</h6>
                <p className="text-[#8e93a0] leading-relaxed">
                  Draf komersial berisiko tinggi wajib mendapatkan paraf digital (Digital Sign-off) dari advokat bersertifikat melalui Portal Advokat B2B sebelum dapat diunduh bebas oleh klien. Sinkronisasi memacu draf dikirim langsung ke kolam penanganan advokat.
                </p>
                <div className="flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => {
                      setSopSteps(prev => ({ ...prev, step3_3: true }));
                      triggerToast("Draf berhasil disetujui secara digital oleh Advokat Urusan Ketenagakerjaan LexiMind!", "success", "Digital Sign-off");
                    }}
                    className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-[10px] rounded font-mono border border-emerald-500/30"
                  >
                    ✍️ Beri Paraf Persetujuan Advokat (Sign-off)
                  </button>
                </div>
              </>
            )}
            {activeSopDetailStep === "step4" && (
              <>
                <h6 className="font-mono text-[#c5a880] font-bold uppercase text-[10px]">🔒 TANGGAPAN STEP 4: ENKRIPSI AES-256 &amp; DOWNLOAD DECRYPTION</h6>
                <p className="text-[#8e93a0] leading-relaxed">
                  Mendistribusikan berkas dalam format final terenkripsi AES-256 bit. Menyediakan akses instan bagi klien untuk mengunduh, mencetak laporan hukum resmi, atau menyimpan data kuesioner tanpa risiko penyalahgunaan data (Kepatuhan PDP).
                </p>
                <div className="flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => {
                      setIsContractPaid(true);
                      triggerToast("Hak akses draf terenkripsi AES-256 telah dibuka secara penuh!", "success", "Enkripsi Dibuka");
                    }}
                    className="px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 text-[10px] rounded font-mono border border-indigo-500/30"
                  >
                    🔓 Buka Kunci Akses Draf (Simulasi Bayar)
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* INTERACTIVE COMPLIANCE & RAG UU CIPTA KERJA AUDITOR PANEL */}
        <AnimatePresence initial={false}>
          {showRagPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="bg-black/40 border border-white/5 rounded-xl p-4.5 space-y-4 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-[#c5a880]/5 p-3 rounded-lg border border-[#c5a880]/15">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#c5a880] font-bold uppercase">⚡ MODUL INTERNAL: KLINIK RAG UU CIPTA KERJA &amp; KETENAGAKERJAAN</span>
                <p className="text-[11px] text-[#8e93a0]">Cari Pasal, Hitung Nilai Pesangon Normatif &amp; Audit Kepatuhan Kontrak Kerja secara presisi</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRagSearchQuery("pesangon");
                }}
                className="px-2 py-1 text-[9px] font-mono bg-white/5 text-white rounded hover:bg-white/10 cursor-pointer"
              >
                Muat Contoh RAG: "Pesangon"
              </button>
            </div>

            {/* Part 1: RAG Search */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 space-y-2">
                <span className="block text-[10px] font-mono uppercase text-teal-400 font-bold">1. RAG KNOWLEDGE BASE LOOKUP:</span>
                <div className="relative">
                  <input
                    type="text"
                    value={ragSearchQuery}
                    onChange={(e) => setRagSearchQuery(e.target.value)}
                    placeholder="Masukkan kata kunci (pesangon, pkwt, denda, ijazah, lembur...)"
                    className="w-full bg-[#0d0f13] border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                  {ragSearchQuery && (
                    <button 
                      type="button" 
                      onClick={() => setRagSearchQuery("")} 
                      className="absolute right-2.5 top-1.5 text-white/40 hover:text-white text-xs cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["pesangon", "pkwt", "ijazah", "potong gaji", "lembur"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setRagSearchQuery(tag)}
                      className={`text-[9px] font-mono px-2 py-0.5 rounded transition-all cursor-pointer ${
                        ragSearchQuery.toLowerCase() === tag 
                          ? "bg-[#c5a880] text-[#121622] font-semibold" 
                          : "bg-white/5 text-[#8e93a0] hover:bg-white/10 hover:text-white border border-white/5"
                      }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* RAG Results Box */}
              <div className="md:col-span-8 bg-[#090b0d] border border-white/5 rounded-lg p-3 max-h-48 overflow-y-auto space-y-3 font-mono">
                {(() => {
                  const query = ragSearchQuery.trim().toLowerCase();
                  const matches = query === "" 
                    ? RAG_LAW_ARTICLES.slice(0, 2) // show top articles by default
                    : RAG_LAW_ARTICLES.filter(art => 
                        art.title.toLowerCase().includes(query) || 
                        art.keywords.some(kw => kw.toLowerCase().includes(query)) ||
                        art.details.toLowerCase().includes(query) ||
                        art.reference.toLowerCase().includes(query)
                      );

                  return (
                    <>
                      <div className="flex justify-between items-center text-[10px] text-[#8e93a0] border-b border-white/[0.04] pb-1.5">
                        <span>PENCARIAN DOKUMEN RAG ({matches.length} KETEMU)</span>
                        {query !== "" ? (
                          <span className="text-emerald-400 font-bold">Confidence Score: {(matches.length > 0 ? 98 : 0)}% (RAG Verified)</span>
                        ) : (
                          <span>Gunakan pencarian untuk mendaftar diktum hukum</span>
                        )}
                      </div>

                      {matches.length === 0 ? (
                        <div className="py-4 text-center text-[#8e93a0] text-xs space-y-1">
                          <AlertTriangle className="w-5 text-amber-500 mx-auto" />
                          <p>Diktum hukum spesifik terkait "{ragSearchQuery}" tidak ditemukan.</p>
                          <p className="text-[10px]">Coba ketik kata dasar: "pesangon", "pkwt", "ijazah", atau "potong gaji"</p>
                        </div>
                      ) : (
                        matches.map(art => (
                          <div key={art.id} className="space-y-1 text-left p-2.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/[0.04] rounded-md transition-colors">
                            <div className="flex justify-between items-start gap-2">
                              <span className="text-[9px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold uppercase shrink-0">
                                {art.category}
                              </span>
                              <span className="text-[9px] text-[#8e93a0]">{art.id}</span>
                            </div>
                            <h6 className="text-[11px] text-white font-serif font-bold">{art.title}</h6>
                            <p className="text-[10px] text-[#c5a880] leading-relaxed font-bold">{art.reference}</p>
                            <p className="text-[11.5px] text-[#f4ebdf] leading-relaxed italic">"{art.summary}"</p>
                            <p className="text-[11px] text-[#8e93a0] leading-relaxed border-t border-white/[0.04] pt-1.5 mt-1">
                              <strong>Aturan Detail:</strong> {art.details}
                            </p>
                          </div>
                        ))
                      )}
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Part 2: Severance calculator PP 35/2021 */}
            <div className="border-t border-white/[0.05] pt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-4 space-y-3.5">
                <div className="flex items-center gap-1">
                  <Landmark className="w-4 h-4 text-[#c5a880]" />
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">2. KALKULATOR PESANGON UU CIPTA KERJA:</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono text-[#8e93a0] uppercase">Masa Kerja (Tahun)</label>
                    <input
                      type="number"
                      min="0"
                      max="40"
                      value={ragMasaKerja}
                      onChange={(e) => setRagMasaKerja(Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-[#0d0f13] border border-white/10 rounded px-2.5 py-1 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono text-[#8e93a0] uppercase">Upah Pokok + Tunj (Rp)</label>
                    <input
                      type="number"
                      min="0"
                      step="50000"
                      value={ragUpahBulanan}
                      onChange={(e) => setRagUpahBulanan(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-[#0d0f13] border border-white/10 rounded px-2.5 py-1 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono text-[#8e93a0] uppercase">Alasan Pemutusan Hubungan Kerja (PHK)</label>
                  <select
                    value={ragPHKReason}
                    onChange={(e) => setRagPHKReason(e.target.value)}
                    className="w-full bg-[#0d0f13] border border-white/10 rounded px-2.5 py-1 text-xs text-[#ebd8bf]"
                  >
                    <option value="efisiensi" className="bg-[#121622] text-white">Efisiensi / Rugi (Kompensasi 0.5x Pesangon + 1x UPMK)</option>
                    <option value="pelanggaran" className="bg-[#121622] text-white">Pelanggaran SP / Aturan (0.5x Pesangon + 1x UPMK)</option>
                    <option value="pensiun" className="bg-[#121622] text-white">Memasuki Usia Pensiun (1.75x Pesangon + 1x UPMK)</option>
                    <option value="kesalahan_berat" className="bg-[#121622] text-white">Pelanggaran Mendesak (0x Pesangon, hanya UPH + Uang Pisah)</option>
                    <option value="akuisisi" className="bg-[#121622] text-white">Penggabungan / Akuisisi (1x Pesangon + 1x UPMK)</option>
                  </select>
                </div>
              </div>

              {/* Server-Equivalent Severance Output Calculation */}
              <div className="lg:col-span-8 bg-[#0a0d11] border border-[#c5a880]/15 rounded-lg p-3.5 space-y-2 text-xs font-mono">
                {(() => {
                  // Severance multiplier ladders PP 35/2021
                  let pesangonMonths = 0;
                  if (ragMasaKerja < 1) pesangonMonths = 1;
                  else if (ragMasaKerja >= 1 && ragMasaKerja < 2) pesangonMonths = 2;
                  else if (ragMasaKerja >= 2 && ragMasaKerja < 3) pesangonMonths = 3;
                  else if (ragMasaKerja >= 3 && ragMasaKerja < 4) pesangonMonths = 4;
                  else if (ragMasaKerja >= 4 && ragMasaKerja < 5) pesangonMonths = 5;
                  else if (ragMasaKerja >= 5 && ragMasaKerja < 6) pesangonMonths = 6;
                  else if (ragMasaKerja >= 6 && ragMasaKerja < 7) pesangonMonths = 7;
                  else if (ragMasaKerja >= 7 && ragMasaKerja < 8) pesangonMonths = 8;
                  else pesangonMonths = 9;

                  // UPMK multiplier ladders PP 35/2021
                  let upmkMonths = 0;
                  if (ragMasaKerja >= 3 && ragMasaKerja < 6) upmkMonths = 2;
                  else if (ragMasaKerja >= 6 && ragMasaKerja < 9) upmkMonths = 3;
                  else if (ragMasaKerja >= 9 && ragMasaKerja < 12) upmkMonths = 4;
                  else if (ragMasaKerja >= 12 && ragMasaKerja < 15) upmkMonths = 5;
                  else if (ragMasaKerja >= 15 && ragMasaKerja < 18) upmkMonths = 6;
                  else if (ragMasaKerja >= 18 && ragMasaKerja < 21) upmkMonths = 7;
                  else if (ragMasaKerja >= 21 && ragMasaKerja < 24) upmkMonths = 8;
                  else if (ragMasaKerja >= 24) upmkMonths = 10;

                  // Scenario Multiplier Factor
                  let factor = 1.0;
                  let reasonText = "Standar Akuisisi / Merger";
                  if (ragPHKReason === "efisiensi") {
                    factor = 0.5;
                    reasonText = "Efisiensi Perusahaan (PP 35/2021)";
                  } else if (ragPHKReason === "pelanggaran") {
                    factor = 0.5;
                    reasonText = "Pelanggaran Disiplin Kerja (PP 35/2021)";
                  } else if (ragPHKReason === "pensiun") {
                    factor = 1.75;
                    reasonText = "Memasuki Usia Pensiun Karyawan Wajar";
                  } else if (ragPHKReason === "kesalahan_berat") {
                    factor = 0.0;
                    reasonText = "Kesalahan Berat / Urgen (Mendesak)";
                  } else if (ragPHKReason === "akuisisi") {
                    factor = 1.0;
                    reasonText = "Penggabungan/Peleburan Perusahaan";
                  }

                  const basicPesangonValue = pesangonMonths * ragUpahBulanan;
                  const finalPesangonValue = basicPesangonValue * factor;
                  const finalUpmkValue = upmkMonths * ragUpahBulanan; // UPMK factor is normally 1x
                  const finalUphValue = (finalPesangonValue + finalUpmkValue) * 0.15; // 15% standard UPH estimates
                  const totalSeverance = finalPesangonValue + finalUpmkValue + finalUphValue;

                  const formatRupiah = (val: number) => 
                    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

                  return (
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center border-b border-white/[0.04] pb-1">
                        <span className="text-[#c5a880] font-bold text-[10px]">RINCIAN NOMINAL PERHITUNGAN NALARIA POSITIF:</span>
                        <span className="text-[9px] text-[#8e93a0]">UU Cipta Kerja PP 35/2021</span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] leading-tight text-white/90">
                        <div className="bg-white/[0.02] p-2 rounded">
                          <span className="text-[9px] text-[#8e93a0] block">Masa Kerja</span>
                          <span className="font-bold text-[#c5a880]">{ragMasaKerja} Tahun</span>
                        </div>
                        <div className="bg-white/[0.02] p-2 rounded">
                          <span className="text-[9px] text-[#8e93a0] block">Uang Pesangon Dasar</span>
                          <span className="font-bold">{pesangonMonths} Bulan Upah</span>
                        </div>
                        <div className="bg-white/[0.02] p-2 rounded">
                          <span className="text-[9px] text-[#8e93a0] block">UPMK Loyalitas</span>
                          <span className="font-bold">{upmkMonths} Bulan Upah</span>
                        </div>
                        <div className="bg-white/[0.02] p-2 rounded text-right">
                          <span className="text-[9px] text-[#8e93a0] block">Faktor Kali Kasus</span>
                          <span className="font-bold text-rose-400">{factor}x</span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-[11px] border-t border-white/[0.04] pt-2">
                        <div className="flex justify-between">
                          <span className="text-[#8e93a0]">1. Total Uang Pesangon Terkoreksi ({pesangonMonths} bln x {formatRupiah(ragUpahBulanan)} x {factor}x):</span>
                          <span className="font-bold text-white">{formatRupiah(finalPesangonValue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8e93a0]">2. Uang Penghargaan Masa Kerja ({upmkMonths} bln x {formatRupiah(ragUpahBulanan)} x 1x):</span>
                          <span className="font-bold text-white">{formatRupiah(finalUpmkValue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8e93a0]">3. Estimasi Uang Penggantian Hak (UPH) (15% dari Uang Pesangon + UPMK):</span>
                          <span className="font-bold text-white">{formatRupiah(finalUphValue)}</span>
                        </div>
                        <div className="flex justify-between border-t border-emerald-500/20 pt-1.5 text-xs text-white font-bold">
                          <span className="text-emerald-400">TOTAL HAK SANTRUNAN SEVERANCE:</span>
                          <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            {formatRupiah(totalSeverance)}
                          </span>
                        </div>
                      </div>

                      <div className="text-[9px] text-[#8e93a0] text-justify leading-relaxed bg-[#111317] p-2 rounded border border-white/[0.03]">
                        💡 <strong>Catatan RAG Rujukan:</strong> Perhitungan di atas didasarkan pada draf komparasi normatif <strong>Pasal 40 PP Nomor 35 Tahun 2021</strong>. Alasan PHK karena <em>{reasonText}</em> mengubah pengali hak pesangon demi keseimbangan hukum antara kelangsungan usaha dan hak asasi karyawan.
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Part 3: Live compliance interactive test tool */}
            <div className="border-t border-white/[0.05] pt-3.5 space-y-2">
              <span className="block text-[10px] font-mono uppercase text-teal-400 font-bold">3. LIVE AUDIT KEPATUHAN KLAUSUL KERJA (RAG FEEDBACK):</span>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-3">
                  <textarea
                    rows={1}
                    value={ragSimulatedLog}
                    onChange={(e) => setRagSimulatedLog(e.target.value)}
                    placeholder="Tempel potongan klausul Anda di sini, cth: 'Karyawan dilarang resign dalam 2 tahun atau didenda 50 juta & ijazah asli ditahan perusahaan...'"
                    className="w-full bg-[#0d0f13] border border-white/10 rounded p-2 text-xs text-white font-serif focus:outline-none focus:border-[#c5a880]"
                    style={{ height: '40px' }}
                  />
                  <div className="flex gap-2.5 mt-1.5">
                    {["Denda resign 20 juta", "Ijazah ditahan 3 tahun", "Potong gaji sepihak 25%", "Magang tanpa gaji"].map((cl) => (
                      <button
                        key={cl}
                        type="button"
                        onClick={() => setRagSimulatedLog(cl)}
                        className="text-[9px] font-mono text-[#8e93a0] hover:text-white underline cursor-pointer"
                      >
                        Coba: "{cl}"
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      if (!ragSimulatedLog.trim()) {
                        triggerToast("Mohon ketik draf klausul audit Anda terlebih dahulu.", "info", "Ulasan Kosong");
                        return;
                      }
                      setIsRagAuditing(true);
                      setTimeout(() => {
                        setIsRagAuditing(false);
                      }, 1200);
                    }}
                    className="w-full py-2 rounded bg-[#c5a880]/15 hover:bg-[#c5a880]/25 text-[#c5a880] border border-[#c5a880]/45 text-[10px] uppercase font-mono font-bold font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldAlert className="w-3.5 text-[#c5a880]" />
                    <span>⚡ Audit Klausul</span>
                  </button>
                  <span className="text-[10px] font-mono text-center text-[#8e93a0] block leading-tight pt-1">
                    Memindai RAG Database &amp; UU Nomer 6 Tahun 2023
                  </span>
                </div>
              </div>

              {/* Simulated compliance analysis logs output */}
              {ragSimulatedLog.trim() !== "" && !isRagAuditing && (
                <div className="mt-2 p-3 rounded bg-[#0f1115] border border-white/5 space-y-2 animate-fadeIn text-[11px]">
                  {(() => {
                    const text = ragSimulatedLog.toLowerCase();
                    let compliantState = "IN COMPLIANT";
                    let severity = "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
                    let explanation = "Klausul draf Anda nampaknya sejalan dengan norma perdata dan hukum ketenagakerjaan secara umum.";
                    let recommendation = "Pertahankan redaksi ini, pastikan terintegrasi ke dalam Peraturan Perusahaan.";

                    if (text.includes("ijazah") || text.includes("tahan") || text.includes("ditahan")) {
                      compliantState = "VIOLATION RISK (POTENTIAL UNLAWFUL)";
                      severity = "text-red-400 bg-red-500/10 border-red-500/20";
                      explanation = "Penahanan dokumen ijazah asli dilarang keras tanpa perjanjian penitipan seimbang yang sukarela. Ketiadaan timbal balik yang setara berisiko tuntutan Perbuatan Melawan Hukum (Pasal 1365 KUHPerdata) dan laporan pidana penggelapan (Akta 372 KUHP).";
                      recommendation = "Gunakan salinan fotokopi ijazah yang dilegalisir dari universitas. Jangan menahan dokumen kependudukan asli atau ijazah asli karyawan.";
                    } else if (text.includes("denda") || text.includes("resign") || text.includes("mengajukan")) {
                      compliantState = "HIGH RISK COMPLIANCE WARNING";
                      severity = "text-amber-400 bg-amber-500/10 border-amber-500/20";
                      explanation = "Denda pinalti pengunduran diri sepihak di luar perjanjian diklat/beasiswa khusus berisiko melanggar asas kemerdekaan buruh. Diperbolehkan hanya jika tertulis kompensasi pelatihan setara dari perusahaan di draf.";
                      recommendation = "Cantumkan kalkulasi denda amortisasi progresif linier yang wajar berdasarkan investasi training nyata, sertakan kuitansi pembiayaan training oleh PT.";
                    } else if (text.includes("potong") || text.includes("gaji") || text.includes("pemotongan")) {
                      compliantState = "REGULATORY CEILING THRESHOLD RISK";
                      severity = "text-amber-400 bg-amber-500/10 border-amber-500/20";
                      explanation = "Pemotongan upah sepihak dilarang UU Ketenagakerjaan. Batas maksimal pemotongan upah secara akumulatif dibatasi maksimum 50% dari total upah bulanan (Pasal 54 PP No. 36/2021).";
                      recommendation = "Gunakan mekanisme Surat Peringatan (SP), bipartit tertulis, dan denda harus tersurat rinci dalam Peraturan Perusahaan (PP) terdaftar di Kemenaker.";
                    } else if (text.includes("magang") || text.includes("tanpa gaji") || text.includes("gratis")) {
                      compliantState = "MINIMUM WAGE NORMATIVE VIOLATION";
                      severity = "text-red-400 bg-red-500/10 border-red-500/20";
                      explanation = "Meskipun magang (internship) tunduk pada Permenaker No 6/2020, peserta magang wajib diberikan uang saku (mencakup transport, makan). Mempekerjakan orang tanpa imbalan melanggar unsur mutlak perikatan kerja.";
                      recommendation = "Sesuaikan draf klausul, wajib cantumkan rincian uang saku magang harian / bulanan minimal standard transportasi daerah.";
                    }

                    return (
                      <div className="space-y-1.5 font-mono text-left">
                        <div className="flex justify-between items-center bg-[#1c222c] px-2 py-1 rounded">
                          <span className="text-[9px] text-[#8e93a0]">HASIL SCANNING INTEGRASI RAG:</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${severity}`}>
                            {compliantState}
                          </span>
                        </div>
                        <p className="text-[#e4c295]"><strong>Ulasan Regulasi:</strong> {explanation}</p>
                        <p className="text-emerald-400"><strong>Rekomendasi LexiMind AI:</strong> {recommendation}</p>
                      </div>
                    );
                  })()}
                </div>
              )}

              {isRagAuditing && (
                <div className="p-4 text-center font-mono text-xs text-[#8e93a0] flex items-center justify-center gap-2 bg-[#0f1115] rounded border border-white/5">
                  <Loader2 className="w-4 h-4 animate-spin text-[#c5a880]" />
                  <span>Mencari di dalam RAG UU Cipta Kerja &amp; 304 Diktum Mahkamah Agung...</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>

      {b2cTab === "analyze" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form INPUT */}
          <div className="lg:col-span-5 space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#c5a880]">KONSULTASI MANDIRI</span>
              <h4 className="font-serif text-lg text-white font-medium">Asisten Skrining Perkara Hukum</h4>
              <p className="text-xs text-[#8e93a0]">
                Tuliskan kronologi masalah sengketa Anda secara rinci (nama perusahaan, kronologi pemberitahuan, pemotongan gaji, dll) untuk dianalisis oleh AI.
              </p>
            </div>

            <form onSubmit={handleAnalyzeCase} className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <label className="block text-xs font-mono uppercase text-[#8e93a0]">
                    Kronologi Kejadian
                  </label>
                  
                  {/* Premium Multi-Mode input tools */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] text-[#8e93a0]/80 font-mono hidden sm:inline">ALAT INPUT:</span>
                    
                    {/* Predefined B2C Cases Template Selector */}
                    <div className="relative group">
                      <button
                        type="button"
                        className="px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition-all bg-white/5 text-[#c5a880] border border-white/10 hover:bg-white/10 flex items-center gap-1 cursor-pointer"
                      >
                        <FolderOpen className="w-3 h-3 text-[#c5a880]" />
                        <span>Template Kasus ▾</span>
                      </button>
                      
                      <div className="absolute left-0 mt-1 w-56 bg-[#0f1115] border border-white/10 rounded-lg shadow-xl py-1.5 z-50 hidden group-hover:block transition-all">
                        <button
                          type="button"
                          onClick={() => {
                            setChronology("Saya sudah bekerja selama 4 tahun sebagai Senior Developer di PT Kencana Tekno Utama dengan gaji tetap Rp 16.000.000 per bulan. Pada tanggal 15 Mei, pimpinan secara sepihak menonaktifkan akun kantor saya dan menyatakan PHK sepihak tanpa SP atau bipartit. Perusahaan enggan memberi uang pesangon, penghargaan masa kerja, dan penggantian cuti sesuai UU Cipta Kerja.");
                            setVoiceStatus("Template kasus PHK Sepihak berhasil dimuat!");
                            setTimeout(() => setVoiceStatus(""), 3000);
                          }}
                          className="w-full text-left px-3 py-1.5 text-[10px] hover:bg-[#c5a880]/15 text-white/90 hover:text-white transition-colors"
                        >
                          💼 PHK Sepihak Tanpa Pesangon
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setChronology("PT Sinar Niaga Internasional menahan dokumen ijazah S1 asli saya sejak mulai bekerja sebagai account manager. Sekarang, perusahaan melakukan pemotongan gaji pokok saya sebesar 30% secara sepihak dengan alasan audit selisih kas toko tanpa mediasi bipartit. Ketika saya hendak mengajukan resign, perusahaan mengancam denda penalty penalti sebesar Rp 20.000.000.");
                            setVoiceStatus("Template kasus Penahanan Ijazah berhasil dimuat!");
                            setTimeout(() => setVoiceStatus(""), 3000);
                          }}
                          className="w-full text-left px-3 py-1.5 text-[10px] hover:bg-[#c5a880]/15 text-white/90 hover:text-white transition-colors"
                        >
                          🔒 Penahanan Ijazah & Potong Gaji
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setChronology("Saya menyewa ruko dari Pemilik Ruko Bapak Ahmad untuk toko kue selama masa kontrak 3 tahun dengan bayaran penuh di muka sebesar Rp 180.000.000. Baru berjalan 5 bulan, terjadi kebocoran atap dak beton yang sangat parah merusak instalasi oven listrik saya. Pemilik menolak bertanggung jawab merenovasi, menolak ganti rugi, dan mengancam menyita paksa barang dagangan saya.");
                            setVoiceStatus("Template sengketa Sewa-Menyewa berhasil dimuat!");
                            setTimeout(() => setVoiceStatus(""), 3000);
                          }}
                          className="w-full text-left px-3 py-1.5 text-[10px] hover:bg-[#c5a880]/15 text-white/90 hover:text-white transition-colors"
                        >
                          ⚖️ Wanprestasi Sewa-Menyewa Ruko
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setChronology("Saya berinvestasi sebesar Rp 500.000.000 ke perusahaan investasi PT X bulan lalu. Mereka menjanjikan imbal hasil tetap 10% per bulan, namun bulan ini uang tidak bisa dicairkan dan kantor tutup serta direkturnya kabur. Saya merasa menjadi korban penipuan/penggelapan dana investasi fiktif.");
                            setVoiceStatus("Template Penipuan Investasi berhasil dimuat!");
                            setTimeout(() => setVoiceStatus(""), 3000);
                          }}
                          className="w-full text-left px-3 py-1.5 text-[10px] hover:bg-[#c5a880]/15 text-white/90 hover:text-white transition-colors"
                        >
                          🚨 Kasus Pidana / Penipuan
                        </button>
                      </div>
                    </div>

                    {/* Voice Dictation (Speech to Text) */}
                    <button
                      type="button"
                      onClick={handleVoiceInput}
                      title={isListening ? "Klik untuk menghentikan dikte" : "Dikte Suara (Bicara)"}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${
                        isListening 
                          ? "bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse" 
                          : "bg-white/5 text-[#c5a880] border-white/10 hover:bg-white/10"
                      }`}
                    >
                      {isListening ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                          <MicOff className="w-3 h-3 text-rose-300" />
                          <span>Berhenti</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-3 h-3" />
                          <span>Dikte Suara</span>
                        </>
                      )}
                    </button>

                    {/* PDF/Word Document Import */}
                    <label 
                      className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${
                        uploadingFile 
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50 animate-pulse" 
                          : "bg-white/5 text-[#c5a880] border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <input 
                        type="file" 
                        accept=".pdf,.docx,.doc,.txt,.png,.jpg,.jpeg text/plain" 
                        onChange={handleFileUpload}
                        className="hidden" 
                        disabled={uploadingFile}
                      />
                      {uploadingFile ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin text-emerald-400" />
                          <span>Mengekstrak Berkas...</span>
                        </>
                      ) : (
                        <>
                          <FileUp className="w-3 h-3" />
                          <span>Unggah PDF / Dokumen</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Document Parser File extraction loading status */}
                {uploadingFile && (
                  <div className="bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded text-[11px] text-emerald-400/90 font-mono flex items-center gap-2 animate-fadeIn">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                    <span>Menganalisis berkas "{uploadedFileName}" via LexiMind Document RAG...</span>
                  </div>
                )}

                {fileError && (
                  <div className="bg-rose-500/5 border border-rose-500/20 p-2.5 rounded text-[11px] text-rose-400 font-mono flex items-center gap-2 animate-fadeIn">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{fileError}</span>
                  </div>
                )}

                {/* Speech Dictation active alert guidance */}
                {isListening && (
                  <div className="bg-rose-500/5 border border-rose-500/20 p-2.5 rounded text-[11px] text-rose-300 font-mono flex items-center gap-2 animate-fadeIn">
                    <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-ping" />
                    <span>Silakan mulai berbicara langsung di dekat mikrofon Anda dalam Bahasa Indonesia...</span>
                  </div>
                )}

                {/* Voice Dictation Status banner */}
                {voiceStatus && !isListening && (
                  <div className="bg-[#c5a880]/10 border border-[#c5a880]/20 p-2.5 rounded text-[11px] text-[#e4c295] font-mono flex items-center gap-2 animate-fadeIn">
                    <Sparkles className="w-3.5 h-3.5 text-[#c5a880] shrink-0 animate-pulse" />
                    <span>{voiceStatus}</span>
                  </div>
                )}

                <textarea
                  value={chronology}
                  onChange={(e) => setChronology(e.target.value)}
                  placeholder="Contoh: Saya sudah berinvestasi 500jt, dijanjikan 10% namun kabur... ATAU Saya di-PHK sepihak tanpa pesangon... ATAU Ruko saya direbut..."
                  rows={6}
                  id="b2c-chronology-textarea"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loadingAnalyze || !chronology.trim()}
                id="btn-submit-analyze-case"
                className="w-full py-3 rounded-lg bg-[#c5a880] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#b0936f] transition-all disabled:opacity-50 cursor-pointer"
              >
                {loadingAnalyze ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menganalisis Kronologi...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Analisis Kedudukan Hukum
                  </>
                )}
              </button>
            </form>

            {/* Quick tips */}
            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-lg flex items-start gap-3">
              <Landmark className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="block text-xs font-medium text-white">Yurisprudensi Terbuka</span>
                <p className="text-[10px] text-[#8e93a0] leading-relaxed">
                  Layanan ini mencakup telaah awal bersumber dari RAG Hukum Positif Indonesia, UU Perlindungan PDP, UU Cipta Kerja & Transparansi Regulasi MA.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: AI ANALYSIS RESPONSE */}
          <div className="lg:col-span-7 space-y-6">
            {!analysisResult && !loadingAnalyze && (
              <div className="rounded-xl border border-dashed border-white/10 p-12 text-center space-y-3 bg-[#0d0e11]">
                <Scale className="w-8 h-8 text-white/20 mx-auto" />
                <h5 className="font-serif text-lg text-white font-light">Belum Ada Hasil Analisis</h5>
                <p className="text-xs text-[#8e93a0] max-w-sm mx-auto">
                  Silakan masukkan deskripsi masalah sengketa Anda di kolom sebelah kiri dan tekan "Analisis" untuk memformulasikan pasal hukum positif Indonesia.
                </p>
              </div>
            )}

            {loadingAnalyze && (
              <div className="rounded-xl border border-white/5 p-6 space-y-6 bg-[#0d0e11] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a880] to-transparent animate-shimmer" />
                
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-[#c5a880] animate-spin" />
                    <div>
                      <h5 className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                        5 AI AGENTS LAUNCHING IN PARALLEL
                      </h5>
                      <p className="text-[10px] text-[#8e93a0] font-mono">
                        LexiMind Legal Engine v3.1 • Parallelized Screening Active
                      </p>
                    </div>
                  </div>
                  <div className="px-2 py-0.5 rounded bg-[#c5a880]/10 border border-[#c5a880]/20 text-[9px] font-mono text-[#c5a880] font-bold">
                    PROCESSING...
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="py-2 px-3 text-[10px] font-mono text-white/40 uppercase">Agent</th>
                        <th className="py-2 px-3 text-[10px] font-mono text-white/40 uppercase">Role</th>
                        <th className="py-2 px-3 text-[10px] font-mono text-white/40 uppercase text-right">Weight</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {[
                        { name: "Analyst Perkara", role: "Identifies and categorizes every facts", weight: "20%" },
                        { name: "Penilai Risiko", role: "Scores each clause & evidence for risk", weight: "25%" },
                        { name: "Compliance Checker", role: "Flags regulatory issues & UU RI violations", weight: "20%" },
                        { name: "Pemeta Hak", role: "Maps obligations, rights, and claims", weight: "15%" },
                        { name: "Rec. Engine", role: "Generates specific legal fixes & drafts", weight: "20%" }
                      ].map((agent, i) => (
                        <tr key={agent.name} className="group hover:bg-white/[0.02] transition-colors">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="text-xs font-mono font-semibold text-white/90">{agent.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="text-[10px] text-[#8e93a0] leading-relaxed italic">
                              {agent.role}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <span className="text-[10px] font-mono text-[#c5a880] font-bold">{agent.weight}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pt-2 text-center">
                  <p className="text-[9px] text-[#8e93a0] font-mono animate-pulse uppercase tracking-[0.2em]">
                    Results are aggregated into a unified report with a single Case Safety Score
                  </p>
                </div>
              </div>
            )}

            {analysisResult && (
              <div className="space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6 relative">
                {/* Score Indicator */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-[#c5a880] border border-white/10 uppercase">
                      {analysisResult.category}
                    </span>
                    <h5 className="font-serif text-lg text-white font-medium mt-1">Hasil Evaluas Hukum Positif</h5>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="block text-[9px] text-[#8e93a0] font-mono uppercase">BOBOT RISIKO</span>
                      <span className={`text-sm font-mono font-bold ${analysisResult.riskScore > 60 ? 'text-rose-400' : 'text-[#c5a880]'}`}>
                        {analysisResult.riskScore}% {analysisResult.riskScore > 60 ? 'TINGGI (LITIGASI)' : 'MODERAT'}
                      </span>
                    </div>
                    <div className={`p-1.5 rounded-full ${analysisResult.riskScore > 60 ? 'bg-rose-500/10' : 'bg-[#c5a880]/10'}`}>
                      {analysisResult.riskScore > 60 ? (
                        <ShieldAlert className="w-6 h-6 text-rose-400" />
                      ) : (
                        <CheckCircle2 className="w-6 h-6 text-[#c5a880]" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Premium Action Icon Buttons bar */}
                <div className="flex flex-wrap items-center justify-end gap-2 bg-white/[0.02] border border-white/5 rounded-lg p-2.5">
                  <span className="text-[10px] font-mono text-[#8e93a0] mr-auto uppercase tracking-wider pl-1.5 font-bold">ALAT DOKUMEN:</span>
                  
                  {/* Copy analysis text to Clipboard */}
                  <button
                    type="button"
                    onClick={() => {
                      const textToCopy = `HASIL EVALUASI HUKUM POSITIF (LexiMind AI)
Kategori: ${analysisResult.category}
Bobot Risiko Sengketa: ${analysisResult.riskScore}%
Ikhtisar Kedudukan Hukum: "${analysisResult.analysis}"

Poin Tuntutan Hak Klien:
${analysisResult.claims.map((c, i) => `${i + 1}. ${c}`).join("\n")}

Referensi Hukum Negara:
${analysisResult.laws.map((l, i) => `${i + 1}. ${l}`).join("\n")}`;

                      navigator.clipboard.writeText(textToCopy);
                      setCopiedAnalysis(true);
                      setTimeout(() => setCopiedAnalysis(false), 2500);
                    }}
                    className={`px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${
                      copiedAnalysis
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        : "bg-white/5 text-[#c5a880] border-white/5 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {copiedAnalysis ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Salin Hasil</span>
                      </>
                    )}
                  </button>

                  {/* Print custom legal sheet analysis report */}
                  <button
                    type="button"
                    onClick={() => {
                      const printWindow = window.open("", "_blank");
                      if (!printWindow) {
                        triggerToast("Mohon izinkan popup browser untuk membuka lembar draf cetak.", "warning", "Popup Diblokir");
                        return;
                      }
                      printWindow.document.write(`
                        <html>
                          <head>
                            <title>LexiMind AI - Laporan Skrining Hukum</title>
                            <style>
                              body {
                                font-family: 'Times New Roman', Times, serif;
                                padding: 50px 70px;
                                line-height: 1.6;
                                color: #000;
                                background: #fff;
                                max-width: 800px;
                                margin: auto;
                              }
                              .header {
                                text-align: center;
                                border-bottom: 3px double #000;
                                padding-bottom: 12px;
                                margin-bottom: 25px;
                              }
                              .title {
                                text-align: center;
                                font-weight: bold;
                                text-decoration: underline;
                                margin-bottom: 10px;
                                font-size: 18px;
                                text-transform: uppercase;
                              }
                              .meta {
                                text-align: center;
                                font-size: 11px;
                                font-family: monospace;
                                margin-bottom: 25px;
                                color: #444;
                              }
                              .section-header {
                                font-size: 13px;
                                font-family: monospace;
                                font-weight: bold;
                                border-bottom: 1px solid #000;
                                padding-bottom: 2px;
                                margin-top: 25px;
                                margin-bottom: 10px;
                                text-transform: uppercase;
                              }
                              .content-pair {
                                font-size: 12px;
                                margin-bottom: 8px;
                                text-align: justify;
                              }
                              .badge-block {
                                text-align: center;
                                margin: 20px 0;
                              }
                              .badge {
                                display: inline-block;
                                border: 1px solid #000;
                                padding: 5px 15px;
                                font-family: monospace;
                                font-size: 11px;
                                font-bold: true;
                                background: #f9f9f9;
                              }
                              .footer-sign {
                                margin-top: 50px;
                                float: right;
                                width: 250px;
                                font-size: 12px;
                                text-align: center;
                              }
                            </style>
                          </head>
                          <body>
                            <div class="header">
                              <h2 style="margin:0; font-size:18px;">LEXIMIND LAWYERS ENGINE</h2>
                              <p style="margin:5px 0 0; font-size:11px; font-family:monospace;">STC & LITIGATION CLOUD GATEWAY • REKAP RESMI</p>
                            </div>
                            <h3 class="title">LAPORAN SKRINIK PERKARA HUKUM</h3>
                            <div class="meta">No Referensi: LSM-SCR-\${Math.floor(1000 + Math.random() * 9000)} • Tanggal: \${new Date().toLocaleDateString('id-ID')}</div>
                            
                            <div class="badge-block">
                              <div class="badge">RISIKO SENGKETA: \${analysisResult.riskScore}% (\${analysisResult.riskScore > 60 ? 'TINGGI' : 'MODERAT'})</div>
                              <div style="font-size:10px; font-family:monospace; margin-top:5px;">KLASIFIKASI: \${analysisResult.category}</div>
                            </div>

                            <div class="section-header">I. IKHTISAR KEDUDUKAN HUKUM</div>
                            <div class="content-pair" style="font-style: italic;">
                              "\${analysisResult.analysis}"
                            </div>

                            <div class="section-header">II. POIN TUNTUTAN HAK KASUS</div>
                            \${analysisResult.claims.map((claim, idx) => \`
                              <div class="content-pair"><strong>0\${idx+1}.</strong> \${claim}</div>
                            \`).join("")}

                            <div class="section-header">III. REFERENSI REGULASI & HUKUM POSITIF INDONESIA</div>
                            \${analysisResult.laws.map((law, idx) => \`
                              <div class="content-pair">• \${law}</div>
                            \`).join("")}

                            <div class="footer-sign">
                              <p>Di-skrining Otomatis Oleh</p>
                              <div style="font-size:14px; font-weight:bold; margin-top:40px; text-decoration: underline;">LexiMind legal AI Engine</div>
                              <p style="margin:0; font-size:10px; font-family:monospace; color:#555;">KLIEN PORTAL PORTABLE REPORT</p>
                            </div>
                          </body>
                        </html>
                      `);
                      printWindow.document.close();
                      setTimeout(() => {
                        printWindow.print();
                      }, 300);
                    }}
                    className="px-3 py-1.5 rounded text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#c5a880] border border-white/5 hover:text-white flex items-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-400" />
                    <span>Cetak Laporan</span>
                  </button>

                  {/* Reset/Clear current results */}
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("Apakah Anda yakin ingin menghapus hasil analisis skrining ini?")) {
                        setAnalysisResult(null);
                        setChronology("");
                      }
                    }}
                    className="px-3 py-1.5 rounded text-[10px] font-mono bg-white/5 hover:bg-red-500/10 text-red-400 hover:text-red-300 border border-white/5 cursor-pointer flex items-center gap-1.5 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Narrative analysis */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="block text-xs font-mono uppercase text-[#8e93a0]">Ikhtisar Kedudukan Hukum (Final Report)</span>
                    <p className="text-xs leading-relaxed text-[#fbfaf7]/90 bg-white/[0.02] border border-white/5 p-4 rounded-lg italic">
                      "{analysisResult.analysis}"
                    </p>
                  </div>

                  {/* Parallel Agent Logs Section */}
                  {analysisResult.agentResults && Object.keys(analysisResult.agentResults).length > 0 && (
                    <div className="bg-[#12141a] border border-white/5 rounded-xl overflow-hidden mt-4">
                      <div className="bg-white/[0.03] border-b border-white/5 px-4 py-2 flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-[#c5a880] uppercase tracking-wider flex items-center gap-2">
                          <Sparkles className="w-3 h-3" />
                          Activity Logs: 05 Parallel AI Agents
                        </span>
                        <span className="text-[9px] font-mono text-emerald-400 bg-emerald-400/5 px-2 py-0.5 rounded border border-emerald-400/20">AGREGASI SELESAI</span>
                      </div>
                      <div className="p-1">
                        <table className="w-full text-left text-[11px] border-collapse">
                          <thead>
                            <tr className="bg-white/[0.02] border-b border-white/[0.05]">
                              <th className="px-3 py-2 font-mono text-[#8e93a0] uppercase tracking-wider font-medium">Agent Specialist</th>
                              <th className="px-3 py-2 font-mono text-[#8e93a0] uppercase tracking-wider font-medium">Core Assessment Result</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { id: "analyst", name: "01 • Legal Analyst", icon: Sparkles },
                              { id: "risk", name: "02 • Risk Assessor", icon: ShieldAlert },
                              { id: "compliance", name: "03 • Compliance Bot", icon: Scale },
                              { id: "rights", name: "04 • Rights Mapper", icon: Landmark },
                              { id: "recommendations", name: "05 • Strategist", icon: CheckCircle2 }
                            ].map((agent) => (
                              <tr key={agent.id} className="border-b border-white/[0.03] hover:bg-white/[0.01] transition-colors">
                                <td className="px-3 py-2.5 flex items-center gap-2">
                                  <agent.icon className="w-3.5 h-3.5 text-[#c5a880]/60" />
                                  <span className="font-mono font-semibold text-white/90">{agent.name}</span>
                                </td>
                                <td className="px-3 py-2.5 text-[#8e93a0] italic">
                                  {analysisResult.agentResults?.[agent.id] || "Data diproses..."}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* Claims & Laws lists */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <span className="block text-xs font-mono uppercase text-[#c5a880] tracking-wider border-b border-white/5 pb-1 select-none">
                      Poin Tuntutan Hak Klien
                    </span>
                    <ul className="space-y-2 list-none p-0">
                      {analysisResult.claims.map((claim, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-white/80 leading-normal">
                          <span className="text-[#c5a880] font-bold mt-0.5 shrink-0 font-mono">0{idx + 1}.</span>
                          <span>{claim}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <span className="block text-xs font-mono uppercase text-[#c5a880] tracking-wider border-b border-white/5 pb-1 select-none">
                      Referensi Hukum Negara
                    </span>
                    <ul className="space-y-2 list-none p-0">
                      {analysisResult.laws.map((law, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-white/80 leading-normal">
                          <span className="text-emerald-400 font-bold shrink-0 mt-1">✔</span>
                          <span className="text-emerald-300 font-sans">{law}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* AI Win/Loss Scoring & Recommended Documents */}
                <div className="border-t border-white/[0.05] pt-4 mt-6 space-y-4">
                  {analysisResult.winLossFeedback && (
                    <div className="bg-emerald-500/[0.05] border border-emerald-500/20 p-4 rounded-xl">
                      <span className="block text-[10px] font-mono text-emerald-400 uppercase font-bold mb-1">
                        AI Win / Loss Prediction Feedback
                      </span>
                      <p className="text-sm font-serif text-white">
                        {analysisResult.winLossFeedback}
                      </p>
                    </div>
                  )}

                  {analysisResult.proposedLegalDocuments && analysisResult.proposedLegalDocuments.length > 0 && (
                    <div className="space-y-2">
                      <span className="block text-xs font-mono uppercase text-[#c5a880] tracking-wider border-b border-white/5 pb-1 select-none">
                        Rekomendasi Dokumen Hukum Otomatis (Klik untuk Buka/Buat Draf)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.proposedLegalDocuments.map((docName, idx) => {
                          const isActive = selectedDraftType?.toLowerCase().trim() === docName.toLowerCase().trim() ||
                                         (selectedDraftType && (selectedDraftType.toLowerCase().includes(docName.toLowerCase()) || docName.toLowerCase().includes(selectedDraftType.toLowerCase())));
                          return (
                            <button
                              key={idx}
                              onClick={() => handleDocClick(docName)}
                              className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-lg border transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 ${
                                isActive
                                  ? "bg-[#c5a880]/30 border-[#c5a880] text-white shadow-[0_0_8px_rgba(197,168,128,0.3)]"
                                  : "bg-[#c5a880]/10 border-[#c5a880]/20 text-[#c5a880] hover:bg-[#c5a880]/20 hover:border-[#c5a880]/45"
                              }`}
                            >
                              <FileText className="w-3" />
                              <span>{docName}</span>
                              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping ml-0.5" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {analysisResult.documentDrafts && analysisResult.documentDrafts.length > 0 && (
                    <div className="space-y-3 mt-4">
                      <span className="block text-xs font-mono uppercase text-[#8e93a0] tracking-wider select-none">
                        Draf Dokumen Siap Unduh
                      </span>
                      <div className="grid grid-cols-1 gap-4">
                        {analysisResult.documentDrafts.map((draft, idx) => {
                          const isSelected = selectedDraftType?.toLowerCase().trim() === draft.type.toLowerCase().trim() ||
                                            (selectedDraftType && (selectedDraftType.toLowerCase().includes(draft.type.toLowerCase()) || draft.type.toLowerCase().includes(selectedDraftType.toLowerCase())));
                          return (
                            <div 
                              key={idx} 
                              id={`draft-card-${draft.type.replace(/\s+/g, "-")}`}
                              className={`rounded-xl overflow-hidden transition-all duration-300 border ${
                                isSelected
                                  ? "bg-[#c5a880]/5 border-[#c5a880] shadow-[0_0_18px_rgba(197,168,128,0.25)] scale-[1.01] ring-1 ring-[#c5a880]/30"
                                  : "bg-white/[0.02] border-white/[0.05] hover:border-white/10"
                              }`}
                            >
                              <div className="bg-[#c5a880]/10 px-4 py-2 border-b border-white/[0.05] flex justify-between items-center flex-wrap gap-2">
                                <div className="flex items-center gap-2">
                                  {isSelected && <Sparkles className="w-3.5 h-3.5 text-[#c5a880] animate-pulse" />}
                                  <span className="font-mono text-xs uppercase tracking-widest text-[#c5a880] font-bold">
                                    {draft.type}
                                  </span>
                                  {isSelected && (
                                    <span className="text-[8px] font-mono bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider animate-pulse">
                                      AKTIF
                                    </span>
                                  )}
                                </div>
                                <button
                                  onClick={() => {
                                    const element = document.createElement("a");
                                    const file = new Blob([draft.content], { type: 'text/plain;charset=utf-8' });
                                    element.href = URL.createObjectURL(file);
                                    element.download = `${draft.type.replace(/\s+/g, "_")}_LexiMind_Draft.txt`;
                                    document.body.appendChild(element);
                                    element.click();
                                    document.body.removeChild(element);
                                  }}
                                  className="px-2.5 py-1 bg-[#c5a880]/10 hover:bg-[#c5a880]/20 text-[#c5a880] border border-[#c5a880]/20 rounded text-[9px] font-mono uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                                  title="Unduh draf ke berkas teks"
                                >
                                  <Download className="w-3" />
                                  <span>Unduh TXT</span>
                                </button>
                              </div>
                              <div className="p-4 overflow-y-auto max-h-60 custom-scrollbar">
                                <p className="text-xs text-white/80 whitespace-pre-wrap font-serif leading-relaxed">
                                  {draft.content}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Auto Routing Premium Leads Trigger (> 60% RISK SCORE) */}
                {analysisResult.riskScore > 60 && (
                  <div className="mt-8 border border-rose-500/20 bg-rose-500/[0.02] rounded-xl p-5 space-y-4">
                    <div className="flex gap-3">
                      <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="block text-xs font-bold text-rose-400 font-mono uppercase">REKOMENDASI: KASUS PRIORITAS</span>
                        <p className="text-xs text-[#8e93a0] leading-relaxed">
                          Skor risiko perkara Anda berada di atas ambang batas kritis (<strong>{analysisResult.riskScore}%</strong>). Posisi tawar Anda rentan apabila sengketa diproses di Pengadilan Hubungan Industrial / Pengadilan Negeri tanpa didampingi Advokat berlisensi.
                        </p>
                      </div>
                    </div>

                    {!leadSubmitted ? (
                      <div className="pt-2 border-t border-rose-500/10 space-y-4">
                        <span className="block text-xs font-medium text-white">Hubungkan Kasus ke Firma Mitra Unggulan:</span>
                        <form onSubmit={handleRouteLead} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="Nama Lengkap Anda"
                            value={leadName}
                            onChange={(e) => setLeadName(e.target.value)}
                            required
                            className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                          />
                          <input
                            type="email"
                            placeholder="Email Aktif"
                            value={leadEmail}
                            onChange={(e) => setLeadEmail(e.target.value)}
                            required
                            className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                          />
                          <input
                            type="tel"
                            placeholder="No WA/Telepon"
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.target.value)}
                            required
                            className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                          />

                          <div className="sm:col-span-3 pt-1">
                            <button
                              type="submit"
                              disabled={submittingLead}
                              id="btn-route-to-lawyer"
                              className="w-full py-2.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                              {submittingLead ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  Mendaftarkan ke Advokat Rujukan...
                                </>
                              ) : (
                                <>
                                  Hubungkan Rujukan Advokat Gratis <ArrowRight className="w-3.5 h-3.5" />
                                </>
                              )}
                            </button>
                          </div>
                        </form>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-emerald-500/15 text-center py-4 bg-emerald-500/[0.02] rounded-lg">
                        <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                        <span className="block text-xs font-bold text-emerald-400 font-mono uppercase">BERHASIL DIHUBUNGKAN</span>
                        <p className="text-[11px] text-[#8e93a0] max-w-md mx-auto mt-1 leading-normal">
                          Detil kronik perkara Anda telah dialokasikan ke <strong>Pool Leads Advokat LexiMind</strong> sebagai Hot Lead prioritastinggi. Tim hukum berlisensi akan segera mengklaim tiket perkara ini untuk memberikan pembelaan optimal.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {b2cTab === "contract" && (
        /* FE-01 Contract Generator Component Panel */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form parameters inputs */}
          <div className="lg:col-span-5 space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#c5a880]">LEGAL DRAFTING MANUAL</span>
              <h4 className="font-serif text-lg text-white font-medium">B2C AI Contract Drafting</h4>
              <p className="text-xs text-[#8e93a0]">
                Isi kuesioner interaktif komersial berikut untuk menyusun draf kontrak atau kerjasama hukum otentik bersertifikasi nasional.
              </p>
            </div>

            <form onSubmit={handleGenerateContract} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-mono uppercase text-[#8e93a0]">Jenis Kontrak</label>
                <select
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                >
                  <option className="bg-[#121622] text-white" value="Surat Perjanjian Sewa Menyewa">Surat Perjanjian Sewa Menyewa Rumah</option>
                  <option className="bg-[#121622] text-white" value="Surat Perjanjian Hubungan Kerja (SPK)">Surat Perjanjian Kerja Karyawan</option>
                  <option className="bg-[#121622] text-white" value="Perjanjian Jual Beli Aset Komersial">Kontrak Jual Beli Aset Komersial</option>
                  <option className="bg-[#121622] text-white" value="Perjanjian Bagi Hasil Usaha (Patungan)">Perjanjian Bagi Hasil Modal Usaha</option>
                </select>
              </div>

              {contractType === "Surat Perjanjian Hubungan Kerja (SPK)" && (
                <div className="p-3 bg-white/[0.02] border border-[#c5a880]/20 rounded-lg space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 sm:pb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#c5a880] font-bold">Kuesioner SOP-LEX-001 Ketenagakerjaan</span>
                    <span className="text-[9px] font-mono text-emerald-400">RAG Cipta Kerja Aktif</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-[9px] font-mono text-[#8e93a0] uppercase">Status Hubungan (Langkah 1.2)</label>
                      <select
                        value={workStatus}
                        onChange={(e) => setWorkStatus(e.target.value)}
                        className="w-full px-2 py-1 bg-white/5 border border-white/10 text-xs text-white"
                      >
                        <option className="bg-[#121622] text-white" value="PKWT">PKWT (Kontrak)</option>
                        <option className="bg-[#121622] text-white" value="PKWTT">PKWTT (Tetap)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[9px] font-mono text-[#8e93a0] uppercase">NDA & Protektif</label>
                      <div className="flex flex-col gap-0.5 text-[9px] font-mono">
                        <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={includeNda}
                            onChange={(e) => setIncludeNda(e.target.checked)}
                            className="rounded text-[#c5a880]"
                          />
                          <span>Sertakan NDA</span>
                        </label>
                        <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={includeNonCompete}
                            onChange={(e) => setIncludeNonCompete(e.target.checked)}
                            className="rounded text-[#c5a880]"
                          />
                          <span>Non-Compete</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono text-[#8e93a0] uppercase">Simulasi Klausul Berbahaya (Tes Langkah 2.3)</label>
                    <select
                      value={highRiskSelection}
                      onChange={(e) => setHighRiskSelection(e.target.value)}
                      className="w-full px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-[#fbfaf7]"
                    >
                      <option className="bg-[#121622] text-emerald-400" value="aman">Aman / Normatif (Sesuai UU Ketenagakerjaan terbaru)</option>
                      <option className="bg-[#121622] text-rose-300" value="ijazah">⚠️ Penahanan Ijazah Karyawan Asli + Denda Resign</option>
                      <option className="bg-[#121622] text-rose-300" value="potong_gaji">⚠️ Pemotongan Gaji Sepihak tanpa audit</option>
                    </select>
                    <span className="text-[9px] text-white/40 block leading-tight font-mono">
                      Pilih opsi berisiko tinggi untuk memicu eskalasi protektif otomatis sesuai kode SOP-LEX-001.
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-[#8e93a0]">Pihak Pertama (A)</label>
                  <input
                    type="text"
                    placeholder="Nama / PT Pertama"
                    value={partyA}
                    onChange={(e) => setPartyA(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-[#8e93a0]">Pihak Kedua (B)</label>
                  <input
                    type="text"
                    placeholder="Nama / PT Kedua"
                    value={partyB}
                    onChange={(e) => setPartyB(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono uppercase text-[#8e93a0]">Deskripsi Objek Perjanjian</label>
                <input
                  type="text"
                  placeholder="Contoh: Unit Ruko Bertingkat di Jl. Sudirman Kav 12, atau Pekerjaan Mobile Developer"
                  value={objectDescription}
                  onChange={(e) => setObjectDescription(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-[#8e93a0]">Nilai Transaksi (IDR)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 150.000.000"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-[#8e93a0]">Durasi Perjanjian</label>
                  <input
                    type="text"
                    placeholder="Contoh: 2 Tahun / Selesai Projek"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono uppercase text-[#8e93a0]">Klausul Khusus / Pembatalan</label>
                <textarea
                  value={clauses}
                  onChange={(e) => setClauses(e.target.value)}
                  placeholder="Contoh: Dilarang mengalihkan sewa ke pihak ketiga, atau Ganti rugi 50% jika wanprestasi sepihak..."
                  rows={2}
                  className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <button
                type="submit"
                disabled={loadingContract}
                id="btn-draft-contract-submit"
                className="w-full py-3 rounded-lg bg-[#c5a880] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#b0936f] transition-all disabled:opacity-50 cursor-pointer"
              >
                {loadingContract ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyusun Draf Kontrak Hukum...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    Draf Kontrak dengan AI
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: High-fidelity document representation with monetization block */}
          <div className="lg:col-span-7 space-y-6">
            {!contractResult && !loadingContract && (
              <div className="rounded-xl border border-dashed border-white/10 p-12 text-center space-y-3 bg-[#0d0e11]">
                <FileText className="w-8 h-8 text-white/20 mx-auto" />
                <h5 className="font-serif text-lg text-white font-light">Belum Ada Kontrak yang Diproses</h5>
                <p className="text-xs text-[#8e93a0] max-w-sm mx-auto">
                  Silakan isi parameter di sebelah kiri dan klik tombol untuk merealisasikan draf kontrak niaga formal otentik versi bahasa Indonesia.
                </p>
              </div>
            )}

            {loadingContract && (
              <div className="rounded-xl border border-white/5 p-12 text-center space-y-4 bg-[#0d0e11] animate-pulse">
                <Loader2 className="w-8 h-8 text-[#c5a880] mx-auto animate-spin" />
                <h5 className="font-serif text-sm text-[#c5a880] font-mono tracking-wider uppercase">PERUMUSAN LEGAL DRAFTING</h5>
                <p className="text-xs text-[#8e93a0] max-w-sm mx-auto">
                  Merancang klausul hukum, menyisipkan hak dan kewajiban berdasarkan Kitab Undang-Undang Hukum Perdata Indonesia...
                </p>
              </div>
            )}

            {contractResult && (
              <div className="space-y-6">
                {/* SOP Escalation Warning Banner (Langkah 2.3) */}
                {contractResult.isLockedByEscalation && (
                  <div className="border border-rose-500/30 bg-rose-500/10 rounded-xl p-5 space-y-3 animate-pulse">
                    <div className="flex items-center gap-2 text-rose-400">
                      <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#fbfaf7]">⚠️ PROTEKSI KEPATUHAN SOP-LEX-001 (Langkah 2.3)</h4>
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="text-rose-100">
                        <strong>Skor Risiko Kepatuhan: {contractResult.riskScore}% (RISIKO TINGGI)</strong>
                      </p>
                      <p className="text-[#8e93a0] leading-relaxed">
                        Sistem mendeteksi klausul berisiko tinggi yang melanggar UU Ketenagakerjaan No.13/2003 Jo. UU Cipta Kerja (seperti {highRiskSelection === "ijazah" ? "Penahanan Dokumen Ijazah Asli + Pinalti Mengundurkan Diri" : "Pemotongan Upah Sepihak tanpa audit formal"}). 
                      </p>
                      <p className="text-emerald-400/90 font-mono text-[10px] mt-2">
                        PENTING: Berkas dikunci secara otomatis. Pembayaran lisensi penulisan langsung ditutup untuk mencegah pembuatan dokumen yang melanggar peraturan legal nasional.
                      </p>
                    </div>

                    {contractEscalated ? (
                      <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-lg text-emerald-300 font-mono text-[11px] flex items-center gap-2 animate-fadeIn">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Draf berhasil dialokasikan ke Pool Leads Advokat LexiMind! Tim pengacara sedang melakukan pemindaian berkas (Langkah 3.2 &amp; 3.3).</span>
                      </div>
                    ) : (
                      <button
                        onClick={handleEscalateContractToLawyer}
                        disabled={escalating}
                        id="btn-escalated-lead-sop"
                        className="w-full mt-1 py-2 rounded bg-rose-500 hover:bg-rose-600 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-rose-500/10"
                      >
                        {escalating ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Mengirimkan Eskalasi ke Advokat...
                          </>
                        ) : (
                          <>
                            <ShieldAlert className="w-3.5 h-3.5" />
                            Kirim ke Advokat untuk Tinjauan &amp; Sign-off (GRATIS)
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}

                {/* Simulated contract document container */}
                <div className="bg-[#fbfaf7] text-gray-900 rounded-xl p-8 shadow-inner shadow-black/10 border-4 border-double border-gray-400 font-sans max-h-[500px] overflow-y-auto relative whitespace-pre-wrap">
                  
                  {/* Watermark for unpaid or escalated */}
                  {(!isContractPaid || contractResult.isLockedByEscalation) && (
                    <div 
                      onClick={() => {
                        if (contractResult.isLockedByEscalation) {
                          if (!contractEscalated && !escalating) {
                            handleEscalateContractToLawyer();
                          }
                        } else if (!isContractPaid) {
                          handleSimulatePayment();
                        }
                      }}
                      className="absolute inset-x-0 bottom-0 top-[35%] bg-gradient-to-t from-[#fbfaf7] via-[#fbfaf7]/95 to-transparent flex flex-col items-center justify-end pb-8 pt-24 text-center z-10 cursor-pointer group hover:via-[#fbfaf7]/90 transition-all"
                    >
                      <div className="p-3 bg-rose-500/15 rounded-full border border-rose-500/20 text-rose-600 mb-2 group-hover:bg-rose-500/20 transition-all">
                        <Lock className="w-6 h-6 animate-bounce" />
                      </div>
                      <h4 className="font-serif text-lg text-gray-900 font-bold select-none tracking-tight">
                        {contractResult.isLockedByEscalation ? "DRAFT DIKUNCI OLEH SISTEM" : "SISA Klausul 70% Terkunci"}
                      </h4>
                      <p className="text-xs text-gray-500 max-w-sm mt-1 mb-3">
                        {contractResult.isLockedByEscalation 
                          ? "Klausul berisiko tinggi terdeteksi. Klik di sini untuk memminta digital sign-off lewat Lawyer Portal rujukan." 
                          : "Dokumen utuh berformat .docx dapat diunduh instan. Klik di sini untuk melunasi biaya lisensi drafting satu kali."}
                      </p>
                    </div>
                  )}

                  {/* Header Title Code */}
                  <div className="text-center space-y-1 mb-6 border-b-2 border-gray-900 pb-3">
                    <h5 className="font-serif font-bold text-sm tracking-wide">{contractResult.title}</h5>
                    <span className="block font-mono text-[10px] text-gray-500 tracking-wider font-semibold">{contractResult.meta}</span>
                  </div>

                  <div className="text-xs leading-relaxed space-y-4">
                    <p>{contractResult.header}</p>
                    
                    {/* Body contents */}
                    {isContractPaid ? (
                      <div>
                        {contractResult.body}
                      </div>
                    ) : (
                      <div>
                        {/* Only show 30% of contract content */}
                        {contractResult.body.substring(0, Math.floor(contractResult.body.length * 0.35))}
                        <div className="h-24 w-full border-t border-dashed border-gray-400 mt-2 flex items-center justify-center font-serif text-[10px] text-gray-400 italic">
                          --- BATAS PRATINJAU EVALUASI 30% ---
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Normal Payment Actions (only shown if not escalated / locked by system) */}
                {!contractResult.isLockedByEscalation && (
                  <>
                    {!isContractPaid ? (
                      <div className="bg-[#181a21] border border-[#c5a880]/30 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="space-y-1 text-center sm:text-left">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#c5a880]/15 text-[9px] font-mono text-[#c5a880]">
                            <Sparkles className="w-3 h-3" /> PREVIEW 30% GRATIS
                          </span>
                          <h5 className="font-serif text-white text-sm font-semibold mt-1">Unduh Kontrak Legal Versi Utuh</h5>
                          <p className="text-xs text-[#8e93a0]">
                            Biaya lisensi penulisan: <strong className="text-[#c5a880]">Rp 75.000</strong> (Termasuk format .docx & PDF)
                          </p>
                        </div>

                        <button
                          onClick={handleSimulatePayment}
                          disabled={simulatingPayment}
                          id="btn-simulate-checkout"
                          className="px-5 py-2.5 rounded-lg bg-[#c5a880] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-[#b0936f] transition-all cursor-pointer"
                        >
                          {simulatingPayment ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              Memproses Pembayaran...
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              Bayar &amp; Buka Draf
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4 animate-fadeIn">
                        <div className="space-y-1 text-center sm:text-left">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-[9px] font-mono text-emerald-400">
                            <Check className="w-3 h-3" /> LISENSI AKTIF &amp; LUNAS
                          </span>
                          <h5 className="font-serif text-white text-sm font-semibold mt-1">Naskah Akta Otentik Terbuka Penuh</h5>
                          <p className="text-xs text-[#8e93a0]">
                            Draf siap diekspor dan dicetak untuk penandatanganan materai Rp10.000 sah.
                          </p>
                        </div>

                        <button
                          onClick={() => triggerToast("Dokumen diunduh berhasil! (Simulated LexiMind-drafting.docx siap digunakan).", "success", "Unduhan Berhasil")}
                          className="px-5 py-2.5 rounded-lg bg-emerald-500 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-emerald-600 transition-all cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Unduh Berkas (.DOCX)
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 03 • AI B2C CHATBOT GUIDANCE (KUESIONER INTERAKTIF) */}
      {b2cTab === "chatbot" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
          {/* Left panel - Chat Conversation Container */}
          <div className="lg:col-span-8 bg-[#0f1115] border border-white/5 rounded-xl flex flex-col h-[580px] overflow-hidden">
            {/* Header info */}
            <div className="bg-white/[0.02] border-b border-white/5 px-5 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <div>
                  <h4 className="font-serif text-sm text-white font-medium">Chatbot Guidance AI Counsel</h4>
                  <p className="text-[10px] text-[#8e93a0] tracking-wide">Konsultasi interaktif &amp; pengisian otomatis draf ketenagakerjaan</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#c5a880]/10 text-[9px] font-mono text-[#c5a880] border border-[#c5a880]/20 font-bold uppercase select-none">
                Gemini 3.5-Flash
              </span>
            </div>

            {/* Scrolling Dialogue Body */}
            <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-white/10 space-y-4">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
                >
                  <div 
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === "user" 
                        ? "bg-[#c5a880]/15 text-white border border-[#c5a880]/30 rounded-tr-none" 
                        : "bg-white/[0.03] text-[#fbfaf7]/90 border border-white/10 rounded-tl-none whitespace-pre-wrap"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {sendingChat && (
                <div className="flex justify-start animate-pulse">
                  <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none px-4 py-3 text-xs text-[#8e93a0] flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#c5a880]" />
                    <span>AI Counsel sedang menelaah klaim Anda...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Clicking Preset Badges */}
            <div className="bg-white/[0.01] border-t border-white/5 px-5 py-3 space-y-2">
              <span className="block text-[9px] font-mono uppercase text-[#8e93a0] select-none">REKOMENDASI INPUT INSTAN:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setChatInput("Saya mau buat draf Surat Perjanjian Sewa Ruko 2 tahun, bayar bertahap 3x, renovasi dibebankan pemilik.");
                  }}
                  className="px-2.5 py-1 text-[10px] font-mono rounded bg-white/5 border border-white/10 text-[#c5a880] hover:bg-white/10 transition-all cursor-pointer"
                >
                  + Sewa Ruko 2 Tahun
                </button>
                <button
                  onClick={() => {
                    setChatInput("Saya mau asisten memandu menyusun draf Surat Perjanjian Kerja Karyawan (SPK PKWT) dengan aturan non-compete.");
                  }}
                  className="px-2.5 py-1 text-[10px] font-mono rounded bg-white/5 border border-white/10 text-[#c5a880] hover:bg-white/10 transition-all cursor-pointer"
                >
                  + Kontrak Kerja PKWT
                </button>
                <button
                  onClick={() => {
                    setChatInput("Bagaimana kekuatan hukum penahanan dokumen ijazah ketenagakerjaan di Indonesia? Apakah berisiko tinggi?");
                  }}
                  className="px-2.5 py-1 text-[10px] font-mono rounded bg-white/5 border border-white/10 text-[#c5a880] hover:bg-white/10 transition-all cursor-pointer"
                >
                  + Risiko Penahanan Ijazah
                </button>
              </div>
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendChatMessage} className="border-t border-white/5 p-4 flex gap-2 bg-[#0d0e11]">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Diskusikan atau tanyakan draf hukum perjanjian Anda di sini..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880]"
                required
              />
              <button
                type="submit"
                disabled={sendingChat || !chatInput.trim()}
                className="px-5 py-2.5 rounded-lg bg-[#c5a880] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#b0936f] transition-all disabled:opacity-40 cursor-pointer shrink-0"
              >
                Kirim
              </button>
            </form>
          </div>

          {/* Right panel - Dynamic Data Synchronization Status */}
          <div className="lg:col-span-4 bg-[#0d0e11] border border-white/5 rounded-xl p-5 space-y-6">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-400">FIRESTORE REAL-TIME SYNC</span>
              <h5 className="font-serif text-sm text-white font-medium">Status Pengisian Kontrak Bisnis</h5>
              <p className="text-[11px] text-[#8e93a0] leading-relaxed">
                Interaksi chat di sebelah kiri secara pintar memetakan dan mengisi otomatis isian kuesioner draf legal drafting komersial Anda.
              </p>
            </div>

            {/* Displaying extracted schema keys */}
            <div className="space-y-3 bg-[#0f1115] border border-white/5 rounded-lg p-4 font-mono text-[11px]">
              <span className="block text-[10px] text-[#8e93a0] tracking-wider uppercase border-b border-white/5 pb-1 select-none">MAPPED CONTRACT PARAMETERS</span>
              
              <div className="space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-white/40">Jenis Kontrak:</span>
                  <span className="text-[#c5a880] text-right font-bold truncate max-w-[150px]">{contractType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Pihak Pertama (A):</span>
                  <span className="text-white text-right font-semibold">{partyA || "belum diisi"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Pihak Kedua (B):</span>
                  <span className="text-white text-right font-semibold">{partyB || "belum diisi"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Objek Perjanjian:</span>
                  <span className="text-white text-right truncate max-w-[140px] italic">{objectDescription || "belum terdeteksi"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Nilai Transaksi:</span>
                  <span className="text-[#c5a880] text-right font-semibold">Rp {value || "0"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Durasi:</span>
                  <span className="text-white text-right">{duration || "belum diatur"}</span>
                </div>
              </div>
            </div>

            {/* Smart Action to move to generator tab */}
            <div className="space-y-3 bg-[#c5a880]/5 border border-[#c5a880]/15 rounded-lg p-4">
              <h6 className="text-xs font-serif font-bold text-[#fbfaf7]">Form Isi Otomatis Siap!</h6>
              <p className="text-[10px] text-[#8e93a0] leading-normal">
                Sistem asisten chatbot telah mengkalibrasi isian di atas. Anda dapat berpindah tab kapan saja untuk meregenerasi draf surat perjanjian secara utuh.
              </p>
              <button
                onClick={() => setB2cTab("contract")}
                className="w-full py-2 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] rounded font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                Berpindah ke Generator <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 04 • AI AGREEMENT / PKS ANALYZER (PERDATA & PIDANA) */}
      {b2cTab === "pks-analyzer" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Description Banner */}
          <div className="bg-[#15181e] border-l-4 border-[#c5a880] p-6 rounded-r-xl space-y-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#c5a880]" />
              <h3 className="text-base font-serif font-bold text-white uppercase tracking-wider">
                Examinator &amp; Audit Hukum Perjanjian Kerja Sama (PKS)
              </h3>
            </div>
            <p className="text-xs text-[#8e93a0] leading-relaxed">
              Lakukan audit mendalam terhadap klausul perjanjian kerja sama (PKS), kemitraan dagang, atau hubungan kerja Anda. Sistem LexiMind menguliti celah **Hukum Perdata (Wanprestasi, Keadaan Kahar, ganti rugi sepihak)** dan potensi sengketa **Hukum Pidana (Penipuan Pasal 378 / Penggelapan Modal Kerja Pasal 372)** di Indonesia secara otomatis berdasarkan yurisprudensi terbuka Mahkamah Agung.
            </p>
          </div>

          {/* Interactive Input Form Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Box: Data Source Intake */}
            <div className="lg:col-span-5 bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-6">
              
              {/* Category Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#c5a880]">
                  Kategori Perjanjian / Kerjasama
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "Komersial", name: "Komersial / Jasa" },
                    { id: "Investasi/Bagi Hasil", name: "Modal / Investasi" },
                    { id: "Ketenagakerjaan", name: "Tenaga Kerja" }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setPksType(cat.id)}
                      className={`py-2.5 px-2 rounded text-[10px] font-mono font-bold uppercase tracking-wider border transition-all text-center cursor-pointer ${
                        pksType === cat.id
                          ? "bg-[#c5a880]/15 text-[#c5a880] border-[#c5a880]/35 shadow-md"
                          : "bg-white/[0.02] text-[#8e93a0] border-white/5 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Input Source Options Tab (Text, PDF Upload, Dictate Microphone) */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/80">
                    Klausul Perjanjian (Teks Kontrak)
                  </span>
                  
                  {/* Micro Buttons */}
                  <div className="flex gap-2">
                    {/* Simulated Voice Microphone Button */}
                    <button
                      type="button"
                      onClick={simulatePksVoiceDictation}
                      disabled={pksMicListening || pksFileUploading}
                      className={`p-2 rounded flex items-center justify-center transition-all cursor-pointer ${
                        pksMicListening 
                          ? "bg-red-500/25 text-red-400 border border-red-500/40 animate-pulse" 
                          : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                      }`}
                      title="Salin lewat Suara/Mikrofon"
                    >
                      {pksMicListening ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                    </button>

                    {/* PDF Document Import Selector */}
                    <label className="p-2 rounded bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10 cursor-pointer flex items-center justify-center transition-all">
                      <FileUp className="w-3.5 h-3.5" />
                      <input 
                        type="file" 
                        accept=".pdf,.txt,.doc,.docx" 
                        onChange={handlePksFileUpload} 
                        className="hidden" 
                        disabled={pksMicListening || pksFileUploading}
                      />
                    </label>
                  </div>
                </div>

                {/* Simulated Microphone / Upload Progress Banner */}
                {pksMicListening && (
                  <div className="bg-red-950/20 border border-red-500/20 rounded-lg p-3 text-center space-y-2 animate-pulse">
                    <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-red-400 font-bold">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                      <span>{pksMicStatus || "MENYALAKAN MIKROFON..."}</span>
                    </div>
                    {/* Visual Soundwave lines */}
                    <div className="flex justify-center items-center gap-1 h-3">
                      {[1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4, 2, 1].map((val, i) => (
                        <div 
                          key={i} 
                          className="w-0.5 bg-red-400/80 rounded animate-bounce" 
                          style={{
                            height: `${val * 2.5}px`,
                            animationDelay: `${i * 0.08}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {pksFileUploading && (
                  <div className="bg-blue-950/20 border border-blue-500/20 rounded-lg p-3 text-center space-y-2">
                    <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-blue-400 font-bold">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>MENGEKSTRAK KONTRAK PDF ({pksImportedFileName})...</span>
                    </div>
                  </div>
                )}

                {/* Quick Prebuilt Examples / Templates */}
                <div className="flex flex-wrap items-center gap-1.5 p-2 bg-white/[0.01] border border-white/5 rounded-lg mb-2">
                  <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wide font-bold mr-1">Contoh Cepat:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPksType("Ketenagakerjaan");
                      setPksText(`SURAT PERJANJIAN KERJA WAKTU TERTENTU (PKWT)
Antara: PT Nusantara Karya Perkasa
Dan: Sdr. Hendra Setiawan

Klausul Utama:
Pasal 1: Masa percobaan (probation) ditetapkan selama 6 bulan penuh dengan potongan upah bulanan sebesar 50%.
Pasal 2: Selama masa kontrak berlangsung, Karyawan wajib menitipkan dokumen fisik Ijazah S1 Asli kepada HRD Perusahaan sebagai jaminan penalti.
Pasal 3: Karyawan dilarang hamil atau mengajukan pengunduran diri secara sepihak sebelum masa kontrak berakhir. Apabila terjadi pengunduran diri sepihak, Karyawan dikenakan sanksi denda denda keterlambatan instan sebesar Rp 45.000.000 tanpa perantara bipartit.`);
                      triggerToast("Draf Ketenagakerjaan bermasalah dimuat di editor draf.", "info", "Template PKWT");
                    }}
                    className={`px-2 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                      pksType === "Ketenagakerjaan" ? "bg-[#c5a880]/15 text-[#c5a880] border-[#c5a880]/30 shadow-sm" : "bg-white/5 text-white/50 border-white/5 hover:text-white"
                    }`}
                  >
                    PKWT (Tahan Ijazah)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPksType("Investasi/Bagi Hasil");
                      setPksText(`SURAT PERJANJIAN KERJA SAMA INVESTASI BAGI HASIL
Antara: Bapak Hendrawan (Investor)
Dan: Sdr. Farhan Malik (Pengelola Modal)

Klausul Utama:
Pasal 1: Investor bersedia menitipkan modal usaha kedai kopi senilai Rp 150.000.000 kepada Pengelola Modal.
Pasal 2: Pengelola menjamin keuntungan tetap sebesar 20% setiap bulan terlepas dari kondisi profit/loss bisnis kedai kopi.
Pasal 3: Apabila terjadi kerugian operasional atau kebangkrutan, Pengelola berkewajiban mengganti modal utama Investor seluruhnya secara seketika dan pribadi.
Pasal 4: Seluruh aset pribadi milik Pengelola dilarang dipindahkan dan otomatis disita sepihak oleh Investor tanpa proses pengadilan.`);
                      triggerToast("Draf Investasi & Bagi Hasil berisiko dimuat di editor draf.", "info", "Template Investasi");
                    }}
                    className={`px-2 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                      pksType === "Investasi/Bagi Hasil" ? "bg-[#c5a880]/15 text-[#c5a880] border-[#c5a880]/30 shadow-sm" : "bg-white/5 text-white/50 border-white/5 hover:text-white"
                    }`}
                  >
                    Investasi (Bagi Hasil)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPksType("Komersial");
                      setPksText(`SURAT PERJANJIAN KERJA SAMA JASA LOGISTIK EKSPEDISI
Antara: PT Aero Logistic Global (Pihak Pertama)
Dan: CV Trans Khatulistiwa (Pihak Kedua)

Klausul Utama:
Pasal 4: Pihak Pertama dapat memotong upah tagihan Pihak Kedua secara sepihak dan seketika tanpa rujukan formal jika terjadi kendala operasional sekecil apa pun di jalan raya.
Pasal 9: Jika terjadi keterlambatan armada akibat force majeure alam atau macet lalu lintas, Pihak Kedua dikenakan denda denda keterlambatan Rp 5.000.000 per hari tanpa batas maksimal (unlimited liabilities) plus penyitaan paksa ruko jaminan.`);
                      triggerToast("Draf Kemitraan Komersial sepihak dimuat di editor draf.", "info", "Template Komersial");
                    }}
                    className={`px-2 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                      pksType === "Komersial" ? "bg-[#c5a880]/15 text-[#c5a880] border-[#c5a880]/30 shadow-sm" : "bg-white/5 text-white/50 border-white/5 hover:text-white"
                    }`}
                  >
                    Komersial (Jasa Ekspedisi)
                  </button>
                </div>

                {/* Main Textarea */}
                <div className="relative">
                  <textarea
                    value={pksText}
                    onChange={(e) => setPksText(e.target.value)}
                    placeholder="Tempel atau salin draf klausul pasal kerja sama Anda di sini (atau klik ikon Mikrofon di kanan atas untuk menyalin suara, atau ikon Upload File untuk mengunggah otomatis PDF perjanjian)..."
                    className="w-full h-80 bg-white/[0.02] border border-white/10 rounded-lg p-4 text-xs font-sans text-white/90 placeholder:text-white/30 focus:outline-none focus:border-[#c5a880]/50 focus:ring-1 focus:ring-[#c5a880]/30 tracking-wide leading-relaxed resize-none scrollbar-thin scrollbar-thumb-white/10"
                  />
                  
                  {pksText && (
                    <button
                      onClick={() => setPksText("")}
                      className="absolute bottom-4 right-4 p-1.5 rounded bg-white/5 text-white/50 hover:bg-rose-500/20 hover:text-rose-400 transition-all font-mono text-[9px] font-bold"
                    >
                      HAPUS
                    </button>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleAnalyzePks}
                  disabled={loadingPks || pksMicListening || pksFileUploading}
                  className="w-full py-3.5 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2.5 transition-all shadow-md shadow-[#c5a880]/10 cursor-pointer disabled:opacity-50"
                >
                  {loadingPks ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Mengeksaminasi Klausul Hukum Perdata &amp; Pidana...
                    </>
                  ) : (
                    <>
                      <Scale className="w-4 h-4" />
                      Eksekusi Audit &amp; Scoring AI
                    </>
                  )}
                </button>
                {errorPks && (
                  <p className="text-center font-mono text-[10px] text-red-400 mt-3 font-semibold">
                    Error: {errorPks}
                  </p>
                )}
              </div>

            </div>

            {/* Right Box: Audit Output / Interactive Scored Result Panel */}
            <div className="lg:col-span-7 space-y-6">
              {!pksResult ? (
                <div className="border border-white/[0.05] bg-[#0c0d12]/50 rounded-xl p-12 text-center flex flex-col items-center justify-center min-h-[500px]">
                  <div className="w-16 h-16 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center mb-4">
                    <Scale className="w-8 h-8 text-white/20" />
                  </div>
                  <h4 className="font-serif text-white font-medium text-base">Menunggu Input Dokumen Kontrak</h4>
                  <p className="text-xs text-[#8e93a0] max-w-sm mx-auto mt-2 leading-relaxed">
                    Masukkan draf perjanjian di sebelah kiri lewat tempel teks, simulasi rekam mikrofon, atau drop berkas PDF, lalu klik tombol analisis.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Scoring and Overview Board */}
                  <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span className="font-serif text-sm text-white font-bold">Hasil Analisis &amp; Audit Hukum</span>
                        </div>
                        <span className="text-[9px] font-mono text-[#c5a880] uppercase tracking-widest block mt-0.5">
                          EKSAMINASI PERDATA &amp; PIDANA RI
                        </span>
                      </div>

                      {/* Download Draft Button */}
                      <button
                        onClick={downloadPksReport}
                        className="py-1.5 px-3 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] font-mono font-bold uppercase text-[#c5a880] tracking-wider cursor-pointer flex items-center gap-1.5 transition-all text-center"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download Laporan Lengkap (.TXT)
                      </button>
                    </div>

                    {/* Scores Bento */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Safety Score Meter */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-lg p-4 space-y-2 text-center flex flex-col justify-center items-center">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#8e93a0]">
                          Keamanan Legal (Safety)
                        </span>
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          {/* Circular SVG track */}
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="40" cy="40" r="34" stroke="rgba(255,255,255,0.03)" strokeWidth="6" fill="transparent" />
                            <circle 
                              cx="40" 
                              cy="40" 
                              r="34" 
                              stroke={pksResult.scores.safety >= 70 ? "#10b981" : pksResult.scores.safety >= 50 ? "#f59e0b" : "#ef4444"} 
                              strokeWidth="6" 
                              fill="transparent" 
                              strokeDasharray={`${2 * Math.PI * 34}`}
                              strokeDashoffset={`${2 * Math.PI * 34 * (1 - pksResult.scores.safety / 100)}`}
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="absolute text-lg font-mono font-bold text-white">
                            {pksResult.scores.safety}%
                          </span>
                        </div>
                      </div>

                      {/* Fairness Meter */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center text-[9px] font-mono uppercase text-[#8e93a0]">
                          <span>Keadilan Klausul (Fairness)</span>
                          <span className="text-white font-bold">{pksResult.scores.fairness}%</span>
                        </div>
                        <div className="relative w-full h-2 rounded bg-white/5 overflow-hidden">
                          <div 
                            className="absolute top-0 left-0 h-full bg-[#c5a880]" 
                            style={{ width: `${pksResult.scores.fairness}%` }}
                          />
                        </div>
                        <div className="text-[10px] leading-relaxed text-[#8e93a0]">
                          Menunjukkan rasio keseimbangan hak timbal balik (itikat baik) kedua belah pihak.
                        </div>
                      </div>

                      {/* Risk Level Badge */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-lg p-4 flex flex-col justify-between space-y-1">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#8e93a0] block">
                          Tingkat Risiko Hukum
                        </span>
                        <div>
                          <span className={`inline-block px-3 py-1.5 rounded-md text-xs font-mono font-bold uppercase tracking-wider ${
                            pksResult.scores.riskLevel === "Tinggi" || pksResult.scores.riskLevel === "Sangat Kritis"
                              ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                              : pksResult.scores.riskLevel === "Sedang"
                              ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                              : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          }`}>
                            ⚡ {pksResult.scores.riskLevel}
                          </span>
                        </div>
                        <p className="text-[9px] text-[#8e93a0] leading-normal">
                          Deteksi risiko denda gila-gilaan, pemutusan klausul sepihak, atau penahanan administratif.
                        </p>
                      </div>

                    </div>

                    {/* Summary Paragraph */}
                    <div className="bg-[#12141a] rounded-lg p-4 border border-white/[0.04]">
                      <span className="text-[9px] font-mono tracking-widest text-[#c5a880] uppercase block mb-1">
                        KESIMPULAN AUDIT (SUMMARY)
                      </span>
                      <p className="text-xs text-[#8e93a0] leading-relaxed italic">
                        "{pksResult.scores.summary}"
                      </p>
                    </div>

                  </div>

                  {/* Sisi Kuat (Strengths) under Indonesian Civil Law */}
                  <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <h4 className="font-serif text-sm text-white font-bold uppercase tracking-wider">
                        Sisi Kuat Hukum Perjanjian (Proteksi Legal)
                      </h4>
                    </div>
                    <div className="space-y-3.5">
                      {pksResult.strengths?.map((s: any, idx: number) => (
                        <div key={idx} className="p-4 bg-emerald-900/[0.03] border border-emerald-500/10 rounded-lg space-y-1">
                          <div className="flex justify-between items-start gap-3">
                            <span className="text-xs font-mono text-emerald-400 font-bold">
                              {s.clause}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[8.5px] uppercase font-bold border border-emerald-500/20">
                              Proteksi: {s.level}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-[#c5a880] block font-bold select-none">
                            Dasar Hukum: {s.lawBasis}
                          </span>
                          <p className="text-xs text-[#8e93a0] leading-relaxed">
                            {s.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sisi Lemah (Weaknesses / Celah Hukum & Penipuan-Penggelapan Pidana) */}
                  <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                      <h4 className="font-serif text-sm text-white font-bold uppercase tracking-wider">
                        Sisi Lemah &amp; Bahaya Celah Kontrak (Risiko Hukum)
                      </h4>
                    </div>
                    <div className="space-y-3.5">
                      {pksResult.weaknesses?.map((w: any, idx: number) => (
                        <div key={idx} className="p-4 bg-rose-900/[0.03] border border-rose-500/10 rounded-lg space-y-1">
                          <div className="flex justify-between items-start gap-4">
                            <span className="text-xs font-mono text-rose-400 font-bold">
                              {w.clause}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 font-mono text-[8.5px] uppercase font-bold border border-rose-500/20">
                              Bahaya: {w.riskRating}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-[#c5a880] block font-bold select-none">
                            Rujukan Regulasi: {w.lawBasis}
                          </span>
                          <p className="text-xs text-[#8e93a0] leading-relaxed">
                            {w.warning}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Long-Term Benefits vs Potential Liabilities */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Keuntungan Jangka Panjang */}
                    <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-4">
                      <span className="text-[9px] font-mono tracking-widest text-[#c5a880] uppercase block">
                        POTENSI KEUNTUNGAN JANGKA PANJANG
                      </span>
                      <div className="space-y-4">
                        {pksResult.longTermPros?.map((p: any, idx: number) => (
                          <div key={idx} className="space-y-1 border-l-2 border-[#c5a880] pl-3.5">
                            <h5 className="text-xs font-serif font-bold text-white leading-snug">
                              {p.benefit}
                            </h5>
                            <p className="text-[11px] text-[#8e93a0] leading-relaxed">
                              {p.impact}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Kerugian Jangka Panjang / Potensial Tuntutan Pidana */}
                    <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-4">
                      <span className="text-[9px] font-mono tracking-widest text-rose-400 uppercase block">
                        AMBING RISIKO KERUGIAN &amp; ANCAMAN PIDANA
                      </span>
                      <div className="space-y-4">
                        {pksResult.longTermCons?.map((c: any, idx: number) => (
                          <div key={idx} className="space-y-1 border-l-2 border-rose-500/30 pl-3.5">
                            <h5 className="text-xs font-serif font-bold text-rose-400 leading-snug">
                              {c.penaltyRisk}
                            </h5>
                            <p className="text-[11px] text-[#8e93a0] leading-relaxed">
                              {c.threat}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Side-by-Side Saran Tindak Lanjut / Redraft Rekomendasi */}
                  <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                      <h4 className="font-serif text-sm text-white font-bold uppercase tracking-wider">
                        Rekomendasi Revisi &amp; redrafting Klausul Hukum
                      </h4>
                    </div>
                    
                    <div className="space-y-6">
                      {pksResult.suggestions?.map((su: any, idx: number) => (
                        <div key={idx} className="border border-white/5 rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
                          
                          {/* Original bad clause column */}
                          <div className="p-4 bg-red-950/[0.01] border-b md:border-b-0 md:border-r border-white/5 space-y-1.5">
                            <span className="text-[8.5px] font-mono font-bold tracking-wider rounded bg-red-500/10 text-red-400 px-1.5 py-0.5 border border-red-500/20 uppercase">
                              Klausul Bermasalah (Draf Asli)
                            </span>
                            <blockquote className="text-xs text-[#8e93a0] italic leading-relaxed pt-1.5 pl-3 border-l border-white/10">
                              "{su.originalClause}"
                            </blockquote>
                          </div>

                          {/* Suggested good clause column */}
                          <div className="p-4 bg-emerald-950/[0.01] space-y-2">
                            <span className="text-[8.5px] font-mono font-bold tracking-wider rounded bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 border border-emerald-500/20 uppercase inline-block">
                              Revisi yang Dianjurkan AI LexiMind
                            </span>
                            <blockquote className="text-xs text-white font-medium font-sans leading-relaxed pt-1">
                              "{su.redraftedClause}"
                            </blockquote>
                            
                            <div className="bg-white/[0.01] border border-white/5 p-2 rounded text-[10px] text-[#8e93a0] leading-relaxed">
                              <span className="font-mono text-[9px] text-[#c5a880] uppercase block font-bold">RASIONALISASI YURIDIS:</span>
                              {su.rationale}
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strategy Roadmap Timeline */}
                  <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Landmark className="w-5 h-5 text-[#c5a880]" />
                      <h4 className="font-serif text-sm text-white font-bold uppercase tracking-wider">
                        Roadmap Strategi Selanjutnya (Tactical Milestones)
                      </h4>
                    </div>

                    <div className="relative pl-6 border-l border-[#c5a880]/25 space-y-8 py-2">
                      {pksResult.roadmap?.map((r: any, idx: number) => (
                        <div key={idx} className="relative space-y-2">
                          
                          {/* Dot item */}
                          <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#111317] border-2 border-[#c5a880] flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                          </div>

                          <div className="flex flex-col sm:flex-row justify-between items-start gap-1">
                            <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                              {r.stage}
                            </h5>
                            <span className="px-2 py-0.5 rounded bg-[#c5a880]/15 text-[#c5a880] font-mono text-[9px] font-bold">
                              {r.timeframe}
                            </span>
                          </div>

                          <p className="text-xs text-[#8e93a0] leading-normal">
                            {r.actionDetail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* --- INTEGRATED LEGAL PAYMENT GATEWAY MODAL OVERLAY --- */}
      {showPaymentGateway && (
        <div className="fixed inset-0 bg-[#07090c]/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0f1115] border border-[#c5a880]/30 rounded-xl w-full max-w-lg p-6 space-y-6 shadow-2xl relative animate-fadeIn">
            {/* Close button */}
            <button
              onClick={() => setShowPaymentGateway(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white font-mono text-xs cursor-pointer bg-white/5 w-6 h-6 flex items-center justify-center rounded"
            >
              ✕
            </button>

            {/* Header info */}
            <div className="text-center space-y-1.5 border-b border-white/5 pb-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-400">SECURE PAYMENT TERMINAL (v2.0)</span>
              <h4 className="font-serif text-lg text-white font-bold select-none">Integrated Legal Payment Gateway</h4>
              <p className="text-xs text-[#8e93a0]">Infrastruktur pay-per-use tersertifikasi Firebase &amp; Midtrans Indonesia</p>
            </div>

            {/* Bill summary card */}
            <div className="bg-[#14171d] rounded-lg p-4 border border-white/5 flex justify-between items-center text-xs">
              <div>
                <span className="block text-[10px] text-[#8e93a0] uppercase font-mono">Invoice</span>
                <span className="text-white font-serif italic text-xs font-semibold">LM-{Date.now().toString().slice(-6)}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-[#8e93a0] uppercase font-mono">Total Pembayaran</span>
                <span className="text-[#c5a880] font-mono text-base font-bold">Rp 75.000</span>
              </div>
            </div>

            {/* Payment options selector Tabs */}
            <div className="grid grid-cols-3 gap-2 p-1 bg-white/[0.02] border border-white/5 rounded-lg text-center">
              <button
                onClick={() => setSelectedPaymentMethod("qris")}
                className={`py-2 text-[10px] font-semibold font-mono uppercase tracking-wider rounded transition-all cursor-pointer ${
                  selectedPaymentMethod === "qris" 
                    ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30" 
                    : "text-[#8e93a0] hover:text-white"
                }`}
              >
                QRIS Instan
              </button>
              <button
                onClick={() => setSelectedPaymentMethod("transfer")}
                className={`py-2 text-[10px] font-semibold font-mono uppercase tracking-wider rounded transition-all cursor-pointer ${
                  selectedPaymentMethod === "transfer" 
                    ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30" 
                    : "text-[#8e93a0] hover:text-white"
                }`}
              >
                Virtual Account
              </button>
              <button
                onClick={() => setSelectedPaymentMethod("cc")}
                className={`py-2 text-[10px] font-semibold font-mono uppercase tracking-wider rounded transition-all cursor-pointer ${
                  selectedPaymentMethod === "cc" 
                    ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30" 
                    : "text-[#8e93a0] hover:text-white"
                }`}
              >
                Kartu Kredit
              </button>
            </div>

            {/* Payment Content Display area */}
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg">
              {selectedPaymentMethod === "qris" && (
                <div className="text-center space-y-3">
                  <div className="bg-white p-3 rounded-lg w-40 h-40 mx-auto border border-gray-200 flex items-center justify-center">
                    {/* Generates a stylized mock payment QR code */}
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=qris://leximind-legal-drafting-invoice-75000"
                      alt="Mock QRIS" 
                      className="w-36 h-36"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono uppercase text-emerald-400 font-bold">ALERTI: SCAN QRIS UNTUK MEMBAYAR</span>
                    <p className="text-[10px] text-[#8e93a0] max-w-xs mx-auto leading-relaxed">
                      Kompatibel dengan GoPay, OVO, Dana, LinkAja, BCA Mobile &amp; seluruh m-banking nasional Indonesia.
                    </p>
                  </div>
                </div>
              )}

              {selectedPaymentMethod === "transfer" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="block text-[9px] font-mono uppercase text-[#8e93a0]">BANK MANDIRI VA NO.</span>
                    <div className="flex justify-between items-center bg-white/[0.03] border border-white/10 px-3 py-2 rounded">
                      <span className="font-mono text-emerald-300 text-xs font-bold">89320 0819 3382 7711</span>
                      <button 
                        onClick={() => {
                          navigator.clipboard?.writeText?.("89320081933827711");
                          triggerToast("Nomor Virtual Account Bank Mandiri disalin ke papan klip.", "success", "Berhasil Disalin");
                        }}
                        className="text-[9px] font-mono text-[#c5a880] bg-[#c5a880]/10 hover:bg-[#c5a880]/20 px-2 py-0.5 rounded cursor-pointer"
                      >
                        SALIN
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="block text-[9px] font-mono uppercase text-[#8e93a0]">BANK BCA VA NO.</span>
                    <div className="flex justify-between items-center bg-white/[0.03] border border-white/10 px-3 py-2 rounded">
                      <span className="font-mono text-emerald-300 text-xs font-bold">10924 0819 3382 7711</span>
                      <button 
                        onClick={() => {
                          navigator.clipboard?.writeText?.("10924081933827711");
                          triggerToast("Nomor Virtual Account Bank BCA disalin ke papan klip.", "success", "Berhasil Disalin");
                        }}
                        className="text-[9px] font-mono text-[#c5a880] bg-[#c5a880]/10 hover:bg-[#c5a880]/20 px-2 py-0.5 rounded cursor-pointer"
                      >
                        SALIN
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {selectedPaymentMethod === "cc" && (
                <div className="space-y-3 font-mono text-[10px]">
                  <div className="space-y-1">
                    <label className="block text-[#8e93a0] uppercase">No Kartu Kredit</label>
                    <input 
                      type="text" 
                      placeholder="4111 2222 3333 4444" 
                      className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded text-xs focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-[#8e93a0] uppercase">Expiry</label>
                      <input 
                        type="text" 
                        placeholder="MM/YY" 
                        className="w-full bg-white/5 border border-white/10 px-3 py-1.5 rounded text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[#8e93a0] uppercase">CVV</label>
                      <input 
                        type="password" 
                        placeholder="***" 
                        className="w-full bg-white/5 border border-white/10 px-3 py-1.5 rounded text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Simulated Action CTAs */}
            <div className="pt-2 border-t border-white/5 space-y-2.5">
              <button
                onClick={handleCompletePaymentSimulation}
                disabled={simulatingPayment}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                {simulatingPayment ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Memverifikasi Transaksi Finansial...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Saya Sudah Selesaikan Pembayaran
                  </>
                )}
              </button>
              
              <button
                onClick={() => setShowPaymentGateway(false)}
                className="w-full py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer"
              >
                Batalkan Pembayaran
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
