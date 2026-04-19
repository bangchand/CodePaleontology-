/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, FileText, Ghost, User, Calendar, Clipboard, ShieldAlert, Zap, AlertCircle } from 'lucide-react';

interface CommitData {
  author: string;
  message: string;
  date: string;
  deleted: number;
  added: number;
  file: string;
}

export default function App() {
  const [data, setData] = useState<CommitData>({
    author: 'Chandra',
    message: 'fixed the damn login bug for the 5th time',
    date: '2 hours ago',
    deleted: 42,
    added: 12,
    file: 'auth_controller.js',
  });

  const [isInvestigating, setIsInvestigating] = useState(false);
  const [reportReady, setReportReady] = useState(false);

  const handleInvestigate = () => {
    setIsInvestigating(true);
    setReportReady(false);
    setTimeout(() => {
      setIsInvestigating(false);
      setReportReady(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#d1d1d1] p-6 md:p-12 relative overflow-hidden font-mono flex flex-col items-center">
      <div className="noise-overlay" />
      <div className="vignette" />

      {/* Header */}
      <header className="w-full max-w-6xl mb-12 border-b border-[#333] pb-6 relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ShieldAlert className="w-8 h-8 text-[#666]" />
          <div>
            <h1 className="text-2xl font-elite tracking-wider uppercase text-white">Code Forensics</h1>
            <p className="text-[10px] text-[#555] tracking-[0.3em]">REPOS_DISTRICT_HQ // SEC_LEVEL_ALPHA</p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <div className="flex items-center gap-2 text-[10px] text-[#666] uppercase mb-1">
            <User className="w-3 h-3" /> Detective: Lead
          </div>
          <div className="text-[10px] text-[#444] font-bold uppercase tracking-widest border border-[#333] px-2 py-0.5">
            Internal Use Only
          </div>
        </div>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        {/* Left Column: Forensic Tools */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-[#111]/80 backdrop-blur-sm border border-[#222] shadow-2xl relative">
            <h2 className="text-sm font-bold mb-8 flex items-center gap-2 uppercase tracking-widest text-[#888]">
              <AlertCircle className="w-4 h-4" /> Investigasi Baru
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-[10px] text-[#555] uppercase mb-1.5 font-bold tracking-wider">Identitas Informan</label>
                <input 
                  type="text" 
                  value={data.author}
                  onChange={(e) => setData({...data, author: e.target.value})}
                  className="w-full bg-[#050505] border border-[#333] p-2.5 text-xs focus:outline-none focus:border-[#666] tracking-wide transition-colors"
                  placeholder="Nama Informan..."
                />
              </div>
              <div>
                <label className="block text-[10px] text-[#555] uppercase mb-1.5 font-bold tracking-wider">Laporan Kejadian (Message)</label>
                <textarea 
                  value={data.message}
                  onChange={(e) => setData({...data, message: e.target.value})}
                  className="w-full bg-[#050505] border border-[#333] p-2.5 text-xs focus:outline-none focus:border-[#666] h-24 transition-colors"
                  placeholder="Keterangan TKP..."
                />
              </div>
              <div>
                <label className="block text-[10px] text-[#555] uppercase mb-1.5 font-bold tracking-wider">Lokasi TKP (File)</label>
                <input 
                  type="text" 
                  value={data.file}
                  onChange={(e) => setData({...data, file: e.target.value})}
                  className="w-full bg-[#050505] border border-[#333] p-2.5 text-xs focus:outline-none focus:border-[#666] transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-[#555] uppercase mb-1.5 font-bold tracking-wider">Bukti Dilenyapkan</label>
                  <input 
                    type="number" 
                    value={data.deleted}
                    onChange={(e) => setData({...data, deleted: parseInt(e.target.value) || 0})}
                    className="w-full bg-[#050505] border border-[#333] p-2.5 text-xs focus:outline-none focus:border-[#666] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#555] uppercase mb-1.5 font-bold tracking-wider">Bukti Dipasang</label>
                  <input 
                    type="number" 
                    value={data.added}
                    onChange={(e) => setData({...data, added: parseInt(e.target.value) || 0})}
                    className="w-full bg-[#050505] border border-[#333] p-2.5 text-xs focus:outline-none focus:border-[#666] transition-colors"
                  />
                </div>
              </div>
              <button 
                onClick={handleInvestigate}
                disabled={isInvestigating}
                className="w-full py-4 bg-[#888] hover:bg-white text-black font-bold uppercase text-[11px] tracking-[0.2em] transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                {isInvestigating ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <Zap className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <>Analisis Jejak <Search className="w-4 h-4" /></>
                )}
              </button>
            </div>
          </div>

          <div className="p-4 border border-[#222] bg-[#111]/30">
            <h3 className="text-[10px] font-bold uppercase mb-3 flex items-center gap-2 tracking-widest text-[#555]">
              <Clipboard className="w-3 h-3" /> Prosedur Operasi
            </h3>
            <ul className="text-[9px] space-y-2 text-[#444] uppercase leading-relaxed font-bold">
              <li className="flex gap-2"><span>01.</span> Identifikasi variabel buronan yang bocor.</li>
              <li className="flex gap-2"><span>02.</span> Lakukan pembersihan baris tanpa saksi.</li>
              <li className="flex gap-2"><span>03.</span> Segel area produksi segera.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: The Case File (Professional Polish Theme) */}
        <div className="lg:col-span-8 flex justify-center items-start">
          <AnimatePresence mode="wait">
            {!reportReady && !isInvestigating ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full min-h-[500px] flex flex-col items-center justify-center p-12 border-2 border-dashed border-[#222] opacity-20 rounded-lg"
              >
                <FileText className="w-20 h-20 mb-6" />
                <p className="text-center italic uppercase text-sm tracking-[0.3em]">Menunggu berkas baru di meja kerja...</p>
              </motion.div>
            ) : isInvestigating ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full min-h-[500px] flex flex-col items-center justify-center space-y-8"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-24 h-24 border-t-2 border-[#444] rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Search className="w-8 h-8 text-[#444]" />
                  </div>
                </div>
                <p className="text-lg font-elite tracking-widest animate-pulse">Menghubungkan titik darah pada kode...</p>
              </motion.div>
            ) : (
              <motion.div 
                key="report"
                initial={{ opacity: 0, x: 50, rotate: 1 }}
                animate={{ opacity: 1, x: 0, rotate: -0.5 }}
                className="w-full bg-[#e5e5d1] text-[#1a1a1a] p-10 md:p-14 case-file-shadow border-l-[15px] border-[#c4c4a4] relative transform min-h-[640px] flex flex-col"
              >
                {/* File Number Header */}
                <div className="absolute top-8 right-10 text-[10px] text-[#555] uppercase tracking-[0.2em] border-b border-[#555]/30">
                  File No. {data.file.split('.')[0].toUpperCase()}-{Math.floor(Math.random() * 900000) + 100000}
                </div>

                {/* Main Heading */}
                <div className="mb-10 pb-6 border-b-2 border-[#1a1a1a]/10">
                  <h2 className="text-3xl font-bold uppercase tracking-tight mb-1 font-serif italic text-[#111]">
                    LAPORAN INVESTIGASI KRIMINAL
                  </h2>
                  <p className="text-[11px] tracking-[0.2em] opacity-80 italic font-mono uppercase bg-black/5 inline-block px-2 py-0.5">
                    Markas Besar Distrik Repositori: /src/{data.file}
                  </p>
                </div>

                <div className="flex-1 space-y-10">
                  {/* Section 1: The Briefing */}
                  <section>
                    <div className="flex items-center mb-4">
                      <span className="bg-black text-[#e5e5d1] px-2 py-0.5 text-[10px] mr-3 font-bold uppercase tracking-widest">THE BRIEFING</span>
                      <h3 className="text-lg font-bold uppercase tracking-wide">Pintu Gerbang Yang Selalu Bocor</h3>
                    </div>
                    <p className="text-sm leading-relaxed italic border-l-4 border-black/10 pl-6 uppercase font-bold text-[#333] py-2">
                      Target: {data.file} | Status: BERISIKO TINGGI
                    </p>
                  </section>

                  {/* Section 2: The Scene & Evidence */}
                  <section className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="md:w-5/12 bg-black/5 p-5 rounded italic text-[11px] leading-relaxed border border-black/10 font-mono">
                      <span className="block font-bold mb-2 uppercase text-[10px] tracking-widest border-b border-black/10 pb-1">Kondisi TKP:</span>
                      "Terminal itu berkedip-kedip seperti lampu neon rusak di tengah hujan. Asap rokok memenuhi ruangan saat layar menampilkan barisan kode yang berantakan. Bau kegagalan tercium dari setiap fungsi login yang ditinggalkan."
                    </div>
                    
                    <div className="md:w-7/12 space-y-4">
                      <div>
                        <span className="bg-[#8a1c1c] text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">THE EVIDENCE</span>
                      </div>
                      
                      <div className="space-y-4 pt-2">
                        <div className="flex items-start gap-4 border-b border-black/10 pb-2 text-[11px]">
                          <div className="w-24 font-bold uppercase tracking-tighter text-[#666]">Informan</div>
                          <div className="flex-1 font-bold uppercase">{data.author} (Rekan yang kelelahan)</div>
                        </div>
                        <div className="flex items-start gap-4 border-b border-black/10 pb-2 text-[11px]">
                          <div className="w-24 font-bold uppercase tracking-tighter text-[#666]">Kesaksian</div>
                          <div className="flex-1 italic">"{data.message}"</div>
                        </div>
                        <div className="flex items-start gap-4 border-b border-black/10 pb-2 text-[11px]">
                          <div className="w-24 font-bold uppercase tracking-tighter text-[#666]">Metadata</div>
                          <div className="flex-1 font-bold uppercase tracking-widest text-[10px]">
                            {data.date} | Operasi Pembersihan (-{data.deleted} / +{data.added})
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Section 3: The Verdict */}
                  <section>
                    <div className="mb-4 flex items-center">
                      <span className="bg-black text-[#e5e5d1] px-2 py-0.5 text-[10px] mr-3 font-bold uppercase tracking-widest font-mono">THE VERDICT</span>
                    </div>
                      <p className="text-sm leading-relaxed text-[#1a1a1a] font-mono">
                      Penjahat lama (The Bug) tampaknya sudah diringkus ke balik jeruji besi {data.file}. Namun, dengan {data.deleted} saksi yang dibungkam selamanya, luka di distrik ini masih basah. Kota ini aman untuk malam ini, tapi di tempat kumuh seperti repositori ini, tidak ada yang benar-benar bersih.
                    </p>
                  </section>
                </div>

                {/* Footer Quote */}
                <div className="mt-12 pt-8 border-t border-black/10 text-[11px] font-serif italic text-right text-gray-600">
                  <p>"Di kota ini, bug tidak pernah benar-benar mati. Mereka hanya menunggu programmer berikutnya untuk menyalakan lampu."</p>
                  <p className="mt-2 font-bold text-black">— The Lead Detective</p>
                </div>

                {/* Red Seal */}
                <div className="absolute bottom-10 right-14 red-stamp flex flex-col items-center justify-center leading-none select-none">
                  <div className="text-[10px] mb-1">Bureau Files</div>
                  <div className="text-2xl tracking-tighter">TERSELESAIKAN</div>
                  <div className="text-[10px] mt-1 font-mono">Case Closed</div>
                </div>

                {/* Corner Shadow Gradient */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black opacity-5 rounded-full blur-3xl pointer-events-none" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="w-full max-w-6xl mt-24 border-t border-[#222] py-10 flex flex-col md:flex-row justify-between items-center text-[10px] text-[#333] uppercase tracking-[0.3em] relative z-10 font-bold">
        <div>Proprietary System // No. 892-X-Forensic-Unit</div>
        <div className="flex gap-12 mt-4 md:mt-0">
          <span className="cursor-help hover:text-[#555]">Prosedur</span>
          <span className="cursor-help hover:text-[#555]">Privasi</span>
          <span className="text-[#444]">© 1957 PD Bureau Distrik Kode</span>
        </div>
      </footer>
    </div>
  );
}
