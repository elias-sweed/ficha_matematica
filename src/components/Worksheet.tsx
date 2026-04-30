import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── TIPOS ────────────────────────────────────────────────────────────────────
type Stage = "intro" | "q1" | "q2" | "q3" | "q4" | "operations" | "answer" | "create" | "celebrate";

// ─── DATOS DEL PROBLEMA ───────────────────────────────────────────────────────
const PROBLEM = {
  text: "Los estudiantes recolectaron 34 frascos de café para una manualidad por el Día de la Madre. Luego trajeron 22 más. Por la tarde, 13 estaban rotos, así que los retiramos.",
  question: "¿Cuántos frascos nos quedaron al final?",
  initialJars: 34,
  addedJars: 22,
  brokenJars: 13,
  answer: 43,
};

// ─── EMOJIS / ÍCONOS ──────────────────────────────────────────────────────────
const JAR = "🫙";
const BROKEN = "💥";

// ─── COLORES ──────────────────────────────────────────────────────────────────
const COLORS = {
  sun: "#FFD700",
  sky: "#87CEEB",
  grass: "#4CAF50",
  pink: "#FF6B9D",
  purple: "#9B59B6",
  orange: "#FF8C42",
  teal: "#20B2AA",
  red: "#E74C3C",
  gold: "#F1C40F",
};

// ─── CONFETI ──────────────────────────────────────────────────────────────────
const ConfettiPiece = ({ delay }: { delay: number }) => {
  const colors = [COLORS.pink, COLORS.gold, COLORS.teal, COLORS.orange, COLORS.purple];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const left = Math.random() * 100;
  const size = 8 + Math.random() * 10;
  return (
    <motion.div
      className="absolute rounded-sm"
      style={{ left: `${left}%`, top: "-20px", width: size, height: size, backgroundColor: color }}
      animate={{ y: ["0vh", "110vh"], rotate: [0, 720], opacity: [1, 0.8, 0] }}
      transition={{ duration: 2 + Math.random() * 2, delay, ease: "easeIn", repeat: Infinity }}
    />
  );
};

