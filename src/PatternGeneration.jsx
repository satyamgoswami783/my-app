import React, { useState, useMemo } from "react";

// PatternGenerator.jsx
// Default-exported React component that renders an animated, responsive pattern grid.
// Built with Tailwind CSS utility classes so it previews nicely in a Tailwind-enabled project.
// Features:
// - adjustable rows/cols
// - multiple shape styles (dot, ring, square)
// - color & animation speed controls
// - lightweight (no external deps required)

export default function PatternGenerator() {
  const [rows, setRows] = useState(8);
  const [cols, setCols] = useState(14);
  const [shape, setShape] = useState("dot");
  const [speed, setSpeed] = useState(1);
  const [palette, setPalette] = useState("cool");

  const total = rows * cols;

  const colors = useMemo(() => {
    if (palette === "warm") return ["#FF6B6B", "#FFA94D", "#FFD166"]; // warm
    if (palette === "mono") return ["#0F172A", "#111827", "#374151"]; // mono
    return ["#06B6D4", "#6366F1", "#10B981"]; // cool (default)
  }, [palette]);

  // helper to choose a color for an index
  const colorFor = (i) => colors[i % colors.length];

  // small utility class map for shape
  const shapeClass = (shapeType) => {
    switch (shapeType) {
      case "dot":
        return "rounded-full";
      case "ring":
        return "rounded-full border-2 border-opacity-30 bg-transparent";
      case "square":
        return "rounded-lg";
      default:
        return "rounded-full";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">React Pattern Generator</h1>
          <div className="text-sm text-gray-600">Live preview — change settings below</div>
        </header>

        <section className="bg-white shadow-lg rounded-2xl p-4 grid gap-4 md:grid-cols-4">
          {/* Controls */}
          <div className="md:col-span-1 flex flex-col gap-3">
            <label className="text-sm font-medium">Rows: {rows}</label>
            <input
              type="range"
              min={3}
              max={20}
              value={rows}
              onChange={(e) => setRows(Number(e.target.value))}
            />

            <label className="text-sm font-medium">Columns: {cols}</label>
            <input
              type="range"
              min={5}
              max={40}
              value={cols}
              onChange={(e) => setCols(Number(e.target.value))}
            />

            <label className="text-sm font-medium">Shape</label>
            <select value={shape} onChange={(e) => setShape(e.target.value)} className="p-2 rounded">
              <option value="dot">Dot</option>
              <option value="ring">Ring</option>
              <option value="square">Square</option>
            </select>

            <label className="text-sm font-medium">Palette</label>
            <select value={palette} onChange={(e) => setPalette(e.target.value)} className="p-2 rounded">
              <option value="cool">Cool</option>
              <option value="warm">Warm</option>
              <option value="mono">Mono</option>
            </select>

            <label className="text-sm font-medium">Animation speed: {speed}x</label>
            <input
              type="range"
              min={0.2}
              max={2}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />

            <div className="text-xs text-gray-500 mt-2">Tip: Hover the preview to pause transform animation.</div>
          </div>

          {/* Preview */}
          <div className="md:col-span-3 p-4 rounded-xl bg-gradient-to-b from-gray-50 to-white border border-gray-100">
            <div
              className="w-full h-[480px] rounded-lg overflow-hidden flex items-center justify-center"
              style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.6), rgba(245,247,250,0.6))" }}
            >
              <div
                className="pattern-grid p-6"
                style={{
                  width: "100%",
                  maxWidth: "1100px",
                  aspectRatio: cols / rows, // try to keep shape consistent
                }}
              >
                <div
                  className="grid h-full w-full"
                  style={{
                    gridTemplateRows: `repeat(${rows}, 1fr)`,
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    gap: Math.max(4, Math.round(8 - Math.min(rows, cols) / 4)),
                  }}
                >
                  {Array.from({ length: total }).map((_, i) => {
                    const r = Math.floor(i / cols);
                    const c = i % cols;
                    const delay = ((r + c) % 7) * 0.07; // nice stagger

                    // inline styles for animation using --speed CSS variable
                    const style = {
                      animation: `float ${1.8 / speed}s ease-in-out ${delay}s infinite alternate`,
                      background: shape === "ring" ? "transparent" : colorFor(i),
                      borderColor: shape === "ring" ? colorFor(i) : "transparent",
                      transformOrigin: "center",
                    };

                    return (
                      <div
                        key={i}
                        className={`flex items-center justify-center ${shapeClass(shape)} transform transition-transform hover:scale-110`}
                        style={style}
                        title={`r=${r} c=${c}`}
                      >
                        {/* if ring, render an inner small dot for contrast */}
                        {shape === "ring" ? (
                          <div style={{ width: 8, height: 8, borderRadius: 9999, background: colorFor(i) }} />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <style>{`
              @keyframes float {
                0% { transform: translateY(0) scale(1); opacity: 0.95 }
                100% { transform: translateY(-10%) scale(0.95); opacity: 1 }
              }

              /* make the grid children respect a base size so shapes don't stretch too much */
              .pattern-grid .grid > div {
                min-width: 6px;
                min-height: 6px;
                display: flex;
                align-items: center;
                justify-content: center;
              }

              /* visual polish for dot and square size */
              .pattern-grid .grid > div.rounded-full { width: 100%; height: 100%; }
              .pattern-grid .grid > div.rounded-lg { width: 100%; height: 100%; }
              .pattern-grid .grid > div.border-2 { width: 100%; height: 100%; }

              /* slow down animation when hovering the whole preview */
              .pattern-grid:hover .grid > div { animation-play-state: paused; }

              
            `}</style>
          </div>
        </section>

        <footer className="mt-4 text-sm text-gray-500">
          This single-file React component is meant to be dropped into a Tailwind-enabled project (or you can adapt the styles into regular CSS).
        </footer>
      </div>
    </div>
  );
}
