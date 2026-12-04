"use client";
import React, { useState, useMemo } from "react";

type Model = { id: string; name: string; type: string; width: number; height: number; depth: number; weight: number; material: string; color: string; desc: string };

const MODELS: Model[] = [
  { id: "bracket", name: "Mounting Bracket", type: "Mechanical", width: 120, height: 80, depth: 12, weight: 0.85, material: "Aluminum 6061", color: "#64748B", desc: "L-bracket with 4 bolt holes, 8mm. For wall mount." },
  { id: "gear", name: "Spur Gear — 24 Teeth", type: "Mechanical", width: 96, height: 96, depth: 18, weight: 1.2, material: "Steel", color: "#F59E0B", desc: "Module 2, 24 teeth, bore 20mm. For gearbox." },
  { id: "house", name: "Modern Villa — Floor Plan", type: "Architecture", width: 14000, height: 3200, depth: 9000, weight: 0, material: "Concrete + Glass", color: "#0EA5E9", desc: "3-bed villa, open plan, pool. 2D plan + 3D view." },
  { id: "phone-stand", name: "Phone Stand", type: "Product", width: 90, height: 110, depth: 70, weight: 0.22, material: "PLA — 3D Printed", color: "#10B981", desc: "Adjustable angle 30°-60°, cable slot. For desk." },
  { id: "solar-panel", name: "Solar Panel Mount", type: "Solar2D", width: 2000, height: 120, depth: 1000, weight: 12.5, material: "Galvanized Steel", color: "#8B5CF6", desc: "Single-axis tilt mount, 15°-35°, for rooftop solar." },
];

const VIEW_MODES = ["3D Solid", "Wireframe", "Top View", "Front View", "Section"] as const;