// ─── BARRA DE PROGRESO ────────────────────────────────────────────────────────
const STAGES_ORDER: Stage[] = ["intro", "q1", "q2", "q3", "q4", "operations", "answer", "celebrate"];
const ProgressBar = ({ stage }: { stage: Stage }) => {
  const idx = STAGES_ORDER.indexOf(stage);
  const total = STAGES_ORDER.length - 1;
  const pct = Math.min(100, Math.round((idx / total) * 100));
  return (
    <div className="w-full bg-white/20 rounded-full h-3 mb-4 overflow-hidden">
      <motion.div
        className="h-3 rounded-full"
        style={{ background: "linear-gradient(90deg, #FFD700, #FF6B9D)" }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};

// ─── BOTÓN GENÉRICO ───────────────────────────────────────────────────────────
const Btn = ({
  children, onClick, color = COLORS.pink, disabled = false, big = false
}: {
  children: React.ReactNode; onClick: () => void; color?: string; disabled?: boolean; big?: boolean;
}) => (
  <motion.button
    onClick={onClick}
    disabled={disabled}
    whileHover={!disabled ? { scale: 1.08 } : {}}
    whileTap={!disabled ? { scale: 0.93 } : {}}
    className={`rounded-2xl font-extrabold shadow-lg select-none cursor-pointer transition-opacity ${big ? "px-8 py-4 text-xl" : "px-6 py-3 text-base"}`}
    style={{
      background: disabled ? "#ccc" : color,
      color: "#fff",
      border: `3px solid ${disabled ? "#aaa" : "rgba(255,255,255,0.4)"}`,
      opacity: disabled ? 0.5 : 1,
    }}
  >
    {children}
  </motion.button>
);

// ─── TARJETA DE OPCIÓN ────────────────────────────────────────────────────────
const OptionCard = ({
  value, label, selected, correct, revealed, onClick
}: {
  value: number; label: string; selected: boolean; correct: boolean; revealed: boolean; onClick: () => void;
}) => {
  const bg = revealed
    ? correct ? "#2ECC71" : selected ? COLORS.red : "#444"
    : selected ? COLORS.pink : "#1e293b";
  const border = revealed
    ? correct ? "#27AE60" : selected ? "#C0392B" : "#555"
    : selected ? "#ff8ac0" : "#475569";
  return (
    <motion.button
      onClick={onClick}
      whileHover={!revealed ? { scale: 1.06 } : {}}
      whileTap={!revealed ? { scale: 0.95 } : {}}
      animate={{ scale: revealed && correct ? [1, 1.15, 1] : 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl p-4 flex flex-col items-center gap-1 cursor-pointer shadow-lg select-none"
      style={{ background: bg, border: `3px solid ${border}`, minWidth: 90 }}
    >
      <span className="text-3xl">{JAR.repeat(Math.min(value, 5))}{value > 5 ? `…+${value - 5}` : ""}</span>
      <span className="text-white font-bold text-lg">{value}</span>
      <span className="text-white/70 text-sm">{label}</span>
    </motion.button>
  );
};

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function Worksheet() {
  const [stage, setStage] = useState<Stage>("intro");
  const [stars, setStars] = useState(0);
  const [q1Answer, setQ1Answer] = useState<number | null>(null);
  const [q1Revealed, setQ1Revealed] = useState(false);
  const [q2Answer, setQ2Answer] = useState<number | null>(null);
  const [q2Revealed, setQ2Revealed] = useState(false);
  const [q3Answer, setQ3Answer] = useState<number | null>(null);
  const [q3Revealed, setQ3Revealed] = useState(false);
  const [q4Answer, setQ4Answer] = useState<string | null>(null);
  const [q4Revealed, setQ4Revealed] = useState(false);
  const [op1, setOp1] = useState<string | null>(null); // suma o resta
  const [op2, setOp2] = useState<string | null>(null);
  const [finalAnswer, setFinalAnswer] = useState<number | null>(null);
  const [finalRevealed, setFinalRevealed] = useState(false);
  const [createStep, setCreateStep] = useState(0);
  const [createOp, setCreateOp] = useState<string | null>(null);

  const addStar = () => setStars((s) => s + 1);

  const go = (s: Stage) => setStage(s);

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (stage === "intro") {
    return (
      <Card>
        <ProgressBar stage={stage} />
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200 }}>
          <div className="text-6xl text-center mb-4">🫙☕🌸</div>
          <h1 className="text-2xl font-extrabold text-center text-white mb-2">
            ¡Explicamos y Creamos Problemas!
          </h1>
          <p className="text-white/80 text-center mb-2 text-sm">2° de Primaria · I.E. Juan Jiménez Pimentel</p>
          <div className="bg-white/10 rounded-2xl p-4 mb-6 text-white/90 text-sm leading-relaxed">
            {PROBLEM.text}
            <br /><br />
            <span className="font-bold text-yellow-300">🔍 {PROBLEM.question}</span>
          </div>
          <div className="flex justify-center">
            <Btn onClick={() => go("q1")} color={COLORS.orange} big>
              ¡Empezar! 🚀
            </Btn>
          </div>
        </motion.div>
      </Card>
    );
  }

  // ── Q1 ─────────────────────────────────────────────────────────────────────
  if (stage === "q1") {
    return (
      <Card>
        <ProgressBar stage={stage} />
        <Stars count={stars} />
        <QLabel num={1} text="¿De qué trata el problema?" />
        <div className="grid grid-cols-1 gap-3 mb-6">
          {[
            { id: "jars", label: "Trata sobre frascos de café y una manualidad 🫙", correct: true },
            { id: "food", label: "Trata sobre una receta de cocina 🍳", correct: false },
            { id: "animals", label: "Trata sobre animales del campo 🐄", correct: false },
          ].map((opt) => {
            const sel = q1Answer === opt.id as any;
            const bg = q1Revealed ? (opt.correct ? "#2ECC71" : sel ? COLORS.red : "#1e293b") : sel ? COLORS.pink : "#1e293b";
            return (
              <motion.button
                key={opt.id}
                disabled={q1Revealed}
                onClick={() => setQ1Answer(opt.id as any)}
                whileHover={!q1Revealed ? { scale: 1.03 } : {}}
                whileTap={!q1Revealed ? { scale: 0.97 } : {}}
                className="rounded-2xl p-4 text-left text-white font-semibold shadow-lg cursor-pointer"
                style={{ background: bg, border: `3px solid ${sel ? "#ff8ac0" : "#475569"}` }}
              >
                {opt.label}
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence>
          {q1Answer && !q1Revealed && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-2">
              <Btn onClick={() => { setQ1Revealed(true); addStar(); }} color={COLORS.teal}>
                ✅ Comprobar
              </Btn>
            </motion.div>
          )}
          {q1Revealed && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center mb-4">
              <p className="text-2xl font-extrabold text-yellow-300">¡Muy bien! ⭐</p>
              <p className="text-white/70 text-sm">Ganaste una estrella</p>
              <div className="flex justify-center mt-4">
                <Btn onClick={() => go("q2")} color={COLORS.orange}>Siguiente →</Btn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  }

  // ── Q2 ─────────────────────────────────────────────────────────────────────
  if (stage === "q2") {
    const opts = [22, 34, 13];
    return (
      <Card>
        <ProgressBar stage={stage} />
        <Stars count={stars} />
        <QLabel num={2} text="¿Cuántos frascos había al inicio?" />
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {opts.map((v) => (
            <OptionCard
              key={v} value={v} label="frascos" selected={q2Answer === v}
              correct={v === 34} revealed={q2Revealed}
              onClick={() => !q2Revealed && setQ2Answer(v)}
            />
          ))}
        </div>
        <AnimatePresence>
          {q2Answer !== null && !q2Revealed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-2">
              <Btn onClick={() => { setQ2Revealed(true); if (q2Answer === 34) addStar(); }} color={COLORS.teal}>
                ✅ Comprobar
              </Btn>
            </motion.div>
          )}
          {q2Revealed && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              {q2Answer === 34 ? (
                <p className="text-2xl font-extrabold text-yellow-300">¡Correcto! 34 frascos 🫙⭐</p>
              ) : (
                <p className="text-lg font-bold text-red-300">Eran 34 frascos al inicio 🫙</p>
              )}
              <div className="flex justify-center mt-4">
                <Btn onClick={() => go("q3")} color={COLORS.orange}>Siguiente →</Btn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  }

  // ── Q3 ─────────────────────────────────────────────────────────────────────
  if (stage === "q3") {
    const opts = [13, 34, 22];
    return (
      <Card>
        <ProgressBar stage={stage} />
        <Stars count={stars} />
        <QLabel num={3} text="¿Cuántos frascos trajeron después?" />
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {opts.map((v) => (
            <OptionCard
              key={v} value={v} label="frascos" selected={q3Answer === v}
              correct={v === 22} revealed={q3Revealed}
              onClick={() => !q3Revealed && setQ3Answer(v)}
            />
          ))}
        </div>
        <AnimatePresence>
          {q3Answer !== null && !q3Revealed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-2">
              <Btn onClick={() => { setQ3Revealed(true); if (q3Answer === 22) addStar(); }} color={COLORS.teal}>
                ✅ Comprobar
              </Btn>
            </motion.div>
          )}
          {q3Revealed && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              {q3Answer === 22 ? (
                <p className="text-2xl font-extrabold text-yellow-300">¡Exacto! 22 frascos más 🫙⭐</p>
              ) : (
                <p className="text-lg font-bold text-red-300">Trajeron 22 frascos más 🫙</p>
              )}
              <div className="flex justify-center mt-4">
                <Btn onClick={() => go("q4")} color={COLORS.orange}>Siguiente →</Btn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  }

  // ── Q4 ─────────────────────────────────────────────────────────────────────
  if (stage === "q4") {
    const opts = [
      { id: "broke", label: "Estaban rotos y los retiramos 💥", correct: true },
      { id: "sold", label: "Los vendimos en el mercado 🛒", correct: false },
      { id: "gave", label: "Se los dimos a la directora 🎁", correct: false },
    ];
    return (
      <Card>
        <ProgressBar stage={stage} />
        <Stars count={stars} />
        <QLabel num={4} text={`¿Qué pasó con los 13 frascos? ${BROKEN}`} />
        <div className="grid grid-cols-1 gap-3 mb-6">
          {opts.map((opt) => {
            const sel = q4Answer === opt.id;
            const bg = q4Revealed ? (opt.correct ? "#2ECC71" : sel ? COLORS.red : "#1e293b") : sel ? COLORS.pink : "#1e293b";
            return (
              <motion.button
                key={opt.id} disabled={q4Revealed}
                onClick={() => setQ4Answer(opt.id)}
                whileHover={!q4Revealed ? { scale: 1.03 } : {}}
                whileTap={!q4Revealed ? { scale: 0.97 } : {}}
                className="rounded-2xl p-4 text-left text-white font-semibold shadow-lg cursor-pointer"
                style={{ background: bg, border: `3px solid ${sel ? "#ff8ac0" : "#475569"}` }}
              >
                {opt.label}
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence>
          {q4Answer && !q4Revealed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-2">
              <Btn onClick={() => { setQ4Revealed(true); if (q4Answer === "broke") addStar(); }} color={COLORS.teal}>
                ✅ Comprobar
              </Btn>
            </motion.div>
          )}
          {q4Revealed && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              {q4Answer === "broke" ? (
                <p className="text-2xl font-extrabold text-yellow-300">¡Muy bien! 💥⭐</p>
              ) : (
                <p className="text-lg font-bold text-red-300">Estaban rotos y los retiramos 💥</p>
              )}
              <div className="flex justify-center mt-4">
                <Btn onClick={() => go("operations")} color={COLORS.orange}>¡A resolver! 🧮</Btn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  }

  // ── OPERATIONS ─────────────────────────────────────────────────────────────
  if (stage === "operations") {
    const op1Correct = op1 === "+";
    const op2Correct = op2 === "-";
    const bothSelected = op1 !== null && op2 !== null;
    const bothCorrect = op1Correct && op2Correct;
    return (
      <Card>
        <ProgressBar stage={stage} />
        <Stars count={stars} />
        <h2 className="text-white font-extrabold text-xl mb-1 text-center">¿Suma o Resta?</h2>
        <p className="text-white/70 text-sm text-center mb-6">Elige la operación para cada etapa 👇</p>

        {/* ETAPA 1 */}
        <div className="bg-white/10 rounded-2xl p-4 mb-4">
          <p className="text-white font-bold mb-3 text-center">
            🫙 Etapa 1: Teníamos 34, luego trajeron 22…
          </p>
          <div className="flex gap-4 justify-center">
            {["+", "-"].map((op) => (
              <motion.button
                key={op}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setOp1(op)}
                className="w-16 h-16 rounded-2xl text-3xl font-extrabold shadow-lg cursor-pointer"
                style={{
                  background: op1 === op ? (op === "+" ? "#2ECC71" : COLORS.red) : "#1e293b",
                  border: `3px solid ${op1 === op ? "white" : "#475569"}`,
                  color: "white",
                }}
              >
                {op}
              </motion.button>
            ))}
          </div>
        </div>

        {/* ETAPA 2 */}
        <div className="bg-white/10 rounded-2xl p-4 mb-6">
          <p className="text-white font-bold mb-3 text-center">
            💥 Etapa 2: De ese total, sacamos 13 rotos…
          </p>
          <div className="flex gap-4 justify-center">
            {["+", "-"].map((op) => (
              <motion.button
                key={op}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setOp2(op)}
                className="w-16 h-16 rounded-2xl text-3xl font-extrabold shadow-lg cursor-pointer"
                style={{
                  background: op2 === op ? (op === "-" ? "#2ECC71" : COLORS.red) : "#1e293b",
                  border: `3px solid ${op2 === op ? "white" : "#475569"}`,
                  color: "white",
                }}
              >
                {op}
              </motion.button>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {bothSelected && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              {bothCorrect ? (
                <>
                  <p className="text-2xl font-extrabold text-yellow-300 mb-2">¡Perfecto! 🧮⭐⭐</p>
                  <p className="text-white/80 mb-4">34 <span className="text-green-300 font-bold">+</span> 22 = 56 → 56 <span className="text-red-300 font-bold">−</span> 13 = ?</p>
                  <Btn onClick={() => { addStar(); addStar(); go("answer"); }} color={COLORS.orange}>
                    ¡A buscar la respuesta! 🎯
                  </Btn>
                </>
              ) : (
                <p className="text-lg font-bold text-red-300 mb-2">
                  {!op1Correct ? "Etapa 1: ¡Trajeron más frascos, hay que sumar! ➕" : ""}
                  {!op2Correct ? " Etapa 2: ¡Quitaron los rotos, hay que restar! ➖" : ""}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  }

  // ── ANSWER ─────────────────────────────────────────────────────────────────
  if (stage === "answer") {
    const options = [38, 43, 56, 47];
    return (
      <Card>
        <ProgressBar stage={stage} />
        <Stars count={stars} />
        <QLabel num={5} text="¿Cuántos frascos quedaron al final?" />
        <div className="bg-white/10 rounded-2xl p-4 mb-4 text-center text-white">
          <p className="text-lg font-bold">34 + 22 = 56</p>
          <p className="text-lg font-bold">56 − 13 = <span className="text-yellow-300 text-2xl">?</span></p>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {options.map((v) => (
            <motion.button
              key={v}
              disabled={finalRevealed}
              onClick={() => setFinalAnswer(v)}
              whileHover={!finalRevealed ? { scale: 1.07 } : {}}
              whileTap={!finalRevealed ? { scale: 0.93 } : {}}
              animate={finalRevealed && v === PROBLEM.answer ? { scale: [1, 1.2, 1] } : {}}
              className="rounded-2xl p-5 font-extrabold text-3xl text-white shadow-lg cursor-pointer"
              style={{
                background: finalRevealed
                  ? v === PROBLEM.answer ? "#2ECC71" : finalAnswer === v ? COLORS.red : "#1e293b"
                  : finalAnswer === v ? COLORS.pink : "#1e293b",
                border: `3px solid ${finalAnswer === v ? "white" : "#475569"}`,
              }}
            >
              {v} {JAR}
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {finalAnswer !== null && !finalRevealed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-2">
              <Btn onClick={() => { setFinalRevealed(true); if (finalAnswer === PROBLEM.answer) { addStar(); addStar(); } }} color={COLORS.teal} big>
                ✅ ¡Comprobar!
              </Btn>
            </motion.div>
          )}
          {finalRevealed && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              {finalAnswer === PROBLEM.answer ? (
                <>
                  <p className="text-3xl font-extrabold text-yellow-300 mb-1">¡EXCELENTE! 🎉⭐⭐</p>
                  <p className="text-white mb-4">Nos quedaron <span className="font-bold text-yellow-300">43 frascos</span> de café.</p>
                  <Btn onClick={() => go("create")} color={COLORS.purple} big>Crear mi propio problema ✏️</Btn>
                </>
              ) : (
                <>
                  <p className="text-lg font-bold text-red-300 mb-2">La respuesta es 43 frascos 🫙</p>
                  <p className="text-white/70 text-sm mb-4">34 + 22 = 56, luego 56 − 13 = 43</p>
                  <Btn onClick={() => go("create")} color={COLORS.purple}>Crear mi propio problema ✏️</Btn>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  }

  // ── CREATE ─────────────────────────────────────────────────────────────────
  if (stage === "create") {
    const themes = [
      { id: "flowers", label: "🌸 Flores para mamá", etapa1: "Tenías 25 flores y compraste 15 más.", etapa2: "Regalaste 8 flores a tu mamá.", answer: 32 },
      { id: "candies", label: "🍬 Dulces del recreo", etapa1: "Tenías 20 caramelos y te dieron 10 más.", etapa2: "Compartiste 14 con tus amigos.", answer: 16 },
      { id: "books", label: "📚 Libros de la biblioteca", etapa1: "Habían 40 libros y llegaron 20 más.", etapa2: "Prestaron 25 libros a los niños.", answer: 35 },
    ];
    const chosen = themes.find((t) => t.id === createOp);

    if (createStep === 0) {
      return (
        <Card>
          <ProgressBar stage={stage} />
          <Stars count={stars} />
          <h2 className="text-white font-extrabold text-xl mb-2 text-center">🌟 ¡Crea tu propio problema!</h2>
          <p className="text-white/70 text-sm text-center mb-6">Elige un tema para crear un problema de dos etapas 👇</p>
          <div className="grid grid-cols-1 gap-4 mb-4">
            {themes.map((t) => (
              <motion.button
                key={t.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => { setCreateOp(t.id); setCreateStep(1); }}
                className="rounded-2xl p-4 text-white font-bold text-left shadow-lg cursor-pointer"
                style={{ background: "#1e293b", border: `3px solid #475569` }}
              >
                {t.label}
              </motion.button>
            ))}
          </div>
        </Card>
      );
    }

    if (createStep === 1 && chosen) {
      return (
        <Card>
          <ProgressBar stage={stage} />
          <Stars count={stars} />
          <h2 className="text-white font-extrabold text-xl mb-2 text-center">{chosen.label}</h2>
          <div className="bg-white/10 rounded-2xl p-4 mb-4 text-white">
            <p className="font-bold text-green-300 mb-1">Etapa 1 (suma): ➕</p>
            <p>{chosen.etapa1}</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 mb-6 text-white">
            <p className="font-bold text-red-300 mb-1">Etapa 2 (resta): ➖</p>
            <p>{chosen.etapa2}</p>
          </div>
          <p className="text-yellow-300 font-bold text-center text-lg mb-4">¿Cuántos quedan al final?</p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {[chosen.answer - 5, chosen.answer, chosen.answer + 8, chosen.answer - 10].sort(() => Math.random() - 0.5).map((v) => (
              <motion.button
                key={v}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.93 }}
                onClick={() => {
                  if (v === chosen.answer) { addStar(); addStar(); }
                  setCreateStep(2);
                }}
                className="rounded-2xl p-4 font-extrabold text-2xl text-white shadow-lg cursor-pointer"
                style={{ background: "#1e293b", border: "3px solid #475569" }}
              >
                {v}
              </motion.button>
            ))}
          </div>
        </Card>
      );
    }

    if (createStep === 2) {
      return (
        <Card>
          <ProgressBar stage={stage} />
          <Stars count={stars} />
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-4">
            <p className="text-5xl mb-4">🏆</p>
            <p className="text-3xl font-extrabold text-yellow-300 mb-2">¡Lo lograste!</p>
            <p className="text-white/80 mb-6">Creaste y resolviste tu propio problema de dos etapas.</p>
            <Btn onClick={() => go("celebrate")} color={COLORS.pink} big>
              Ver mis estrellas ⭐
            </Btn>
          </motion.div>
        </Card>
      );
    }
  }

  // ── CELEBRATE ──────────────────────────────────────────────────────────────
  if (stage === "celebrate") {
    return (
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <ConfettiPiece key={i} delay={i * 0.1} />
          ))}
        </div>
        <Card>
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="text-center py-4"
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.6, repeat: 3 }}
              className="text-6xl mb-4"
            >
              🏅
            </motion.div>
            <h2 className="text-3xl font-extrabold text-yellow-300 mb-2">¡Felicitaciones!</h2>
            <p className="text-white/80 mb-4">Terminaste la actividad con:</p>
            <div className="flex justify-center gap-1 flex-wrap mb-6">
              {Array.from({ length: stars }).map((_, i) => (
                <motion.span
                  key={i} className="text-3xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  ⭐
                </motion.span>
              ))}
            </div>
            <p className="text-white font-bold text-xl mb-6">{stars} estrellas de 10</p>
            <p className="text-white/60 text-sm mb-6">I.E. Juan Jiménez Pimentel · 2° "A" · Prof. Anita Cabrera</p>
            <Btn onClick={() => { setStage("intro"); setStars(0); setQ1Answer(null); setQ1Revealed(false); setQ2Answer(null); setQ2Revealed(false); setQ3Answer(null); setQ3Revealed(false); setQ4Answer(null); setQ4Revealed(false); setOp1(null); setOp2(null); setFinalAnswer(null); setFinalRevealed(false); setCreateStep(0); setCreateOp(null); }} color={COLORS.orange}>
              🔄 Intentar de nuevo
            </Btn>
          </motion.div>
        </Card>
      </div>
    );
  }

  return null;
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const Card = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="max-w-lg mx-auto rounded-3xl p-6 shadow-2xl"
    style={{
      background: "rgba(15, 23, 42, 0.7)",
      backdropFilter: "blur(16px)",
      border: "2px solid rgba(255,107,157,0.3)",
    }}
  >
    {children}
  </motion.div>
);

const Stars = ({ count }: { count: number }) => (
  <div className="flex justify-end gap-1 mb-4">
    {Array.from({ length: count }).map((_, i) => (
      <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-lg">⭐</motion.span>
    ))}
    <span className="text-white/40 text-sm ml-1 self-center">{count}/10</span>
  </div>
);

const QLabel = ({ num, text }: { num: number; text: string }) => (
  <div className="mb-5">
    <span
      className="inline-block rounded-full text-white font-extrabold text-sm px-3 py-1 mr-2"
      style={{ background: COLORS.pink }}
    >
      {num}
    </span>
    <span className="text-white font-bold text-lg">{text}</span>
  </div>
);