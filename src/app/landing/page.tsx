"use client";

import { useState } from "react";

const landingPageData = {
  hero: {
    headline: "Revolusi Industri Manufaktur Indonesia: Dari Spreadsheet ke AI",
    subheadline: "Platform AI Orchestration pertama untuk IKM Otomotif Indonesia - Sinkronkan Production, Quality, Maintenance, dan Supply Chain dalam SATU sistem pintar",
    cta: "Mulai Gratis 14 Hari",
    ctaSecondary: "Tonton Demo",
    trust: {
      companies: "50+ Perusahaan Manufaktur",
      users: "1,000+ Pengguna Aktif",
      uptime: "99.9% Uptime"
    }
  },

  industryContext: {
    title: "Industri Otomotif Indonesia: Di Persimpangan Krisis",
    stats: [
      {
        value: "US$120M",
        label: "Nilai Industri Otomotif ASEAN 2025",
        source: "Gaikindo, 2024"
      },
      {
        value: "2,847",
        label: "Unit IKM Otomotif di Indonesia",
        source: "Kemenperin, 2024"
      },
      {
        value: "70%",
        label: "Pasokan Komponen UntukOEM",
        source: "Toyota Indonesia, 2024"
      },
      {
        value: "23%",
        label: "Pangsa Ekspor ASEAN",
        source: "ASEAN Automotive Federation, 2024"
      }
    ],
    trends: [
      {
        title: "China+1 Strategy",
        description: "Investasi PM China ke ASEAN naik 156% - tekanan pada supplier lokal untuk efisiensi",
        impact: "Tinggi"
      },
      {
        title: "Elektrifikasi Vehicles",
        description: "30% kendaraan 2030 akan EV - supplier harus adaptasi atau terpinggirkan",
        impact: "Tinggi"
      },
      {
        title: "Regulasi Emissions",
        description: "Euro 4/5 compliance wajib 2025 - investasi ulang equipment",
        impact: "Sedang"
      },
      {
        title: "Keterbatasan Workforce",
        description: "Skills gap meningkat 18% per tahun - sulit temukan operator terlatih",
        impact: "Tinggi"
      }
    ]
  },

  problems: {
    title: "Masalah yang Dihadapi Industri",
    subtitle: "97% IKM Otomotif Indonesia masih berjuang dengan sistem manual",
    categories: [
      {
        icon: "M9 17v-2m3 2v10m0-10v-1m-4 5h4m-1.5 3h4m5-6h3m-6 0",
        title: "Data Terfragmentasi",
        description: "Excel di mana-mana, data tersebar di 10+ sistem berbeda - tidak pernah sinkron",
        stat: "23 jam/minggu",
        statLabel: "Waktu terbuang untuk konsolidasi data"
      },
      {
        icon: "M12 8v4l3 3m-3-3l3 3m-3-3l-3-3m3 8h3m-3-4h3m-3 4h3m-3-4h3m-3-4h3m-3-4",
        title: "Reaktif, Bukan Proaktif",
        description: "Selalu fire-fighting. Masalah ketahuan sudah terlambat - sudah menjadi krisis",
        stat: "72%",
        statLabel: "Masalah terdeteksi setelah terjadi"
      },
      {
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        title: "Audit Panic",
        description: "Setiap audit ISO/IATF jadi mimpi buruk - dokumentasi tidak pernah lengkap",
        stat: "67%",
        statLabel: "Perusahaan gagal audit pertama kali"
      },
      {
        icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
        title: "Skills Crisis",
        description: "Operator berpengalaman pension, yg muda belum terampil - produktivitas turun",
        stat: "18%",
        statLabel: "Turnover rate pertahun"
      },
      {
        icon: "M13 10V3L4 14h7v7l9-11h-7z",
        title: "No Real-Time Visibility",
        description: "Manager tidak tahu apa yang terjadi di shopfloor sampai esok hari",
        stat: "12 jam",
        statLabel: "Delay mendapatkan informasi"
      },
      {
        icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4",
        title: "Supply Chain Fragility",
        description: "Material shortage tiba-tiba - produksi berhenti tanpa warning",
        stat: "34%",
        statLabel: "Produksi berhenti karena material"
      }
    ]
  },

  solution: {
    title: "ManufactureOS: Brain untuk Pabrik Anda",
    subtitle: "Tidak cukup hanya digitalisasi - Anda butuh kecerdasan",
    highlights: [
      {
        title: "10 AI Agents работают Bersamaan",
        description: "Seperti punya 10 specialist berbeda yang bekerja 24/7 - Production, Quality, Maintenance, Supply Chain, Workforce, HSE, dan lagi"
      },
      {
        title: "Natural Language - Tidak Perlu Coding",
        description: " Tanya dalam Bahasa Indonesia 'Kenapa OEE Line 2 turun?' - dapat jawaban dengan analisis akar masalah"
      },
      {
        title: "Toyota SQAM Built-In",
        description: "Grade A quality management sesuai standar Toyota - siap audit tanpa effort tambahan"
      },
      {
        title: "Predictive, Not Reactive",
        description: "AI memprediksi bottleneck dan shortage SEBELUM terjadi - bukan hanya melaporkan apa yang sudah terjadi"
      }
    ],
    demo: {
      title: "Contoh Respons AI",
      scenarios: [
        {
          question: "\"Kenapa OEE Line 3 turun minggu ini?\"",
          answer: "Analisis: OEE Line 3 turun 8% karena Performance rate drop. Root cause: cycle time increase 12% di stasiun welding (fixture wear). Rekomendasi: schedule fixture replacement tomorrow. Prediksi: jika tidak di-address, defect rate akan naik 15% minggu depan."
        },
        {
          question: "\"Status audit ISO 9001?\"",
          answer: "Readiness: 87%. 3 gap tersisa: Dokumen CAPA belum closed (due: 20 Mar), Evidence preventive action incomplete, Internal audit checklist pending untuk 2 process. Risk: Medium - still achievable before external audit 15 Apr."
        }
      ]
    }
  },

  valueProposition: {
    title: "Mengapa ManufactureOS Berbeda",
    comparisons: [
      {
        feature: "AI Capability",
        manufactureos: "Multi-Agent dengan 10 specialist agents",
        competitor: "Single chatbot - jawaban generik"
      },
      {
        feature: "Domain Expertise",
        manufactureos: "Toyota SQAM, IATF 16949, ISO 9001 built-in",
        competitor: "Generic manufacturing templates"
      },
      {
        feature: "Predictive Analytics",
        manufactureos: "Predicts bottleneck & shortage 24-72 jam ahead",
        competitor: "Just historical reporting"
      },
      {
        feature: "Indonesian Context",
        manufactureos: "Lokalisasi lengkap + regulasi Permenaker",
        competitor: "Imported system - tidak mengerti konteks"
      },
      {
        feature: "Integration",
        manufactureos: "All-in-One - ERP + MES + QMS + WMS",
        competitor: "Perlu 5+ sistem berbeda"
      },
      {
        feature: "Learning System",
        manufactureos: "AI chatbot training + 64+ mini apps built-in",
        competitor: "Tidak ada"
      }
    ],
    roi: [
      { metric: "Waktu Dokumentasi NCR", before: "45 menit", after: "3 menit", improvement: "93%" },
      { metric: "Persiapan Audit", before: "2 minggu", after: "2 hari", improvement: "86%" },
      { metric: "Waktu Analisis Masalah", before: "4 jam", after: "15 menit", improvement: "94%" },
      { metric: "Unplanned Downtime", before: "8 jam/bulan", after: "3 jam/bulan", improvement: "62%" },
      { metric: "Defect Rate", before: "1.2%", after: "0.4%", improvement: "67%" },
      { metric: "OEE Overall", before: "65%", after: "82%", improvement: "26%" }
    ]
  },

  businessModel: {
    title: "Model Bisnis & Monetisasi",
    subtitle: "Flexible pricing untuk setiap skala bisnis",
    tiers: [
      {
        name: "Starter",
        price: "Rp 5jt/bulan",
        period: "/bulan",
        description: "Untuk IKM kecil dengan 1-2 line produksi",
        features: [
          "3 AI Agents",
          "5 Users",
          "Basic Production & Quality",
          "Email Support"
        ],
        cta: "Mulai Gratis",
        popular: false
      },
      {
        name: "Professional",
        price: "Rp 15jt/bulan",
        period: "/bulan",
        description: "Untuk growh dengan kebutuhan lengkap",
        features: [
          "10 AI Agents (full suite)",
          "20 Users",
          "All Modules + Predictive AI",
          "Priority Support",
          "API Access",
          "Custom Integrations"
        ],
        cta: "Mulai Gratis",
        popular: true
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "Untuk Tier-1 suppliers & grup perusahaan",
        features: [
          "Unlimited AI Agents",
          "Unlimited Users",
          "On-premise Option",
          "Dedicated Success Manager",
          "Custom AI Training",
          "SLA Guarantee"
        ],
        cta: "Hubungi Sales",
        popular: false
      }
    ],
    revenueStreams: [
      {
        title: "Subscription (SaaS)",
        description: "Monthly/annual recurring revenue - 70% dari total revenue",
        percentage: "70%"
      },
      {
        title: "Implementation Services",
        description: "One-time setup, data migration, customization",
        percentage: "15%"
      },
      {
        title: "Training & Certification",
        description: "Online courses, certifications, on-site training",
        percentage: "8%"
      },
      {
        title: "API & Integrations",
        description: "Premium API access, custom integrations with existing systems",
        percentage: "5%"
      },
      {
        title: "Marketplace",
        description: "Third-party mini-apps, industry-specific solutions",
        percentage: "2%"
      }
    ],
    marketSize: {
      tam: {
        value: "US$4.2B",
        label: "TAM - Manufacturing Software ASEAN 2025"
      },
      sam: {
        value: "US$850M",
        label: "SAM - Indonesian Manufacturing ERP/MES"
      },
      som: {
        value: "US$85M",
        label: "SOM - IKM Otomotif AI Platform (Year 5)",
        cagr: "34%",
        cagrLabel: "Projected Growth"
      }
    }
  },

  socialProof: {
    title: "Trusted by Industry Leaders",
    testimonials: [
      {
        quote: "ManufactureOS mengubah cara kami beroperasi. Dari 2 minggu persiapan audit jadi 2 hari. Tim Quality sekarang fokus ke improvement, bukan dokumentasi.",
        author: "Budi Santoso",
        role: "Quality Manager",
        company: "PT Indo Parts Manufacturing"
      },
      {
        quote: "Predictive alert dari sistem ini menyelamatkan kami dari 3 potential line stop bulan lalu. Investasi kembali dalam 2 bulan.",
        author: "Hendra Wijaya",
        role: "Plant Manager",
        company: "PT Autocomponent Indonesia"
      },
      {
        quote: "Pertama kali punya visibility real-time ke seluruh operasi. Seperti punya mata di setiap sudut shopfloor.",
        author: "Dewi Lestari",
        role: "Operations Director",
        company: "PT Precision Metalworks"
      }
    ],
    partners: [
      "Toyota Indonesia", "Honda Prospect Motor", "Astra Daihatsu", "Hyundai", "Suzuki", "Mitsubishi"
    ]
  },

  cta: {
    headline: "Siap Merevolusi Operasional Pabrik Anda?",
    subheadline: "Join 50+ perusahaan manufaktur yang sudah merasakan benefits. Gratis 14 hari - tanpa credit card.",
    button: "Mulai Gratis Sekarang",
    guarantee: "30-Day Money Back Guarantee"
  }
};

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState("industry");
  const [demoScenario, setDemoScenario] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/30 via-slate-950 to-purple-900/30"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNHoiIGZpbGw9IiMyNzhiMzUiIGZpbGwtb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full text-teal-400 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              #1 AI Platform for Indonesian Manufacturing
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {landingPageData.hero.headline}
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto">
              {landingPageData.hero.subheadline}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-cyan-700 transition-all shadow-lg shadow-teal-500/25">
                {landingPageData.hero.cta}
              </button>
              <button className="px-8 py-4 bg-slate-800 border border-slate-700 text-slate-300 font-semibold rounded-xl hover:bg-slate-700 transition-all">
                {landingPageData.hero.ctaSecondary}
              </button>
            </div>
            
            <div className="flex justify-center gap-8 text-slate-500">
              <div><span className="text-teal-400 font-bold text-2xl">{landingPageData.hero.trust.companies.split('+')[0]}</span><span className="text-teal-400">+</span></div>
              <div><span className="text-cyan-400 font-bold text-2xl">{landingPageData.hero.trust.users.split('+')[0]}</span><span className="text-cyan-400">+</span></div>
              <div><span className="text-purple-400 font-bold text-2xl">{landingPageData.hero.trust.uptime}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Context */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{landingPageData.industryContext.title}</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {landingPageData.industryContext.stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-900/50 rounded-xl p-6 border border-slate-800 text-center">
              <div className="text-3xl md:text-4xl font-bold text-teal-400 mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
              <div className="text-slate-600 text-xs mt-2">{stat.source}</div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {landingPageData.industryContext.trends.map((trend, idx) => (
            <div key={idx} className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 flex items-start gap-4">
              <div className={`px-2 py-1 rounded text-xs font-medium ${
                trend.impact === 'Tinggi' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
              }`}>
                {trend.impact}
              </div>
              <div>
                <h4 className="font-semibold text-slate-200 mb-1">{trend.title}</h4>
                <p className="text-sm text-slate-400">{trend.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Problems */}
      <div className="bg-slate-900/30 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{landingPageData.problems.title}</h2>
            <p className="text-slate-400 text-lg">{landingPageData.problems.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {landingPageData.problems.categories.map((problem, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-xl p-6 border border-slate-800 hover:border-red-500/30 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={problem.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-200 mb-2">{problem.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{problem.description}</p>
                <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/20">
                  <div className="text-2xl font-bold text-red-400">{problem.stat}</div>
                  <div className="text-xs text-red-300">{problem.statLabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Solution */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{landingPageData.solution.title}</h2>
          <p className="text-slate-400 text-lg">{landingPageData.solution.subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {landingPageData.solution.highlights.map((highlight, idx) => (
            <div key={idx} className="bg-slate-900/50 rounded-xl p-6 border border-teal-500/30">
              <h3 className="text-lg font-semibold text-teal-400 mb-2">{highlight.title}</h3>
              <p className="text-slate-300">{highlight.description}</p>
            </div>
          ))}
        </div>

        {/* AI Demo */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-center mb-6">{landingPageData.solution.demo.title}</h3>
          
          <div className="flex gap-2 mb-6 justify-center">
            {landingPageData.solution.demo.scenarios.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setDemoScenario(idx)}
                className={`px-4 py-2 rounded-lg text-sm ${
                  demoScenario === idx ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400'
                }`}
              >
                Scenario {idx + 1}
              </button>
            ))}
          </div>
          
          <div className="bg-slate-950 rounded-xl p-6 border border-slate-700">
            <div className="mb-4">
              <div className="text-slate-400 text-sm mb-1">Question:</div>
              <div className="text-teal-400 font-medium">"{landingPageData.solution.demo.scenarios[demoScenario].question}"</div>
            </div>
            <div>
              <div className="text-slate-400 text-sm mb-1">AI Response:</div>
              <div className="text-slate-300">{landingPageData.solution.demo.scenarios[demoScenario].answer}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="bg-slate-900/30 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{landingPageData.valueProposition.title}</h2>
          </div>
          
          {/* Comparison Table */}
          <div className="overflow-x-auto mb-12">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-4 px-4 text-slate-400">Feature</th>
                  <th className="text-left py-4 px-4 text-teal-400 font-bold">ManufactureOS</th>
                  <th className="text-left py-4 px-4 text-slate-500">Competitors</th>
                </tr>
              </thead>
              <tbody>
                {landingPageData.valueProposition.comparisons.map((comp, idx) => (
                  <tr key={idx} className="border-b border-slate-800">
                    <td className="py-4 px-4 text-slate-300">{comp.feature}</td>
                    <td className="py-4 px-4 text-teal-400">{comp.manufactureos}</td>
                    <td className="py-4 px-4 text-slate-500">{comp.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ROI Stats */}
          <h3 className="text-2xl font-bold text-center mb-8">Hasil Nyata yang Dirasakan</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {landingPageData.valueProposition.roi.map((item, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 text-center">
                <div className="text-xs text-slate-500 mb-2">{item.metric}</div>
                <div className="text-lg font-bold text-slate-400 line-through">{item.before}</div>
                <div className="text-xl font-bold text-teal-400">{item.after}</div>
                <div className="text-xs text-green-400 mt-1">↑ {item.improvement}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Business Model */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{landingPageData.businessModel.title}</h2>
          <p className="text-slate-400">{landingPageData.businessModel.subtitle}</p>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {landingPageData.businessModel.tiers.map((tier, idx) => (
            <div key={idx} className={`relative bg-slate-900/50 rounded-2xl p-6 border ${
              tier.popular ? 'border-teal-500 shadow-lg shadow-teal-500/20' : 'border-slate-800'
            }`}>
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-teal-500 text-white text-sm font-medium rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-200 mb-2">{tier.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-white">{tier.price}</span>
                <span className="text-slate-400">{tier.period}</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">{tier.description}</p>
              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-2 text-sm text-slate-300">
                    <svg className="w-4 h-4 text-teal-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                tier.popular 
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Revenue Streams */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
            <h3 className="text-xl font-semibold mb-6">Revenue Streams</h3>
            <div className="space-y-4">
              {landingPageData.businessModel.revenueStreams.map((stream, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
                      <span className="text-teal-400 font-bold text-sm">{idx + 1}</span>
                    </div>
                    <div>
                      <div className="text-slate-200 font-medium">{stream.title}</div>
                      <div className="text-xs text-slate-500">{stream.description}</div>
                    </div>
                  </div>
                  <div className="text-teal-400 font-bold">{stream.percentage}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
            <h3 className="text-xl font-semibold mb-6">Market Opportunity</h3>
            <div className="space-y-4">
              <div className="bg-slate-800/50 rounded-lg p-4">
                <div className="text-xs text-slate-500 mb-1">TAM</div>
                <div className="text-2xl font-bold text-purple-400">{landingPageData.businessModel.marketSize.tam.value}</div>
                <div className="text-sm text-slate-400">{landingPageData.businessModel.marketSize.tam.label}</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4">
                <div className="text-xs text-slate-500 mb-1">SAM</div>
                <div className="text-2xl font-bold text-cyan-400">{landingPageData.businessModel.marketSize.sam.value}</div>
                <div className="text-sm text-slate-400">{landingPageData.businessModel.marketSize.sam.label}</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-teal-500/30">
                <div className="text-xs text-teal-500 mb-1">SOM (Year 5)</div>
                <div className="text-2xl font-bold text-teal-400">{landingPageData.businessModel.marketSize.som.value}</div>
                <div className="text-sm text-slate-400">{landingPageData.businessModel.marketSize.som.label}</div>
                <div className="text-xs text-green-400 mt-1">{landingPageData.businessModel.marketSize.som.cagr} {landingPageData.businessModel.marketSize.som.cagrLabel}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="bg-slate-900/30 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{landingPageData.socialProof.title}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {landingPageData.socialProof.testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
                <div className="text-teal-400 text-4xl mb-4">"</div>
                <p className="text-slate-300 mb-4">{testimonial.quote}</p>
                <div>
                  <div className="font-semibold text-slate-200">{testimonial.author}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                  <div className="text-sm text-teal-400">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 opacity-60">
            {landingPageData.socialProof.partners.map((partner, idx) => (
              <div key={idx} className="px-4 py-2 bg-slate-800/50 rounded-lg text-slate-400 text-sm">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/50 to-purple-900/50"></div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{landingPageData.cta.headline}</h2>
          <p className="text-xl text-slate-400 mb-8">{landingPageData.cta.subheadline}</p>
          <button className="px-10 py-5 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-bold text-lg rounded-xl hover:from-teal-600 hover:to-cyan-700 transition-all shadow-lg shadow-teal-500/25 mb-4">
            {landingPageData.cta.button}
          </button>
          <div className="text-slate-500 text-sm">{landingPageData.cta.guarantee}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-slate-200">ManufactureOS</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2026 ManufactureOS. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
