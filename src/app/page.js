// src/app/page.js
"use client";

import { useState } from "react";

const S = {
  wrap: { maxWidth: 600, margin: "0 auto", padding: "2rem 1rem 4rem", fontFamily: "inherit" },
  logo: { display: "flex", alignItems: "center", gap: 10, marginBottom: 6 },
  logoIcon: { width: 32, height: 32, borderRadius: 8, background: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 700 },
  logoName: { fontSize: 18, fontWeight: 600, color: "#111" },
  sub: { fontSize: 13, color: "#888", margin: "0 0 2rem" },
  hero: { marginBottom: "2rem" },
  h1: { fontSize: 28, fontWeight: 600, color: "#111", margin: "0 0 8px", lineHeight: 1.2 },
  heroP: { fontSize: 15, color: "#555", margin: 0, lineHeight: 1.6 },
  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "1.25rem", marginBottom: 12 },
  label: { fontSize: 12, color: "#999", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 8 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 },
  field: { display: "flex", flexDirection: "column", gap: 6 },
  fieldLabel: { fontSize: 13, color: "#555" },
  input: { width: "100%", boxSizing: "border-box", padding: "8px 12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14, color: "#111", background: "#fff", outline: "none" },
  fieldFull: { marginBottom: 12 },
  btn: { background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "12px 24px", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%", marginTop: 4 },
  btnDisabled: { background: "#e5e7eb", color: "#aaa", cursor: "default" },
  error: { color: "#dc2626", fontSize: 13, marginTop: 8 },
  savingsCard: { background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "1.25rem", marginBottom: 12 },
  savingsLabel: { fontSize: 12, color: "#15803d", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 4 },
  savingsAmount: { fontSize: 40, fontWeight: 600, color: "#15803d", lineHeight: 1, marginBottom: 4 },
  savingsSub: { fontSize: 13, color: "#16a34a" },
  metrics: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 },
  metric: { background: "#f9fafb", borderRadius: 8, padding: 12 },
  metricVal: { fontSize: 20, fontWeight: 600, color: "#111" },
  metricLbl: { fontSize: 12, color: "#888", marginTop: 2 },
  sectionTitle: { fontSize: 13, fontWeight: 600, color: "#111", margin: "0 0 10px" },
  scriptText: { fontSize: 14, color: "#333", lineHeight: 1.7, whiteSpace: "pre-wrap" },
  copyBtn: { background: "#f3f4f6", color: "#333", border: "1px solid #e5e7eb", borderRadius: 8, padding: "8px 16px", fontSize: 13, cursor: "pointer", marginTop: 12 },
  alts: { display: "flex", flexDirection: "column", gap: 10 },
  alt: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" },
  altName: { fontSize: 14, fontWeight: 600, color: "#111" },
  altNote: { fontSize: 13, color: "#888", marginTop: 2 },
  altSave: { fontSize: 13, color: "#16a34a", fontWeight: 600 },
  tips: { display: "flex", flexDirection: "column", gap: 8 },
  tip: { display: "flex", gap: 10, fontSize: 14, color: "#555", lineHeight: 1.5 },
  tipNum: { color: "#16a34a", fontWeight: 600, flexShrink: 0 },
  resetBtn: { background: "none", border: "none", color: "#aaa", fontSize: 13, cursor: "pointer", textDecoration: "underline", marginTop: 8 },
  loading: { textAlign: "center", padding: "4rem 1rem" },
  loadingIcon: { fontSize: 32, color: "#16a34a" },
  loadingText: { color: "#888", fontSize: 15, marginTop: "0.5rem" },
};

const LOADING_MSGS = [
  "Analyzing your membership...",
  "Checking competitor rates in your city...",
  "Building your negotiation script...",
  "Finding cheaper alternatives...",
];

