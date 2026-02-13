import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  {
    id: "overview",
    icon: "🧬",
    title: "Обзор",
    subtitle: "Что такое microGPT?",
  },
  {
    id: "data",
    icon: "📚",
    title: "Данные",
    subtitle: "Загрузка и токенизация",
  },
  {
    id: "autograd",
    icon: "⚡",
    title: "Autograd",
    subtitle: "Автодифференцирование",
  },
  {
    id: "architecture",
    icon: "🏗️",
    title: "Архитектура",
    subtitle: "Структура GPT",
  },
  {
    id: "attention",
    icon: "👁️",
    title: "Внимание",
    subtitle: "Multi-Head Attention",
  },
  {
    id: "training",
    icon: "🔄",
    title: "Обучение",
    subtitle: "Adam + Backprop",
  },
  {
    id: "inference",
    icon: "✨",
    title: "Генерация",
    subtitle: "Инференс",
  },
];

// ─── Animated background particles ───
function Particles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * 1400,
      y: Math.random() * 5000,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.3 + 0.05,
    }));
    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110,231,183,${p.o})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ─── Interactive Value node for autograd demo ───
function ValueDemo() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const c = a * b;
  const d = c + 1;
  const dc_da = b;
  const dc_db = a;
  const dd_dc = 1;
  const dd_da = dd_dc * dc_da;
  const dd_db = dd_dc * dc_db;

  const nodeStyle = (color) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: 90,
    height: 90,
    borderRadius: "50%",
    background: color,
    border: "2px solid rgba(255,255,255,0.15)",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    color: "#fff",
    fontWeight: 700,
    boxShadow: `0 0 20px ${color}44`,
    transition: "all 0.3s",
  });

  const arrowStyle = {
    fontSize: 20,
    color: "rgba(110,231,183,0.6)",
    margin: "0 6px",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        <div style={nodeStyle("#1a5c3a")}>
          <span style={{ fontSize: 10, opacity: 0.7 }}>a</span>
          <span>{a}</span>
          <span style={{ fontSize: 9, color: "#f97316" }}>∂d/∂a={dd_da}</span>
        </div>
        <span style={arrowStyle}>→</span>
        <div style={nodeStyle("#14532d")}>
          <span style={{ fontSize: 10, opacity: 0.7 }}>c = a×b</span>
          <span>{c}</span>
          <span style={{ fontSize: 9, color: "#f97316" }}>∂d/∂c={dd_dc}</span>
        </div>
        <span style={arrowStyle}>→</span>
        <div style={nodeStyle("#0f3d1e")}>
          <span style={{ fontSize: 10, opacity: 0.7 }}>d = c+1</span>
          <span>{d}</span>
          <span style={{ fontSize: 9, color: "#f97316" }}>grad=1</span>
        </div>
      </div>
      <div style={nodeStyle("#1a5c3a")}>
        <span style={{ fontSize: 10, opacity: 0.7 }}>b</span>
        <span>{b}</span>
        <span style={{ fontSize: 9, color: "#f97316" }}>∂d/∂b={dd_db}</span>
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
        <label style={{ color: "#a7f3d0", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
          a:{" "}
          <input
            type="range"
            min={-5}
            max={5}
            value={a}
            onChange={(e) => setA(+e.target.value)}
            style={{ width: 80, accentColor: "#10b981" }}
          />
          <span style={{ marginLeft: 4 }}>{a}</span>
        </label>
        <label style={{ color: "#a7f3d0", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
          b:{" "}
          <input
            type="range"
            min={-5}
            max={5}
            value={b}
            onChange={(e) => setB(+e.target.value)}
            style={{ width: 80, accentColor: "#10b981" }}
          />
          <span style={{ marginLeft: 4 }}>{b}</span>
        </label>
      </div>
      <p style={{ fontSize: 11, color: "#6ee7b7", opacity: 0.7, textAlign: "center", maxWidth: 340, margin: 0 }}>
        Потяните ползунки — градиенты пересчитаются через цепное правило (chain rule)
      </p>
    </div>
  );
}

// ─── Attention heatmap interactive ───
function AttentionDemo() {
  const tokens = ["[BOS]", "К", "а", "р", "п"];
  const n = tokens.length;
  const [hovRow, setHovRow] = useState(null);
  const [hovCol, setHovCol] = useState(null);

  // Fake causal attention weights
  const weights = tokens.map((_, i) =>
    tokens.map((_, j) => {
      if (j > i) return 0;
      const raw = Math.random() * 2 + 0.5;
      return raw;
    })
  );
  // normalize rows
  const normalized = weights.map((row, i) => {
    const sum = row.slice(0, i + 1).reduce((a, b) => a + b, 0);
    return row.map((v, j) => (j <= i ? v / sum : 0));
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ display: "grid", gridTemplateColumns: `40px repeat(${n}, 52px)`, gap: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>
        <div />
        {tokens.map((t, i) => (
          <div key={i} style={{ textAlign: "center", color: "#6ee7b7", fontWeight: 600, padding: 4 }}>
            {t}
          </div>
        ))}
        {normalized.map((row, i) => (
          <>
            <div key={`l-${i}`} style={{ textAlign: "right", color: "#6ee7b7", fontWeight: 600, padding: "4px 6px 4px 0", display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
              {tokens[i]}
            </div>
            {row.map((v, j) => {
              const active = (hovRow === i || hovCol === j) && j <= i;
              return (
                <div
                  key={`${i}-${j}`}
                  onMouseEnter={() => { setHovRow(i); setHovCol(j); }}
                  onMouseLeave={() => { setHovRow(null); setHovCol(null); }}
                  style={{
                    width: 52,
                    height: 36,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 6,
                    background: j > i ? "rgba(0,0,0,0.2)" : `rgba(16,185,129,${v * 0.9 + 0.1})`,
                    color: v > 0.4 ? "#022c22" : "#6ee7b7",
                    fontWeight: 600,
                    fontSize: 10,
                    transition: "all 0.2s",
                    transform: active ? "scale(1.15)" : "scale(1)",
                    boxShadow: active ? "0 0 12px rgba(16,185,129,0.5)" : "none",
                    cursor: "pointer",
                  }}
                >
                  {j <= i ? v.toFixed(2) : "✕"}
                </div>
              );
            })}
          </>
        ))}
      </div>
      <p style={{ fontSize: 11, color: "#6ee7b7", opacity: 0.7, textAlign: "center", maxWidth: 360, margin: 0 }}>
        Каузальная маска: токен «видит» только предыдущие + себя. ✕ = замаскировано (будущее).
      </p>
    </div>
  );
}

// ─── Training loss animation ───
function TrainingCurve() {
  const [step, setStep] = useState(0);
  const maxSteps = 50;
  const losses = Array.from({ length: maxSteps }, (_, i) => {
    const t = i / maxSteps;
    return 3.5 * Math.exp(-3 * t) + 0.5 + Math.sin(i * 0.7) * 0.15 * (1 - t);
  });

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s < maxSteps - 1 ? s + 1 : 0)), 120);
    return () => clearInterval(id);
  }, []);

  const w = 340, h = 140, pad = 30;
  const xScale = (i) => pad + (i / (maxSteps - 1)) * (w - pad * 2);
  const yScale = (v) => pad + ((3.8 - v) / 3.5) * (h - pad * 2);

  const pathD = losses.slice(0, step + 1).map((v, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(v)}`).join(" ");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width={w} height={h} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="lossgr" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        {/* axes */}
        <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke="#334155" strokeWidth={1} />
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="#334155" strokeWidth={1} />
        <text x={pad - 4} y={pad - 4} fill="#6ee7b7" fontSize={9} textAnchor="end" fontFamily="JetBrains Mono, monospace">loss</text>
        <text x={w - pad} y={h - pad + 14} fill="#6ee7b7" fontSize={9} textAnchor="end" fontFamily="JetBrains Mono, monospace">шаги</text>
        {/* curve */}
        <path d={pathD} fill="none" stroke="url(#lossgr)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {step > 0 && (
          <circle cx={xScale(step)} cy={yScale(losses[step])} r={4} fill="#10b981">
            <animate attributeName="r" values="4;6;4" dur="0.8s" repeatCount="indefinite" />
          </circle>
        )}
      </svg>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#a7f3d0" }}>
        Шаг {step + 1}/{maxSteps} · Loss: {losses[step].toFixed(3)}
      </div>
    </div>
  );
}

// ─── Temperature slider demo ───
function TemperatureDemo() {
  const [temp, setTemp] = useState(0.5);
  const baseLogits = [2.1, 1.8, 0.5, 0.2, -0.3, -1.0];
  const names = ["Ка", "Ле", "Ми", "Ан", "Зу", "Жы"];
  const scaled = baseLogits.map((l) => l / temp);
  const maxS = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - maxS));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / sum);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 130 }}>
        {probs.map((p, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#6ee7b7" }}>
              {(p * 100).toFixed(1)}%
            </span>
            <div
              style={{
                width: 36,
                height: Math.max(4, p * 120),
                background: `linear-gradient(to top, #10b981, #065f46)`,
                borderRadius: "6px 6px 0 0",
                transition: "height 0.3s",
                boxShadow: "0 0 8px rgba(16,185,129,0.3)",
              }}
            />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#a7f3d0" }}>
              {names[i]}
            </span>
          </div>
        ))}
      </div>
      <label style={{ color: "#a7f3d0", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center", gap: 8 }}>
        🧊 Температура:{" "}
        <input
          type="range"
          min={0.1}
          max={2}
          step={0.05}
          value={temp}
          onChange={(e) => setTemp(+e.target.value)}
          style={{ width: 140, accentColor: "#10b981" }}
        />
        <span style={{ minWidth: 32 }}>{temp.toFixed(2)}</span> 🔥
      </label>
      <p style={{ fontSize: 11, color: "#6ee7b7", opacity: 0.7, textAlign: "center", maxWidth: 340, margin: 0 }}>
        Низкая T → модель уверена (выбирает топ). Высокая T → больше «творчества» и случайности.
      </p>
    </div>
  );
}

