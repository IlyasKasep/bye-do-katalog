"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Eye,
  FolderUp,
  Heart,
  MessageSquare,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  CATEGORIES,
  COMPARISON_POINTS,
  FAQS,
  ORDER_STEPS,
  SITE_CONFIG,
  TESTIMONIALS,
  type CatalogCategory,
  type CatalogItem,
} from "@/data/catalog";

const STEP_ICONS = [MessageSquare, FolderUp, CheckCircle2];

export default function CatalogExperience() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("all");
  const [previewItem, setPreviewItem] = useState<CatalogItem | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"mobile" | "desktop">("mobile");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Quick Order Builder state
  const [selectedThemeId, setSelectedThemeId] = useState<string>(CATALOG_ITEMS[0].id);
  const [occasion, setOccasion] = useState<string>("Anniversary");
  const [recipientName, setRecipientName] = useState<string>("");
  const [songRequest, setSongRequest] = useState<string>("");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const getThemeWaLink = (themeTitle: string) => {
    const text = encodeURIComponent(
      `Halo kak, saya tertarik pesan Website Kado Tema "${themeTitle}". Boleh info detail dan cara kirim fotonya?`
    );
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  };

  const quickOrderWaLink = useMemo(() => {
    const theme = CATALOG_ITEMS.find((t) => t.id === selectedThemeId) ?? CATALOG_ITEMS[0];
    const lines = [
      `Halo kak, saya mau pesan Website Kado Digital:`,
      `• Tema: ${theme.title} (${theme.promoPrice})`,
      `• Acara: ${occasion}`,
      recipientName.trim() ? `• Untuk: ${recipientName.trim()}` : null,
      songRequest.trim() ? `• Request Lagu / Catatan: ${songRequest.trim()}` : null,
      `Boleh dibantu prosesnya?`,
    ].filter(Boolean);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [selectedThemeId, occasion, recipientName, songRequest]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* =================================================================== */}
      {/* STICKY MINIMALIST EDITORIAL NAVBAR                                  */}
      {/* =================================================================== */}
      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10 lg:px-16">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/20 bg-card transition-colors group-hover:bg-foreground group-hover:text-background">
              <Heart className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.22em]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="block text-[10px] text-muted-foreground">
                by Ilyas Digital
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-foreground/70 md:flex">
            <a href="#katalog" className="transition-colors hover:text-foreground">
              Katalog Tema
            </a>
            <a href="#kenapa-digital" className="transition-colors hover:text-foreground">
              Keunggulan
            </a>
            <a href="#cara-pesan" className="transition-colors hover:text-foreground">
              Cara Pesan
            </a>
            <a href="#pesan-cepat" className="transition-colors hover:text-foreground">
              Form Cepat
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
          </nav>

          <a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              "Halo kak, saya mau konsultasi dulu soal website kado anniversary digital!"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-background transition-all hover:opacity-90 active:scale-95"
          >
            <span>Chat WA</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main id="top">
        {/* ================================================================= */}
        {/* 1. EDITORIAL HERO SECTION                                         */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden border-b border-foreground/10 px-5 pb-16 pt-14 sm:px-10 sm:pb-24 sm:pt-20 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-card/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/75">
              <Sparkles className="h-3 w-3" />
              <span>Katalog Website Kado Anniversary &amp; Undangan Digital</span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[5.25rem]">
                  Kirim Kado Digital yang{" "}
                  <span className="italic">Nggak Pernah</span> Dilupakan.
                </h1>
              </div>

              <div className="lg:col-span-4 lg:pb-2">
                <p className="text-sm leading-relaxed text-foreground/70 sm:text-base">
                  Bukan sekadar ucapan chat biasa. Hadiahkan website interaktif berisi
                  galeri kenangan, musik favorit, mini-game, dan surat rahasia yang bisa
                  dibuka pasanganmu kapan saja—selamanya.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#katalog"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background transition-all hover:opacity-90 active:scale-95"
                  >
                    <span>Pilih Tema</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#pesan-cepat"
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-card/60 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-card"
                  >
                    <span>Pesan Cepat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Editorial Trust Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 border-t border-foreground/10 pt-8 sm:grid-cols-4 sm:gap-8">
              <div>
                <p className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
                  Rp 30rb
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Harga promo dari Rp 70rb
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
                  1×24 Jam
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Proses cepat, aman untuk H-1
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
                  Selamanya
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Link aktif tanpa biaya bulanan
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
                  5 Tema
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Bisa langsung dicoba di sini
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. KATALOG TEMA INTERAKTIF + FILTER KATEGORI                      */}
        {/* ================================================================= */}
        <section
          id="katalog"
          className="scroll-mt-20 px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 border-b border-foreground/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                  Koleksi Pilihan
                </p>
                <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                  Katalog Tema Interaktif
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori tema">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider transition-all ${
                        isActive
                          ? "bg-foreground text-background"
                          : "border border-foreground/15 bg-card/70 text-foreground/75 hover:border-foreground/40 hover:text-foreground"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-foreground/12 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/35 hover:shadow-xl"
                >
                  <div>
                    {/* Browser Mockup Frame */}
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewDevice("mobile");
                        setPreviewItem(item);
                      }}
                      className="relative mb-5 block aspect-video w-full overflow-hidden rounded-xl border border-foreground/12 bg-foreground/5 text-left transition-all hover:border-foreground/40"
                      aria-label={`Buka live preview ${item.title}`}
                    >
                      <div className="relative z-10 flex items-center justify-between border-b border-foreground/10 bg-card/90 px-3 py-2 backdrop-blur-sm">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-foreground/25" />
                          <span className="h-2 w-2 rounded-full bg-foreground/25" />
                          <span className="h-2 w-2 rounded-full bg-foreground/25" />
                          <span className="ml-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                            {item.tag}
                          </span>
                        </div>
                        {item.badge && (
                          <span className="rounded-full bg-foreground px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-background">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <div className="relative h-[calc(100%-31px)] w-full overflow-hidden bg-neutral-950">
                        <Image
                          src={item.imageUrl}
                          alt={`Preview tema ${item.title}`}
                          fill
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 font-mono text-[11px] font-semibold text-foreground shadow-md">
                            <Eye className="h-3.5 w-3.5" />
                            <span>Coba Live Demo</span>
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Ideal For Micro-Tag */}
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Cocok untuk · {item.idealFor}
                    </p>

                    {/* Title & Subtitle */}
                    <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/65 sm:text-sm">
                      {item.subtitle}
                    </p>

                    {/* Pricing */}
                    <div className="mt-4 flex items-center justify-between border-y border-foreground/10 py-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-2xl font-bold text-foreground">
                          {item.promoPrice}
                        </span>
                        <span className="font-mono text-xs text-foreground/40 line-through">
                          {item.strikePrice}
                        </span>
                      </div>
                      <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground/80">
                        Hemat 57%
                      </span>
                    </div>

                    {/* Features */}
                    <ul className="mt-4 space-y-2 text-xs text-foreground/80">
                      {item.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/60" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 grid grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewDevice("mobile");
                        setPreviewItem(item);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-foreground/20 bg-transparent px-3 py-2.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:border-foreground hover:bg-foreground/5 active:scale-95"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>

                    <a
                      href={getThemeWaLink(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-foreground px-3 py-2.5 font-mono text-[11px] font-semibold text-background transition-all hover:opacity-90 active:scale-95"
                    >
                      <span>Pesan WA</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. KENAPA WEBSITE KADO? (EDITORIAL COMPARISON)                    */}
        {/* ================================================================= */}
        <section
          id="kenapa-digital"
          className="scroll-mt-20 border-y border-foreground/10 bg-card/55 px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                Kenapa Kado Digital?
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Effort Kecil yang Terasa Jauh Lebih Personal.
              </h2>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-foreground/12 bg-card">
              <div className="grid grid-cols-1 border-b border-foreground/10 bg-background/70 px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-widest md:grid-cols-12">
                <div className="md:col-span-3">Aspek</div>
                <div className="mt-1 text-muted-foreground md:col-span-4 md:mt-0">
                  Kado Fisik / Chat Biasa
                </div>
                <div className="mt-1 text-foreground md:col-span-5 md:mt-0">
                  Website Kado Interaktif
                </div>
              </div>
              {COMPARISON_POINTS.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-3 border-b border-foreground/10 px-6 py-5 last:border-b-0 md:grid-cols-12 md:items-center"
                >
                  <div className="font-semibold text-foreground md:col-span-3">
                    {row.aspect}
                  </div>
                  <div className="text-xs leading-relaxed text-muted-foreground sm:text-sm md:col-span-4">
                    {row.ordinary}
                  </div>
                  <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-foreground sm:text-sm md:col-span-5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                    <span>{row.digital}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. CARA PEMESANAN (3 LANGKAH MUDAH)                               */}
        {/* ================================================================= */}
        <section
          id="cara-pesan"
          className="scroll-mt-20 px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                Alur Pemesanan
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Cara Pesan Gampang Banget
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ORDER_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx] ?? CheckCircle2;
                return (
                  <div
                    key={item.step}
                    className="flex flex-col rounded-2xl border border-foreground/12 bg-card p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-foreground/12 bg-background text-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-foreground/35">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. FORM PESAN CEPAT (AUTO-FORMAT WHATSAPP)                        */}
        {/* ================================================================= */}
        <section
          id="pesan-cepat"
          className="scroll-mt-20 border-y border-foreground/10 bg-card/60 px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                Order Instan
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                Siapkan Pesananmu dalam 30 Detik.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                Isi detail singkat di samping, lalu klik tombol kirim. Format pesan
                otomatis tersusun rapi dan langsung terhubung ke WhatsApp kami tanpa
                perlu bingung mengetik dari awal.
              </p>
            </div>

            <div className="rounded-2xl border border-foreground/15 bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="theme-select"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    1. Pilih Tema Favorit
                  </label>
                  <select
                    id="theme-select"
                    value={selectedThemeId}
                    onChange={(e) => setSelectedThemeId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm font-medium text-foreground"
                  >
                    {CATALOG_ITEMS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title} — {item.promoPrice}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="occasion-select"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                    >
                      2. Untuk Momen Apa?
                    </label>
                    <select
                      id="occasion-select"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm font-medium text-foreground"
                    >
                      <option value="Anniversary">Anniversary</option>
                      <option value="Ulang Tahun">Ulang Tahun</option>
                      <option value="Undangan Pernikahan">Undangan Pernikahan</option>
                      <option value="Kejutan LDR / Apresiasi">Kejutan LDR / Apresiasi</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="recipient-input"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                    >
                      3. Nama Penerima (Opsional)
                    </label>
                    <input
                      id="recipient-input"
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Misal: Nadia"
                      className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/35"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="song-input"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    4. Request Lagu / Catatan (Opsional)
                  </label>
                  <input
                    id="song-input"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="Misal: Lagu Nadin Amizah - Bertaut, butuh besok malam"
                    className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/35"
                  />
                </div>

                <a
                  href={quickOrderWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-background transition-all hover:opacity-90 active:scale-[0.99]"
                >
                  <span>Kirim Pesanan ke WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. TESTIMONI PEMBELI                                              */}
        {/* ================================================================= */}
        <section className="px-5 py-16 sm:px-10 sm:py-24 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                Cerita Mereka
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Reaksi Pasangan yang Sudah Terima
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t, idx) => (
                <blockquote
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-foreground/12 bg-card p-7"
                >
                  <p className="text-sm leading-relaxed text-foreground/80">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-foreground/10 pt-4">
                    <p className="text-sm font-bold text-foreground">{t.name}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {t.occasion}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. FAQ ACCORDION                                                  */}
        {/* ================================================================= */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-foreground/10 px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                FAQ
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Pertanyaan yang Sering Ditanyakan
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-foreground/12 bg-card transition-colors hover:border-foreground/25"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="text-sm font-semibold text-foreground sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-foreground/60 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-foreground" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-200 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-foreground/10 px-5 pb-5 pt-3.5 text-xs leading-relaxed text-foreground/70 sm:text-sm">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================== */}
      {/* EDITORIAL FOOTER                                                    */}
      {/* =================================================================== */}
      <footer className="border-t border-foreground/12 bg-card/70 px-5 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em]">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Dibuat oleh {SITE_CONFIG.creatorName} · Jasa Web Kado Interaktif &amp; Solusi Digital.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-foreground/20 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              <span>Lihat Portfolio Developer</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                "Halo bro, mau tanya pembuatan website kado atau project custom!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-background transition-opacity hover:opacity-90"
            >
              <span>Konsultasi Custom</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* INTERACTIVE LIVE DEMO PREVIEW MODAL (MOBILE / DESKTOP TOGGLE)       */}
      {/* =================================================================== */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview ${previewItem.title}`}
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="flex h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-foreground/20 bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/12 bg-background px-4 py-3 sm:px-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Live Demo Interaktif · {previewItem.tag}
                </p>
                <h3 className="text-base font-bold text-foreground sm:text-lg">
                  {previewItem.title}{" "}
                  <span className="font-mono text-xs font-normal text-muted-foreground">
                    ({previewItem.promoPrice})
                  </span>
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {/* Mobile / Desktop Switch */}
                <div className="hidden items-center rounded-full border border-foreground/15 bg-card p-1 sm:flex">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("mobile")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                      previewDevice === "mobile"
                        ? "bg-foreground text-background"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>HP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("desktop")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                      previewDevice === "desktop"
                        ? "bg-foreground text-background"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>Desktop</span>
                  </button>
                </div>

                <a
                  href={previewItem.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-foreground/20 px-3 py-1.5 font-mono text-[11px] font-semibold text-foreground hover:border-foreground"
                >
                  <span className="hidden sm:inline">Tab Baru</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={getThemeWaLink(previewItem.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-foreground px-3.5 py-1.5 font-mono text-[11px] font-semibold text-background hover:opacity-90"
                >
                  <span>Pesan</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Tutup preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/15 text-foreground hover:bg-foreground hover:text-background"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Live Iframe Container */}
            <div className="flex flex-1 items-center justify-center overflow-hidden bg-neutral-900/95 p-3 sm:p-5">
              <div
                className={`h-full overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl transition-all duration-300 ${
                  previewDevice === "mobile" ? "w-full max-w-[390px]" : "w-full"
                }`}
              >
                <iframe
                  key={previewItem.id}
                  src={previewItem.demoUrl}
                  title={`Live demo ${previewItem.title}`}
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