export default function Home() {
  const [stage, setStage] = useState("form");
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MSGS[0]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [gym, setGym] = useState("");
  const [cost, setCost] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("basic");
  const [tenure, setTenure] = useState("6-12 months");
  const [contract, setContract] = useState("month-to-month");
  const [reason, setReason] = useState("financial pressure / budget constraints");

  const analyze = async () => {
    if (!gym.trim() || !cost.trim() || !city.trim()) {
      setError("Please fill in gym name, monthly cost, and city.");
      return;
    }
    setError("");
    setStage("loading");

    let idx = 0;
    const iv = setInterval(() => {
      idx = (idx + 1) % LOADING_MSGS.length;
      setLoadingMsg(LOADING_MSGS[idx]);
    }, 2000);

    try {
      // ✅ Calls our own Next.js API route — API key stays on the server
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gym, cost, city, type, tenure, contract, reason }),
      });

      const data = await res.json();
      clearInterval(iv);

      if (!res.ok) throw new Error(data.error || "Analysis failed.");
      setResult(data);
      setStage("results");
    } catch (e) {
      clearInterval(iv);
      setError(e.message || "Something went wrong. Please try again.");
      setStage("form");
    }
  };

  const reset = () => { setStage("form"); setResult(null); setError(""); };

  const copyScript = () => {
    if (result?.script) {
      navigator.clipboard?.writeText(result.script);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const currentCost = parseFloat(cost) || 0;

  const inputStyle = (base) => ({ ...base, onFocus: undefined });

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb" }}>
      <div style={S.wrap}>
        <div style={S.logo}>
          <div style={S.logoIcon}>$</div>
          <span style={S.logoName}>GymDeal</span>
        </div>
        <p style={S.sub}>AI-powered gym membership negotiator</p>

        {stage === "form" && (
          <div>
            <div style={S.hero}>
              <h1 style={S.h1}>Stop overpaying for your gym membership</h1>
              <p style={S.heroP}>Tell us about your gym and we'll generate a word-for-word script to negotiate a lower rate — plus find you cheaper alternatives nearby.</p>
            </div>

            <div style={S.card}>
              <div style={S.label}>Your current membership</div>

              <div style={S.grid2}>
                <div style={S.field}>
                  <label style={S.fieldLabel}>Gym name</label>
                  <input style={S.input} value={gym} onChange={e => setGym(e.target.value)} placeholder="e.g. Planet Fitness" />
                </div>
                <div style={S.field}>
                  <label style={S.fieldLabel}>Monthly cost ($)</label>
                  <input style={S.input} type="number" value={cost} onChange={e => setCost(e.target.value)} placeholder="e.g. 65" min="1" max="500" />
                </div>
              </div>

              <div style={S.grid2}>
                <div style={S.field}>
                  <label style={S.fieldLabel}>City</label>
                  <input style={S.input} value={city} onChange={e => setCity(e.target.value)} placeholder="e.g. Orlando, FL" />
                </div>
                <div style={S.field}>
                  <label style={S.fieldLabel}>Membership type</label>
                  <select style={S.input} value={type} onChange={e => setType(e.target.value)}>
                    <option value="basic">Basic / single club</option>
                    <option value="premium">Premium / all access</option>
                    <option value="personal-training">Personal training included</option>
                  </select>
                </div>
              </div>

              <div style={S.grid2}>
                <div style={S.field}>
                  <label style={S.fieldLabel}>How long have you been a member?</label>
                  <select style={S.input} value={tenure} onChange={e => setTenure(e.target.value)}>
                    <option>Less than 3 months</option>
                    <option>3–6 months</option>
                    <option value="6-12 months">6–12 months</option>
                    <option value="1-2 years">1–2 years</option>
                    <option value="over 2 years">Over 2 years</option>
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.fieldLabel}>Contract status</label>
                  <select style={S.input} value={contract} onChange={e => setContract(e.target.value)}>
                    <option value="month-to-month">Month-to-month</option>
                    <option value="annual contract">Annual contract</option>
                    <option value="no contract">No contract</option>
                  </select>
                </div>
              </div>

              <div style={{ ...S.field, ...S.fieldFull }}>
                <label style={S.fieldLabel}>Why do you want to reduce your cost?</label>
                <select style={S.input} value={reason} onChange={e => setReason(e.target.value)}>
                  <option value="financial pressure / budget constraints">Financial pressure / budget</option>
                  <option value="considering cancelling">Considering cancelling</option>
                  <option value="found a cheaper competitor">Found a cheaper competitor</option>
                  <option value="not using it as much as I'd like">Not using it enough</option>
                  <option value="relocating soon">Relocating soon</option>
                </select>
              </div>

              <button
                style={gym && cost && city ? S.btn : { ...S.btn, ...S.btnDisabled }}
                onClick={analyze}
                disabled={!gym || !cost || !city}
              >
                Generate my negotiation script →
              </button>
              {error && <p style={S.error}>{error}</p>}
            </div>
          </div>
        )}

        {stage === "loading" && (
          <div style={S.loading}>
            <div style={{ fontSize: 32, color: "#16a34a" }}>$</div>
            <p style={S.loadingText}>{loadingMsg}</p>
          </div>
        )}

        {stage === "results" && result && (
          <div>
            <div style={S.savingsCard}>
              <div style={S.savingsLabel}>Potential annual savings</div>
              <div style={S.savingsAmount}>${Math.round(result.annualSavings || (currentCost - result.targetRate) * 12).toLocaleString()}</div>
              <div style={S.savingsSub}>if you negotiate down to ${Math.round(result.targetRate)}/mo</div>
            </div>

            <div style={S.metrics}>
              <div style={S.metric}>
                <div style={S.metricVal}>${Math.round(currentCost)}/mo</div>
                <div style={S.metricLbl}>You pay now</div>
              </div>
              <div style={S.metric}>
                <div style={S.metricVal}>${Math.round(result.targetRate)}/mo</div>
                <div style={S.metricLbl}>Target rate</div>
              </div>
              <div style={S.metric}>
                <div style={S.metricVal}>{result.successOdds}</div>
                <div style={S.metricLbl}>Success odds</div>
              </div>
            </div>

            <div style={S.card}>
              <div style={S.sectionTitle}>Your word-for-word script</div>
              <div style={S.scriptText}>{result.script}</div>
              <button style={S.copyBtn} onClick={copyScript}>
                {copied ? "Copied!" : "Copy script"}
              </button>
            </div>

            <div style={S.card}>
              <div style={S.sectionTitle}>Cheaper alternatives near you</div>
              <div style={S.alts}>
                {(result.alternatives || []).map((alt, i) => {
                  const saving = Math.round(currentCost - alt.estimatedMonthly);
                  return (
                    <div key={i} style={S.alt}>
                      <div>
                        <div style={S.altName}>{alt.name}</div>
                        <div style={S.altNote}>~${Math.round(alt.estimatedMonthly)}/mo · {alt.note}</div>
                      </div>
                      <div style={S.altSave}>{saving > 0 ? `Save $${saving}/mo` : "Similar price"}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={S.card}>
              <div style={S.sectionTitle}>Negotiation tips</div>
              <div style={S.tips}>
                {(result.tips || []).map((tip, i) => (
                  <div key={i} style={S.tip}>
                    <span style={S.tipNum}>{i + 1}.</span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
              <button style={S.resetBtn} onClick={reset}>Start over with a different gym</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
