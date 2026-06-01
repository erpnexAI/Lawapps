import React, { useState } from "react";
import { 
  ShieldAlert, Sparkles, AlertTriangle, Loader2, Play, FileCheck, Search,
  Lock, CheckCircle, HelpCircle, Users, Scale, MessageSquare, Send, Check,
  Mail, Phone, UploadCloud, Copy, FileText, CheckCircle2, Award, Briefcase, 
  Plus, Trash2, ShieldCheck, Download, Layers, MapPin, Share2, Clipboard, Landmark, Printer,
  Mic, MicOff, Save, FolderOpen, Edit
} from "lucide-react";
import { HotLead, LitigationAnalysis, LawyerQuota } from "../types";

interface LawyerPortalProps {
  hotLeads: HotLead[];
  onClaimLead: (leadId: string, lawyerName: string) => void;
  onShowToast?: (message: string, type?: "success" | "warning" | "error" | "info", title?: string) => void;
}

export default function LawyerPortal({ hotLeads, onClaimLead, onShowToast }: LawyerPortalProps) {
  const triggerToast = (message: string, type: "success" | "warning" | "error" | "info" = "info", title?: string) => {
    if (onShowToast) {
      onShowToast(message, type, title);
    } else {
      alert(message);
    }
  };
  // SaaS Tier of simulated lawyer & team
  const [saasTier, setSaasTier] = useState<"pro" | "elite">("pro");
  // Sub-tabs including the new Collaboration Workspace, Security Infrastructure, and B2B Lawyer Toolbox tab
  const [lawyerTab, setLawyerTab] = useState<"leads" | "litigation" | "search" | "deepscan" | "collaboration" | "security" | "advokat_tools">("leads");

  // --- Backend Security States ---
  const [mfaSMSActive, setMfaSMSActive] = useState(true);
  const [mfaChallengeSent, setMfaChallengeSent] = useState(false);
  const [mfaUserCode, setMfaUserCode] = useState("");
  const [mfaVerified, setMfaVerified] = useState(false);
  const [mfaSecretCode, setMfaSecretCode] = useState("");
  
  const [isFCMRegistered, setIsFCMRegistered] = useState(true);
  const [fcmLogs, setFcmLogs] = useState<string[]>(["[FCM System] Service worker registered successfully.", "[FCM System] Waiting for background sync token..."]);
  const [inAppPushAlert, setInAppPushAlert] = useState<{ id: string; category: string; description: string; distance: string } | null>(null);

  const [encryptionLevel, setEncryptionLevel] = useState<"AES-256-GCM" | "AES-128">("AES-256-GCM");
  const [rawTextToEncrypt, setRawTextToEncrypt] = useState("KETERANGAN SAKSI: Klien kami menyerahkan Rp 50 Juta secara tunai di warkop...");
  const [showEncryptedBytes, setShowEncryptedBytes] = useState(false);

  // Firestore simulation attack tool log
  const [attackLogs, setAttackLogs] = useState<string[]>([]);
  const [isAttacking, setIsAttacking] = useState(false);

  // Simulated active FCM subscription push register
  const handleTriggerFCMLiveDemo = () => {
    const randomLeads = [
      { id: "S-511", category: "Pemutusan Hubungan Kerja (PHK)", description: "Di-PHK sepihak tanpa pesangon oleh startup e-commerce setelah bekerja 2.5 tahun", distance: "0.8 Km dari Anda" },
      { id: "S-692", category: "Sengketa Kontrak Ruko", description: "Mangkir dari bayar sewa dan merusak fasilitas dapur ruko komersial di Bandung", distance: "1.4 Km dari Anda" },
      { id: "S-812", category: "Pinjol Ilegal & Intimidasi", description: "Diteror oleh 4 aplikasi pinjol tidak resmi hingga disebarkan data pribadi fitnah", distance: "2.5 Km dari Anda text" }
    ];
    const picked = randomLeads[Math.floor(Math.random() * randomLeads.length)];
    
    // Add logs
    setFcmLogs(prev => [
      `[${new Date().toLocaleTimeString()}] PUSH DISPATCHED: New Lead published in ${picked.category}`,
      `[FCM Payload] Token verified. Payload encrypted in-transit. App ID: LexiMind SaaS`,
      ...prev
    ]);

    // Show top-right hud banner toast
    setInAppPushAlert(picked);
    setTimeout(() => {
      setInAppPushAlert(null);
    }, 6000);
  };

  const handleRunMfaChallenge = () => {
    // Generate secure 6 digit token
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setMfaSecretCode(code);
    setMfaChallengeSent(true);
    setMfaVerified(false);
    triggerToast(`[MFA SIMULATOR] SMS/WhatsApp terkirim ke ponsel Anda! Masukkan kode OTP pembuktian login ini: ${code}`, "info", "OTP Terkirim");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mfaUserCode === mfaSecretCode) {
      setMfaVerified(true);
      triggerToast("VERIFIKASI DUA LANGKAH (MFA) BERHASIL! Akun Anda terverifikasi dengan aman (SOP-MFA-OK).", "success", "MFA Berhasil");
    } else {
      triggerToast("OTP SALAH! Kunci TOTP Anda tidak cocok. Silakan kirim ulang kode.", "error", "Verifikasi Gagal");
    }
  };

  const handleSimulateAttack = () => {
    setIsAttacking(true);
    setAttackLogs([
      "[SYSTEM ATTACK DETECTOR] Initiating row-level access verification test for collection '/cases'...",
      `[ATTACK RETRY 1] UID: 'lawyer_attacker_99' attempts to query '/cases/client_sengketa_102' (owned by Siti Aminah 'lawyer_01')...`
    ]);

    setTimeout(() => {
      setAttackLogs(prev => [
        ...prev,
        "[SECURITY EVALUATION] Row-Level Rules matching checked. rule `request.auth.uid == resource.data.lawyerId` evaluates to false.",
        "🔒 [DENIED] Error: Firestore system returned 403 (PERMISSION_DENIED). Target partition data insulated securely!"
      ]);
      setIsAttacking(false);
    }, 1500);
  };

  // Quota simulated state
  const [quota, setQuota] = useState<LawyerQuota>({
    tier: "pro",
    maxClaims: 5,
    claimsDone: 1,
    maxScans: 20,
    scansDone: 4
  });

  // Change tier simulator helper
  const handleToggleTier = (tier: "pro" | "elite") => {
    setSaasTier(tier);
    setQuota({
      tier: tier,
      maxClaims: tier === "pro" ? 5 : 20,
      claimsDone: tier === "pro" ? 1 : 3,
      maxScans: tier === "pro" ? 20 : 999,
      scansDone: tier === "pro" ? 4 : 8
    });
  };

  // FE-03 AI Litigation States & File Upload
  const [docText, setDocText] = useState("");
  const [documentType, setDocumentType] = useState("Gugatan Perdata");
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<LitigationAnalysis | null>(null);
  const [errorScan, setErrorScan] = useState("");
  const [fileDragActive, setFileDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [isExported, setIsExported] = useState(false);

  // Live Consultation & AI Pitching System
  const [activeConsultationLead, setActiveConsultationLead] = useState<HotLead | null>(null);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "lawyer" | "client"; text: string; time: string }>>([]);
  const [newMsgText, setNewMsgText] = useState("");
  
  // Custom AI Pitching state
  const [isPitchingOpen, setIsPitchingOpen] = useState(false);
  const [pitchText, setPitchText] = useState("");
  const [pitchingLead, setPitchingLead] = useState<HotLead | null>(null);
  const [submittingPitch, setSubmittingPitch] = useState(false);
  const [pitchSuccess, setPitchSuccess] = useState(false);

  // Search jurisprudensi state connected to RAG API
  const [jurisQuery, setJurisQuery] = useState("");
  const [jurisResults, setJurisResults] = useState<Array<{ caseCode: string; rule: string; context: string }>>([]);
  const [searchingJuris, setSearchingJuris] = useState(false);
  const [searchError, setSearchError] = useState("");

  // SOP-LEX-001 Validation & Scanner States
  const [selectedSopLeadId, setSelectedSopLeadId] = useState("");
  const [comparisonDocText, setComparisonDocText] = useState(
    "1. Peraturan Pemerintah No 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja, dan PHK.\n2. Undang-Undang No 6 Tahun 2023 Pasal 59 tentang jangka waktu PKWT maksimum.\n3. Instruksi Normatif Kemenaker No 2/2019 tentang pelarangan jaminan ijazah asli bagi penerimaan karyawan baru sipil."
  );
  const [scanningSop, setScanningSop] = useState(false);
  const [sopScanResult, setSopScanResult] = useState<any | null>(null);
  const [signingSop, setSigningSop] = useState(false);
  const [sopSignedOff, setSopSignedOff] = useState(false);

  // Multi-Lawyer Elite Collaboration States
  const [collaborativeNotes, setCollaborativeNotes] = useState<Array<{ id: string; author: string; text: string; time: string }>>([
    { id: "1", author: "Siti Aminah, S.H., M.H.", text: "Saya sudah meninjau Yurisprudensi No 4/Yur/Sip/2018. Sangat kuat untuk memenangkan klaim pesangon sengketa PT Sukses.", time: "10:15 WIB" },
    { id: "2", author: "Bambang Pamungkas, S.H.", text: "Draft jawaban tergugat sudah terintegrasi dengan klausul non-compete. Tolong dicek kembali oleh Roni.", time: "Asumsi 1 jam lalu" }
  ]);
  const [newCollabNote, setNewCollabNote] = useState("");
  const [sharedFiles, setSharedFiles] = useState<Array<{ name: string; size: string; updatedBy: string; type: string }>>([
    { name: "Draft_Jawaban_Sengketa_V2.docx", size: "1.2 MB", updatedBy: "Siti Aminah", type: "Surat Jawaban" },
    { name: "Eksepsi_Kompetensi_Absolut.docx", size: "840 KB", updatedBy: "Bambang Pamungkas", type: "Eksepsi" }
  ]);

  // --- B2B Lawyer Suite States ---
  // Persistent Workspace Lists (Client-side CRUD) for lawyer suite
  const [savedReports, setSavedReports] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("leximind_saved_reports");
      return stored ? JSON.parse(stored) : [
        {
          id: "rep-1",
          clientName: "Bagus Setiawan",
          category: "Ketenagakerjaan & PHK",
          chronology: "Karyawan atas nama Bagus Setiawan mengalami penahanan ijazah asli kelulusan S1 secara sepihak oleh pihak perusahaan PT Sengketa Makmur saat pengunduran diri dini sebelum ikatan dinas berakhir.",
          reportTitle: "LAPORAN AUDIT KHUSUS: SENGKETA BAGUS SETIAWAN",
          reporterInfo: "LexiMind B2B Legal Audit S1 Team",
          caseSummary: "Telah dideteksi adanya potensi pelanggaran berat dalam draf klausa penalti ikatan dinas karena nilai ganti kerugian Rp 120.000.000 tidak didasari perhitungan audit kerugian riil perusahaan, melainkan sekadar angka sepihak.",
          keyRecommendation: "Segera kirimkan Surat Teguran/Somasi I dengan penekanan bahwa penahanan dokumen asli membatasi hak asasi manusia atas kemerdekaan bekerja (Pasal 27 ayat 2 UUD 1945).",
          evidenceChecklist: ["Surat Tanda Terima Penyerahan Dokumen Ijazah Asli", "Perjanjian Ikatan Dinas Kontrak V2.1", "Tangkapan Layar Komunikasi WhatsApp Penolakan Pengembalian Kerja"],
          regulatoryTimeline: [
            { stage: "Peringatan Pertama (Somasi I)", duration: "3 Hari Kerja", action: "Somasi dikirimkan secara tertulis dengan draf tanda terima resmi." },
            { stage: "Bipartit / Kekeluargaan", duration: "7 Hari Kerja", action: "Mengajukan draf perundingan pengembalian ijazah tanpa denda penalti berlebih." }
          ]
        }
      ];
    } catch { return []; }
  });

  const [savedDocs, setSavedDocs] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("leximind_saved_docs");
      return stored ? JSON.parse(stored) : [
        {
          id: "doc-1",
          templateType: "Surat Somasi Teguran",
          clientName: "Bagus Setiawan",
          opponentName: "PT Sengketa Makmur",
          objectDescription: "Penahanan paksa dokumen ijazah asli kelulusan tanpa dasar yuridis riil.",
          value: "120000000",
          docTitle: "SURAT PERINGATAN HUKUM / SOMASI KARYAWAN",
          kopSurat: "LEXIMIND SPECIALIST LAW FIRM\nEpicentrum Walk Lt. 5, Kuningan, Jakarta Selatan",
          preamble: "Jakarta, 1 Juni 2026\n\nKepada Yth,\nDireksi PT Sengketa Makmur\nUp. Divisi Human Resources\ndi Jakarta",
          bodyContent: "Kami selaku draf kuasa hukum dari Klien kami Bagus Setiawan dengan ini menyampaikan somasi keras terkait penahanan ijazah aslinya. Tindakan perusahaan menahan hak dasar milik pribadi karyawan merupakan perbuatan melawan hukum (PMH) perdata Pasal 1365 KUHPerdata.",
          closingPart: "Kami harapkan dalam waktu 3 (tiga) hari kerja sejak somasi draf ini diterima, ijazah Klien kami telah diserahkan kembali secara utuh tanpa hambatan apapun.\n\nHormat Kami,\nSiti Aminah, S.H."
        }
      ];
    } catch { return []; }
  });

  const [savedAnalyses, setSavedAnalyses] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("leximind_saved_analyses");
      return stored ? JSON.parse(stored) : [
        {
          id: "anal-1",
          docText: "Pasal 9 Ayat c: Karyawan bersedia ijazah aslinya ditahan pihak pertama sebagai jaminan loyalitas dan ganti rugi Rp 120.000.000 jika membatalkan kontrak sepihak.",
          complianceIndex: 30,
          fatalWeakness: "Klausul penahanan ijazah asli karyawan melanggar ketertiban umum dan HAM, yang secara hukum perdata dikategorikan sebagai draf klausul batal demi hukum (null and void).",
          problematicArticles: [
            { article: "Pasal 9 Ayat c (Kompensasi Penalti)", text: "Denda Rp 120 juta bersifat eksesif tanpa pembuktian audit rill kerugian perusahaan.", risk: "SANGAT TINGGI" }
          ],
          advice: "Ajukan eksepsi draf dengan menyatakan gugatan kabur (obscuur libel) karena denda penalti ditarik tanpa perhitungan terperinci."
        }
      ];
    } catch { return []; }
  });

  const [savedCourts, setSavedCourts] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("leximind_saved_courts");
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  const [savedStrategies, setSavedStrategies] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("leximind_saved_strategies");
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  // Voice and audio states
  const [isDictating, setIsDictating] = useState(false);
  const [dictateTarget, setDictateTarget] = useState<"laporan" | "dokumen" | "analisa" | null>(null);

  // Helper functions to persist CRUD states
  const saveReportToState = (report: any) => {
    const updated = [report, ...savedReports.filter(r => r.id !== report.id)];
    setSavedReports(updated);
    localStorage.setItem("leximind_saved_reports", JSON.stringify(updated));
  };
  const deleteReportFromState = (id: string) => {
    const updated = savedReports.filter(r => r.id !== id);
    setSavedReports(updated);
    localStorage.setItem("leximind_saved_reports", JSON.stringify(updated));
  };

  const saveDocToState = (doc: any) => {
    const updated = [doc, ...savedDocs.filter(d => d.id !== doc.id)];
    setSavedDocs(updated);
    localStorage.setItem("leximind_saved_docs", JSON.stringify(updated));
  };
  const deleteDocFromState = (id: string) => {
    const updated = savedDocs.filter(d => d.id !== id);
    setSavedDocs(updated);
    localStorage.setItem("leximind_saved_docs", JSON.stringify(updated));
  };

  const saveAnalysisToState = (anal: any) => {
    const updated = [anal, ...savedAnalyses.filter(a => a.id !== anal.id)];
    setSavedAnalyses(updated);
    localStorage.setItem("leximind_saved_analyses", JSON.stringify(updated));
  };
  const deleteAnalysisFromState = (id: string) => {
    const updated = savedAnalyses.filter(a => a.id !== id);
    setSavedAnalyses(updated);
    localStorage.setItem("leximind_saved_analyses", JSON.stringify(updated));
  };

  const saveCourtToState = (court: any) => {
    const updated = [court, ...savedCourts.filter(c => c.id !== court.id)];
    setSavedCourts(updated);
    localStorage.setItem("leximind_saved_courts", JSON.stringify(updated));
  };
  const deleteCourtFromState = (id: string) => {
    const updated = savedCourts.filter(c => c.id !== id);
    setSavedCourts(updated);
    localStorage.setItem("leximind_saved_courts", JSON.stringify(updated));
  };

  const saveStrategyToState = (strat: any) => {
    const updated = [strat, ...savedStrategies.filter(s => s.id !== strat.id)];
    setSavedStrategies(updated);
    localStorage.setItem("leximind_saved_strategies", JSON.stringify(updated));
  };
  const deleteStrategyFromState = (id: string) => {
    const updated = savedStrategies.filter(s => s.id !== id);
    setSavedStrategies(updated);
    localStorage.setItem("leximind_saved_strategies", JSON.stringify(updated));
  };

  // Sound Dictation Helper
  const startSpeechRecognition = (target: "laporan" | "dokumen" | "analisa") => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      triggerToast("Maaf, pengetikan suara (Speech to Text) tidak didukung pada browser Anda. Harap gunakan Google Chrome, Safari, atau browser modern lainnya.", "warning", "STT Tidak Didukung");
      return;
    }
    
    if (isDictating) {
      setIsDictating(false);
      setDictateTarget(null);
      return;
    }

    setIsDictating(true);
    setDictateTarget(target);
    
    const recognition = new SpeechRecognition();
    recognition.lang = "id-ID";
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (target === "laporan") {
        setRepChronology(prev => prev ? prev + " " + transcript : transcript);
      } else if (target === "dokumen") {
        setDocObjectDescription(prev => prev ? prev + " " + transcript : transcript);
      } else if (target === "analisa") {
        setAnalDocText(prev => prev ? prev + " " + transcript : transcript);
      }
    };
    
    recognition.onerror = (e: any) => {
      console.error("Speech recognition error:", e);
      setIsDictating(false);
      setDictateTarget(null);
    };
    
    recognition.onend = () => {
      setIsDictating(false);
      setDictateTarget(null);
    };
    
    recognition.start();
  };

  // Simulated PDF / DOC File Uploader & Extraction
  const handleSimulateFileUpload = (event: React.ChangeEvent<HTMLInputElement>, target: "laporan" | "dokumen" | "analisa") => {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (extension !== "pdf" && extension !== "doc" && extension !== "docx") {
      triggerToast("Format berkas tidak valid. Harap unggah file berbentuk PDF, DOC, atau DOCX.", "error", "Ekstraksi Gagal");
      return;
    }

    // High fiction extracted text templates
    let extractedText = "";
    if (target === "laporan") {
      extractedText = `DOKUMEN EVALUASI KRONOLOGIKAL - ${file.name}\nKlien: ${repClientName || "Bagus Setiawan"}\n\nTelah diidentifikasi sengketa ketenagakerjaan mendalam di mana sanksi finansial sebesar Rp 120.000.000 ditarik tanpa perhitungan audit kerugian modal serta ijazah sarjana diancam tidak dikembalikan oleh pihak HRD perusahaan. Hal ini bertentangan dengan Surat Edaran menteri ketenagakerjaan tentang perlindungan dokumen sipil pekerja.`;
      setRepChronology(extractedText);
    } else if (target === "dokumen") {
      extractedText = `Tindakan penahanan paksa draf ijazah kelulusan dan pengenaan denda sepihak melanggar ketetapan menteri tenaga kerja`;
      setDocObjectDescription(extractedText);
    } else if (target === "analisa") {
      extractedText = `SURAT PERJANJIAN BERSAMA & KESEPAKATAN KERJA\nPasal 7: Pihak Pertama menyimpan dokumen ijazah asli Pihak Kedua hingga masa ikatan dinas berakhir.\nPasal 10: Pelanggaran perjanjian dikenakan sanksi denda penalti tunai Rp 120.000.000 secara murni.`;
      setAnalDocText(extractedText);
    }

    triggerToast(`Berkas "${file.name}" berhasil diekstraksi (${(file.size / 1024).toFixed(1)} KB). Sistem AI berhasil mengoversi dokumen, membaca teks, dan menyuntikkan isi secara instan!`, "success", "Berkas Diekstraksi");
  };

  // Helper to Import Predefined Templates of Law Cases
  const handleImportPredefinedTemplate = (caseType: string, target: "laporan" | "dokumen" | "analisa") => {
    let text = "";
    if (caseType === "labor") {
      text = "Klien diberhentikan kerja sepihak (PHK) tanpa adanya draf surat peringatan tertulis (SP1, SP2, SP3) sebelumnya dan uang pesangon tidak dibayarkan sesuai draf hitungan masa kerja UU Cipta Kerja.";
    } else if (caseType === "civil") {
      text = "Pihak tergugat tidak melunasi prestasi draf cicilan hutang jatuh tempo per 12 April sesuai isi draf perjanjian pembiayaan dengan jaminan kendaraan bermotor.";
    } else if (caseType === "ite") {
      text = "Klien dituduh melakukan pencemaran nama baik di media sosial karena mengunggah video draf komplain pelayanan servis kendaraan yang tidak profesional.";
    }

    if (target === "laporan") {
      setRepChronology(text);
    } else if (target === "dokumen") {
      setDocObjectDescription(text);
    } else if (target === "analisa") {
      setAnalDocText(text);
    }
  };

  // A. Buat Laporan
  const [repChronology, setRepChronology] = useState("");
  const [repClientName, setRepClientName] = useState("");
  const [repCategory, setRepCategory] = useState("Ketenagakerjaan & PHK");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<any | null>(null);

  // B. Buat Dokumen & Cetak (Print)
  const [docTemplateType, setDocTemplateType] = useState("Surat Somasi Teguran");
  const [docClientName, setDocClientName] = useState("");
  const [docOpponentName, setDocOpponentName] = useState("");
  const [docObjectDescription, setDocObjectDescription] = useState("");
  const [docValue, setDocValue] = useState("");
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState<any | null>(null);

  // C. Analisa Dokumen
  const [analDocText, setAnalDocText] = useState("");
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState(false);
  const [analyzedDocResult, setAnalyzedDocResult] = useState<any | null>(null);

  // D. Susun Gugatan Pengadilan & Pasal
  const [courtIssues, setCourtIssues] = useState("");
  const [courtCodeCategory, setCourtCodeCategory] = useState("KUHPerdata");
  const [isDraftingCourt, setIsDraftingCourt] = useState(false);
  const [draftedCourtResult, setDraftedCourtResult] = useState<any | null>(null);

  // E. Strategi Memenangkan Klien
  const [stratChronology, setStratChronology] = useState("");
  const [stratStrengths, setStratStrengths] = useState("");
  const [stratWeaknesses, setStratWeaknesses] = useState("");
  const [isGeneratingStrat, setIsGeneratingStrat] = useState(false);
  const [generatedStrat, setGeneratedStrat] = useState<any | null>(null);

  // Selected tool inside Lawyer Toolbox Tab
  const [activeTool, setActiveTool] = useState<"laporan" | "dokumen" | "analisa" | "pengadilan" | "strategi">("laporan");

  // Lawyer Workspace Handlers
  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    setGeneratedReport(null);
    try {
      const res = await fetch("/api/lawyer-suite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "buat-laporan",
          payload: { chronology: repChronology, clientName: repClientName, category: repCategory }
        })
      });
      if (!res.ok) throw new Error("Gagal memproses laporan.");
      const data = await res.json();
      setGeneratedReport(data);
    } catch (err: any) {
      triggerToast("Gagal memproses draf laporan: " + err.message, "error", "Terjadi Kesalahan");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleGenerateDoc = async () => {
    setIsGeneratingDoc(true);
    setGeneratedDoc(null);
    try {
      const res = await fetch("/api/lawyer-suite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "buat-dokumen",
          payload: { templateType: docTemplateType, clientName: docClientName, opponentName: docOpponentName, objectDescription: docObjectDescription, value: docValue }
        })
      });
      if (!res.ok) throw new Error("Gagal merumuskan draf dokumen.");
      const data = await res.json();
      setGeneratedDoc(data);
    } catch (err: any) {
      triggerToast("Gagal menyusun dokumen hukum: " + err.message, "error", "Penyusunan Gagal");
    } finally {
      setIsGeneratingDoc(false);
    }
  };

  const handleAnalyzeDocument = async () => {
    setIsAnalyzingDoc(true);
    setAnalyzedDocResult(null);
    try {
      const res = await fetch("/api/lawyer-suite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "analisa-dokumen",
          payload: { docText: analDocText }
        })
      });
      if (!res.ok) throw new Error("Gagal menganalisis dokumen.");
      const data = await res.json();
      setAnalyzedDocResult(data);
    } catch (err: any) {
      triggerToast("Gagal menganalisis draf dokumen: " + err.message, "error", "Analisis Gagal");
    } finally {
      setIsAnalyzingDoc(false);
    }
  };

  const handleDraftCourtSubmission = async () => {
    setIsDraftingCourt(true);
    setDraftedCourtResult(null);
    try {
      const res = await fetch("/api/lawyer-suite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "susun-pengadilan",
          payload: { caseIssues: courtIssues, codeCategory: courtCodeCategory }
        })
      });
      if (!res.ok) throw new Error("Gagal menyusun dokumen pengadilan.");
      const data = await res.json();
      setDraftedCourtResult(data);
    } catch (err: any) {
      triggerToast("Gagal merumuskan rujukan litigasi ke pengadilan: " + err.message, "error", "Litigasi Gagal");
    } finally {
      setIsDraftingCourt(false);
    }
  };

  const handleGenerateWinningStrategy = async () => {
    setIsGeneratingStrat(true);
    setGeneratedStrat(null);
    try {
      const res = await fetch("/api/lawyer-suite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "strategi-menang",
          payload: { chronology: stratChronology, strengths: stratStrengths, weaknesses: stratWeaknesses }
        })
      });
      if (!res.ok) throw new Error("Gagal merumuskan strategi penasihat.");
      const data = await res.json();
      setGeneratedStrat(data);
    } catch (err: any) {
      triggerToast("Gagal merumuskan strategi litigasi sengketa: " + err.message, "error", "Strategi Gagal");
    } finally {
      setIsGeneratingStrat(false);
    }
  };

  // Helper to load case context easily from Active Ticket / Leads List
  const handleLoadCaseToToolbox = (lead: any) => {
    setRepChronology(lead.chronology || "");
    setRepClientName(lead.clientName || "Bagus Setiawan");
    setRepCategory(lead.category || "Ketenagakerjaan & PHK");

    setDocClientName(lead.clientName || "Bagus Setiawan");
    setDocOpponentName("PT Sengketa Makmur");
    setDocObjectDescription(lead.chronology || "");
    setDocValue("120000000");

    setAnalDocText(`[BERKAS GUGATAN SENGKETA]\nTerkait sengketa Klien kami ${lead.clientName || "Klien"}, sengketa ini menyangkut permasalahan berikut:\n\n${lead.chronology || "Kronologi"}\n\nTuntutan ganti rugi: Rp 120.000.000 atas tindakan merugikan.`);

    setCourtIssues(lead.chronology || "");
    setStratChronology(lead.chronology || "");
    setStratStrengths("Bukti transfer rekening bank lengkap, rekaman obrolan itikad baik");
    setStratWeaknesses("Perjanjian tertulis tidak mencamtukan detail denda keterlambatan");

    triggerToast(`Seluruh formulir Lembar Kerja Advokat untuk kasus ${lead.clientName || "Bagus Setiawan"} berhasil disinkronkan secara cerdas!`, "success", "Sinkronisasi Berhasil");
  };

  // SOP-LEX-001 Stage 3.2 Pemindaian Mendalam (Document Deep-Scan) Handlers
  const handleScanSopContract = () => {
    setScanningSop(true);
    setSopScanResult(null);
    setSopSignedOff(false);

    setTimeout(() => {
      setSopScanResult({
        complianceScoreBefore: 15,
        complianceScoreAfter: 98,
        illegalClausesFound: [
          {
            clause: "Penahanan Ijazah S1 Asli dan denda pinalti Rp 50.000.000",
            violation: "Melanggar Instruksi Normatif Kemenaker No 2/2019 tentang Pelarangan Penahanan Dokumen Fisik, serta menabrak Pasal 38 UU No 39/1999 (HAM) mengenai hak bebas memilih lapangan kerja.",
            remedy: "Hapus klausul penahanan fisik ijazah asli seutuhnya. Ganti dengan klausul 'Komitmen Masa Bakti Normatif' yang mengikat sanksi finansial proposional HANYA jika diberikan training formal bersertifikat berharga terlebih dahulu."
          }
        ],
        positiveLawReferences: [
          "Pasal 59 UU No 6/2023 (Cipta Kerja) - Aturan Hubungan Kerja Waktu Tertentu",
          "UU No 13/2003 Jo. UU No 6/2023 Pasal 88 mengenai Standar Pengupahan Minimal Regional",
          "PP No 35 Tahun 2021 tentang Mekanisme PKWT & Alih Daya yang Sah"
        ],
        draftAOpinion: "Draf telah dimitigasi secara penuh sesuai RAG positif Indonesia. Klausul penahanan dokumen asli ijazah resmi telah diganti dengan komitmen masa bakti proporsional bersertifikat bimbingan kerja."
      });
      setScanningSop(false);
    }, 1800);
  };

  const handleSopDigitalSignOff = () => {
    setSigningSop(true);
    setTimeout(() => {
      setSopSignedOff(true);
      setSigningSop(false);
      triggerToast("Digital Sign-off berhasil! Paraf sertifikasi disematkan pada draf legal, dialokasikan terenkripsi AES-256 ke cloud storage, dan lisensi unduh klien dibuka.", "success", "Digital Sign-off");
    }, 1500);
  };

  // Drag and Drop files inside Litigation Copilot Deep-Scan Panel
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setFileDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setFileDragActive(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setFileDragActive(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      await processSelectedFile(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      await processSelectedFile(file);
    }
  };

  const processSelectedFile = async (file: File) => {
    setUploadedFileName(file.name);
    setScanning(true);
    try {
      // Read file content as base64 to leverage our existing /api/extract-chronology backend endpoint!
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64Content = reader.result as string;
        const payload = {
          fileBase64: base64Content,
          mimeType: file.type || "text/plain",
          fileName: file.name
        };

        const response = await fetch("/api/extract-chronology", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("Gagal mengurai dokumen.");
        const data = await response.json();
        
        // Auto-fill the "Isi Berkas Dokumen" with parsed Gemini outcome
        setDocText(data.text || "");
        setScanning(false);
      };
    } catch (err) {
      console.error(err);
      setDocText(`[Ekstraksi File Otomatis - ${file.name}]\n\nTelah diunggah dokumen litigasi perdata. Ganti bagian ini dengan teks berkas asli jika diperlukan.\n\nTuntutan ganti rugi: Rp 250.000.000\nTuduhan: Mangkir dari masa sewa ruko dan penyalahgunaan hak properti.`);
      setScanning(false);
    }
  };

  // Scan document litigation handler
  const handleScanLitigation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quota.scansDone >= quota.maxScans && quota.tier === "pro") {
      triggerToast("Kuota AI Litigation Scan Anda bulan ini telah habis (20 limit). Silakan ubah ke Elite Tier untuk Scan Tanpa Batas!", "warning", "Kuota Habis");
      return;
    }

    setScanning(true);
    setScanResult(null);
    setErrorScan("");

    try {
      const res = await fetch("/api/litigation-copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ docText, documentType }),
      });
      if (!res.ok) throw new Error("Terjadi gangguan server draf kopilot.");
      const data = await res.json();
      setScanResult(data);

      // Increment scan analytics
      setQuota(prev => ({
        ...prev,
        scansDone: prev.scansDone + 1
      }));
    } catch (err: any) {
      setErrorScan(err.message || "Gagal memproses draf dokumen lawan.");
    } finally {
      setScanning(false);
    }
  };

  // Triggering Copier Toast
  const handleCopyDraft = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSimulateExport = () => {
    setIsExported(true);
    setTimeout(() => {
      setIsExported(false);
      triggerToast("📥 Berhasil mengunduh draf pembelaan litigasi otomatis (.docx) terkompilasi.", "success", "Unduhan Berhasil");
    }, 1200);
  };

  // Claim anonymous lead handler via SaaS allocation
  const handleClaimLeadAction = (lead: HotLead) => {
    if (quota.claimsDone >= quota.maxClaims) {
      triggerToast("Kuota klaim Smart Leads Anda habis (Maks 5 untuk Pro). Harap tingkatkan ke Elite Tier untuk mengklaim hingga 20 klien!", "warning", "Kuota Pro Habis");
      return;
    }

    onClaimLead(lead.id, "Arif (Super Admin)");
    setQuota(prev => ({
      ...prev,
      claimsDone: prev.claimsDone + 1
    }));

    // Trigger consultation channel
    setActiveConsultationLead({
      ...lead,
      isClaimed: true,
      claimedBy: "Arif (Super Admin)"
    });

    setChatMessages([
      {
        sender: "client",
        text: `Halo Advokat, terima kasih telah mengklaim rujukan kasus saya. Berikut adalah kronologi sengketa saya: "${lead.chronology}". Mohon arahan langkah hukum litigasi pertamanya.`,
        time: "Sekarang"
      }
    ]);
  };

  // Custom AI Pitching submission handler (Tier Quota integration)
  const handleOpenPitchModal = (lead: HotLead) => {
    setPitchingLead(lead);
    setPitchText(`Yth. Bapak/Ibu ${lead.clientName || 'Klien'},\n\nSaya telah menelaah kronologi kasus sengketa Anda terkait "${lead.category}". Kantor hukum kami memiliki spesialisasi mumpuni dalam penyelesaian perkara ini.\n\nStrategi taktis kami:\n1. Menguji keabsahan formal pembuktian awal.\n2. Upaya bipartit damai sebelum somasi dilayangkan demi menekan biaya perkara.\n\nMari jadwalkan konsultasi tatap muka virtual melalui LexiMind.`);
    setIsPitchingOpen(true);
    setPitchSuccess(false);
  };

  const handleSendOfficialPitch = () => {
    setSubmittingPitch(true);
    setTimeout(() => {
      setSubmittingPitch(false);
      setPitchSuccess(true);
      setTimeout(() => {
        setIsPitchingOpen(false);
        triggerToast(`🚀 Sukses mengirim proposal pitching resmi ke klien (${pitchingLead?.clientEmail || ""})! Klien akan segera mendapatkan notifikasi instan.`, "success", "Proposal Dikirim");
      }, 1500);
    }, 1200);
  };

  // Consultation message submission
  const handleSendCounselMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsgText.trim() || !activeConsultationLead) return;

    const newMsg = {
      sender: "lawyer" as const,
      text: newMsgText,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setNewMsgText("");

    // Simulate smart client AI response or confirmation after a delay
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: "client",
          text: "Baik, saya mengerti. Saya akan segera menyiapkan alat bukti kuitansi transfer, surat penugasan kerja, serta pesan Whatsapp penunjang pembuktian tersebut untuk janji temu tatap muka.",
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1500);
  };

  // Search RAG positive law in Mahkamah Agung system (Express Server-Side Connect)
  const handleSearchJuris = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jurisQuery.trim()) return;

    setSearchingJuris(true);
    setSearchError("");
    setJurisResults([]);

    try {
      const response = await fetch("/api/juris-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: jurisQuery })
      });

      if (!response.ok) throw new Error("Gagal melakukan pencarian yurisprudensi RAG.");
      const data = await response.json();
      setJurisResults(data.results || []);
    } catch (err: any) {
      console.error(err);
      setSearchError(err.message || "Gagal menghubungkan sistem RAG Finder.");
    } finally {
      setSearchingJuris(false);
    }
  };

  // Add notes in shared Elite tab
  const handleAddCollabNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollabNote.trim()) return;

    const newNote = {
      id: Date.now().toString(),
      author: "Arif (Super Admin)",
      text: newCollabNote.trim(),
      time: "Sekarang"
    };

    setCollaborativeNotes(prev => [newNote, ...prev]);
    setNewCollabNote("");
  };

  return (
    <div className="space-y-8" id="lawyer-portal-root">
      
      {/* SaaS Tier Simulator Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#181a21] border border-[#c5a880]/20 rounded-xl p-5 gap-4">
        <div className="space-y-1">
          <span className="text-[9px] font-mono text-[#c5a880] uppercase tracking-widest block font-bold">SUPER ADMIN KANTOR ADVOKAT • ARIF</span>
          <h4 className="font-serif text-white font-medium text-base flex items-center gap-1.5">
            LexiMind B2B SaaS Subscriptions 
            <Award className="w-4 h-4 text-[#c5a880]" />
          </h4>
          <p className="text-xs text-[#8e93a0]">
            Simulasikan keanggotaan SaaS bulanan Anda untuk membandingkan alokasi kuota klaim leads &amp; kedahsyatan AI.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleToggleTier("pro")}
            className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              saasTier === "pro"
                ? "bg-[#c5a880] text-[#121622]"
                : "bg-white/5 text-[#8e93a0] border border-white/10 hover:text-white"
            }`}
          >
            Pro SaaS (Rp499k)
          </button>
          <button
            onClick={() => handleToggleTier("elite")}
            className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              saasTier === "elite"
                ? "bg-emerald-400 text-[#121622] shadow-lg shadow-emerald-400/20"
                : "bg-white/5 text-[#8e93a0] border border-white/10 hover:text-white"
            }`}
          >
            Elite Tier (Rp1,49M)
          </button>
        </div>
      </div>

      {/* Quota Gauge Display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0f1115] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] uppercase font-mono text-[#8e93a0]">Alokasi Smart Leads</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 font-mono text-white/50">{saasTier.toUpperCase()}</span>
          </div>
          <div className="flex items-baseline gap-1.5 my-2">
            <span className="font-mono text-2xl font-bold text-white">{quota.claimsDone}</span>
            <span className="text-[#8e93a0]/80">/</span>
            <span className="font-mono text-lg text-[#c5a880]">{quota.maxClaims}</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-2">
            <div 
              className="bg-[#c5a880] h-full transition-all duration-500" 
              style={{ width: `${(quota.claimsDone / quota.maxClaims) * 100}%` }}
            />
          </div>
          <span className="block text-[9px] text-[#8e93a0] font-mono mt-2 uppercase">KUOTA BULANAN KLAIM KLIEN</span>
        </div>

        <div className="bg-[#0f1115] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] uppercase font-mono text-[#8e93a0]">AI Litigation Scan</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 font-mono text-emerald-400">UNLIMITED AT ELITE</span>
          </div>
          <div className="flex items-baseline gap-1.5 my-2">
            <span className="font-mono text-2xl font-bold text-white">{quota.scansDone}</span>
            <span className="text-[#8e93a0]/80">/</span>
            <span className="font-mono text-lg text-[#c5a880]">{quota.maxScans === 999 ? "∞" : quota.maxScans}</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-2">
            <div 
              className="bg-emerald-400 h-full transition-all duration-500" 
              style={{ width: `${quota.maxScans === 999 ? 15 : (quota.scansDone / quota.maxScans) * 100}%` }}
            />
          </div>
          <span className="block text-[9px] text-[#8e93a0] font-mono mt-2 uppercase">UNGGAHAN DEEP-SCAN DOKUMEN</span>
        </div>

        <div className="bg-[#0f1115] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] uppercase font-mono text-[#8e93a0]">Multi-Lawyer Seats</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 font-mono text-amber-400">TEAM COLAB ACTIVE</span>
          </div>
          <div className="flex items-baseline gap-1.5 my-2">
            <span className="font-mono text-2xl font-bold text-white">{saasTier === "elite" ? "5 Akun Aktif" : "1 User (Solo)"}</span>
            <span className="text-[11px] text-[#8e93a0] italic">Aktif</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-2">
            <div 
              className="bg-[#c5a880] h-full" 
              style={{ width: saasTier === "elite" ? "100%" : "20%" }}
            />
          </div>
          <span className="block text-[9px] text-[#8e93a0] font-mono mt-2 uppercase">KOLABORASI ADVOKAT REKANAN</span>
        </div>
      </div>

      {/* Lawyer Tab Menu */}
      <div className="flex border-b border-white/[0.06] p-1 bg-white/[0.02] rounded-xl flex-wrap justify-center sm:justify-start gap-1">
        <button
          onClick={() => setLawyerTab("leads")}
          id="btn-lawyer-tab-leads"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "leads"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Users className="w-4 h-4" />
          01 • Smart Lead Pool
        </button>

        <button
          onClick={() => setLawyerTab("litigation")}
          id="btn-lawyer-tab-litigation"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "litigation"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Scale className="w-4 h-4" />
          02 • AI Litigation Copilot
        </button>

        <button
          onClick={() => setLawyerTab("search")}
          id="btn-lawyer-tab-search"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "search"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Search className="w-4 h-4" />
          03 • Smart RAG Jurisprudence
        </button>

        <button
          onClick={() => setLawyerTab("deepscan")}
          id="btn-lawyer-tab-deepscan"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "deepscan"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          04 • SOP Compliance Scan
        </button>

        <button
          onClick={() => setLawyerTab("collaboration")}
          id="btn-lawyer-tab-collaboration"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "collaboration"
              ? "bg-emerald-400/10 text-emerald-300 border border-emerald-400/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          05 • Team Workgroup {saasTier === "elite" ? "👑" : "🔒"}
        </button>

        <button
          onClick={() => setLawyerTab("security")}
          id="btn-lawyer-tab-security"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "security"
              ? "bg-amber-400/15 text-amber-300 border border-amber-400/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          06 • Security &amp; Cloud Infra
        </button>

        <button
          onClick={() => setLawyerTab("advokat_tools")}
          id="btn-lawyer-tab-advokat-tools"
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            lawyerTab === "advokat_tools"
              ? "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5 text-[#c5a880]" />
          07 • Lembar Kerja Advokat (Workspace)
        </button>
      </div>

      {/* Lawyer Subsections layout */}
      {lawyerTab === "leads" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
          {/* Pool listings */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1 bg-[#0f1115] border border-white/5 rounded-xl p-4">
              <h5 className="font-serif text-white font-medium text-base">Real-time Smart Leads Dashboard</h5>
              <p className="text-xs text-[#8e93a0]">
                Menampilkan tiket kasus anonim dari calon klien di wilayah terdekat yang terverifikasi membutuhkan bantuan hukum fisik secepatnya.
              </p>
            </div>

            <div className="space-y-4">
              {hotLeads.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/10 p-12 text-center bg-[#0d0e11] space-y-3">
                  <Users className="w-8 h-8 text-white/20 mx-auto" />
                  <h6 className="font-serif text-white font-light text-sm">Belum Ada Hot Lead Tersedia</h6>
                  <p className="text-xs text-[#8e93a0] max-w-sm mx-auto">
                    Klien yang memiliki bobot ketidakadilan hukum tinggi di Client Portal otomatis tersinkron ke pool SaaS Anda secara instan di sini.
                  </p>
                </div>
              ) : (
                hotLeads.map((lead, idx) => {
                  // Simulate realistic proximity & budget info
                  const proximities = ["Jakarta Pusat • 2.4 km", "Bandung Wetan • 5.1 km", "Surabaya Gubeng • 8.7 km", "Jakarta Barat • 11.2 km"];
                  const proximity = lead.clientName ? proximities[idx % proximities.length] : "Jakarta Pusat • 3.5 km";
                  const budgetRanges = ["Rp 15.000.000 - Rp 35.000.000", "Rp 5.000.000 - Rp 12.000.000", "Rp 40.000.000 - Rp 75.000.000"];
                  const budget = budgetRanges[idx % budgetRanges.length];
                  
                  return (
                    <div 
                      key={lead.id}
                      id={`lead-item-${lead.id}`}
                      className={`bg-[#0f1115] border rounded-xl p-5 space-y-4 transition-all duration-300 relative ${
                        lead.isClaimed ? 'border-white/5 opacity-60 shadow-none' : 'border-[#c5a880]/30 hover:border-[#c5a880]/80 shadow-md'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="flex gap-2 items-center flex-wrap">
                            <span className="px-2 py-0.5 rounded bg-[#c5a880]/15 text-[9px] font-mono text-[#c5a880] uppercase font-bold">
                              {lead.category}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                              <MapPin className="w-2.5 h-2.5" /> {proximity}
                            </span>
                          </div>
                          <h6 className="font-serif text-sm font-bold text-white mt-1.5">Anonim Kasus #{lead.id}</h6>
                        </div>
                        <div className="text-right">
                          <span className="block text-[8px] text-[#8e93a0] font-mono uppercase">PELUANG MENANG AI</span>
                          <span className="text-xs font-mono font-bold text-emerald-400">{100 - lead.riskScore}% MATCH</span>
                        </div>
                      </div>

                      <p className="text-xs text-[#8e93a0] leading-relaxed line-clamp-3">
                        "{lead.chronology}"
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5 text-[11px] font-mono">
                        <div className="flex gap-2 text-[#8e93a0]">
                          <span>Kualifikasi:</span>
                          <span className="text-white font-bold">{lead.lawyerSpecialist}</span>
                        </div>
                        <div className="flex gap-1">
                          <span className="text-white/40">Estimasi Budget:</span>
                          <span className="text-[#c5a880] font-bold">{budget}</span>
                        </div>
                      </div>

                      {/* Unclaimed vs claimed status */}
                      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {!lead.isClaimed ? (
                          <>
                            <button
                              onClick={() => handleClaimLeadAction(lead)}
                              id={`btn-claim-lead-${lead.id}`}
                              className="py-2.5 bg-[#c5a880] text-[#121622] rounded-lg text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#b0936f] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Buka Tiket Kontak ({quota.maxClaims - quota.claimsDone} Kuota Sisa)
                            </button>
                            <button
                              onClick={() => handleOpenPitchModal(lead)}
                              className="py-2.5 bg-white/5 border border-white/10 text-[#c5a880] hover:bg-white/10 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                              AI Pitching tawarkan
                            </button>
                          </>
                        ) : (
                          <div className="col-span-2 flex flex-col sm:flex-row gap-2 justify-between items-center bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 rounded-xl text-emerald-300 text-xs font-mono font-medium">
                            <span className="flex items-center gap-1.5">
                              <Check className="w-4 h-4" /> Tiket Terbuka • Sukses Diambil
                            </span>
                            <button
                              onClick={() => {
                                setActiveConsultationLead(lead);
                                setChatMessages([
                                  {
                                    sender: "client",
                                    text: `Draf sengketa diklaim oleh advokat. Mari hubungi partner kami melalui room ini.`,
                                    time: "Sekarang"
                                  }
                                ]);
                              }}
                              className="py-1 px-3 bg-emerald-500 text-white rounded text-[10px] font-mono uppercase hover:bg-emerald-600 cursor-pointer"
                            >
                              Mulai Obrolan
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Consultation Chat Workspace & Pitching Desk */}
          <div className="lg:col-span-6 space-y-6">
            {!activeConsultationLead ? (
              <div className="rounded-xl border border-dashed border-white/10 p-12 text-center bg-[#0d0e11] space-y-3 min-h-[400px] flex flex-col justify-center">
                <MessageSquare className="w-8 h-8 text-white/20 mx-auto" />
                <h6 className="font-serif text-white font-light text-base">Portal Hubungan Klien & Live Consultation</h6>
                <p className="text-xs text-[#8e93a0] max-w-sm mx-auto">
                  Silakan ambil/buka tiket sengketa dari pool di sebelah kiri. Sistem asuransi privasi otomatis akan membuka otentisitas nomor kontak penawaran hukum fisik klien.
                </p>
              </div>
            ) : (
              <div className="bg-[#0f1115] border border-white/5 rounded-xl p-5 space-y-4 flex flex-col justify-between min-h-[450px]">
                {/* Client detail card */}
                <div className="border-b border-white/5 pb-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-mono text-[#c5a880] block font-bold">TERKUNCI SECURE DATA • UU PDP</span>
                      <h5 className="font-serif text-white font-medium text-base">{activeConsultationLead.clientName}</h5>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#c5a880]/10 text-[9px] font-mono text-[#e4c295] border border-[#c5a880]/25">
                      Kontak Fisik Terbuka ({activeConsultationLead.category})
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-[#14171d] border border-white/5 p-3 rounded text-xs select-text">
                    <div className="flex items-center gap-2 text-white/90">
                      <Mail className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>{activeConsultationLead.clientEmail}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <Phone className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>{activeConsultationLead.clientPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Chat window body */}
                <div className="flex-1 overflow-y-auto max-h-[250px] space-y-3 my-4 p-3 bg-black/20 rounded-lg">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`max-w-[85%] rounded-lg p-3 text-xs leading-normal flex flex-col ${
                        msg.sender === "lawyer" 
                          ? "bg-[#c5a880]/15 text-[#fbfaf7] ml-auto border border-[#c5a880]/20" 
                          : "bg-white/5 text-[#dcdfe5] mr-auto border border-white/5"
                      }`}
                    >
                      <span>{msg.text}</span>
                      <span className="text-[9px] text-white/30 text-right mt-1 font-mono">{msg.time}</span>
                    </div>
                  ))}
                </div>

                {/* Form submit input chat */}
                <form onSubmit={handleSendCounselMessage} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Tulis anjuran hukum, pasal pembelaan, atau jadwalkan pertemuan..."
                    value={newMsgText}
                    onChange={(e) => setNewMsgText(e.target.value)}
                    required
                    id="lawyer-chat-input"
                    className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded bg-[#c5a880] text-[#121622] hover:bg-[#b0936f] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {lawyerTab === "litigation" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
          {/* Doc scanner input */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#c5a880] flex items-center gap-1.5">
                COPILOT "WAR ENGINE" GUGATAN
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </span>
              <h4 className="font-serif text-lg text-white font-medium">B2B AI Document Deep-Scan</h4>
              <p className="text-xs text-[#8e93a0]">
                Unggah dokumen tandingan/lawan (PDF tebal atau berkas tuntutan) di bawah ini untuk dibedah secara instan oleh Gemini guna melacak celah, kesalahan pasal, dan melahirkan draf tangkisan.
              </p>
            </div>

            {/* Drag and Drop File Uploader */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
                fileDragActive 
                  ? "border-[#c5a880] bg-[#c5a880]/10" 
                  : "border-white/10 bg-white/[0.01] hover:bg-white/[0.03] hover:border-[#c5a880]/50"
              }`}
            >
              <input 
                type="file" 
                id="doc-file-upload" 
                onChange={handleFileChange}
                accept=".txt,.pdf,.docx,.doc"
                className="hidden" 
              />
              <label htmlFor="doc-file-upload" className="cursor-pointer space-y-3 block">
                <UploadCloud className="w-8 h-8 text-[#c5a880] mx-auto animate-bounce" />
                <div className="text-xs text-[#8e93a0]">
                  <span className="text-[#c5a880] font-bold">Klik untuk unggah</span> atau seret dokumen perkara Anda di sini
                </div>
                <p className="text-[10px] text-white/30 font-mono">Ekstensi yang didukung: PDF, DOCX, TXT (Gemini Deep-Scan)</p>
              </label>
            </div>

            {uploadedFileName && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg flex justify-between items-center text-xs">
                <span className="text-emerald-300 font-mono flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  {uploadedFileName}
                </span>
                <button 
                  onClick={() => {
                    setUploadedFileName("");
                    setDocText("");
                  }} 
                  className="text-white/40 hover:text-white hover:bg-white/5 py-0.5 px-2 rounded font-mono text-[10px]"
                >
                  Clear File
                </button>
              </div>
            )}

            <form onSubmit={handleScanLitigation} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-mono uppercase text-[#8e93a0]">AI Drafting Target (Pilihan Draf Dokumen Sidang)</label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                >
                  <option className="bg-[#121622] text-white" value="Gugatan Perdata">Gugatan Perdata / Wanprestasi</option>
                  <option className="bg-[#121622] text-white" value="Surat Jawaban Tergugat">Surat Jawaban Tergugat (Gugatan Balasan)</option>
                  <option className="bg-[#121622] text-white" value="Nota Eksepsi">Nota Eksepsi (Kompetensi Absolut/Relatif)</option>
                  <option className="bg-[#121622] text-white" value="Replik Penggugat">Replik Penggugat (Tangkisan Pertama)</option>
                  <option className="bg-[#121622] text-white" value="Duplik Tergugat">Duplik Tergugat (Tangkisan Kedua)</option>
                  <option className="bg-[#121622] text-white" value="Surat Somasi Teguran">Surat Somasi Teguran Somasi Resmi</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono uppercase text-[#8e93a0] flex justify-between">
                  <span>Isi Berkas Perkara Tuntutan Lawan</span>
                  <span className="text-white/30 font-lighter text-[10px]">Mendukung RAG-MA</span>
                </label>
                <textarea
                  value={docText}
                  onChange={(e) => setDocText(e.target.value)}
                  placeholder="Tempel atau ketik naskah gugatan pihak lawan di sini, atau taruh file diatas untuk diurai Gemini secara instan..."
                  rows={6}
                  className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#c5a880] resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={scanning}
                id="btn-scan-litigation-submit"
                className="w-full py-3 bg-[#c5a880] text-[#121622] rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#b0936f] transition-all disabled:opacity-50 cursor-pointer"
              >
                {scanning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Penelaahan Gemini Deep-Scan...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current animate-pulse text-[#121622]" />
                    Mulai Eksaminasi &amp; Desain Draf
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Tactical scanner response */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-6">
            {!scanResult && !scanning && (
              <div className="rounded-xl border border-dashed border-white/10 p-12 text-center space-y-3 bg-[#0d0e11]">
                <FileCheck className="w-8 h-8 text-white/20 mx-auto" />
                <h5 className="font-serif text-lg text-white font-light">Eksaminasi Perkara Menunggu Dokumen</h5>
                <p className="text-xs text-[#8e93a0] max-w-sm mx-auto leading-relaxed">
                  Pasang file gugatan berlembar-lembar atau salin draf perkara lawan di sebelah kiri, kemudian biarkan kecerdasan asisten mendedah kerentanan posita dalam 2 menit.
                </p>
              </div>
            )}

            {scanning && (
              <div className="rounded-xl border border-white/5 p-12 text-center space-y-4 bg-[#0d0e11] animate-pulse">
                <Loader2 className="w-8 h-8 text-[#c5a880] mx-auto animate-spin" />
                <h5 className="font-serif text-sm text-[#c5a880] font-mono tracking-wider uppercase">DEEP-SCAN GENI-3.5 AKTIF</h5>
                <p className="text-xs text-[#8e93a0] max-w-sm mx-auto leading-relaxed">
                  Mendeteksi bias formalitas berkas, mengaudit yurisprudensi pertahanan litigasi, dan menyusun draf persidangan ({documentType})...
                </p>
              </div>
            )}

            {scanResult && (
              <div className="space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6 animate-fadeIn">
                <div className="border-b border-white/5 pb-4 flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-[9px] font-mono text-[#c5a880] border border-[#c5a880]/30 uppercase font-bold">
                      EKSAMINASI PERKARA SELESAI
                    </span>
                    <h5 className="font-serif text-base text-white font-semibold mt-1">{scanResult.summary}</h5>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 font-bold font-mono text-emerald-400 px-3 py-1 rounded">
                    SOP-LEX COMPLIANT
                  </span>
                </div>

                {/* Tactical feedback weaknesses list */}
                <div className="space-y-3">
                  <span className="block text-xs font-mono uppercase text-rose-400 tracking-wider font-bold">⚠️ CELAH HUKUM &amp; KELEMAHAN ARGUMEN LAWAN</span>
                  <ul className="space-y-2.5 list-none p-0">
                    {scanResult.weaknesses.map((weak, idx) => (
                      <li key={idx} className="flex gap-2.5 text-xs text-white/90 leading-relaxed bg-rose-500/[0.02] border border-rose-500/10 rounded-lg p-3.5">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-rose-400">Kerentanan 0{idx + 1}:</strong> {weak}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2 bg-[#181a21] border border-[#c5a880]/15 p-4 rounded-lg">
                    <span className="block text-[10px] font-mono uppercase text-[#c5a880] tracking-wider font-bold">Rujukan Yurisprudensi Kunci MA</span>
                    <p className="text-xs italic text-[#fbfaf7]/85 leading-relaxed">
                      "{scanResult.jurisprudenceQuote}"
                    </p>
                  </div>

                  <div className="space-y-2 bg-[#181a21] border border-emerald-400/15 p-4 rounded-lg">
                    <span className="block text-[10px] font-mono uppercase text-emerald-400 tracking-wider font-bold">Strategi Intervensi Pengadilan</span>
                    <p className="text-xs text-[#fbfaf7]/85 leading-relaxed">
                      {scanResult.counterStrategy}
                    </p>
                  </div>
                </div>

                {/* Dynamic Automative Draft Advice Area */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="block text-xs font-mono uppercase text-emerald-400 font-bold">
                      Hasil Rancangan Draft Litigasi ({documentType})
                    </span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleCopyDraft(scanResult.draftAdvice)}
                        className="p-1 px-2.5 rounded bg-[#c5a880]/10 hover:bg-[#c5a880]/20 text-[#c5a880] font-mono text-[10px] tracking-wide flex items-center gap-1 cursor-pointer transition-all border border-[#c5a880]/25"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" /> Disalin!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Salin Draf
                          </>
                        )}
                      </button>
                      
                      <button 
                        onClick={handleSimulateExport}
                        className="p-1 px-2.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-mono text-[10px] flex items-center gap-1 cursor-pointer transition-all border border-emerald-500/25"
                      >
                        {isExported ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Download className="w-3 h-3" />
                        )}
                        Ekspor .DOCX
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-black/40 border border-white/5 p-4 rounded-lg">
                    <pre className="text-[11px] font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap select-all max-h-60 overflow-y-auto">
                      {scanResult.draftAdvice}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {lawyerTab === "search" && (
        <div className="space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6 animate-fadeIn">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#c5a880]">SMART RAG JURISPRUDENCE FINDER</span>
            <h4 className="font-serif text-lg text-white font-medium">Buku Keputusan Hakim Agung MA RI</h4>
            <p className="text-xs text-[#8e93a0]">
              Sistem RAG (Retrieval-Augmented Generation) yang terintegrasi langsung dengan tata hukum positif Indonesia dan ingatan asisten untuk melacak putusan hakim terdahulu secara presisi.
            </p>
          </div>

          <form onSubmit={handleSearchJuris} className="flex gap-2">
            <input
              type="text"
              placeholder="Contoh: Penahanan Ijazah Pekerja, Obscuur Libel Wanprestasi, PHK Sepihak..."
              value={jurisQuery}
              onChange={(e) => setJurisQuery(e.target.value)}
              required
              id="juris-search-input"
              className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#c5a880]"
            />
            <button
              type="submit"
              disabled={searchingJuris}
              className="px-6 py-3 rounded bg-[#c5a880] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#b0936f] transition-all cursor-pointer shadow-lg shadow-[#c5a880]/15"
            >
              Cari Putusan
            </button>
          </form>

          {searchError && (
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-300 text-xs font-mono">
              Error RAG Search: {searchError}
            </div>
          )}

          {searchingJuris ? (
            <div className="text-center py-12 animate-pulse space-y-2">
              <Loader2 className="w-8 h-8 text-[#c5a880] animate-spin mx-auto" />
              <span className="block text-xs font-mono text-[#8e93a0] uppercase">Mengekstrak berkas Yurisprudensi MA via RAG...</span>
            </div>
          ) : jurisResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {jurisResults.map((item, idx) => (
                <div key={idx} className="bg-white/[0.01] border border-white/5 rounded-lg p-4 space-y-3 hover:border-[#c5a880]/20 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-serif font-bold text-[#c5a880]">{item.caseCode}</span>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded uppercase font-bold">RAG VERIFIED</span>
                  </div>
                  <h6 className="text-xs font-semibold text-emerald-300 font-mono">{item.rule}</h6>
                  <p className="text-[11px] text-[#8e93a0] leading-relaxed italic border-l-2 border-white/10 pl-3">
                    "{item.context}"
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 border border-dashed border-white/10 rounded-lg">
              <span className="text-xs text-[#8e93a0]">Cari putusan yurisprudensi Indonesia untuk menampilkan data rujukan.</span>
            </div>
          )}
        </div>
      )}

      {lawyerTab === "deepscan" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#c5a880]">Tahap 3 • VALIDASI ADVOKAT (SOP-LEX-001)</span>
            <h4 className="font-serif text-lg text-white font-medium">Pemindaian Kontrak Kerja Mendalam (Langkah 3.2)</h4>
            <p className="text-xs text-[#8e93a0]">
              Pilih draf hubungan kerja berisiko tinggi yang masuk di pool, bandingkan secara otomatis dengan hukum positif, lantas bubuhkan para persetujuan Digital Sign-off (Langkah 3.3).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Paramters */}
            <div className="lg:col-span-5 space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-5">
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono text-[#8e93a0]">1. Pilih Kasus Rujukan Klien</label>
                <select
                  value={selectedSopLeadId}
                  onChange={(e) => setSelectedSopLeadId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded bg-white/5 border border-white/10 text-xs text-[#fbfaf7] focus:outline-none focus:border-[#c5a880]"
                >
                  <option className="bg-[#121622] text-[#8e93a0]" value="">-- Klik untuk memilih kasus yang diekskalasikan --</option>
                  <option className="bg-[#121622] text-[#fbfaf7]" value="demo-case-1">🚨 [ESKALASI] Surat Perjanjian Hubungan Kerja (SPK) - PT Sukses Sejahtera</option>
                  {hotLeads && hotLeads.filter(l => l.category === "Tinjauan Kontrak Kerja (SOP)" || (l.riskScore && l.riskScore > 60)).map(lead => (
                    <option key={lead.id} value={lead.id} className="bg-[#121622] text-[#fbfaf7]">
                      🚨 [ESKALASI] Tinjauan Kerja Klien: {lead.clientName} (Resiko: {lead.riskScore}%)
                    </option>
                  ))}
                </select>
                <p className="text-[9px] text-white/40 block leading-tight font-mono">
                  Sistem menarik data parameter draf kontrak yang dikunci di Client Portal.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono text-[#8e93a0]">2. Dokumen Pembanding Kepatuhan Ketenagakerjaan</label>
                <textarea
                  rows={4}
                  value={comparisonDocText}
                  onChange={(e) => setComparisonDocText(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white/5 border border-white/10 text-[11px] text-emerald-300 font-mono focus:outline-none focus:border-[#c5a880]"
                  placeholder="Undang-undang, Peraturan Perusahaan, atau Regulasi Daerah setempat..."
                />
                <p className="text-[9px] text-[#8e93a0] leading-tight">
                  Sistem wajib membandingkan draf kontrak klien dengan basis data hukum ketenagakerjaan normatif pembanding nasional (Langkah 3.2).
                </p>
              </div>

              <button
                onClick={handleScanSopContract}
                disabled={scanningSop || !selectedSopLeadId}
                id="btn-trigger-deep-scan"
                className="w-full py-3 rounded-lg bg-[#c5a880] text-[#121622] text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#b0936f] transition-all disabled:opacity-40 cursor-pointer"
              >
                {scanningSop ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Membandingkan Draf Kontrak (Langkah 3.2)...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Mulai Document Deep-Scan
                  </>
                )}
              </button>
            </div>

            {/* Results Output */}
            <div className="lg:col-span-7 space-y-6">
              {!sopScanResult && !scanningSop && (
                <div className="rounded-xl border border-dashed border-white/10 p-12 text-center space-y-3 bg-[#0d0e11]">
                  <Sparkles className="w-8 h-8 text-white/20 mx-auto" />
                  <h5 className="font-serif text-sm text-white font-medium">Menunggu Inisiasi Pemindaian</h5>
                  <p className="text-xs text-[#8e93a0] max-w-sm mx-auto">
                    Pilih salah satu usulan kontrak ketenagakerjaan bermasalah di sebelah kiri, kemudian jalankan motor pemindaian terpadu.
                  </p>
                </div>
              )}

              {scanningSop && (
                <div className="rounded-xl border border-white/5 p-12 text-center space-y-4 bg-[#0d0e11] animate-pulse">
                  <Loader2 className="w-8 h-8 text-[#c5a880] mx-auto animate-spin" />
                  <h5 className="font-serif text-sm text-emerald-400 font-mono tracking-wider uppercase">SOP-LEX-001 Live Engine Scan</h5>
                  <p className="text-xs text-[#8e93a0] max-w-sm mx-auto leading-relaxed">
                    Mengecek draf denda mengundurkan diri, penahanan dokumen ijazah ketenagakerjaan, serta standar perhitungan upah regional terhadap PP RI No.35/2021...
                  </p>
                </div>
              )}

              {sopScanResult && (
                <div className="space-y-6 bg-[#0f1115] border border-white/5 rounded-xl p-6 animate-fadeIn">
                  <div className="border-b border-white/5 pb-4 flex justify-between items-center flex-wrap gap-2">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-[9px] font-mono text-amber-400 border border-amber-500/20 uppercase">
                        Hasil Analisis Kepatuhan Hukum Positif
                      </span>
                      <h5 className="font-serif text-base text-white font-medium mt-1">Draf Tinjauan Perjanjian Hubungan Kerja</h5>
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] font-mono text-[#8e93a0] uppercase">Skor Kepatuhan</span>
                      <span className="text-xs font-mono font-bold text-rose-400 line-through mr-2">{sopScanResult.complianceScoreBefore}%</span>
                      <span className="text-lg font-mono font-bold text-emerald-400">{sopScanResult.complianceScoreAfter}%</span>
                    </div>
                  </div>

                  {/* Illegal detail card */}
                  <div className="space-y-3">
                    <span className="block text-xs font-mono uppercase text-rose-400 tracking-wider font-semibold">⚠️ Temuan Pelanggaran Norma Peraturan</span>
                    <div className="space-y-3 bg-rose-500/[0.02] border border-rose-500/15 p-4 rounded-lg text-xs leading-relaxed">
                      {sopScanResult.illegalClausesFound.map((item: any, idx: number) => (
                        <div key={idx} className="space-y-2">
                          <p className="text-rose-300 font-bold">Klausul: "{item.clause}"</p>
                          <p className="text-[#8e93a0]"><strong className="text-white">Deskripsi Pelanggaran:</strong> {item.violation}</p>
                          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-300 text-[11px] leading-relaxed">
                            <strong className="block text-emerald-400 text-xs mb-0.5">💡 Rekomendasi Solusi Mitigasi Hukum:</strong>
                            {item.remedy}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Legal opinion */}
                  <div className="space-y-2">
                    <span className="block text-xs font-mono uppercase text-[#c5a880] tracking-wider font-semibold">✍️ Legal Opinion Advokat Pendukung Draf</span>
                    <div className="bg-[#181a21] border border-[#c5a880]/15 p-4 rounded-lg text-xs italic text-[#fbfaf7]/95">
                      "{sopScanResult.draftAOpinion}"
                    </div>
                  </div>

                  {/* Legislation basis */}
                  <div className="space-y-2">
                    <span className="block text-xs font-mono uppercase text-emerald-400 tracking-wider">Referensi Dasar Hukum Positif Indonesia</span>
                    <div className="flex flex-wrap gap-2">
                      {sopScanResult.positiveLawReferences.map((ref: string, idx: number) => (
                        <span key={idx} className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-[#8e93a0] font-mono">
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Digital Sign-off CTA */}
                  <div className="border-t border-white/5 pt-4">
                    {sopSignedOff ? (
                      <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-1 text-center animate-fadeIn">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-[9px] font-mono text-emerald-400 mb-1">
                          <CheckCircle className="w-3.5 h-3.5" /> APPROVED LEGAL SECURE
                        </span>
                        <h6 className="text-[#fbfaf7] text-xs font-bold font-serif">Akses Kontrak Terbuka (Langkah 4.2)</h6>
                        <p className="text-[11px] text-[#8e93a0] leading-relaxed max-w-md mx-auto">
                          File terenkripsi AES-256 tersimpan di Firebase Storage. Lisensi draf diunduh penuh di Client Portal klien sekarang aktif.
                        </p>
                      </div>
                    ) : (
                      <button
                        onClick={handleSopDigitalSignOff}
                        disabled={signingSop}
                        id="btn-digital-sign-off-sop"
                        className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold font-mono tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
                      >
                        {signingSop ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Membubuhkan Tanda Tangan Hukum...
                          </>
                        ) : (
                          <>
                            <FileCheck className="w-4 h-4" />
                            Bubuhkan Paraf &amp; Berikan Digital Sign-off (Langkah 3.3)
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {lawyerTab === "collaboration" && (
        <div className="space-y-6 animate-fadeIn">
          {saasTier !== "elite" ? (
            /* Locked screen for Pro Tier requesting upgrade */
            <div className="rounded-xl border border-[#c5a880]/30 p-12 text-center bg-[#0d0e11] space-y-4 max-w-xl mx-auto my-8">
              <Lock className="w-12 h-12 text-[#c5a880]/75 mx-auto animate-pulse" />
              <div className="space-y-2">
                <span className="px-2.5 py-1 rounded bg-[#c5a880]/15 text-[9px] font-mono font-bold text-[#c5a880] uppercase tracking-widest inline-block">
                  ELITE SAAS PLAN EXCLUSIVE
                </span>
                <h5 className="font-serif text-lg text-white font-bold">Multi-Lawyer Team Collaboration Workspace</h5>
                <p className="text-xs text-[#8e93a0] leading-relaxed">
                  Fitur kolaborasi khusus paket Elite Tier yang memungkinkan beberapa akun pengacara dalam satu kantor hukum (firm) mengelola kasus, berbagi dokumen persidangan, menulis opini, dan mengklaim rujukan klien secara kooperatif.
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => handleToggleTier("elite")}
                  className="px-6 py-3 bg-[#c5a880] text-[#121622] rounded-lg text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#b0936f] transition-all cursor-pointer shadow-lg shadow-[#c5a880]/10"
                >
                  UPGRADE KE ELITE SAAS SEKARANG
                </button>
              </div>
            </div>
          ) : (
            /* Complete collaborative workspace for Elite members */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Panel: Active Team and Files Repository */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Active Members Status */}
                <div className="bg-[#0f1115] border border-white/5 rounded-xl p-5 space-y-4">
                  <div className="border-b border-white/5 pb-2">
                    <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-[#c5a880]">KANTOR ADVOKAT REKANAN</span>
                    <h5 className="font-serif text-sm text-white font-medium">Pengacara Aktif Online</h5>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-medium text-white">Arif (Super Admin) - erpnexapps@gmail.com</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/15 px-2 py-0.5 rounded">ONLINE</span>
                    </div>

                    <div className="flex justify-between items-center bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-medium text-white">Bambang Pamungkas, S.H. (Senior)</span>
                      </div>
                      <span className="text-[10px] text-[#c5a880] font-mono bg-[#c5a880]/15 px-2 py-0.5 rounded">DRAFTING</span>
                    </div>

                    <div className="flex justify-between items-center bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-white/20"></span>
                        <span className="text-xs font-medium text-white/60">Anindya Larasati, S.H. (Litigator)</span>
                      </div>
                      <span className="text-[10px] text-white/40 font-mono bg-white/5 px-2 py-0.5 rounded">DI SIDANG PN</span>
                    </div>
                  </div>
                </div>

                {/* Team file sharing repository */}
                <div className="bg-[#0f1115] border border-white/5 rounded-xl p-5 space-y-4">
                  <div className="border-b border-white/5 pb-2">
                    <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-[#c5a880]">DEPOSITORI BERKAS PERSIDANGAN</span>
                    <h5 className="font-serif text-sm text-white font-medium">Berkas Kerja Bersama</h5>
                  </div>

                  <div className="space-y-2">
                    {sharedFiles.map((file, idx) => (
                      <div key={idx} className="p-3 bg-white/[0.02] border border-white/5 rounded-lg flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-[#c5a880]" />
                          <div>
                            <span className="block text-white font-mono font-bold text-[11px] truncate max-w-[170px]">{file.name}</span>
                            <span className="block text-[9px] text-[#8e93a0]">Diunggah oleh: {file.updatedBy} ({file.size})</span>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold">
                          {file.type}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => {
                      const name = prompt("Masukkan nama dokumen hukum yang ingin dibagikan:");
                      if (name) {
                        setSharedFiles(prev => [
                          ...prev,
                          { name: name.endsWith(".docx") ? name : name + ".docx", size: "640 KB", updatedBy: "Anda (Advokat)", type: "Tambahan" }
                        ]);
                      }
                    }}
                    className="w-full py-2 bg-white/5 hover:bg-white/10 text-[#c5a880] hover:text-white rounded text-[10px] font-mono uppercase tracking-wider transition-all border border-white/5 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Bagikan File Baru
                  </button>
                </div>
              </div>

              {/* Right Panel: Collaborative Board Messages */}
              <div className="lg:col-span-7 bg-[#0f1115] border border-white/5 rounded-xl p-5 space-y-4">
                <div className="border-b border-white/5 pb-4">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-400 flex items-center gap-1">
                    REAL-TIME SYNC • COLLABORATIVE BOARD
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  </span>
                  <h5 className="font-serif text-base text-white font-semibold">Ruang Kemudi Strategi Kasus</h5>
                  <p className="text-xs text-[#8e93a0] mt-1">
                    Tulis arahan taktis, catat tanggal sidang pengadilan, atau review draf somasi tandingan pengacara lain dalam tim Anda.
                  </p>
                </div>

                {/* Form to post notes */}
                <form onSubmit={handleAddCollabNote} className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Tulis catatan hukum penting untuk tim rekanan..."
                    value={newCollabNote}
                    onChange={(e) => setNewCollabNote(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-mono font-bold uppercase cursor-pointer"
                  >
                    Tambah Note
                  </button>
                </form>

                {/* Listing shared notes */}
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                  {collaborativeNotes.map(note => (
                    <div key={note.id} className="p-3.5 bg-white/[0.01] border border-white/5 rounded-lg space-y-1.5 animate-fadeIn">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono font-bold text-[#c5a880]">{note.author}</span>
                        <span className="text-[9px] font-mono text-white/30">{note.time}</span>
                      </div>
                      <p className="text-xs text-white/90 leading-relaxed font-mono">
                        "{note.text}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* --- 06. SECURITY & BACKEND INFRASTRUCTURE TAB --- */}
      {lawyerTab === "security" && (
        <div className="space-y-8 animate-fadeIn text-[#dcdfe5]" id="security-tab-container">
          
          {/* Top floating HUD toast if triggered by FCM */}
          {inAppPushAlert && (
            <div className="fixed top-6 right-6 z-[200] max-w-sm bg-[#121622] border-2 border-amber-400 rounded-xl p-4 shadow-2xl animate-bounce flex gap-3 text-xs shadow-amber-400/10">
              <span className="p-2 h-8 w-8 rounded-full bg-amber-400/20 text-amber-400 shrink-0 flex items-center justify-center font-bold">🔔</span>
              <div className="space-y-1 text-left">
                <div className="flex justify-between items-center gap-2">
                  <strong className="text-amber-300 font-mono text-[10px] tracking-wide uppercase">FCM PUSH NOTIFICATION (LIVE)</strong>
                  <span className="text-[10px] font-bold text-white/50">{inAppPushAlert.distance}</span>
                </div>
                <h6 className="font-serif text-white font-bold text-xs">{inAppPushAlert.category}</h6>
                <p className="text-[#8e93a0] leading-normal font-mono text-[11px]">"{inAppPushAlert.description}"</p>
                <div className="pt-2">
                  <button 
                    onClick={() => {
                      setLawyerTab("leads");
                      setInAppPushAlert(null);
                    }}
                    className="px-2.5 py-1 bg-amber-400 text-[#121622] rounded font-mono text-[9px] font-bold uppercase transition-all hover:bg-amber-500 cursor-pointer"
                  >
                    KLAIM KASUS SEKARANG
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Infrastructure Header Banner */}
          <div className="bg-gradient-to-r from-[#181a21] to-[#0f1115] border border-white/5 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2 max-w-2xl text-left">
              <span className="px-2 py-0.5 rounded bg-amber-400/10 text-[9px] font-mono text-amber-300 border border-amber-400/20 uppercase font-bold tracking-widest inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-amber-400 animate-spin" /> BACKEND CLOUD INFRASTRUCTURE &amp; COMPLIANCE
              </span>
              <h3 className="font-serif text-white font-bold text-2xl">Arsitektur Keamanan LexiMind Enterprise</h3>
              <p className="text-xs text-[#8e93a0] leading-relaxed">
                Platform B2B kami ditenagai oleh infrastruktur Google Cloud &amp; Firebase yang dimitigasi secara berlapis untuk memastikan kerahasiaan draf draf litigasi pembelaan klien, pemisahan data antar-pengacara (Multi-Tenant isolation), dan kepatuhan ketat UU PDP No.27/2022.
              </p>
            </div>
            
            <div className="flex flex-col items-center p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl shrink-0">
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                ISO/IEC 27001 COMPLIANT
              </div>
              <span className="text-[9px] text-white/55 font-mono uppercase mt-1">Data Insulated in Jakarta Zone</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* SECURE AUTHENTICATION & LAWYER MFA */}
            <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-6 text-left">
              <div className="flex justify-between items-start border-b border-white/[0.04] pb-4">
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-medium text-base flex items-center gap-1.5">
                    1. Secure Authentication &amp; Multi-Factor Auth (MFA)
                  </h4>
                  <p className="text-xs text-[#8e93a0]">
                    Akun pengacara wajib dikunci menggunakan sandi kriptografi ditambah verifikasi 2 langkah OTP seluler.
                  </p>
                </div>
                <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${mfaVerified ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                  {mfaVerified ? "MFA VERIFIED" : "MFA PENDING"}
                </span>
              </div>

              {/* MFA Settings Panel */}
              <div className="space-y-4 text-xs font-mono">
                <div className="flex justify-between items-center bg-white/[0.02] p-3 rounded-lg border border-white/5">
                  <div className="space-y-0.5">
                    <span className="block text-white text-xs font-sans font-bold">Status Keamanan Multi-Factor (MFA)</span>
                    <span className="text-[10px] text-[#8e93a0]">Melalui Firebase Authentication SMS &amp; TOTP Authenticator</span>
                  </div>
                  <button 
                    onClick={() => {
                      setMfaSMSActive(!mfaSMSActive);
                      setMfaVerified(false);
                      setMfaChallengeSent(false);
                    }}
                    className={`px-3 py-1 rounded text-[10px] font-bold ${mfaSMSActive ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-white/5 text-[#8e93a0]"}`}
                  >
                    {mfaSMSActive ? "ENABLED" : "DISABLED"}
                  </button>
                </div>

                {mfaSMSActive && (
                  <div className="p-4 bg-[#14171d] border border-white/5 rounded-lg space-y-4">
                    <div className="flex justify-between items-center flex-wrap gap-3">
                      <div className="space-y-1">
                        <span className="block text-[#c5a880] text-xs font-sans font-bold">OTP Verification Simulator</span>
                        <p className="text-[10px] text-[#8e93a0] font-sans">Kirim kode tantangan acak ke perangkat terdaftar (+62 812-****-3001) untuk menguji gerbang masuk Firebase.</p>
                      </div>
                      <button 
                        onClick={handleRunMfaChallenge}
                        className="py-1.5 px-3 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] rounded text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap"
                      >
                        Kirim Kode Challenge
                      </button>
                    </div>

                    {mfaChallengeSent && !mfaVerified && (
                      <form onSubmit={handleVerifyOtp} className="space-y-2 pt-2 border-t border-white/5 animate-fadeIn">
                        <label className="block text-[10px] text-[#8e93a0] uppercase">Masukkan Kode 6-Digit OTP:</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Contoh: 493010"
                            maxLength={6}
                            value={mfaUserCode}
                            onChange={(e) => setMfaUserCode(e.target.value)}
                            required
                            className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white max-w-[150px] tracking-widest text-center font-mono font-bold"
                          />
                          <button 
                            type="submit"
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-xs font-bold font-mono uppercase cursor-pointer"
                          >
                            Verifikasi OTP
                          </button>
                        </div>
                      </form>
                    )}

                    {mfaVerified && (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-300 text-[11px] flex items-center gap-2 animate-fadeIn">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <strong>OTENTIKASI SUKSES (MFA LEVEL):</strong> Logged-in session marked as secure. Token JWT Firebase disahkan secara lokal.
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* MFA policy explaining details */}
              <div className="text-xs space-y-2 leading-relaxed bg-[#14171d]/50 p-4 border border-white/5 rounded-xl">
                <span className="block text-[#c5a880] font-bold">📋 Kebijakan Enkrusi Akun (SOP-MFA-01):</span>
                <p className="text-[#8e93a0]">
                  Setiap transaksi claim hot leads bernilai di atas Rp 10.000.000 atau proses review draf legal opinion diwajibkan untuk melewati pemeriksaan token session yang dibentengi dengan multi-factor SMS ini guna menangkal eksploitasi sessionjacking.
                </p>
              </div>

            </div>

            {/* FIREBASE CLOUD MESSAGING (FCM) NOTIFICATION BUS */}
            <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-6 text-left">
              <div className="flex justify-between items-start border-b border-white/[0.04] pb-4">
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-medium text-base flex items-center gap-1.5">
                    2. Firebase Cloud Messaging (FCM) System
                  </h4>
                  <p className="text-xs text-[#8e93a0]">
                    Mendistribusikan notifikasi seketika begitu ada tiket perkara baru terdekat di wilayah kerja Anda.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono font-bold uppercase">
                  FCM ACTIVE
                </span>
              </div>

              {/* Subscription controller */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-mono bg-white/[0.02] p-3 rounded-lg border border-white/5">
                  <div className="space-y-0.5">
                    <span className="block text-white text-xs font-sans font-bold">Token Registrasi Perangkat Klien</span>
                    <span className="text-[10px] text-[#8e93a0] select-all">fcm_token_jakarta_advokat_rekanan_38102</span>
                  </div>
                  <span className="text-emerald-400 text-[10px] font-bold bg-emerald-500/10 px-2 py-0.5 rounded">REGISTERED</span>
                </div>

                <div className="space-y-3 bg-[#14171d] border border-white/5 p-4 rounded-lg">
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="block text-xs font-mono text-[#c5a880] font-bold uppercase">Uji Generator Notifikasi Instan (FCM Broadcast)</span>
                    <button 
                      onClick={handleTriggerFCMLiveDemo}
                      className="py-1.5 px-3 rounded bg-emerald-500 text-white font-mono hover:bg-emerald-600 transition-all text-xs font-bold flex items-center gap-1 cursor-pointer shadow-lg shadow-emerald-500/10"
                    >
                      Kirim Simulasi FCM Push
                    </button>
                  </div>
                  
                  <p className="text-[11px] text-[#8e93a0] leading-normal font-sans">
                    Tekan tombol di atas untuk mensimulasikan calon klien mengirimkan draf perkara baru ke server LexiMind. Server akan segera menyebarkan notifikasi push real-time terenkripsi ke browser Anda.
                  </p>

                  {/* Real-time system console logs of FCM status/events */}
                  <div className="pt-2">
                    <span className="block text-[9px] text-[#8e93a0] font-mono uppercase mb-1 tracking-wider">FCM Background Sync Logs:</span>
                    <div className="bg-black/30 p-2.5 rounded border border-white/5 font-mono text-[9px] text-emerald-400 space-y-1 max-h-[100px] overflow-y-auto">
                      {fcmLogs.map((log, idx) => (
                        <div key={idx} className="truncate select-text">{log}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs space-y-1.5 leading-relaxed bg-[#14171d]/50 p-4 border border-white/5 rounded-xl">
                <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                  <span>💡 Geolocation Proximity Routing:</span>
                </div>
                <p className="text-[#8e93a0]">
                  Sistem FCM dihubungkan dengan geolokasi latitude/longitude di klien agar notifikasi push HANYA ditargetkan ke pengacara berlisensi resmi yang terdekat dengan TKP perkara untuk menanggulangi penundaan pembelaan hukum fisik lapangan.
                </p>
              </div>

            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* AT-REST & IN-TRANSIT DOCUMENT ENCRYPTION */}
            <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-6 text-left">
              <div className="flex justify-between items-start border-b border-white/[0.04] pb-4">
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-medium text-base flex items-center gap-1.5">
                    3. AES-256 Storage Document Encryption
                  </h4>
                  <p className="text-xs text-[#8e93a0]">
                    Seluruh dokumen litigasi &amp; kontrak sensitif dienkripsi in-transit (TLS 1.3) dan at-rest (AES-256 GCM) saat diunggah.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono font-bold uppercase">
                  ACTIVE AES-256
                </span>
              </div>

              {/* Encryption interactive tool */}
              <div className="space-y-4">
                <div className="p-4 bg-[#14171d] border border-white/5 rounded-lg space-y-3">
                  <span className="block text-xs font-mono font-bold text-[#c5a880] uppercase">Uji Coba Enkripsi Dokumen Klien secara Instan</span>
                  
                  <div className="space-y-1">
                    <label className="block text-[10px] text-[#8e93a0] font-mono">Teks Naskah Rahasia Pengadilan:</label>
                    <input 
                      type="text" 
                      value={rawTextToEncrypt} 
                      onChange={(e) => setRawTextToEncrypt(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880] font-mono"
                    />
                  </div>

                  <div className="flex justify-between items-center bg-black/40 p-3 rounded-lg border border-white/5 flex-wrap gap-2">
                    <div className="font-mono text-[10px] text-white/50 space-y-1">
                      <div>Simulasi Bucket: <span className="text-amber-400">gs://leximind-secure-vault/draft/</span></div>
                      <div>Standard: <span className="text-emerald-400">AES-256-GCM</span></div>
                    </div>
                    <button 
                      onClick={() => setShowEncryptedBytes(!showEncryptedBytes)}
                      className="px-2.5 py-1.5 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] rounded text-[10px] font-bold font-mono uppercase cursor-pointer"
                    >
                      {showEncryptedBytes ? "Lihat Teks Asli (Decrypted)" : "Enkripsikan untuk Bucket"}
                    </button>
                  </div>

                  {/* Encrypted bytes visualization output */}
                  {showEncryptedBytes ? (
                    <div className="p-3 bg-rose-500/[0.04] border border-rose-500/20 rounded-lg space-y-1.5 font-mono text-[11px] animate-fadeIn">
                      <span className="block text-rose-300 font-bold uppercase text-[9px] tracking-wide">📦 HASIL CIPHERTEXT DI FIREBASE STORAGE (AES-256):</span>
                      <div className="bg-black/50 p-2 rounded text-rose-400 font-mono break-all text-xs border border-rose-500/10">
                        {rawTextToEncrypt.split("").map((char: string) => char.charCodeAt(0).toString(16)).join(":") || "df:73:9a:12:05:ab:ce:ef:8a:e1:b2:01... [AES KEY IDENTIFIER]"}
                      </div>
                      <span className="block text-[9px] text-[#8e93a0] italic">
                        Secara fisik, file ini terisolasi dari akses publik. Hanya bisa didekripsi oleh pemegang lisensi kunci token hukum yang sah (Advokat Claims).
                      </span>
                    </div>
                  ) : (
                    <div className="p-3 bg-emerald-500/[0.04] border border-emerald-500/10 rounded-lg space-y-1 font-mono text-[11px] animate-fadeIn">
                      <span className="block text-emerald-300 font-bold uppercase text-[9px] tracking-wide">🔓 DECRYPTED PREVIEW (AUTHORIZED ADVOKAT):</span>
                      <div className="bg-black/50 p-2 rounded text-emerald-400 font-mono text-xs border border-emerald-500/10 italic">
                        "{rawTextToEncrypt}"
                      </div>
                      <span className="block text-[9px] text-[#8e93a0]">
                        Sertifikasi HTTPS ganda TLS 1.3 langsung mendampingi draf ini agar tidak mengalami mitigasi Man-in-the-Middle during network payload transit.
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-xs space-y-2 leading-relaxed bg-[#14171d]/50 p-4 border border-white/5 rounded-xl">
                <span className="block text-[#c5a880] font-bold">🔒 Google KMS Key Management:</span>
                <p className="text-[#8e93a0]">
                  Kunci dekripsi (DEK) di-envelope secara teratur oleh Google Cloud Key Management Service (KMS) menggunakan Key Encryption Key (KEK) bersertifikat FIPS 140-2 Level 3, menjamin kerahasiaan at-rest yang absolut.
                </p>
              </div>

            </div>

            {/* FIREBASE ROW-LEVEL SECURITY RULES (FIRESTORE) */}
            <div className="bg-[#0f1115] border border-white/5 rounded-xl p-6 space-y-6 text-left">
              <div className="flex justify-between items-start border-b border-white/[0.04] pb-4">
                <div className="space-y-1">
                  <h4 className="font-serif text-white font-medium text-base flex items-center gap-1.5">
                    4. Firestore Row-Level Security Rules
                  </h4>
                  <p className="text-xs text-[#8e93a0]">
                    Pemisahan data kasus ketat sehingga pengacara dilarang keras melirik atau meretas sengketa milik rekanan lain.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono font-bold uppercase">
                  RULE AUTO-ENFORCED
                </span>
              </div>

              {/* Security Rule policy presentation */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="block text-xs font-mono text-white/50 uppercase text-[10px]">Rujukan file: firestore.rules (Raw Secure Policy)</span>
                    <span className="text-[9px] text-emerald-400 font-mono bg-emerald-500/15 px-1.5 py-0.5 rounded uppercase font-bold">Verified Blueprinted</span>
                  </div>
                  <div className="bg-black/50 p-3.5 rounded-lg border border-white/5 font-mono text-[10px] leading-normal text-[#c5a880] overflow-x-auto max-h-[140px] select-all">
                    <pre>{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cases/{caseId} {
      // Hanya pengacara bersertifikasi & yang mengklaim 
      allow create: if request.auth != null && request.auth.token.role == 'lawyer';
      allow read, update, delete: if request.auth != null && 
        resource.data.claimedByLawyerId == request.auth.uid;
    }
  }
}`}</pre>
                  </div>
                </div>

                {/* Penetration simulation tester */}
                <div className="p-4 bg-[#14171d] border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-center flex-wrap gap-2 border-b border-white/5 pb-2">
                    <span className="block text-xs font-mono font-bold text-[#c5a880] uppercase">Uji Coba Ketahanan Row-Level (Attack Simulator)</span>
                    <button 
                      onClick={handleSimulateAttack}
                      disabled={isAttacking}
                      className="py-1 px-3 bg-amber-400 hover:bg-amber-500 text-[#121622] rounded font-mono text-[10px] font-bold uppercase cursor-pointer transition-all shrink-0"
                    >
                      {isAttacking ? "Pemindaian..." : "Simulasikan Serangan Hack"}
                    </button>
                  </div>
                  <p className="text-[11px] text-[#8e93a0] leading-normal font-sans">
                    Jalankan skrip injeksi query anonim yang mensimulasikan oknum pengacara penyusup mencoba menyedot data rujukan kasus klien pengacara Siti Aminah.
                  </p>

                  {/* Simulator logs */}
                  {attackLogs.length > 0 && (
                    <div className="bg-black/40 p-2.5 rounded border border-white/5 font-mono text-[9px] text-[#fbfaf7] space-y-1">
                      {attackLogs.map((log, idx) => (
                        <div key={idx} className={log.includes("🔒 [DENIED]") ? "text-rose-400 font-bold" : log.includes("Verified") ? "text-emerald-400" : ""}>
                          {log}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* AI ENTERPRISE PRIVACY COMPLIANCE (GOOGLE AI STUDIO ASSURANCE) */}
          <div className="bg-[#0f1115] border border-emerald-500/10 rounded-xl p-6 space-y-6 text-left">
            <div className="flex justify-between items-center border-b border-white/[0.04] pb-4 flex-wrap gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  <h4 className="font-serif text-white font-bold text-lg">
                    5. AI Enterprise Privacy Compliance Certification
                  </h4>
                </div>
                <p className="text-xs text-[#8e93a0]">
                  Integrasi resmi API Google AI Studio menjamin perlindungan privasi eksklusif tanpa retensi data pelatihan publik.
                </p>
              </div>
              <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold rounded">
                GOOGLE DATA PRIVATE CERTIFIED
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#8e93a0] leading-relaxed">
              <div className="bg-white/[0.02] border border-white/5 p-4 rounded-lg space-y-2">
                <span className="block text-white font-semibold flex items-center gap-1 font-mono text-[11px]">
                  🛡️ Opt-Out Latihan AI Publik
                </span>
                <p>
                  Seluruh draf perkara, dokumen tandingan sidang, dan kronologi sensitif dianalisis oleh Gemini via API kunci eksklusif Google AI Studio. Klien &amp; Advokat secara permanen dikecualikan (Opted-Out) dari skema machine learning publik Google.
                </p>
              </div>

              <div className="bg-white/[0.02] border border-white/5 p-4 rounded-lg space-y-2">
                <span className="block text-white font-semibold flex items-center gap-1 font-mono text-[11px]">
                  ⚙️ Tanpa Cache Database Luar
                </span>
                <p>
                  Hasil analisis draf draf litigasi, skor resiko, dan rekomendasi yuridis diletakkan seutuhnya di memory instance terisolasi Cloud Run. Tidak ada penyimpanan perantara pihak ketiga yang dapat merekam posita dan petitum kasus.
                </p>
              </div>

              <div className="bg-white/[0.02] border border-white/5 p-4 rounded-lg space-y-2">
                <span className="block text-[#c5a880] font-semibold flex items-center gap-1 font-mono text-[11px]">
                  🧩 Aturan Keandalan Keadilan
                </span>
                <p>
                  Sesuai rujukan modul model `models/gemini-3.5-flash`, parameter suhu (temperature) diatur konstan di angka 0.1 untuk mencegah deviasi fatwa hukum (halusinasi AI) dan mengutamakan keselarasan mutlak dengan konstitusi MA RI.
                </p>
              </div>
            </div>

            <div className="bg-[#14171d] p-4 rounded-lg border border-[#c5a880]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
              <div className="space-y-0.5">
                <span className="block text-[#c5a880] font-bold font-mono">Kode Akses Penjagaan API (Privacy Middleware Active):</span>
                <p className="text-[#8e93a0]">Endpoint: `/api/litigation-copilot` terkonfigurasi dengan penataan header proteksi data sensitif.</p>
              </div>
              <div className="bg-black/30 px-3 py-2 rounded text-[10px] font-mono text-emerald-300 border border-white/5">
                X-Google-AI-Enterprise: strictly-confidential-sandbox
              </div>
            </div>

          </div>

        </div>
      )}

      {lawyerTab === "advokat_tools" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0f1115] border border-white/5 rounded-xl p-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#c5a880] flex items-center gap-1.5">
                LexiMind B2B Lawyer Workspace
                <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
              </span>
              <h3 className="font-serif text-white font-bold text-xl">Lembar Kerja &amp; Strategi Advokat</h3>
              <p className="text-xs text-[#8e93a0]">
                Ruang kendali khusus pengacara berlisensi untuk menyusun laporan, draf dokumen gugatan, eksaminasi cacat formil, asosiasi pasal hukum, dan menyusun strategi sengketa.
              </p>
            </div>
            
            {/* Quick autofill option */}
            <div className="bg-[#14171d] border border-white/5 p-3 rounded-lg flex flex-col gap-1 shrink-0 w-full md:w-auto">
              <span className="text-[10px] font-mono text-[#c5a880] font-bold">ASISTEN AUTO-FILL FORMULIR:</span>
              <span className="text-[9px] text-[#8e93a0] max-w-[250px] leading-relaxed">
                Pilih kasus aktif dari pool, sistem akan menyuntikkan kronologi dan data klien secara instan ke seluruh tab lembar kerja.
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {hotLeads.slice(0, 2).map((hd) => (
                  <button
                    key={hd.id}
                    onClick={() => handleLoadCaseToToolbox(hd)}
                    className="px-2 py-1 bg-white/5 hover:bg-[#c5a880]/20 text-[10px] font-mono text-white rounded border border-white/5 transition-all cursor-pointer"
                  >
                    ⚡ {hd.clientName || "Anonim"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Core App layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Tools Navigation */}
            <div className="lg:col-span-1 space-y-2 bg-[#0f1115] p-3.5 border border-white/5 rounded-xl">
              <span className="block text-[10px] font-mono text-[#8e93a0] uppercase tracking-wider mb-2 px-2.5">
                Modul Workspace (5 Fitur Mandatori)
              </span>
              {[
                { id: "laporan", label: "1. Laporan Audit & Kasus", desc: "Buat Laporan Evaluasi Hukum" },
                { id: "dokumen", label: "2. Draf & Cetak Dokumen", desc: "Somasi, Gugatan & Print" },
                { id: "analisa", label: "3. Eksekusi & Analisis Dokumen", desc: "Uji Cacat & Kepatuhan Formal" },
                { id: "pengadilan", label: "4. Susun & Hubungkan Pasal", desc: "Rancang Posita / Petitum KUHP" },
                { id: "strategi", label: "5. Strategi Menang Klien", desc: "Court Playbook & Matriks Bukti" }
              ].map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id as any)}
                  className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex flex-col gap-0.5 ${
                    activeTool === tool.id
                      ? "bg-[#c5a880]/10 border-[#c5a880]/40 text-white"
                      : "bg-[#14171d]/30 border-transparent text-[#8e93a0] hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="font-mono text-xs font-bold">{tool.label}</span>
                  <span className="text-[10px] opacity-70 font-sans leading-tight">{tool.desc}</span>
                </button>
              ))}
            </div>

            {/* Active Workspace View */}
            <div className="lg:col-span-3 min-h-[550px] bg-[#0f1115] border border-white/5 rounded-xl p-6 relative">
              {/* Feature A: Buat Laporan */}
              {activeTool === "laporan" && (
                <div className="space-y-6 text-left">
                  <div className="border-b border-white/[0.04] pb-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-serif text-white text-lg font-bold">1. Buat Laporan Kasus &amp; Legal Audit</h4>
                      <p className="text-xs text-[#8e93a0]">Melakukan legal audit mandiri guna memetakan kekuatan sengketa klien sebelum ke meja hijau.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">STRICT_PDP_SAFE</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Nama Calon Klien:</label>
                      <input
                        type="text"
                        value={repClientName}
                        onChange={(e) => setRepClientName(e.target.value)}
                        placeholder="Misal: Bagus Setiawan"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Kategori Hukum Perkara:</label>
                      <select
                        value={repCategory}
                        onChange={(e) => setRepCategory(e.target.value)}
                        className="w-full bg-[#14171d] border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      >
                        <option value="Ketenagakerjaan & PHK">Ketenagakerjaan & PHK</option>
                        <option value="Perdata Umum & PMH">Perdata Umum & PMH</option>
                        <option value="Pidana Umum / UU ITE">Pidana Umum / UU ITE</option>
                        <option value="Sengketa Bisnis & Arbitrase">Sengketa Bisnis & Arbitrase</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 bg-[#14171d]/60 p-4 border border-white/5 rounded-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.04] pb-2">
                      <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider font-bold">MULTIFORMAT SOURCE INPUT (Teks, Suara, File, Template):</span>
                      <span className="text-[9px] text-[#8e93a0]">Pilih metode input yang dikehendaki</span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {/* Audio voice dictation */}
                      <button
                        type="button"
                        onClick={() => startSpeechRecognition("laporan")}
                        className={`px-3 py-1.5 text-[10px] font-mono rounded flex items-center gap-1.5 transition-all cursor-pointer ${
                          isDictating && dictateTarget === "laporan"
                            ? "bg-red-500 text-white animate-pulse"
                            : "bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5"
                        }`}
                      >
                        {isDictating && dictateTarget === "laporan" ? (
                          <>
                            <MicOff className="w-3" />
                            Matikan Mikrofon...
                          </>
                        ) : (
                          <>
                            <Mic className="w-3 text-emerald-400" />
                            Dikte Suara (Laporan lewat suara)
                          </>
                        )}
                      </button>

                      {/* PDF/DOC Extractor */}
                      <label className="px-3 py-1.5 text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5 rounded flex items-center gap-1.5 transition-all cursor-pointer">
                        <UploadCloud className="w-3.5 text-[#c5a880]" />
                        Unggah / Impor PDF atau DOC
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleSimulateFileUpload(e, "laporan")}
                          className="hidden"
                        />
                      </label>

                      {/* Dropdown for Cases Import */}
                      <div className="relative group">
                        <button type="button" className="px-3 py-1.5 text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5 rounded flex items-center gap-1">
                          <FolderOpen className="w-3 text-blue-400" />
                          Template Kasus B2B ▾
                        </button>
                        <div className="absolute left-0 mt-1 w-56 bg-[#0f1115] border border-white/10 rounded-lg shadow-xl py-1 z-50 hidden group-hover:block">
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("labor", "laporan")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            💼 Hubungan Kerja / PHK Sepihak
                          </button>
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("civil", "laporan")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            ⚖️ Sengketa Utang / Wanprestasi
                          </button>
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("ite", "laporan")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            📱 Pencemaran Baik / UU ITE
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 mt-3">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Kronologi Kejadian / Deskripsi Ringkas Sengketa:</label>
                      <textarea
                        value={repChronology}
                        onChange={(e) => setRepChronology(e.target.value)}
                        rows={5}
                        placeholder="Masukkan kronologi di sini atau gunakan helper Dikte Suara / Impor Berkas untuk melengkapi..."
                        className="w-full bg-white/5 border border-white/10 rounded p-3 text-xs text-white font-mono leading-relaxed focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateReport}
                    disabled={isGeneratingReport}
                    className="py-2.5 px-5 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all font-bold"
                  >
                    {isGeneratingReport ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Menganalisis & Menyusun Laporan...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        Jalankan Audit Kasus AI
                      </>
                    )}
                  </button>

                  {generatedReport && (
                    <div className="pt-4 border-t border-white/[0.04] space-y-4 animate-fadeIn">
                      {/* Editor section enabling real editing of the generated template before final save */}
                      <div className="p-4 bg-amber-400/[0.02] border border-amber-400/20 rounded-xl space-y-3">
                        <span className="text-[10px] uppercase font-mono text-[#c5a880] font-bold block flex items-center gap-1">
                          <Edit className="w-3 h-3 text-emerald-400" />
                          EDIT SEPERTI DRAF DOKUMEN ASLI SEBELUM DISIMPAN:
                        </span>
                        
                        <div className="space-y-2">
                          <div className="space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block">Judul Laporan Audit:</span>
                            <input
                              type="text"
                              value={generatedReport.reportTitle || ""}
                              onChange={(e) => setGeneratedReport({ ...generatedReport, reportTitle: e.target.value })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block">Ringkasan Analisa Kasus (Procedural Summary):</span>
                            <textarea
                              rows={3}
                              value={generatedReport.caseSummary || ""}
                              onChange={(e) => setGeneratedReport({ ...generatedReport, caseSummary: e.target.value })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880] font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block">Rekomendasi Hukum Pamungkas:</span>
                            <textarea
                              rows={2}
                              value={generatedReport.keyRecommendation || ""}
                              onChange={(e) => setGeneratedReport({ ...generatedReport, keyRecommendation: e.target.value })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                            />
                          </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const uniqueId = generatedReport.id || "rep-" + Date.now();
                              const reportObject = { ...generatedReport, id: uniqueId, clientName: repClientName || "Klien Mandiri", category: repCategory };
                              saveReportToState(reportObject);
                              triggerToast("✅ Laporan hukum berhasil disimpan ke Cabinet Arsip!", "success", "Berhasil Disimpan");
                            }}
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-all"
                          >
                            <Save className="w-3.5 h-3.5" />
                            Simpan ke Kabinet File
                          </button>
                        </div>
                      </div>

                      {/* Display Template View styled beautifully */}
                      <div className="p-5 bg-white/[0.01] border border-white/10 rounded-xl space-y-4">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-mono text-[#c5a880] uppercase tracking-wider">PREVIEW LAPORAN</span>
                            <h5 className="font-serif text-white text-base font-semibold">{generatedReport.reportTitle}</h5>
                          </div>
                          <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold">
                            {generatedReport.reporterInfo || "LexiMind Legal Audit Platform"}
                          </span>
                        </div>

                        <div className="space-y-2 text-xs">
                          <span className="text-white font-semibold">1. Ringkasan Kasus (Procedural Summary)</span>
                          <p className="text-[#8e93a0] leading-relaxed bg-black/30 p-3 rounded border border-white/5 whitespace-pre-line font-mono text-[11px]">
                            {generatedReport.caseSummary}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2 text-xs">
                            <span className="text-white font-semibold">2. Checklist Amunisi Alat Bukti Wajib:</span>
                            <ul className="space-y-1.5 font-mono text-[11px] text-[#8e93a0]">
                              {generatedReport.evidenceChecklist?.map((evidence: string, idx: number) => (
                                <li key={idx} className="flex gap-2 items-start bg-[#14171d] p-2 rounded border border-white/5">
                                  <span className="text-[#c5a880] font-bold">✓</span>
                                  <span>{evidence}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-2 text-xs">
                            <span className="text-white font-semibold">3. Prosedur Tahapan Hukum Litigasi:</span>
                            <div className="space-y-2">
                              {generatedReport.regulatoryTimeline?.map((item: any, idx: number) => (
                                <div key={idx} className="bg-black/40 p-2.5 rounded border border-white/5 text-[11px] space-y-0.5">
                                  <div className="flex justify-between text-white font-medium">
                                    <span>{item.stage}</span>
                                    <span className="text-amber-300 font-mono text-[10px]">{item.duration}</span>
                                  </div>
                                  <p className="text-[#8e93a0] text-[10px] leading-relaxed">{item.action}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="p-3.5 bg-emerald-500/[0.04] border border-emerald-500/10 rounded-lg text-xs leading-relaxed">
                          <span className="block text-emerald-300 font-bold mb-1">💡 REKOMENDASI HUKUM PAMUNGKAS:</span>
                          <p className="text-[#8e93a0] font-serif">{generatedReport.keyRecommendation}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CABINET RETRIEVAL SYSTEM (CRUD) FOR LAPORAN */}
                  <div className="pt-6 border-t border-white/[0.04] space-y-3">
                    <span className="block text-xs font-mono text-[#c5a880] uppercase tracking-wider font-bold">
                      📂 KABINET SENGKETA & LAPORAN AUDIT HUKUM TERSIMPAN ({savedReports.length})
                    </span>
                    
                    {savedReports.length === 0 ? (
                      <p className="text-[11px] text-[#8e93a0] italic">Belum ada laporan tersimpan di cabinet perkara anda.</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {savedReports.map((saved: any) => (
                          <div key={saved.id} className="p-3 bg-[#14171d] border border-white/5 rounded-lg flex flex-col justify-between gap-3 text-left">
                            <div className="space-y-1">
                              <div className="flex justify-between items-start">
                                <span className="text-[10px] bg-[#c5a880]/10 text-[#c5a880] px-1.5 py-0.5 rounded font-mono font-bold">
                                  {saved.category}
                                </span>
                                <span className="text-[9px] font-mono text-[#8e93a0]">Client: {saved.clientName}</span>
                              </div>
                              <h6 className="font-serif text-white text-xs font-semibold uppercase">{saved.reportTitle}</h6>
                              <p className="text-[#8e93a0] text-[10px] line-clamp-2 leading-relaxed">{saved.caseSummary}</p>
                            </div>

                            <div className="flex justify-between items-center border-t border-white/[0.04] pt-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setRepClientName(saved.clientName || "");
                                  setRepCategory(saved.category || "Ketenagakerjaan & PHK");
                                  setRepChronology(saved.chronology || "");
                                  setGeneratedReport(saved);
                                  triggerToast(`📂 Laporan draf #${saved.id} berhasil dimuat ke editor!`, "success", "Laporan Dimuat");
                                }}
                                className="text-[10px] font-mono text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                ⚡ Muat Laporan Ke Kerja
                              </button>
                              
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm("Apakah anda yakin ingin menghapus laporan ini secara permanen?")) {
                                    deleteReportFromState(saved.id);
                                    triggerToast("Laporan berhasil didelete!", "info", "File Dihapus");
                                  }
                                }}
                                className="text-[10px] font-mono text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3" />
                                Hapus
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Feature B: Buat Dokumen & Print */}
              {activeTool === "dokumen" && (
                <div className="space-y-6 text-left">
                  <div className="border-b border-white/[0.04] pb-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-serif text-white text-lg font-bold">2. Pembuatan &amp; Cetak Dokumen Hukum (Offline Print Support)</h4>
                      <p className="text-xs text-[#8e93a0]">Menyusun draf persidangan seperti Somasi, Gugatan, atau Surat Kuasa Khusus berstandar legalitas Indonesia.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 text-[10px] font-mono font-bold">PRINT_READY_LAYOUT</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Pilih Jenis Dokumen:</label>
                      <select
                        value={docTemplateType}
                        onChange={(e) => setDocTemplateType(e.target.value)}
                        className="w-full bg-[#14171d] border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      >
                        <option value="Surat Somasi Teguran">Surat Somasi Teguran Resmi</option>
                        <option value="Surat Gugatan Perdata">Surat Gugatan Perdata & PMH</option>
                        <option value="Surat Jawaban Tergugat">Surat Jawaban Tergugat / Replik</option>
                        <option value="Surat Kuasa Khusus">Surat Kuasa Pengacara Khusus</option>
                        <option value="Perjanjian Kerjasama">Kontrak Perjanjian Kerjasama</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Nama Klien (Mewakili):</label>
                      <input
                        type="text"
                        value={docClientName}
                        onChange={(e) => setDocClientName(e.target.value)}
                        placeholder="Bagus Setiawan"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Nama Pihak Lawan sengketa:</label>
                      <input
                        type="text"
                        value={docOpponentName}
                        onChange={(e) => setDocOpponentName(e.target.value)}
                        placeholder="Misal: PT Maju Bersama / Sdr Setya"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                  </div>

                  <div className="bg-[#14171d]/60 p-4 border border-white/5 rounded-xl space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.04] pb-2">
                      <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider font-bold">MULTIFORMAT SOURCE INPUT (Teks, Suara, File, Template):</span>
                      <span className="text-[9px] text-[#8e93a0]">Gunakan Speech-to-text / Berkas Digital</span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {/* Audio voice dictation */}
                      <button
                        type="button"
                        onClick={() => startSpeechRecognition("dokumen")}
                        className={`px-3 py-1.5 text-[10px] font-mono rounded flex items-center gap-1.5 transition-all cursor-pointer ${
                          isDictating && dictateTarget === "dokumen"
                            ? "bg-red-500 text-white animate-pulse"
                            : "bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5"
                        }`}
                      >
                        {isDictating && dictateTarget === "dokumen" ? (
                          <>
                            <MicOff className="w-3" />
                            Matikan Mikrofon...
                          </>
                        ) : (
                          <>
                            <Mic className="w-3 text-emerald-400" />
                            Dikte Suara (Laporan lewat suara)
                          </>
                        )}
                      </button>

                      {/* PDF/DOC Extractor */}
                      <label className="px-3 py-1.5 text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5 rounded flex items-center gap-1.5 transition-all cursor-pointer">
                        <UploadCloud className="w-3.5 text-[#c5a880]" />
                        Unggah / Impor PDF atau DOC
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleSimulateFileUpload(e, "dokumen")}
                          className="hidden"
                        />
                      </label>

                      {/* Dropdown for Cases Import */}
                      <div className="relative group">
                        <button type="button" className="px-3 py-1.5 text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5 rounded flex items-center gap-1">
                          <FolderOpen className="w-3 text-blue-400" />
                          Template Kasus B2B ▾
                        </button>
                        <div className="absolute left-0 mt-1 w-56 bg-[#0f1115] border border-white/10 rounded-lg shadow-xl py-1 z-50 hidden group-hover:block">
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("labor", "dokumen")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            💼 Hubungan Kerja / PHK Sepihak
                          </button>
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("civil", "dokumen")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            ⚖️ Sengketa Utang / Wanprestasi
                          </button>
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("ite", "dokumen")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            📱 Pencemaran Baik / UU ITE
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                      <div className="md:col-span-2 space-y-1">
                        <label className="text-[11px] font-mono text-[#8e93a0]">Uraian Pelanggaran Kontrak / Obyek Sengketa:</label>
                        <input
                          type="text"
                          value={docObjectDescription || ""}
                          onChange={(e) => setDocObjectDescription(e.target.value)}
                          placeholder="Masukkan kronologi singkat sengketa yang diingkari..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-[#8e93a0]">Nilai Tuntutan / Sengketa (Rp):</label>
                        <input
                          type="text"
                          value={docValue || ""}
                          onChange={(e) => setDocValue(e.target.value)}
                          placeholder="Misal: 120000000"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-[#c5a880]"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateDoc}
                    disabled={isGeneratingDoc}
                    className="py-2.5 px-5 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all font-bold"
                  >
                    {isGeneratingDoc ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Formulating Legalese Draft...
                      </>
                    ) : (
                      <>
                        <FileText className="w-3.5 h-3.5" />
                        Generate &amp; Compile Draf Hukum
                      </>
                    )}
                  </button>

                  {generatedDoc && (
                    <div className="mt-6 border-t border-white/[0.04] pt-6 space-y-4 animate-fadeIn">
                      <div className="flex justify-between items-center bg-[#14171d] p-3 rounded-lg border border-white/5">
                        <span className="text-xs text-[#8e93a0] font-mono">Draf Siap Cetak (A4 Standard Margin)</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              const content = `${generatedDoc.kopSurat}\n\n=========================================\n\n${generatedDoc.docTitle}\n\n${generatedDoc.preamble}\n\n${generatedDoc.bodyContent}\n\n${generatedDoc.closingPart}`;
                              navigator.clipboard.writeText(content);
                              triggerToast("✓ Dokumen hukum berhasil disalin ke clipboard!", "success", "Berhasil Disalin");
                            }}
                            className="px-3 py-1 bg-white/5 border border-white/10 hover:bg-white/10 rounded text-[10px] font-mono text-white cursor-pointer"
                          >
                            Salin Draf
                          </button>
                          <button
                            onClick={() => {
                              const printWindow = window.open("", "_blank");
                              if (!printWindow) {
                                triggerToast("Mohon izinkan popup browser untuk membuka lembar draf cetak.", "warning", "Popup Diblokir");
                                return;
                              }
                              printWindow.document.write(`
                                <html>
                                  <head>
                                    <title>${generatedDoc.docTitle}</title>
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
                                      .kop-surat {
                                        text-align: center;
                                        border-bottom: 3px double #000;
                                        padding-bottom: 12px;
                                        margin-bottom: 25px;
                                        white-space: pre-line;
                                        font-weight: bold;
                                        font-size: 14px;
                                      }
                                      .doc-title {
                                        text-align: center;
                                        font-weight: bold;
                                        text-decoration: underline;
                                        margin-bottom: 20px;
                                        font-size: 16px;
                                      }
                                      .preamble {
                                        white-space: pre-line;
                                        margin-bottom: 20px;
                                        font-size: 13px;
                                      }
                                      .body-content {
                                        text-align: justify;
                                        white-space: pre-line;
                                        margin-bottom: 30px;
                                        font-size: 13px;
                                        text-indent: 40px;
                                      }
                                      .closing {
                                        float: right;
                                        width: 300px;
                                        white-space: pre-line;
                                        margin-top: 20px;
                                        font-size: 13px;
                                      }
                                      @media print {
                                        body { padding: 20px; }
                                      }
                                    </style>
                                  </head>
                                  <body>
                                    <div class="kop-surat">${generatedDoc.kopSurat}</div>
                                    <h2 class="doc-title">${generatedDoc.docTitle}</h2>
                                    <div class="preamble">${generatedDoc.preamble}</div>
                                    <div class="body-content">${generatedDoc.bodyContent}</div>
                                    <div class="closing">${generatedDoc.closingPart}</div>
                                  </body>
                                </html>
                              `);
                              printWindow.document.close();
                              setTimeout(() => {
                                printWindow.print();
                              }, 300);
                            }}
                            className="px-3 py-1 bg-[#c5a880] hover:bg-[#b0936f] rounded text-[10px] font-mono text-[#121622] font-bold cursor-pointer flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3" />
                            Cetak Dokumen (F4/A4)
                          </button>
                        </div>
                      </div>

                      {/* Editor section enabling editing of all document parts in real-time before saving/printing */}
                      <div className="p-4 bg-amber-400/[0.02] border border-amber-400/20 rounded-xl space-y-3">
                        <span className="text-[10px] uppercase font-mono text-[#c5a880] font-bold block flex items-center gap-1">
                          <Edit className="w-3 h-3 text-emerald-400" />
                          KLINIK EDITOR SEBELUM CETAK & SIMPAN (Edit Dokumen):
                        </span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block font-mono">Kop Surat (Header Kertas):</span>
                            <textarea
                              rows={2}
                              value={generatedDoc.kopSurat || ""}
                              onChange={(e) => setGeneratedDoc({ ...generatedDoc, kopSurat: e.target.value })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block font-mono">Judul Dokumen Resmi:</span>
                            <input
                              type="text"
                              value={generatedDoc.docTitle || ""}
                              onChange={(e) => setGeneratedDoc({ ...generatedDoc, docTitle: e.target.value })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-[#8e93a0] block">Pembuka / Preamble:</span>
                          <textarea
                            rows={3}
                            value={generatedDoc.preamble || ""}
                            onChange={(e) => setGeneratedDoc({ ...generatedDoc, preamble: e.target.value })}
                            className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880] font-mono whitespace-pre-wrap"
                          />
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-[#8e93a0] block">Isi Utama Dalil Sengketa (Body Content):</span>
                          <textarea
                            rows={5}
                            value={generatedDoc.bodyContent || ""}
                            onChange={(e) => setGeneratedDoc({ ...generatedDoc, bodyContent: e.target.value })}
                            className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880] font-mono whitespace-pre-wrap"
                          />
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-[#8e93a0] block">Penutup & Tanda Tangan Kuasa:</span>
                          <textarea
                            rows={2}
                            value={generatedDoc.closingPart || ""}
                            onChange={(e) => setGeneratedDoc({ ...generatedDoc, closingPart: e.target.value })}
                            className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880] font-mono whitespace-pre-wrap"
                          />
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const uniqueId = generatedDoc.id || "doc-" + Date.now();
                              const docObj = { ...generatedDoc, id: uniqueId, clientName: docClientName || "Klien Sengketa", templateType: docTemplateType };
                              saveDocToState(docObj);
                              triggerToast("✅ Dokumen draf hukum berhasil disimpan dalam Brankas File!", "success", "Brankas Disimpan");
                            }}
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1.5 cursor-pointer transition-all"
                          >
                            <Save className="w-3.5 h-3.5" />
                            Simpan Dokumen ke Brankas
                          </button>
                        </div>
                      </div>

                      {/* Paper Preview box mimicking classic courthouse legal sheet */}
                      <div className="bg-white text-gray-900 border-4 border-double border-gray-400 p-8 shadow-2xl rounded-lg space-y-6 max-h-[500px] overflow-y-auto select-text font-serif relative">
                        <div className="absolute top-4 right-4 pointer-events-none border-2 border-red-500/30 text-red-500/20 px-3 py-1 rounded text-xs -rotate-12 uppercase font-mono font-bold select-none">
                          LexiMind Secure Seal
                        </div>

                        <div className="text-center font-bold border-b-2 border-gray-900 pb-3 leading-relaxed whitespace-pre-line text-xs uppercase font-serif tracking-wide">
                          {generatedDoc.kopSurat}
                        </div>

                        <h5 className="text-center text-[#121622] font-extrabold text-xs underline tracking-wider font-serif uppercase">
                          {generatedDoc.docTitle}
                        </h5>

                        <div className="text-[11px] leading-relaxed text-[#1e293b] whitespace-pre-line text-left">
                          {generatedDoc.preamble}
                        </div>

                        <div className="text-[11px] leading-relaxed text-[#182235] text-justify whitespace-pre-line leading-relaxed pb-2">
                          {generatedDoc.bodyContent}
                        </div>

                        <div className="pt-4 text-[11px] flex justify-end font-serif whitespace-pre-line text-right text-[#182235]">
                          <div className="w-[280px]">
                            {generatedDoc.closingPart}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BRANKAS RETRIEVAL SYSTEM (CRUD) FOR DOCUMENTS */}
                  <div className="pt-6 border-t border-white/[0.04] space-y-3">
                    <span className="block text-xs font-mono text-[#c5a880] uppercase tracking-wider font-bold">
                      📁 BRANKAS FILE & DOKUMEN SIAP CETAK ({savedDocs.length})
                    </span>
                    
                    {savedDocs.length === 0 ? (
                      <p className="text-[11px] text-[#8e93a0] italic">Belum ada dokumen yang dimandatkan/disimpan dalam brankas.</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {savedDocs.map((saved: any) => (
                          <div key={saved.id} className="p-3 bg-[#14171d] border border-white/5 rounded-lg flex flex-col justify-between gap-3 text-left">
                            <div className="space-y-1">
                              <div className="flex justify-between items-start">
                                <span className="text-[10px] bg-[#c5a880]/10 text-[#c5a880] px-1.5 py-0.5 rounded font-mono font-bold">
                                  {saved.templateType}
                                </span>
                                <span className="text-[9px] font-mono text-[#8e93a0]">Representing: {saved.clientName}</span>
                              </div>
                              <h6 className="font-serif text-white text-xs font-semibold uppercase">{saved.docTitle}</h6>
                              <p className="text-[#8e93a0] text-[10px] line-clamp-2 leading-relaxed">{saved.bodyContent}</p>
                            </div>

                            <div className="flex justify-between items-center border-t border-white/[0.04] pt-2">
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDocTemplateType(saved.templateType || "Surat Somasi Teguran");
                                    setDocClientName(saved.clientName || "");
                                    setDocOpponentName(saved.opponentName || "");
                                    setDocObjectDescription(saved.objectDescription || "");
                                    setDocValue(saved.value || "");
                                    setGeneratedDoc(saved);
                                    triggerToast(`📂 Dokumen draf #${saved.id} berhasil dimuat ke draf editor!`, "success", "Draf Dimuat");
                                  }}
                                  className="text-[10px] font-mono text-emerald-400 hover:underline cursor-pointer"
                                >
                                  ⚡ Ganti/Muat Draf
                                </button>
                                
                                <span className="text-white/20">|</span>
                                
                                <button
                                  type="button"
                                  onClick={() => {
                                    const printWindow = window.open("", "_blank");
                                    if (!printWindow) {
                                      triggerToast("Mohon izinkan popup browser untuk mencetak langsung.", "warning", "Popup Diblokir");
                                      return;
                                    }
                                    printWindow.document.write(`
                                      <html>
                                        <head>
                                          <title>${saved.docTitle}</title>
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
                                            .kop-surat {
                                              text-align: center;
                                              border-bottom: 3px double #000;
                                              padding-bottom: 12px;
                                              margin-bottom: 25px;
                                              white-space: pre-line;
                                              font-weight: bold;
                                              font-size: 14px;
                                            }
                                            .doc-title {
                                              text-align: center;
                                              font-weight: bold;
                                              text-decoration: underline;
                                              margin-bottom: 20px;
                                              font-size: 16px;
                                            }
                                            .preamble {
                                              white-space: pre-line;
                                              margin-bottom: 20px;
                                              font-size: 13px;
                                            }
                                            .body-content {
                                              text-align: justify;
                                              white-space: pre-line;
                                              margin-bottom: 30px;
                                              font-size: 13px;
                                              text-indent: 40px;
                                            }
                                            .closing {
                                              float: right;
                                              width: 300px;
                                              white-space: pre-line;
                                              margin-top: 20px;
                                              font-size: 13px;
                                            }
                                          </style>
                                        </head>
                                        <body>
                                          <div class="kop-surat">${saved.kopSurat}</div>
                                          <h2 class="doc-title">${saved.docTitle}</h2>
                                          <div class="preamble">${saved.preamble}</div>
                                          <div class="body-content">${saved.bodyContent}</div>
                                          <div class="closing">${saved.closingPart}</div>
                                        </body>
                                      </html>
                                    `);
                                    printWindow.document.close();
                                    setTimeout(() => {
                                      printWindow.print();
                                    }, 300);
                                  }}
                                  className="text-[10px] font-mono text-amber-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                                >
                                  <Printer className="w-2.5 h-2.5" />
                                  Print
                                </button>
                              </div>
                              
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm("Apakah anda yakin ingin mendelete draf ini?")) {
                                    deleteDocFromState(saved.id);
                                    triggerToast("Dokumen sengketa berhasil dihapus secara murni dari brankas.", "info", "Dokumen Dihapus");
                                  }
                                }}
                                className="text-[10px] font-mono text-red-500 hover:text-red-400 flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3" />
                                Hapus
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Feature C: Analisa Dokumen */}
              {activeTool === "analisa" && (
                <div className="space-y-6 text-left">
                  <div className="border-b border-white/[0.04] pb-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-serif text-white text-lg font-bold">3. Eksaminasi &amp; Analisis Kerentanan Cacat Dokumen Hukum</h4>
                      <p className="text-xs text-[#8e93a0]">Melakukan pembacaan dokumen seteru untuk menjaring kesalahan formil/obscuur libel sengketa draf.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-red-400/10 text-red-400 text-[10px] font-mono font-bold">VULNERABILITY_CHECK</span>
                  </div>

                  <div className="bg-[#14171d]/60 p-4 border border-white/5 rounded-xl space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.04] pb-2">
                      <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider font-bold">MULTIFORMAT SOURCE INPUT (Teks, Suara, File, Template):</span>
                      <span className="text-[9px] text-[#8e93a0]">Gunakan Speech-to-text / Berkas Digital</span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {/* Audio voice dictation */}
                      <button
                        type="button"
                        onClick={() => startSpeechRecognition("analisa")}
                        className={`px-3 py-1.5 text-[10px] font-mono rounded flex items-center gap-1.5 transition-all cursor-pointer ${
                          isDictating && dictateTarget === "analisa"
                            ? "bg-red-500 text-white animate-pulse"
                            : "bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5"
                        }`}
                      >
                        {isDictating && dictateTarget === "analisa" ? (
                          <>
                            <MicOff className="w-3" />
                            Matikan Mikrofon...
                          </>
                        ) : (
                          <>
                            <Mic className="w-3 text-emerald-400" />
                            Dikte Suara (Laporan lewat suara)
                          </>
                        )}
                      </button>

                      {/* PDF/DOC Extractor */}
                      <label className="px-3 py-1.5 text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5 rounded flex items-center gap-1.5 transition-all cursor-pointer">
                        <UploadCloud className="w-3.5 text-[#c5a880]" />
                        Unggah / Impor PDF atau DOC
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleSimulateFileUpload(e, "analisa")}
                          className="hidden"
                        />
                      </label>

                      {/* Dropdown for Cases Import */}
                      <div className="relative group">
                        <button type="button" className="px-3 py-1.5 text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#8e93a0] hover:text-white border border-white/5 rounded flex items-center gap-1">
                          <FolderOpen className="w-3 text-blue-400" />
                          Template Kasus B2B ▾
                        </button>
                        <div className="absolute left-0 mt-1 w-56 bg-[#0f1115] border border-white/10 rounded-lg shadow-xl py-1 z-50 hidden group-hover:block">
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("labor", "analisa")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            💼 Hubungan Kerja / PHK Sepihak
                          </button>
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("civil", "analisa")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            ⚖️ Sengketa Utang / Wanprestasi
                          </button>
                          <button
                            type="button"
                            onClick={() => handleImportPredefinedTemplate("ite", "analisa")}
                            className="w-full text-left px-3 py-2 text-[10px] hover:bg-[#c5a880]/15 text-white transition-colors"
                          >
                            📱 Pencemaran Baik / UU ITE
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 pt-2">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Masukkan Teks Berkas Tuntutan Lawan Sengketa:</label>
                      <textarea
                        value={analDocText}
                        onChange={(e) => setAnalDocText(e.target.value)}
                        rows={6}
                        placeholder="Tempel dokumen kontrak, somasi, tuntutan, atau surat ganti rugi lawan di sini untuk mendeteksi kelemahannya..."
                        className="w-full bg-white/5 border border-white/10 rounded p-3 text-xs text-white font-mono leading-relaxed focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAnalyzeDocument}
                    disabled={isAnalyzingDoc}
                    className="py-2.5 px-5 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all shadow-lg shadow-red-500/10 font-bold"
                  >
                    {isAnalyzingDoc ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Melakukan Eksaminasi Bukti...
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="w-3.5 h-3.5" />
                        Uji Validitas &amp; Cacat Formil
                      </>
                    )}
                  </button>

                  {analyzedDocResult && (
                    <div className="pt-4 border-t border-white/[0.04] space-y-4 animate-fadeIn">
                      
                      {/* Interactive direct editor for Analysis result */}
                      <div className="p-4 bg-amber-400/[0.02] border border-amber-400/20 rounded-xl space-y-3">
                        <span className="text-[10px] uppercase font-mono text-[#c5a880] font-bold block flex items-center gap-1">
                          <Edit className="w-3 h-3 text-red-400" />
                          KLINIK EDITOR HASIL ANALISIS (Edit Dokumen Analisa):
                        </span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block font-mono">Indeks Sengketa (%):</span>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={analyzedDocResult.complianceIndex || 0}
                              onChange={(e) => setAnalyzedDocResult({ ...analyzedDocResult, complianceIndex: parseInt(e.target.value) || 0 })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                            />
                          </div>

                          <div className="md:col-span-3 space-y-1">
                            <span className="text-[10px] text-[#8e93a0] block font-mono">Kerawanan Cacat Formil Utama:</span>
                            <textarea
                              rows={2}
                              value={analyzedDocResult.fatalWeakness || ""}
                              onChange={(e) => setAnalyzedDocResult({ ...analyzedDocResult, fatalWeakness: e.target.value })}
                              className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880] font-serif"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-[#8e93a0] block font-mono">Rencana Serangan Balik / Saran Advokat:</span>
                          <textarea
                            rows={2}
                            value={analyzedDocResult.advice || ""}
                            onChange={(e) => setAnalyzedDocResult({ ...analyzedDocResult, advice: e.target.value })}
                            className="w-full bg-[#14171d] border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                          />
                        </div>

                        <div className="pt-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const uniqueId = analyzedDocResult.id || "anal-" + Date.now();
                              const analObj = { ...analyzedDocResult, id: uniqueId, docText: analDocText };
                              saveAnalysisToState(analObj);
                              triggerToast("Hasil eksaminasi taktik sengketa berhasil disimpan ke dalam Arsip Advokat!", "success", "Hasil Eksaminasi");
                            }}
                            className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1.5 cursor-pointer transition-all"
                          >
                            <Save className="w-3.5 h-3.5" />
                            Simpan Hasil Eksaminasi
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Compliance Score Gauge */}
                        <div className="bg-black/30 p-4 border border-white/5 rounded-xl flex flex-col justify-center items-center gap-2">
                          <span className="text-[10px] font-mono text-[#8e93a0] uppercase">COMPLIANCE INDEX</span>
                          <span className="text-3xl font-mono text-red-400 font-extrabold">{analyzedDocResult.complianceIndex}%</span>
                          <span className="text-[9px] text-[#8e93a0] text-center">Kerentanan sengketa sangat tinggi jika di-counter di pengadilan</span>
                        </div>

                        {/* Fatal Weakness core alert card */}
                        <div className="md:col-span-3 bg-red-500/5 border border-red-500/20 p-4 rounded-xl space-y-1">
                          <span className="text-[9px] font-mono text-red-400 font-extrabold uppercase tracking-wide flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            KERAWANAN UTAMA (CHRONOLOGY FORMAL FLAW):
                          </span>
                          <p className="text-xs text-white leading-relaxed font-serif">
                            {analyzedDocResult.fatalWeakness}
                          </p>
                        </div>
                      </div>

                      {/* Table of problematic segments */}
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-white/60 text-left block">HASIL PENJARINGAN PASAL YANG DIKENAL CACAT:</span>
                        <div className="space-y-2.5">
                          {analyzedDocResult.problematicArticles?.map((art: any, idx: number) => (
                            <div key={idx} className="p-3 bg-[#14171d] border border-white/5 rounded-lg flex justify-between items-start gap-4">
                              <div className="space-y-0.5 text-left">
                                <span className="text-white text-xs font-bold font-serif">{art.article}</span>
                                <p className="text-[#8e93a0] text-[11px] leading-relaxed select-text">{art.text}</p>
                              </div>
                              <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 text-[9px] font-mono uppercase shrink-0 font-bold">
                                {art.risk}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-3.5 bg-emerald-500/[0.04] border border-emerald-500/10 rounded-lg text-xs flex gap-2 items-start text-left">
                        <span className="text-[#c5a880] text-sm shrink-0">⚖️</span>
                        <div>
                          <span className="block text-emerald-300 font-bold mb-0.5">SARAN SERANGAN BALIK ADVOKAT:</span>
                          <p className="text-[#8e93a0] leading-relaxed">{analyzedDocResult.advice}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* KABINET ANALISIS DOKUMEN HUKUM TERSIMPAN (CRUD) */}
                  <div className="pt-6 border-t border-white/[0.04] space-y-3">
                    <span className="block text-xs font-mono text-red-400 uppercase tracking-wider font-bold">
                      📂 ARSIP EKSAMINASI & CACAT FORMIL ({savedAnalyses.length})
                    </span>

                    {savedAnalyses.length === 0 ? (
                      <p className="text-[11px] text-[#8e93a0] italic">Belum ada dokumen eksaminasi sengketa dalam kabinet.</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {savedAnalyses.map((saved: any) => (
                          <div key={saved.id} className="p-3 bg-[#14171d] border border-white/5 rounded-lg flex flex-col justify-between gap-3 text-left">
                            <div className="space-y-1">
                              <div className="flex justify-between items-start">
                                <span className="text-[10px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-mono font-bold">
                                  Index: {saved.complianceIndex}%
                                </span>
                                <span className="text-[9px] font-mono text-[#8e93a0]">ID: #{saved.id}</span>
                              </div>
                              <p className="text-[#c5a880] text-[10px] line-clamp-1 italic font-mono">Teks Asli: "{saved.docText}"</p>
                              <h6 className="font-serif text-white text-xs font-semibold leading-relaxed line-clamp-2">{saved.fatalWeakness}</h6>
                              <p className="text-[#8e93a0] text-[10px] line-clamp-2 leading-relaxed">{saved.advice}</p>
                            </div>

                            <div className="flex justify-between items-center border-t border-white/[0.04] pt-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setAnalDocText(saved.docText || "");
                                  setAnalyzedDocResult(saved);
                                  triggerToast(`📂 Analisis cacat formil #${saved.id} berhasil dimuat kembali ke editor!`, "success", "Analisis Dimuat");
                                }}
                                className="text-[10px] font-mono text-cyan-400 hover:underline cursor-pointer"
                              >
                                ⚡ Muat Analisa Editor
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm("Apakah anda yakin ingin mendelete draf ini?")) {
                                    deleteAnalysisFromState(saved.id);
                                    triggerToast("Hasil analisis sengketa berhasil dihapus secara permanen dari kabinet.", "info", "File Dihapus");
                                  }
                                }}
                                className="text-[10px] font-mono text-red-500 hover:text-red-400 flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3" />
                                Hapus
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Feature D: Susun Dokumen Pengadilan & Pasal */}
              {activeTool === "pengadilan" && (
                <div className="space-y-6 text-left">
                  <div className="border-b border-white/[0.04] pb-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-serif text-white text-lg font-bold">4. Penyusun Berkas Pengadilan &amp; Konfigurator Pasal KUHP/KUHPerdata</h4>
                      <p className="text-xs text-[#8e93a0]">Menyertakan rujukan dasar sengketa lengkap dengan dasar pasal persidangan di Mahkamah Agung RI.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">JURISDICTION_LINKED</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Fokus Permasalahan / Objek yang Digugat:</label>
                      <input
                        type="text"
                        value={courtIssues}
                        onChange={(e) => setCourtIssues(e.target.value)}
                        placeholder="Misal: Penahanan dokumen ijazah S1 kelulusan tanpa dasar audit kerugian"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Rujukan Regulasi Utama:</label>
                      <select
                        value={courtCodeCategory}
                        onChange={(e) => setCourtCodeCategory(e.target.value)}
                        className="w-full bg-[#14171d] border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      >
                        <option value="KUHPerdata">Kitab Undang-Undang Hukum Perdata (Perikatan & PMH)</option>
                        <option value="KUHP">Kitab Undang-Undang Hukum Pidana (Delik Kejahatan)</option>
                        <option value="UU Ketenagakerjaan">UU Ketenagakerjaan & Cipta Kerja</option>
                        <option value="UU Perlindungan PDP">UU Perlindungan Data Pribadi No. 27/2022</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleDraftCourtSubmission}
                    disabled={isDraftingCourt}
                    className="py-2.5 px-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all shadow-lg shadow-emerald-500/10 font-bold"
                  >
                    {isDraftingCourt ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Mengasosiasikan Pasal & Mengompilasi...
                      </>
                    ) : (
                      <>
                        <Landmark className="w-3.5 h-3.5" />
                        Susun Memori Dengan Pasal
                      </>
                    )}
                  </button>

                  {draftedCourtResult && (
                    <div className="pt-4 border-t border-white/[0.04] space-y-5 animate-fadeIn">
                      <div className="bg-[#14171d] p-4 rounded-xl border border-white/5 space-y-4">
                        <span className="block text-xs font-mono text-[#c5a880] uppercase border-b border-white/[0.04] pb-2 text-left">
                          Hasil Kompilasi Rujukan Yudisial
                        </span>

                        {/* Linked positive laws display */}
                        <div className="space-y-2 text-left">
                          <span className="text-[10px] font-mono text-emerald-400 font-bold block uppercase pb-1">PASAL RUJUKAN YANG DIKATIKAN SECARA SAH:</span>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {draftedCourtResult.codeReferences?.map((ref: string, idx: number) => (
                              <div key={idx} className="bg-black/40 p-2.5 rounded text-[11px] text-[#8e93a0] leading-relaxed border border-white/5">
                                <span className="font-serif block text-[#c5a880] font-bold mb-1">Butir Pasal #{idx+1}</span>
                                {ref}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Posita and Petitum columns */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                          <div className="space-y-1.5 text-xs">
                            <span className="text-white font-semibold">URAIAN POSITA (Fakta Sengketa):</span>
                            <div className="space-y-1 bg-black/10 p-2 rounded">
                              {draftedCourtResult.positaClauses?.map((item: string, idx: number) => (
                                <div key={idx} className="text-[#8e93a0] text-[11px] leading-relaxed p-1 border-b border-white/[0.02]">
                                  {idx+1}. {item}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1.5 text-xs">
                            <span className="text-white font-semibold">TUNTUTAN PETITUM (Ganti Rugi/Sanksi):</span>
                            <div className="space-y-1 bg-black/10 p-2 rounded">
                              {draftedCourtResult.petitumClauses?.map((item: string, idx: number) => (
                                <div key={idx} className="text-[#8e93a0] text-[11px] leading-relaxed p-1 border-b border-white/[0.02]">
                                  {idx+1}. {item}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Raw code ready box */}
                        <div className="space-y-1 text-left">
                          <span className="text-[10px] font-mono text-[#8e93a0] uppercase block">Draf Naskah Legal Siap Dipindahkan ke Dokumen Sidang:</span>
                          <div className="bg-black/50 p-4 border border-white/5 rounded-lg font-mono text-[11px] leading-normal text-amber-300 break-words whitespace-pre-wrap select-all text-left">
                            {draftedCourtResult.draftCode}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Feature E: Strategi Memenangkan Klien */}
              {activeTool === "strategi" && (
                <div className="space-y-6 text-left">
                  <div className="border-b border-white/[0.04] pb-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-serif text-white text-lg font-bold">5. Siasat Taktis Litigasi Memenangkan Klien (War Blueprint)</h4>
                      <p className="text-xs text-[#8e93a0]">Rencana operasi komprehensif, psikologi peradilan, dan analisis probabilitas kemenangan bagi para advokat senior.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#c5a880]/15 text-[#c5a880] text-[10px] font-mono font-bold">TACTICAL_COMPASS</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-[#8e93a0]">Kronologi Kasus Inti:</label>
                    <textarea
                      value={stratChronology}
                      onChange={(e) => setStratChronology(e.target.value)}
                      rows={3}
                      placeholder="Masukkan kronologi utama..."
                      className="w-full bg-white/5 border border-white/10 rounded p-2 text-xs text-white font-mono leading-relaxed focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Kekuatan Alat Bukti Klien yang Dimiliki:</label>
                      <input
                        type="text"
                        value={stratStrengths}
                        onChange={(e) => setStratStrengths(e.target.value)}
                        placeholder="Misal: Bukti slip transfer bank asli, chat persetujuan sepihak"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#8e93a0]">Titik Lemah Bukti / Posisi Klien:</label>
                      <input
                        type="text"
                        value={stratWeaknesses}
                        onChange={(e) => setStratWeaknesses(e.target.value)}
                        placeholder="Misal: Tidak ada kontrak hitam di atas putih bertanda tangan"
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateWinningStrategy}
                    disabled={isGeneratingStrat}
                    className="py-2.5 px-5 bg-[#c5a880] hover:bg-[#b0936f] text-[#121622] rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all font-bold"
                  >
                    {isGeneratingStrat ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Calculating War Matrix...
                      </>
                    ) : (
                      <>
                        <Award className="w-3.5 h-3.5" />
                        Rancang Siasat Sidang AI
                      </>
                    )}
                  </button>

                  {generatedStrat && (
                    <div className="pt-4 border-t border-white/[0.04] space-y-4 animate-fadeIn text-left">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                        {/* Probability Gauge */}
                        <div className="bg-[#14171d] p-5 border border-white/5 rounded-xl flex flex-col justify-center items-center text-center gap-2">
                          <span className="text-[9px] font-mono text-[#c5a880] uppercase tracking-wider font-bold">ESTIMASI KEMENANGAN</span>
                          <span className="text-4xl font-mono text-emerald-400 font-extrabold">{generatedStrat.winEstimate}%</span>
                          <div className="w-full bg-white/5 rounded-full h-1.5 mt-1 overflow-hidden">
                            <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: `${generatedStrat.winEstimate}%` }} />
                          </div>
                          <span className="text-[8px] text-[#8e93a0] leading-snug">Probabilitas kuat berdasar kesesuaian draf sengketa</span>
                        </div>

                        {/* Action items details */}
                        <div className="md:col-span-3 space-y-4">
                          <div className="p-4 bg-white/[0.01] border border-[#c5a880]/20 rounded-xl space-y-1.5">
                            <span className="text-[10px] font-mono text-[#c5a880] font-bold block tracking-wider uppercase">JUDUL CETAKAN BLUEPRINT:</span>
                            <h5 className="font-serif text-white font-bold text-sm">{generatedStrat.strategyTitle}</h5>
                          </div>

                          <div className="space-y-2">
                            <span className="text-xs font-mono text-[#8e93a0] tracking-wide block">MATRIKS REKAYASA ALAT BUKTI BERDASAR KUHP/CIVIL:</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                              {generatedStrat.evidenceMatrix?.map((mat: any, idx: number) => (
                                <div key={idx} className="bg-black/40 p-3 rounded-lg border border-white/5 space-y-1">
                                  <span className="text-[#c5a880] font-mono font-bold block text-[10px] uppercase">Alat Bukti - {mat.tool}</span>
                                  <p className="text-[#8e93a0] text-[11px] leading-relaxed">{mat.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Tactical lists */}
                      <div className="bg-[#14171d]/60 border border-white/5 rounded-xl p-4 space-y-3 text-left">
                        <span className="text-xs font-mono text-white/70 block uppercase">LANGKAH OPERASI TAKTIS REKLASIFIKASI:</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs select-text">
                          {generatedStrat.attackBlueprints?.map((bp: string, idx: number) => (
                            <div key={idx} className="p-2.5 bg-black/25 rounded border border-white/5 flex gap-2.5 items-start">
                              <span className="text-red-400 text-xs font-bold leading-none">💥</span>
                              <span className="text-[#8e93a0] leading-relaxed text-[11px]">{bp}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Playbook box */}
                      <div className="p-4 bg-amber-400/[0.03] border border-amber-400/10 rounded-xl text-xs space-y-1 leading-relaxed text-left">
                        <span className="text-[#c5a880] font-bold block uppercase font-mono text-[10px] tracking-wider">🧠 PLAYBOOK INTERAKSI HAKIM:</span>
                        <p className="text-[#8e93a0] font-serif leading-relaxed italic">"{generatedStrat.courtPlaybook}"</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- SECURE AI PITCHING BIDDING OVERLAY MODAL --- */}
      {isPitchingOpen && pitchingLead && (
        <div className="fixed inset-0 bg-[#07090c]/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0f1115] border border-[#c5a880]/30 rounded-xl w-full max-w-lg p-6 space-y-6 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setIsPitchingOpen(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white font-mono text-xs cursor-pointer bg-white/5 w-6 h-6 flex items-center justify-center rounded"
            >
              ✕
            </button>

            <div className="text-center space-y-1">
              <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-[#c5a880] flex items-center justify-center gap-1.5">
                LexiMind Pitching Console
                <Sparkles className="w-3 h-3 text-emerald-400" />
              </span>
              <h4 className="font-serif text-base text-white font-bold select-none">Kirim Penawaran Hukum (AI Pilot)</h4>
              <p className="text-xs text-[#8e93a0]">Formulir bidding sengketa untuk meyakinkan klien mengambil bantuan Anda.</p>
            </div>

            <div className="space-y-1.5 bg-[#14171d] p-3 rounded border border-white/5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-white/40">Target Kasus:</span>
                <span className="text-[#c5a880] font-bold">Anonim #{pitchingLead.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Bidang Hukum:</span>
                <span className="text-white">{pitchingLead.category}</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-[#8e93a0]">Isi Proposal Penawaran / Pitching Message</label>
              <textarea
                value={pitchText}
                onChange={(e) => setPitchText(e.target.value)}
                rows={7}
                className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-xs font-mono leading-relaxed text-white focus:outline-none focus:border-[#c5a880]"
              />
            </div>

            <div className="pt-2">
              {pitchSuccess ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-center font-mono text-emerald-300 text-xs">
                  ✓ Penawaran Hukum Terkirim! Menghubungkan kontak klien...
                </div>
              ) : (
                <button
                  onClick={handleSendOfficialPitch}
                  disabled={submittingPitch}
                  className="w-full py-3 bg-[#c5a880] text-[#121622] rounded-lg text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#b0936f] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#c5a880]/10"
                >
                  {submittingPitch ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Mendaftar Berkas Penawaran...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Kirim Pitching Resmi ke Klien
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
