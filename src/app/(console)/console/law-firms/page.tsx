"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/loading-screen";

interface LawFirmRow {
  id: string;
  name: string;
  leadCounsel: string;
  region: "BD" | "US" | "EU";
  city: string;
  specialties: string[];
  experienceYears: number;
  phone: string;
  email: string;
  address: string;
}

export default function ConsoleLawFirmsPage() {
  const [firms, setFirms] = useState<LawFirmRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [filterRegion, setFilterRegion] = useState<"ALL" | "BD" | "US" | "EU">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const [name, setName] = useState("");
  const [leadCounsel, setLeadCounsel] = useState("");
  const [region, setRegion] = useState<"BD" | "US" | "EU">("BD");
  const [city, setCity] = useState("");
  const [specialties, setSpecialties] = useState("");
  const [experienceYears, setExperienceYears] = useState(15);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [recentNews, setRecentNews] = useState("");

  async function loadFirms() {
    try {
      const res = await fetch("/api/console/law-firms");
      if (res.ok) {
        const data = await res.json();
        setFirms(data.lawFirms || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFirms();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/console/law-firms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        leadCounsel,
        region,
        city,
        specialties: specialties.split(",").map((s) => s.trim()).filter(Boolean),
        experienceYears: Number(experienceYears),
        notableCases: [],
        recentNews,
        phone,
        email,
        address,
      }),
    });
    if (res.ok) {
      setName("");
      setLeadCounsel("");
      setCity("");
      setSpecialties("");
      setPhone("");
      setEmail("");
      setAddress("");
      setRecentNews("");
      setMessage("Law firm added to directory.");
      loadFirms();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/console/law-firms?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessage("Law firm removed.");
      loadFirms();
    }
  }

  if (loading) return <LoadingScreen label="Loading law firms" />;

  const regionCounts = {
    ALL: firms.length,
    BD: firms.filter((f) => f.region === "BD").length,
    US: firms.filter((f) => f.region === "US").length,
    EU: firms.filter((f) => f.region === "EU").length,
  };
  const q = searchQuery.trim().toLowerCase();
  const visibleFirms = firms.filter((f) => {
    if (filterRegion !== "ALL" && f.region !== filterRegion) return false;
    if (!q) return true;
    return (
      f.name.toLowerCase().includes(q) ||
      f.city.toLowerCase().includes(q) ||
      f.leadCounsel.toLowerCase().includes(q) ||
      f.specialties.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-8 pb-10">
      <div className="border-b border-[var(--line)] pb-5">
        <span className="text-[12px] font-mono uppercase tracking-widest text-[var(--olive)]">
          Regional Representation
        </span>
        <h1 className="display text-[clamp(32px,4vw,52px)] text-[var(--text)]">
          Law Firms &amp; Counsel Directory
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Directly add law firms, contact details, and practice fields for automated client matching.
        </p>
      </div>

      {message && (
        <div className="p-3 rounded-[14px] bg-[var(--verified-bg)] border border-[var(--verified-text)]/30 text-[var(--verified-text)] text-xs font-medium">
          {message}
        </div>
      )}

      {/* Add Law Firm Form */}
      <form onSubmit={handleCreate} className="vellum-card p-6 space-y-4">
        <h2 className="text-xl font-normal text-[var(--text)]">Add New Law Firm</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Firm Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <input
            type="text"
            required
            placeholder="Lead Barrister / Counsel"
            value={leadCounsel}
            onChange={(e) => setLeadCounsel(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as "BD" | "US" | "EU")}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          >
            <option value="BD">Bangladesh (BD)</option>
            <option value="US">United States (US)</option>
            <option value="EU">European Union (EU)</option>
          </select>
          <input
            type="text"
            required
            placeholder="City (e.g., Motijheel, Dhaka)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <input
            type="text"
            required
            placeholder="Specialties (comma-separated)"
            value={specialties}
            onChange={(e) => setSpecialties(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <input
            type="number"
            min={1}
            max={150}
            required
            placeholder="Years of Experience"
            value={experienceYears}
            onChange={(e) => setExperienceYears(Number(e.target.value))}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <input
            type="text"
            required
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <input
            type="email"
            required
            placeholder="Chambers Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
          <input
            type="text"
            required
            placeholder="Office Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
          />
        </div>
        <input
          type="text"
          placeholder="Recent Firm News / Recognition (optional)"
          value={recentNews}
          onChange={(e) => setRecentNews(e.target.value)}
          className="w-full px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 rounded-[14px] bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] font-semibold text-xs font-medium"
          >
            Add Law Firm
          </button>
        </div>
      </form>

      {/* Existing Directory Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter directory by region">
          {(["ALL", "BD", "US", "EU"] as const).map((code) => (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={filterRegion === code}
              onClick={() => setFilterRegion(code)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-[14px] text-xs font-mono border editorial-transition ${
                filterRegion === code
                  ? "bg-[var(--surface-selected)] border-[var(--olive)] text-[var(--text)] font-semibold"
                  : "bg-[var(--surface)] border-[var(--line)] text-[var(--text-secondary)] hover:text-[var(--text)]"
              }`}
            >
              {code} ({regionCounts[code]})
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search directory firms"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter by firm, city, counsel, or practice..."
          className="w-full sm:w-72 px-3.5 py-2 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] text-xs text-[var(--text)]"
        />
      </div>

      {/* Existing Directory */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleFirms.map((f) => (
          <div key={f.id} className="vellum-card p-5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-lg font-medium text-[var(--text)]">{f.name}</h3>
                <p className="text-xs text-[var(--text)]">{f.leadCounsel}</p>
              </div>
              <span className="text-[12px] font-mono uppercase px-2 py-0.5 rounded bg-[var(--bg)] border border-[var(--line)]">
                {f.region} · {f.experienceYears} yrs
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{f.specialties.join(" · ")}</p>
            <p className="text-[12px] text-[var(--text-secondary)]">{f.phone} · {f.email}</p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => handleDelete(f.id)}
                className="text-xs text-[var(--risk-high-text)] hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