// ─── Section content mapping ───
function SectionContent({ id }) {
  const card = {
    background: "rgba(2,44,34,0.5)",
    backdropFilter: "blur(12px)",
    borderRadius: 16,
    border: "1px solid rgba(110,231,183,0.12)",
    padding: "20px 24px",
    maxWidth: 600,
    width: "100%",
  };
  const code = {
    background: "rgba(0,0,0,0.4)",
    borderRadius: 8,
    padding: "10px 14px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: "#a7f3d0",
    overflowX: "auto",
    lineHeight: 1.6,
    border: "1px solid rgba(110,231,183,0.08)",
  };
  const highlight = { color: "#f97316", fontWeight: 700 };
  const subtle = { color: "#6ee7b7", fontSize: 13, lineHeight: 1.7 };
  const heading = { color: "#ecfdf5", fontSize: 16, fontWeight: 700, marginBottom: 8, fontFamily: "'Space Mono', monospace" };

  if (id === "overview") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>🧬 microGPT — GPT за ~200 строк чистого Python</h3>
          <p style={subtle}>
            Андрей Карпатый написал <span style={highlight}>полную реализацию GPT</span> без единой зависимости (только стандартная библиотека Python). Это самый минимальный способ обучить и запустить языковую модель.
          </p>
          <p style={{ ...subtle, fontStyle: "italic", opacity: 0.8 }}>
            «This file is the complete algorithm. Everything else is just efficiency.»
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Что включено?</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              ["📖 Данные", "Загрузка датасета имён (32 тыс.)"],
              ["🔤 Токенизатор", "Посимвольный (27 токенов)"],
              ["⚡ Autograd", "Класс Value с автоградиентами"],
              ["🏗️ GPT модель", "Attention + MLP + RMSNorm"],
              ["🔧 Adam", "Оптимизатор с LR decay"],
              ["✨ Генерация", "Сэмплирование с температурой"],
            ].map(([t, d], i) => (
              <div key={i} style={{ background: "rgba(16,185,129,0.08)", borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#ecfdf5" }}>{t}</div>
                <div style={{ fontSize: 11, color: "#6ee7b7", marginTop: 2 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>Параметры модели</h3>
          <div style={code}>
            <span style={{ color: "#f97316" }}>n_embd</span> = 16 &nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← размер эмбеддинга</span><br/>
            <span style={{ color: "#f97316" }}>n_head</span> = 4 &nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← голов внимания</span><br/>
            <span style={{ color: "#f97316" }}>n_layer</span> = 1 &nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← слоёв трансформера</span><br/>
            <span style={{ color: "#f97316" }}>block_size</span> = 16 <span style={{ opacity: 0.5 }}>← макс длина последовательности</span><br/>
            <span style={{ color: "#f97316" }}>vocab_size</span> = 27 <span style={{ opacity: 0.5 }}>← 26 букв + BOS</span><br/>
            <span style={{ color: "#f97316" }}>params</span> ≈ 7,000+ <span style={{ opacity: 0.5 }}>← обучаемых параметров</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "data") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>📚 Загрузка данных</h3>
          <p style={subtle}>
            Датасет — файл <span style={highlight}>names.txt</span> с ~32K английских имён. Каждое имя — отдельный «документ».
          </p>
          <div style={code}>
            docs = ["emma", "olivia", "ava", "sophia", ...] <span style={{ opacity: 0.5 }}>← 32K имён</span>
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>🔤 Посимвольная токенизация</h3>
          <p style={subtle}>
            Каждый уникальный символ → свой ID. Плюс специальный <span style={highlight}>[BOS]</span> (Begin Of Sequence).
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", marginTop: 8 }}>
            {[..."abcdefghijklmnopqrstuvwxyz"].map((ch, i) => (
              <div key={i} style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                background: "rgba(16,185,129,0.12)", borderRadius: 8, padding: "6px 8px", minWidth: 32,
              }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "#ecfdf5", fontWeight: 700 }}>{ch}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f97316" }}>{i}</span>
              </div>
            ))}
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              background: "rgba(249,115,22,0.15)", borderRadius: 8, padding: "6px 8px", minWidth: 32,
              border: "1px solid rgba(249,115,22,0.3)",
            }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f97316", fontWeight: 700 }}>BOS</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f97316" }}>26</span>
            </div>
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>Пример токенизации</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "center", flexWrap: "wrap" }}>
            {["[BOS]", "e", "m", "m", "a", "[BOS]"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{
                  background: t === "[BOS]" ? "rgba(249,115,22,0.2)" : "rgba(16,185,129,0.15)",
                  borderRadius: 8, padding: "8px 10px",
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                  color: t === "[BOS]" ? "#f97316" : "#ecfdf5", fontWeight: 600,
                  border: `1px solid ${t === "[BOS]" ? "rgba(249,115,22,0.3)" : "rgba(110,231,183,0.15)"}`,
                }}>
                  {t}
                </div>
                {i < 5 && <span style={{ color: "rgba(110,231,183,0.3)", fontSize: 16 }}>→</span>}
              </div>
            ))}
          </div>
          <p style={{ ...subtle, textAlign: "center", marginTop: 8 }}>
            Каждый документ оборачивается в BOS-токены с обоих сторон.
          </p>
        </div>
      </div>
    );
  }

  if (id === "autograd") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>⚡ Класс Value — движок автоградиентов</h3>
          <p style={subtle}>
            Каждое число оборачивается в <span style={highlight}>Value</span>. При вычислениях автоматически строится <span style={highlight}>граф вычислений</span>. Метод <span style={highlight}>.backward()</span> пропускает градиенты назад через весь граф по цепному правилу.
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Интерактивный пример</h3>
          <ValueDemo />
        </div>
        <div style={card}>
          <h3 style={heading}>Поддерживаемые операции</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              ["a + b", "∂/∂a = 1, ∂/∂b = 1"],
              ["a × b", "∂/∂a = b, ∂/∂b = a"],
              ["a ** n", "∂/∂a = n·aⁿ⁻¹"],
              ["log(a)", "∂/∂a = 1/a"],
              ["exp(a)", "∂/∂a = exp(a)"],
              ["relu(a)", "∂/∂a = 1 если a>0"],
            ].map(([op, grad], i) => (
              <div key={i} style={{ background: "rgba(0,0,0,0.3)", borderRadius: 8, padding: "8px 10px" }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#ecfdf5", fontWeight: 700 }}>{op}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#f97316", marginTop: 2 }}>{grad}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>backward() — топологическая сортировка</h3>
          <p style={subtle}>
            1. Строим топологический порядок узлов (DFS).<br/>
            2. Устанавливаем grad=1 на финальном узле (loss).<br/>
            3. Идём в обратном порядке, раздавая градиенты:<br/>
            <span style={highlight}>child.grad += local_grad × parent.grad</span>
          </p>
        </div>
      </div>
    );
  }

  if (id === "architecture") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>🏗️ Архитектура GPT (упрощённая GPT-2)</h3>
          <p style={subtle}>
            Модель следует архитектуре <span style={highlight}>GPT-2</span> с упрощениями: RMSNorm вместо LayerNorm, ReLU вместо GeLU, без bias.
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Путь данных через модель</h3>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
            {[
              { label: "Token ID", desc: "Входной токен (0..26)", color: "#f97316" },
              { label: "Token Embed + Pos Embed", desc: "wte[token_id] + wpe[pos_id]", color: "#10b981" },
              { label: "RMSNorm", desc: "Нормализация вектора", color: "#0ea5e9" },
              { label: "Multi-Head Attention", desc: "Q·Kᵀ/√d → softmax → ×V", color: "#8b5cf6" },
              { label: "Residual +", desc: "x = attention_out + x_residual", color: "#6ee7b7" },
              { label: "RMSNorm → MLP", desc: "Linear → ReLU → Linear", color: "#ec4899" },
              { label: "Residual +", desc: "x = mlp_out + x_residual", color: "#6ee7b7" },
              { label: "lm_head → Logits", desc: "Linear(n_embd → vocab_size)", color: "#f97316" },
              { label: "Softmax → Вероятности", desc: "P(следующий токен)", color: "#fbbf24" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}44`,
                  borderRadius: 10,
                  padding: "8px 20px",
                  textAlign: "center",
                  minWidth: 260,
                }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: item.color, fontWeight: 700 }}>{item.label}</div>
                  <div style={{ fontSize: 10, color: "#a7f3d0", marginTop: 2 }}>{item.desc}</div>
                </div>
                {i < 8 && <div style={{ width: 2, height: 12, background: `${item.color}44` }} />}
              </div>
            ))}
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>RMSNorm — нормализация</h3>
          <div style={code}>
            ms = Σ(xᵢ²) / len(x) &nbsp; <span style={{ opacity: 0.5 }}>← среднее квадратов</span><br/>
            scale = (ms + ε)⁻⁰·⁵ &nbsp; <span style={{ opacity: 0.5 }}>← обратный корень</span><br/>
            out = xᵢ × scale &nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← масштабирование</span>
          </div>
          <p style={{ ...subtle, marginTop: 8 }}>
            Проще и быстрее чем LayerNorm — не вычитает среднее, только масштабирует.
          </p>
        </div>
      </div>
    );
  }

  if (id === "attention") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>👁️ Multi-Head Attention</h3>
          <p style={subtle}>
            Механизм внимания — сердце трансформера. Каждый токен «спрашивает» (<span style={highlight}>Q</span>uery) у других токенов, что они «предлагают» (<span style={highlight}>K</span>ey), и забирает их «значения» (<span style={highlight}>V</span>alue) пропорционально релевантности.
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Формула внимания</h3>
          <div style={code}>
            Q = linear(x, W_q) &nbsp;&nbsp;<span style={{ opacity: 0.5 }}>← «Что я ищу?»</span><br/>
            K = linear(x, W_k) &nbsp;&nbsp;<span style={{ opacity: 0.5 }}>← «Что я предлагаю?»</span><br/>
            V = linear(x, W_v) &nbsp;&nbsp;<span style={{ opacity: 0.5 }}>← «Моя информация»</span><br/><br/>
            attn = softmax(Q·Kᵀ / √d) &nbsp;<span style={{ opacity: 0.5 }}>← веса внимания</span><br/>
            out = attn × V &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ opacity: 0.5 }}>← взвешенная сумма V</span>
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>Каузальная маска (наведите мышь)</h3>
          <AttentionDemo />
        </div>
        <div style={card}>
          <h3 style={heading}>4 головы внимания</h3>
          <p style={subtle}>
            Эмбеддинг размером 16 делится на <span style={highlight}>4 головы</span> по 4 элемента. Каждая голова учится замечать разные паттерны (начало слова, гласные, согласные...). Результаты склеиваются и пропускаются через <span style={highlight}>W_o</span>.
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 8 }}>
            {[0, 1, 2, 3].map((h) => (
              <div key={h} style={{
                background: `rgba(${139 - h * 30},${92 + h * 40},${246 - h * 20},0.2)`,
                border: `1px solid rgba(${139 - h * 30},${92 + h * 40},${246 - h * 20},0.4)`,
                borderRadius: 10, padding: "10px 16px", textAlign: "center",
              }}>
                <div style={{ fontSize: 18 }}>🧠</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ecfdf5", fontWeight: 600 }}>Head {h}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#a7f3d0" }}>[{h * 4}..{h * 4 + 3}]</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === "training") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>🔄 Цикл обучения (1000 шагов)</h3>
          <p style={subtle}>
            На каждом шаге: берём одно имя → прогоняем через модель → считаем loss → backward → обновляем параметры.
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Loss — кросс-энтропия</h3>
          <div style={code}>
            loss_t = -log(P(target_token)) <span style={{ opacity: 0.5 }}>← чем выше P, тем ниже loss</span><br/>
            loss = (1/n) × Σ loss_t &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← среднее по всем позициям</span>
          </div>
          <p style={{ ...subtle, marginTop: 8 }}>
            Задача модели — максимизировать вероятность правильного следующего токена на каждой позиции.
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Кривая обучения (анимация)</h3>
          <TrainingCurve />
        </div>
        <div style={card}>
          <h3 style={heading}>Оптимизатор Adam</h3>
          <div style={code}>
            m = β₁·m + (1-β₁)·grad &nbsp;&nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← импульс (momentum)</span><br/>
            v = β₂·v + (1-β₂)·grad² &nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← адаптивный LR</span><br/>
            m̂ = m / (1-β₁ᵗ) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← коррекция смещения</span><br/>
            v̂ = v / (1-β₂ᵗ)<br/>
            θ -= lr × m̂ / (√v̂ + ε) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span style={{ opacity: 0.5 }}>← обновление весов</span>
          </div>
          <p style={{ ...subtle, marginTop: 8 }}>
            LR линейно убывает от <span style={highlight}>0.01</span> до 0 за 1000 шагов. β₁=0.85, β₂=0.99.
          </p>
        </div>
      </div>
    );
  }

  if (id === "inference") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <div style={card}>
          <h3 style={heading}>✨ Генерация — инференс</h3>
          <p style={subtle}>
            После обучения модель генерирует новые имена. Начинаем с <span style={highlight}>[BOS]</span>, на каждом шаге выбираем следующий токен из распределения вероятностей, пока не встретим BOS снова.
          </p>
        </div>
        <div style={card}>
          <h3 style={heading}>Алгоритм генерации</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              "1. token = [BOS]",
              "2. logits = gpt(token, pos)",
              "3. logits /= temperature",
              "4. probs = softmax(logits)",
              "5. token = random.choices(probs)",
              "6. Если token == [BOS] → СТОП",
              "7. Иначе → добавить к имени, goto 2",
            ].map((step, i) => (
              <div key={i} style={{
                background: i === 2 ? "rgba(249,115,22,0.12)" : "rgba(16,185,129,0.06)",
                borderRadius: 8, padding: "6px 12px",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#a7f3d0",
                border: i === 2 ? "1px solid rgba(249,115,22,0.2)" : "none",
              }}>
                {step}
              </div>
            ))}
          </div>
        </div>
        <div style={card}>
          <h3 style={heading}>🌡️ Температура — «творчество» модели</h3>
          <TemperatureDemo />
        </div>
        <div style={card}>
          <h3 style={heading}>Примеры сгенерированных имён</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
            {["Karla", "Jenni", "Maelyn", "Bron", "Aariv", "Dalena", "Jeston", "Kymia"].map((name, i) => (
              <div key={i} style={{
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(110,231,183,0.2)",
                borderRadius: 20, padding: "6px 14px",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                color: "#ecfdf5", fontWeight: 600,
              }}>
                {name}
              </div>
            ))}
          </div>
          <p style={{ ...subtle, textAlign: "center", marginTop: 8, fontStyle: "italic" }}>
            Модель выучила структуру английских имён и генерирует правдоподобные новые!
          </p>
        </div>
      </div>
    );
  }

  return null;
}

// ─── Main App ───
export default function MicroGPTInfographic() {
  const [activeSection, setActiveSection] = useState("overview");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #022c22 0%, #0a0a0a 40%, #0f1f1a 100%)",
      fontFamily: "'Space Mono', 'JetBrains Mono', monospace",
      color: "#ecfdf5",
      position: "relative",
      overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      <Particles />

      {/* Header */}
      <div style={{
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        padding: "40px 20px 20px",
        opacity: loaded ? 1 : 0,
        transform: loaded ? "translateY(0)" : "translateY(-20px)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#6ee7b7", textTransform: "uppercase", marginBottom: 8 }}>
          Андрей Карпатый
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 700,
          margin: 0,
          background: "linear-gradient(135deg, #ecfdf5, #6ee7b7, #10b981)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1.2,
        }}>
          microGPT
        </h1>
        <p style={{ color: "#6ee7b7", fontSize: 14, marginTop: 8, opacity: 0.8 }}>
          Интерактивный разбор GPT за ~200 строк чистого Python
        </p>
      </div>

      {/* Navigation */}
      <div style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        display: "flex",
        justifyContent: "center",
        gap: 4,
        padding: "12px 8px",
        background: "rgba(2,44,34,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(110,231,183,0.1)",
        overflowX: "auto",
        flexWrap: "wrap",
      }}>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            style={{
              background: activeSection === s.id ? "rgba(16,185,129,0.2)" : "transparent",
              border: activeSection === s.id ? "1px solid rgba(16,185,129,0.4)" : "1px solid transparent",
              borderRadius: 10,
              padding: "8px 12px",
              cursor: "pointer",
              color: activeSection === s.id ? "#ecfdf5" : "#6ee7b7",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: activeSection === s.id ? 700 : 400,
              transition: "all 0.25s",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              minWidth: 70,
            }}
          >
            <span style={{ fontSize: 18 }}>{s.icon}</span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 1,
        maxWidth: 680,
        margin: "0 auto",
        padding: "24px 16px 60px",
        opacity: loaded ? 1 : 0,
        transition: "opacity 0.5s",
      }}>
        <SectionContent id={activeSection} />
      </div>

      {/* Footer */}
      <div style={{
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        padding: "20px",
        borderTop: "1px solid rgba(110,231,183,0.08)",
        color: "#6ee7b7",
        fontSize: 11,
        opacity: 0.5,
      }}>
        Исходный код: <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>@karpathy/microgpt.py</span> · Визуализация создана Claude
      </div>
    </div>
  );
}