export default function CADStudio() {
  const [selectedId, setSelectedId] = useState("bracket");
  const [view, setView] = useState<(typeof VIEW_MODES)[number]>("3D Solid");
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(25);
  const [showDims, setShowDims] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [unit, setUnit] = useState<"mm" | "cm" | "m">("mm");
  const [measureA, setMeasureA] = useState(0);
  const [measureB, setMeasureB] = useState(120);
  const [notes, setNotes] = useState<string[]>(["Check bolt hole clearance — 8mm, not 6mm", "Add fillet to sharp edge — safety"]);
  const [newNote, setNewNote] = useState("");
  const [tab, setTab] = useState<"viewer" | "specs" | "export">("viewer");

  const model = MODELS.find((m) => m.id === selectedId)!;

  const converted = useMemo(() => {
    const f = unit === "mm" ? 1 : unit === "cm" ? 0.1 : 0.001;
    return { w: (model.width * f).toFixed(2), h: (model.height * f).toFixed(2), d: (model.depth * f).toFixed(2) };
  }, [model, unit]);

  const volume = useMemo(() => ((model.width * model.height * model.depth) / 1000000).toFixed(1), [model]);
  const distance = Math.abs(measureB - measureA).toFixed(1);

  function addNote() {
    if (newNote.trim()) { setNotes([newNote, ...notes]); setNewNote(""); }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "system-ui, sans-serif", color: "#0F172A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 20 }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b style={{ fontSize: 22 }}>CAD Studio 3D</b><p style={{ margin: 0, color: "#64748B", fontSize: 13 }}>3D Viewer • Measurements • 2D Drawings • Solar2D • Panda3D</p></div>
          <span style={{ background: "#0F172A", color: "white", padding: "8px 14px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>Elizabeth Wanarua</span>
        </header>

        <div style={{ display: "flex", gap: 10, margin: "20px 0" }}>
          {(["viewer", "specs", "export"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "10px 18px", borderRadius: 20, fontWeight: 700, cursor: "pointer", background: tab === t ? "#0F172A" : "white", color: tab === t ? "white" : "#0F172A", border: "1px solid #0F172A", textTransform: "capitalize" }}>{t === "viewer" ? "👁️ 3D Viewer" : t === "specs" ? "📐 Specs & Measurements" : "📦 Export"}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr 320px", gap: 16 }}>
          {/* LEFT - MODEL LIST */}
          <div style={{ background: "white", borderRadius: 16, padding: 16, border: "1px solid #E2E8F0", height: "fit-content" }}>
            <h3 style={{ margin: "0 0 10px" }}>Models ({MODELS.length})</h3>
            {MODELS.map((m) => (<button key={m.id} onClick={() => setSelectedId(m.id)} style={{ width: "100%", textAlign: "left", padding: 12, borderRadius: 12, border: selectedId === m.id ? `2px solid ${m.color}` : "1px solid #E2E8F0", background: selectedId === m.id ? m.color + "12" : "white", cursor: "pointer", marginBottom: 8 }}><b style={{ fontSize: 13 }}>{m.name}</b><p style={{ margin: 0, fontSize: 12, color: "#64748B" }}>{m.type} • {m.material}</p></button>))}
            <div style={{ background: "#EFF6FF", padding: 10, borderRadius: 10, fontSize: 12, lineHeight: 1.6, marginTop: 10 }}><b>Formats:</b> STEP, STL, DXF, OBJ, GLB<br /><b>Engines:</b> Solar2D (2D), Panda3D (3D)</div>
          </div>

          {/* CENTER */}
          <div style={{ background: "white", borderRadius: 16, padding: 16, border: "1px solid #E2E8F0" }}>
            {tab === "viewer" && (
              <div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                  {VIEW_MODES.map((v) => (<button key={v} onClick={() => setView(v)} style={{ padding: "8px 12px", borderRadius: 20, fontWeight: 700, fontSize: 13, cursor: "pointer", background: view === v ? "#0F172A" : "white", color: view === v ? "white" : "#0F172A", border: "1px solid #0F172A" }}>{v}</button>))}
                </div>
                {/* 3D CANVAS SIMULATION */}
                <div style={{ height: 340, borderRadius: 12, background: showGrid ? "repeating-linear-gradient(0deg, #E2E8F0 0 1px, transparent 1px 20px), repeating-linear-gradient(90deg, #E2E8F0 0 1px, transparent 1px 20px), #0F172A" : "#0F172A", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 200 * scale, height: 140 * scale, background: view === "Wireframe" ? "transparent" : `linear-gradient(135deg, ${model.color}, #0F172A)`, border: view === "Wireframe" ? `2px dashed ${model.color}` : `2px solid ${model.color}`, borderRadius: view === "Top View" ? "50%" : 12, transform: `rotate(${rotation}deg)`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, textAlign: "center", padding: 12, fontSize: 13, transition: "all 0.3s" }}>
                    {view === "Section" ? "✂️ SECTION CUT" : view === "Wireframe" ? "⬡ WIREFRAME" : model.name}
                  </div>
                  {showDims && (<div style={{ position: "absolute", bottom: 10, left: 10, background: "white", padding: "6px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}>W: {converted.w}{unit} × H: {converted.h}{unit} × D: {converted.d}{unit}</div>)}
                  <div style={{ position: "absolute", top: 10, right: 10, background: "white", padding: "6px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}>{view} • Rot {rotation}° • Zoom {scale.toFixed(1)}x</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
                  <div><label style={{ fontSize: 13, fontWeight: 700 }}>Rotation: {rotation}°</label><input type="range" min={0} max={360} value={rotation} onChange={(e) => setRotation(Number(e.target.value))} style={{ width: "100%" }} /></div>
                  <div><label style={{ fontSize: 13, fontWeight: 700 }}>Zoom: {scale.toFixed(1)}x</label><input type="range" min={0.5} max={2} step={0.1} value={scale} onChange={(e) => setScale(Number(e.target.value))} style={{ width: "100%" }} /></div>
                  <div><label style={{ fontSize: 13, fontWeight: 700 }}>Units</label><div style={{ display: "flex", gap: 6 }}>{(["mm", "cm", "m"] as const).map((u) => (<button key={u} onClick={() => setUnit(u)} style={{ flex: 1, padding: 8, borderRadius: 8, background: unit === u ? "#0F172A" : "white", color: unit === u ? "white" : "#0F172A", border: "1px solid #0F172A", cursor: "pointer", fontWeight: 700 }}>{u}</button>))}</div></div>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><input type="checkbox" checked={showDims} onChange={(e) => setShowDims(e.target.checked)} /> Show Dimensions</label>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} /> Show Grid</label>
                </div>
                <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>{model.desc}</p>
              </div>
            )}

            {tab === "specs" && (
              <div>
                <h3 style={{ margin: "0 0 10px" }}>{model.name} — Specs</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ border: "1px solid #E2E8F0", padding: 14, borderRadius: 12 }}><b>Dimensions ({unit})</b><p>W {converted.w} • H {converted.h} • D {converted.d}</p></div>
                  <div style={{ border: "1px solid #E2E8F0", padding: 14, borderRadius: 12 }}><b>Volume</b><p>{volume} cm³ (approx)</p></div>
                  <div style={{ border: "1px solid #E2E8F0", padding: 14, borderRadius: 12 }}><b>Weight</b><p>{model.weight === 0 ? "N/A — Architecture" : model.weight + " kg"}</p></div>
                  <div style={{ border: "1px solid #E2E8F0", padding: 14, borderRadius: 12 }}><b>Material</b><p>{model.material}</p></div>
                </div>
                <h4 style={{ marginTop: 20 }}>Measure Tool — Distance Between Two Points</h4>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <label style={{ fontSize: 13 }}>Point A: <input type="number" value={measureA} onChange={(e) => setMeasureA(Number(e.target.value))} style={{ width: 80, padding: 8, borderRadius: 8, border: "1px solid #CBD5E1" }} /> mm</label>
                  <label style={{ fontSize: 13 }}>Point B: <input type="number" value={measureB} onChange={(e) => setMeasureB(Number(e.target.value))} style={{ width: 80, padding: 8, borderRadius: 8, border: "1px solid #CBD5E1" }} /> mm</label>
                  <b style={{ background: "#F0FDF4", padding: "8px 12px", borderRadius: 8 }}>Distance: {distance} mm</b>
                </div>
                <p style={{ fontSize: 13, color: "#64748B" }}>In real CAD, you click two points on the model. Here you type values to see the calculation.</p>
              </div>
            )}

            {tab === "export" && (
              <div>
                <h3>Export {model.name}</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Choose a format. In production this downloads the real file. Here it shows what would be exported.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  {["STL — 3D Print", "STEP — CAD Exchange", "DXF — 2D Drawing", "OBJ — 3D Model", "PDF — Drawing Sheet", "PNG — Render"].map((f) => (<button key={f} onClick={() => alert(`Exporting ${model.name} as ${f} — demo: file would download here.`)} style={{ padding: 14, borderRadius: 12, border: "1px solid #E2E8F0", background: "white", cursor: "pointer", fontWeight: 700, textAlign: "left" }}>{f} →</button>))}
                </div>
                <div style={{ background: "#EFF6FF", padding: 12, borderRadius: 10, marginTop: 14, fontSize: 13, lineHeight: 1.6 }}><b>Print Settings for {model.name}:</b> Layer 0.2mm • Infill 20% • Material {model.material} • Est. print time: {model.weight > 1 ? "6.5 hrs" : "2.1 hrs"}</div>
              </div>
            )}
          </div>

          {/* RIGHT - NOTES */}
          <div style={{ background: "white", borderRadius: 16, padding: 16, border: "1px solid #E2E8F0", height: "fit-content" }}>
            <h3 style={{ margin: "0 0 10px" }}>Review Notes</h3>
            <div style={{ display: "flex", gap: 6 }}><input value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add a review note..." style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #CBD5E1" }} /><button onClick={addNote} style={{ padding: "10px 14px", borderRadius: 8, background: "#0F766E", color: "white", fontWeight: 700, cursor: "pointer", border: "none" }}>Add</button></div>
            <div style={{ marginTop: 12 }}>{notes.map((n, i) => (<p key={i} style={{ background: "#F8FAFC", padding: 10, borderRadius: 8, fontSize: 13, lineHeight: 1.5 }}>• {n}</p>))}</div>
            <div style={{ background: "#FEF3C7", padding: 12, borderRadius: 10, marginTop: 12, fontSize: 13, lineHeight: 1.6 }}><b>Why this matters:</b> Real CAD review = check dimensions, material, tolerances, manufacturability. This panel mimics that workflow.</div>
            <a href="https://github.com/Elizabeth75075" target="_blank" style={{ display: "block", textAlign: "center", background: "#0F172A", color: "white", padding: 12, borderRadius: 10, fontWeight: 700, textDecoration: "none", marginTop: 12 }}>View on GH</a>
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#64748B", fontSize: 13, marginTop: 20 }}>© 2026 Elizabeth Wanarua • CAD Studio 3D • CAD / 3D / 2D • Solar2D • Panda3D • Elizabethwanarua46@gmail.com</p>
      </div>
    </div>
  );
}