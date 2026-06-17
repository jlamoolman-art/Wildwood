import React, { useState, useEffect, useMemo } from "react";

// ---------- theme (CSS variables so dark mode is one toggle) ----------
const C = {
  bg: "var(--bg)", card: "var(--card)", ink: "var(--ink)", sub: "var(--sub)",
  line: "var(--line)", sand: "var(--sand)", clay: "var(--clay)", water: "var(--water)",
};
const THEMES = {
  light: { "--bg": "#FAF8F3", "--card": "#FFFFFF", "--ink": "#1C1A17", "--sub": "#8F8678", "--line": "#E6DFD2", "--sand": "#F1ECE1", "--clay": "#A97E5C", "--water": "#9FB4B7" },
  dark:  { "--bg": "#191713", "--card": "#221F1A", "--ink": "#EFEAE0", "--sub": "#9A917F", "--line": "#383228", "--sand": "#2C2823", "--clay": "#C2926B", "--water": "#8FA8AB" },
};
const LOGO = "data:image/png;base64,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";

const quotes = [
  "Raw power, resilient strength.",
  "The forest doesn't rush, and still everything grows.",
  "Strong is built quietly — rep by rep.",
  "Roots first. Then branches.",
  "Show up wild. Leave stronger.",
  "Discipline is self-respect in motion.",
  "Your only rival is yesterday's you.",
  "Heavy hands, light heart.",
  "Water the body, feed the strength.",
  "Wild things don't skip leg day.",
];

// ---------- dumbbell-only home exercise database ----------
const DB = [
  { n: "Dumbbell Floor Press", g: "Chest", tip: "Lie on the floor, press dumbbells up; elbows touch down each rep." },
  { n: "Dumbbell Bench/Cushion Press", g: "Chest", tip: "Use a bench or firm cushion stack for fuller range than the floor." },
  { n: "Dumbbell Flye (floor)", g: "Chest", tip: "Slight elbow bend, open arms wide, squeeze back together." },
  { n: "Squeeze Press", g: "Chest", tip: "Press dumbbells together hard through the whole press." },
  { n: "Push-up on Dumbbells", g: "Chest", tip: "Handles allow deeper range and neutral wrists." },
  { n: "One-arm Dumbbell Row", g: "Back", tip: "Support free hand on a chair; pull to hip, not chest." },
  { n: "Bent-over Two-arm Row", g: "Back", tip: "Hinge to ~45°, flat back, row both dumbbells to ribs." },
  { n: "Renegade Row", g: "Back", tip: "Plank on dumbbells, row one side without rotating hips." },
  { n: "Dumbbell Pullover", g: "Back", tip: "Lying down, lower one dumbbell behind your head, arms near-straight." },
  { n: "Chest-supported Row (incline)", g: "Back", tip: "Lie face-down on an incline to spare the lower back." },
  { n: "Dumbbell Shrug", g: "Back", tip: "Heavy, straight up-and-down, pause at the top." },
  { n: "Shoulder Press", g: "Shoulders", tip: "Press overhead without flaring ribs; brace abs." },
  { n: "Arnold Press", g: "Shoulders", tip: "Rotate palms from facing you to forward as you press." },
  { n: "Lateral Raise", g: "Shoulders", tip: "Lead with elbows, stop at shoulder height, no swinging." },
  { n: "Front Raise", g: "Shoulders", tip: "Alternate arms, thumbs slightly up, controlled lower." },
  { n: "Rear Delt Flye", g: "Shoulders", tip: "Hinge over, raise out to the side, pinkies up." },
  { n: "Upright Row", g: "Shoulders", tip: "Pull to chest height, elbows lead, dumbbells close." },
  { n: "Biceps Curl", g: "Arms", tip: "Elbows pinned to sides; lower slowly." },
  { n: "Hammer Curl", g: "Arms", tip: "Neutral grip hits brachialis and forearms." },
  { n: "Concentration Curl", g: "Arms", tip: "Seated, elbow braced on inner thigh, strict form." },
  { n: "Zottman Curl", g: "Arms", tip: "Curl palms-up, rotate, lower palms-down." },
  { n: "Overhead Triceps Extension", g: "Arms", tip: "One dumbbell, both hands, lower behind head, elbows in." },
  { n: "Lying Triceps Extension", g: "Arms", tip: "On floor, lower dumbbells beside your ears." },
  { n: "Triceps Kickback", g: "Arms", tip: "Hinge over, upper arm parallel to floor, extend fully." },
  { n: "Goblet Squat", g: "Legs", tip: "Hold one dumbbell at chest; sit deep between your heels." },
  { n: "Romanian Deadlift", g: "Legs", tip: "Hinge at hips, dumbbells slide down thighs, feel hamstrings." },
  { n: "Reverse Lunge", g: "Legs", tip: "Step back, knee hovers above floor; kind to knees." },
  { n: "Walking Lunge", g: "Legs", tip: "Continuous alternating lunges, dumbbells at sides." },
  { n: "Bulgarian Split Squat", g: "Legs", tip: "Rear foot on a chair; the king of single-leg work." },
  { n: "Dumbbell Step-up", g: "Legs", tip: "Step onto a sturdy box, drive through the top heel." },
  { n: "Sumo Squat", g: "Legs", tip: "Wide stance, dumbbell between legs, toes out." },
  { n: "Calf Raise", g: "Legs", tip: "Raise onto toes, pause 2s at the top; use a step for range." },
  { n: "Glute Bridge (weighted)", g: "Legs", tip: "Dumbbell across hips, squeeze glutes hard at the top." },
  { n: "Single-leg RDL", g: "Legs", tip: "Balance challenge; hips square, soft knee." },
  { n: "Suitcase Squat", g: "Legs", tip: "Hold one dumbbell at your side like a suitcase; forces anti-lateral-flexion bracing." },
  { n: "Cossack Squat", g: "Legs", tip: "Wide stance, shift weight to one leg and squat deep; other leg stays straight. Use bodyweight or light dumbbell." },
  { n: "Box Jumps", g: "Legs", tip: "Explosive jump onto a sturdy box or step; land softly with bent knees. Step down — don't jump down." },
  { n: "Single-leg Glute Bridge", g: "Legs", tip: "One foot flat, other leg raised; drive hips up through the grounded heel. Squeeze hard at the top." },
  { n: "Seated Calf Raise", g: "Legs", tip: "Seated with a dumbbell on the knee, raise heel as high as possible; targets soleus." },
  { n: "Side Bend", g: "Core", tip: "One dumbbell only; obliques pull you back up." },
  { n: "Plank Pull-through", g: "Core", tip: "Drag dumbbell under you side to side without rocking." },
  { n: "Standing Woodchop", g: "Core", tip: "Diagonal chop from hip to opposite shoulder." },
  { n: "Dead Bug", g: "Core", tip: "Lower opposite arm and leg toward the floor while keeping the lower back pressed down." },
  { n: "Bird-Dog", g: "Core", tip: "On all fours, extend opposite arm and leg; slow, no hip rotation." },
  { n: "Heel Slides", g: "Core", tip: "On your back, brace the core and slide one heel away and back without the lower back arching." },
  { n: "Toe Taps", g: "Core", tip: "Knees at 90°, lower one toe to the floor at a time without the back arching." },
  { n: "Wide-leg Toe Taps", g: "Core", tip: "Legs wider than hip-width at 90°; alternate lowering each toe, demands more oblique stability." },
  { n: "Core Leg Extensions", g: "Core", tip: "Lying, knees at 90°; extend one leg out straight hovering above the floor, keeping the back flat." },
  { n: "Thread the Needle", g: "Core", tip: "From all fours, slide one arm under the other, rotating through the upper back; alternate sides." },
  { n: "Leg Circles (foam roller)", g: "Core", tip: "On your back with a foam roller under the sacrum; draw slow circles with both legs extended." },
  { n: "Leg Scissors (foam roller)", g: "Core", tip: "Roller under sacrum, legs extended; alternate scissoring up and down with control." },
  { n: "Leg Bicycle (foam roller)", g: "Core", tip: "Roller under sacrum; slow bicycle pedal motion — exhale as the knee comes in." },
  { n: "Reverse Plank Marches", g: "Core", tip: "Reverse tabletop position, alternately lift each foot while keeping hips high." },
  { n: "TVA Breathing", g: "Core", tip: "Exhale fully and draw the navel to the spine; hold 5–10s. This is the foundation of core stability. Log holds as reps." },
  { n: "Side Crunches", g: "Core", tip: "Lying on your back, knees dropped to one side; crunch up laterally. Alternate sides each set." },
  { n: "Weighted Marches", g: "Core", tip: "Standing, hold dumbbells at sides; march on the spot driving knees to hip height. Brace the core throughout." },
  { n: "Pelvic Tilts", g: "Core", tip: "On your back, gently flatten the lower back into the floor, then release." },
  { n: "Side Plank", g: "Core", tip: "Full side plank from the foot; hold and breathe. Drop to knee if needed. Log seconds as reps." },
  { n: "Cat-Cow (with core engagement)", g: "Core", tip: "Flow between arch and round, drawing the navel in on the rounded phase." },
  { n: "Bear Crawl Isometrics", g: "Core", tip: "All fours, knees hovering 3cm off the floor; hold and breathe. Log seconds as reps." },
  { n: "Glute Bridge (bodyweight)", g: "Core", tip: "Tilt the pelvis, peel up one vertebra at a time, squeeze at the top." },
  { n: "Modified Side Plank (from knees)", g: "Core", tip: "From knees, lift hips in a straight line; hold and breathe. Log seconds as reps." },
  { n: "Dead Bug (modified)", g: "Core", tip: "Smaller range: lower one limb at a time, keep the back glued down. Great starting point." },
  { n: "Thruster", g: "Full body", tip: "Front squat straight into overhead press." },
  { n: "Clean & Press", g: "Full body", tip: "Explosive clean to shoulders, then press overhead." },
  { n: "Dumbbell Snatch", g: "Full body", tip: "One dumbbell, floor to overhead in one motion; alternate." },
  { n: "Man Maker", g: "Full body", tip: "Push-up + row each side + clean + press." },
  { n: "Dumbbell Swing", g: "Full body", tip: "Kettlebell-style hip hinge swing with one dumbbell." },
  { n: "Farmer's Carry", g: "Full body", tip: "Heavy dumbbells, walk tall; log metres as reps." },
  { n: "Devil's Press", g: "Full body", tip: "Burpee with dumbbells into a double snatch overhead." },
  // STRETCHES — deep mobility, hip flexors, flexibility
  { n: "90/90 Hip Stretch", g: "Stretches", tip: "Sit with both knees at 90°, front and back. Tall spine, breathe into the front hip. Hold 60–90s per side." },
  { n: "Pigeon Pose", g: "Stretches", tip: "Front shin across the mat, back leg long; fold forward to deepen. The gold standard for hip-opener. Hold 90s." },
  { n: "Deep Hip Flexor Lunge (Couch Stretch)", g: "Stretches", tip: "Back foot up on a chair, sink the hips forward and down. Squeezes the hip flexor hard. Hold 60s per side." },
  { n: "Kneeling Hip Flexor Stretch", g: "Stretches", tip: "One knee on the floor, lunge forward; squeeze the glute of the back leg to intensify. Hold 60s per side." },
  { n: "Standing Quad Stretch", g: "Stretches", tip: "Hold foot to glute, knees together. Drive the hip forward, stand tall. Hold 45s per side." },
  { n: "Lying Figure-4 Stretch", g: "Stretches", tip: "On your back, ankle across the opposite knee; pull the thigh toward you. Targets piriformis and glute. Hold 90s per side." },
  { n: "Seated Hamstring Stretch", g: "Stretches", tip: "One leg long, hinge from the hip (not the back) and reach toward the foot. Hold 60s per side." },
  { n: "Standing Hamstring Fold", g: "Stretches", tip: "Feet hip-width, soft knees; fold forward and let the head hang completely. 60s breathing." },
  { n: "Butterfly / Groin Stretch", g: "Stretches", tip: "Feet together, elbows press knees down gently. Sit tall, breathe, let gravity do the work. Hold 90s." },
  { n: "Wide-leg Forward Fold", g: "Stretches", tip: "Legs wide, walk hands out and rest your forehead down. Full inner-thigh and hip release. Hold 90s." },
  { n: "Child's Pose (wide)", g: "Stretches", tip: "Knees wide, big toes together, arms long or resting. Breathe into the lower back. Hold 90s." },
  { n: "Thread the Needle (stretch)", g: "Stretches", tip: "All fours, slide one arm under and rest the shoulder on the mat. Thoracic rotation and shoulder opener. Hold 60s." },
  { n: "Doorway Chest Opener", g: "Stretches", tip: "Forearms on a doorframe, step through gently. Opens pecs and anterior shoulder. Hold 45s." },
  { n: "Cat-Cow (mobility)", g: "Stretches", tip: "Slow, full range. Exhale deeply into the arch, inhale into the extension. 10–15 slow reps." },
  { n: "Thoracic Extension over Roller", g: "Stretches", tip: "Foam roller under the mid-back, support your head, open the chest toward the ceiling. 5 breaths per segment." },
  { n: "Seated Spinal Twist", g: "Stretches", tip: "One leg long, other foot outside the knee; twist toward the raised knee with a tall spine. Hold 60s per side." },
  { n: "Wall Hip Flexor Stretch", g: "Stretches", tip: "Back foot up the wall, kneel and sink hips toward the floor. Intense and effective. Hold 60s per side." },
  { n: "Supine Knee-to-chest", g: "Stretches", tip: "Lying on your back, hug one or both knees to the chest. Decompress the lower back. Hold 60s." },
  { n: "Happy Baby", g: "Stretches", tip: "On your back, grab the outsides of your feet and let knees drop wide. Inner groin and lower-back release. Hold 90s." },
  { n: "Lizard Lunge", g: "Stretches", tip: "Deep lunge, both hands inside the front foot; drop the back knee if needed. Deep hip flexor and groin opener. Hold 60s." },
];
const GROUPS = ["All", "Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Full body", "Stretches"];
const groupOf = (name) => DB.find(d => d.n === name)?.g;

// ---------- ready-made plans ----------
// Every plan ends with this ~10-minute TvA / deep-core finisher (≈2 min per movement).
const FINISHER = [
  "TVA Breathing",
  "Pelvic Tilts",
  "Dead Bug (modified)",
  "Bird-Dog",
  "Bear Crawl Isometrics",
];
const PLANS = [
  // Full body
  { cat: "Full body", name: "Foundation", ex: ["Goblet Squat", "Dumbbell Floor Press", "One-arm Dumbbell Row", "Romanian Deadlift"] },
  { cat: "Full body", name: "The Circuit", ex: ["Thruster", "Renegade Row", "Reverse Lunge", "Push-up on Dumbbells"] },
  { cat: "Full body", name: "Power Hour", ex: ["Clean & Press", "Dumbbell Swing", "Goblet Squat", "Bent-over Two-arm Row"] },
  { cat: "Full body", name: "Wild Conditioning", ex: ["Dumbbell Snatch", "Devil's Press", "Walking Lunge", "Farmer's Carry"] },
  { cat: "Full body", name: "Strong & Steady", ex: ["Sumo Squat", "Shoulder Press", "Chest-supported Row (incline)", "Single-leg RDL"] },
  // Core
  { cat: "Core", name: "Deep Roots", ex: ["Heel Slides", "Toe Taps", "Glute Bridge (bodyweight)", "Modified Side Plank (from knees)"] },
  { cat: "Core", name: "Steel Center", ex: ["Side Crunches", "TVA Breathing", "Plank Pull-through", "Dead Bug"] },
  { cat: "Core", name: "Rotation Day", ex: ["Standing Woodchop", "Side Bend", "Thread the Needle", "TVA Breathing"] },
  { cat: "Core", name: "Quiet Strength", ex: ["Cat-Cow (with core engagement)", "Heel Slides", "Modified Side Plank (from knees)", "Toe Taps"] },
  { cat: "Core", name: "Carry & Brace", ex: ["Farmer's Carry", "Plank Pull-through", "Standing Woodchop", "Side Crunches"] },
  // Legs
  { cat: "Legs", name: "Squat Day", ex: ["Goblet Squat", "Reverse Lunge", "Calf Raise", "Glute Bridge (weighted)"] },
  { cat: "Legs", name: "Hinge Day", ex: ["Romanian Deadlift", "Single-leg RDL", "Dumbbell Swing", "Glute Bridge (weighted)"] },
  { cat: "Legs", name: "Single Leg", ex: ["Bulgarian Split Squat", "Dumbbell Step-up", "Walking Lunge", "Calf Raise"] },
  { cat: "Legs", name: "Heavy Wood", ex: ["Sumo Squat", "Romanian Deadlift", "Reverse Lunge", "Farmer's Carry"] },
  { cat: "Legs", name: "Leg Burner", ex: ["Walking Lunge", "Goblet Squat", "Single-leg RDL", "Dumbbell Step-up"] },
  // Upper body
  { cat: "Upper body", name: "Push Day", ex: ["Dumbbell Floor Press", "Shoulder Press", "Dumbbell Flye (floor)", "Overhead Triceps Extension"] },
  { cat: "Upper body", name: "Pull Day", ex: ["One-arm Dumbbell Row", "Dumbbell Pullover", "Rear Delt Flye", "Biceps Curl"] },
  { cat: "Upper body", name: "Push + Pull", ex: ["Dumbbell Bench/Cushion Press", "Bent-over Two-arm Row", "Lateral Raise", "Hammer Curl"] },
  { cat: "Upper body", name: "Shoulder Sculpt", ex: ["Arnold Press", "Lateral Raise", "Front Raise", "Upright Row"] },
  { cat: "Upper body", name: "Arm Forge", ex: ["Biceps Curl", "Zottman Curl", "Lying Triceps Extension", "Triceps Kickback"] },
];
const PLAN_CATS = ["Full body", "Core", "Legs", "Upper body"];
// full session = plan + finisher, skipping any finisher move the plan already contains
const planSession = (p) => [...p.ex, ...FINISHER.filter(f => !p.ex.includes(f))];

// ---------- helpers ----------
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });
const uid = () => Math.random().toString(36).slice(2, 9);
const working = (s) => !s.warm; // warm-up sets don't count toward PRs or volume
const setVol = (s) => (Number(s.weight) || 0) * (Number(s.reps) || 0);
const workoutVol = (w) => w.exercises.reduce((v, e) => v + e.sets.filter(working).reduce((x, s) => x + setVol(s), 0), 0);
const weekKey = (d) => { // ISO-ish week key: Monday of that week
  const dt = new Date(d); const day = (dt.getDay() + 6) % 7;
  dt.setDate(dt.getDate() - day); return dt.toISOString().slice(0, 10);
};

const KEY = "wildwood-v1";
const EMPTY = { workouts: [], routines: [], daily: {}, metrics: [], goals: { water: 2000, protein: 120, sessions: 3 }, settings: { dark: false, restSec: 90 } };

async function loadData() {
  try {
    const r = localStorage.getItem(KEY);
    if (r) { const d = JSON.parse(r); return { ...EMPTY, ...d, goals: { ...EMPTY.goals, ...d.goals }, settings: { ...EMPTY.settings, ...d.settings } }; }
  } catch {}
  return { ...EMPTY };
}
async function saveData(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { console.error(e); } }

const disp = "'Questrial', sans-serif";
const body = "'Karla', sans-serif";
const serif = "'Cormorant Garamond', serif";

// ---------- small components ----------
function Btn({ children, onClick, kind = "ghost", small, style }) {
  return (
    <button onClick={onClick} style={{
      fontFamily: disp, letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer",
      fontSize: small ? 11.5 : 13, padding: small ? "7px 14px" : "13px 22px", borderRadius: 999,
      border: `1px solid ${kind === "primary" ? C.ink : C.line}`,
      background: kind === "primary" ? C.ink : "transparent",
      color: kind === "primary" ? C.bg : kind === "danger" ? C.clay : C.ink, ...style,
    }}>{children}</button>
  );
}
function Label({ children, right }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "28px 0 12px", gap: 8, flexWrap: "wrap" }}>
      <div style={{ fontFamily: disp, letterSpacing: "0.22em", textTransform: "uppercase", fontSize: 12, color: C.ink }}>{children}</div>
      {right}
    </div>
  );
}
function Card({ children, style, onClick }) {
  return <div onClick={onClick} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 14, padding: 16, marginBottom: 10, ...style }}>{children}</div>;
}

// boho arch progress vessel
function Arch({ value, goal, color, label, unit }) {
  const pct = Math.min(1, goal ? value / goal : 0);
  const done = pct >= 1;
  return (
    <div style={{ textAlign: "center", flex: 1 }}>
      <div className={done ? "ww-pop" : ""} style={{
        width: 110, height: 150, margin: "0 auto", borderRadius: "110px 110px 12px 12px",
        border: `1px solid ${done ? color : C.line}`, background: C.card, position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${pct * 100}%`, background: color, transition: "height .6s cubic-bezier(.22,1,.36,1)", opacity: 0.85 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: disp, fontSize: 26, color: pct > 0.55 ? "#FAF8F3" : C.ink }}>{value}</span>
          <span style={{ fontFamily: disp, fontSize: 11, letterSpacing: "0.12em", color: pct > 0.4 ? "#FAF8F3" : C.sub }}>/ {goal}{unit}</span>
        </div>
      </div>
      <div style={{ fontFamily: disp, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: 11, marginTop: 10, color: done ? C.clay : C.sub }}>
        {done ? `✦ ${label}` : label}
      </div>
    </div>
  );
}

// weekly sessions ring
function Ring({ value, goal, streak }) {
  const r = 30, circ = 2 * Math.PI * r, pct = Math.min(1, goal ? value / goal : 0);
  return (
    <div style={{ textAlign: "center", flex: 1 }}>
      <svg width="110" height="110" viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
        <circle cx="40" cy="40" r={r} fill="none" stroke={C.sand} strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={C.clay} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={`${circ * pct} ${circ}`} transform="rotate(-90 40 40)"
          style={{ transition: "stroke-dasharray .6s cubic-bezier(.22,1,.36,1)" }} />
        <text x="40" y="38" textAnchor="middle" fontFamily="Questrial" fontSize="17" fill={C.ink}>{value}/{goal}</text>
        <text x="40" y="52" textAnchor="middle" fontFamily="Questrial" fontSize="8" letterSpacing="1.5" fill={C.sub}>SESSIONS</text>
      </svg>
      <div style={{ fontFamily: disp, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: 11, marginTop: 6, color: streak > 0 ? C.clay : C.sub }}>
        {streak > 0 ? `🔥 ${streak} week streak` : "This week"}
      </div>
    </div>
  );
}

// 12-week training heatmap
function Heatmap({ workouts }) {
  const byDay = {};
  workouts.forEach(w => { const k = w.date.slice(0, 10); byDay[k] = (byDay[k] || 0) + workoutVol(w); });
  const vols = Object.values(byDay).filter(v => v > 0).sort((a, b) => a - b);
  const t1 = vols[Math.floor(vols.length / 3)] || 1, t2 = vols[Math.floor(2 * vols.length / 3)] || 2;
  const cells = [];
  const end = new Date(); const endDay = (end.getDay() + 6) % 7; // pad so columns are full weeks
  const total = 7 * 11 + endDay + 1;
  for (let i = total - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5); const k = d.toISOString().slice(0, 10);
    cells.push({ k, v: byDay[k] || 0 });
  }
  return (
    <div>
      <div style={{ display: "grid", gridTemplateRows: "repeat(7, 11px)", gridAutoFlow: "column", gap: 3, justifyContent: "start" }}>
        {cells.map(c => (
          <div key={c.k} title={`${c.k}${c.v ? ` · ${Math.round(c.v)}kg` : ""}`} style={{
            width: 11, height: 11, borderRadius: 3,
            background: c.v === 0 ? C.sand : C.clay,
            opacity: c.v === 0 ? 1 : c.v <= t1 ? 0.4 : c.v <= t2 ? 0.7 : 1,
          }} />
        ))}
      </div>
      <div style={{ fontSize: 11, color: C.sub, marginTop: 8, fontFamily: disp, letterSpacing: "0.14em", textTransform: "uppercase" }}>Last 12 weeks · darker = more volume</div>
    </div>
  );
}

// generic SVG line chart
function LineChart({ points, color, unit }) {
  if (points.length === 0) return <p style={{ color: C.sub, fontSize: 13.5 }}>Not enough data yet — it will appear after a couple of sessions.</p>;
  const W = 320, H = 110, pad = 8;
  const vals = points.map(p => p.v);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const x = (i) => points.length === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (points.length - 1);
  const y = (v) => H - pad - ((v - min) / span) * (H - 2 * pad);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        {points.map((p, i) => <circle key={i} cx={x(i)} cy={y(p.v)} r="3.2" fill={color} />)}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: C.sub, fontFamily: disp }}>
        <span>{points[0].label}</span>
        <span>{min === max ? `${max}${unit}` : `${min}–${max}${unit}`}</span>
        <span>{points[points.length - 1].label}</span>
      </div>
    </div>
  );
}

// weekly volume bars
function Bars({ workouts }) {
  const byWeek = {};
  workouts.forEach(w => { const k = weekKey(w.date); byWeek[k] = (byWeek[k] || 0) + workoutVol(w); });
  const weeks = [];
  for (let i = 7; i >= 0; i--) {
    const k = weekKey(new Date(Date.now() - i * 7 * 864e5));
    weeks.push({ k, v: byWeek[k] || 0 });
  }
  const max = Math.max(...weeks.map(w => w.v), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 110 }}>
      {weeks.map(w => (
        <div key={w.k} style={{ flex: 1, textAlign: "center" }}>
          <div title={`${Math.round(w.v)}kg`} style={{ height: Math.max(3, (w.v / max) * 86), background: w.v ? C.clay : C.sand, borderRadius: "6px 6px 2px 2px", transition: "height .5s ease" }} />
          <div style={{ fontSize: 9.5, color: C.sub, marginTop: 5, fontFamily: disp }}>{new Date(w.k).toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}</div>
        </div>
      ))}
    </div>
  );
}

function stravaText(w) {
  const lines = w.exercises.map(e => `• ${e.name}: ${e.sets.map(s => `${s.warm ? "(w) " : ""}${s.weight || 0}kg×${s.reps || 0}`).join(", ")}${e.note ? ` — ${e.note}` : ""}`);
  const totalSets = w.exercises.reduce((n, e) => n + e.sets.length, 0);
  return `Wildwood Home Workout — ${fmtDate(w.date)}\nRaw power, resilient strength.\n${w.exercises.length} exercises · ${totalSets} sets · ${Math.round(workoutVol(w))}kg volume\n\n${lines.join("\n")}`;
}

// ---------- main ----------
export default function Wildwood() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("today");
  const [group, setGroup] = useState("All");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState(null);
  const [active, setActive] = useState(null);
  const [copied, setCopied] = useState(null);
  const [proteinInput, setProteinInput] = useState("");
  const [weightInput, setWeightInput] = useState("");
  const [editGoals, setEditGoals] = useState(false);
  const [chartEx, setChartEx] = useState("");
  const [planCat, setPlanCat] = useState("Full body");
  const [rest, setRest] = useState(null); // seconds remaining, null = hidden
  const [quoteIdx, setQuoteIdx] = useState(() => new Date().getDate() % quotes.length);

  useEffect(() => { loadData().then(setData); }, []);
  const persist = (next) => { setData(next); saveData(next); };

  // rest timer tick
  useEffect(() => {
    if (rest === null || rest <= 0) return;
    const t = setTimeout(() => setRest(r => (r !== null ? r - 1 : null)), 1000);
    return () => clearTimeout(t);
  }, [rest]);

  const prMap = useMemo(() => {
    const m = {};
    if (data) for (const w of data.workouts) for (const e of w.exercises) for (const s of e.sets) {
      if (!working(s)) continue;
      const wt = Number(s.weight) || 0;
      if (wt > (m[e.name] || 0)) m[e.name] = wt;
    }
    return m;
  }, [data]);

  const exerciseHistory = useMemo(() => {
    // name -> [{date, max}] oldest→newest, working sets only
    const m = {};
    if (data) [...data.workouts].reverse().forEach(w => w.exercises.forEach(e => {
      const mx = Math.max(0, ...e.sets.filter(working).map(s => Number(s.weight) || 0));
      if (mx > 0) (m[e.name] = m[e.name] || []).push({ date: w.date, max: mx });
    }));
    return m;
  }, [data]);

  if (!data) return <div style={{ fontFamily: body, padding: 40, color: "#8F8678", background: "#FAF8F3", minHeight: "100vh" }}>Loading…</div>;

  const theme = data.settings.dark ? THEMES.dark : THEMES.light;
  const day = data.daily[today()] || { water: 0, protein: 0 };
  const setDay = (patch) => persist({ ...data, daily: { ...data.daily, [today()]: { ...day, ...patch } } });

  // weekly sessions + streak
  const thisWeekKey = weekKey(new Date());
  const sessionsByWeek = {};
  data.workouts.forEach(w => { const k = weekKey(w.date); sessionsByWeek[k] = (sessionsByWeek[k] || 0) + 1; });
  const sessionsThisWeek = sessionsByWeek[thisWeekKey] || 0;
  let streak = 0;
  for (let i = 0; ; i++) {
    const k = weekKey(new Date(Date.now() - i * 7 * 864e5));
    const hit = (sessionsByWeek[k] || 0) >= data.goals.sessions;
    if (i === 0) { if (hit) streak++; continue; } // current week counts if already hit, never breaks
    if (hit) streak++; else break;
  }

  // nudge: most-neglected muscle group
  let nudge = null;
  {
    const lastByGroup = {};
    data.workouts.forEach(w => w.exercises.forEach(e => {
      const g = groupOf(e.name); if (!g) return;
      const t = new Date(w.date).getTime();
      if (!lastByGroup[g] || t > lastByGroup[g]) lastByGroup[g] = t;
    }));
    let worst = null;
    Object.entries(lastByGroup).forEach(([g, t]) => {
      const days = Math.floor((Date.now() - t) / 864e5);
      if (days >= 5 && (!worst || days > worst.days)) worst = { g, days };
    });
    if (worst) nudge = `It's been ${worst.days} days since you trained ${worst.g} — maybe today?`;
  }

  const filtered = DB.filter(e => (group === "All" || e.g === group) && e.n.toLowerCase().includes(search.toLowerCase()));

  // routines
  const toggleInDraft = (name) => setDraft(d => {
    const cur = d || { name: "", exercises: [] };
    const has = cur.exercises.includes(name);
    return { ...cur, exercises: has ? cur.exercises.filter(x => x !== name) : [...cur.exercises, name] };
  });
  const saveDraft = () => {
    if (!draft || draft.exercises.length === 0) return;
    persist({ ...data, routines: [...data.routines, { id: uid(), name: draft.name.trim() || `Routine ${data.routines.length + 1}`, exercises: draft.exercises }] });
    setDraft(null); setTab("routines");
  };
  const deleteRoutine = (id) => persist({ ...data, routines: data.routines.filter(r => r.id !== id) });

  // training
  const startWorkout = (r) => { setActive({ id: uid(), date: new Date().toISOString(), exercises: r.exercises.map(n => ({ id: uid(), name: n, note: "", sets: [{ id: uid(), weight: "", reps: "", warm: false, done: false }] })) }); setTab("train"); };
  const updEx = (exId, fn) => setActive(a => ({ ...a, exercises: a.exercises.map(e => e.id !== exId ? e : fn(e)) }));
  const updateSet = (exId, setId, f, v) => updEx(exId, e => ({ ...e, sets: e.sets.map(s => s.id !== setId ? s : { ...s, [f]: v }) }));
  const addSet = (exId) => updEx(exId, e => { const l = e.sets[e.sets.length - 1]; return { ...e, sets: [...e.sets, { id: uid(), weight: l?.weight || "", reps: l?.reps || "", warm: false, done: false }] }; });
  const removeSet = (exId, setId) => updEx(exId, e => ({ ...e, sets: e.sets.filter(s => s.id !== setId) }));
  const toggleDone = (exId, setId, s) => {
    updateSet(exId, setId, "done", !s.done);
    if (!s.done) setRest(data.settings.restSec); // completing a set starts the rest timer
  };
  const finishWorkout = () => {
    const cleaned = { ...active, exercises: active.exercises.map(e => ({ ...e, sets: e.sets.filter(s => s.weight !== "" || s.reps !== "") })).filter(e => e.sets.length > 0) };
    if (cleaned.exercises.length > 0) persist({ ...data, workouts: [cleaned, ...data.workouts] });
    setActive(null); setRest(null); setTab("history");
  };
  const deleteWorkout = (id) => persist({ ...data, workouts: data.workouts.filter(w => w.id !== id) });
  const copyForStrava = async (w) => {
    try { await navigator.clipboard.writeText(stravaText(w)); setCopied(w.id); setTimeout(() => setCopied(null), 2500); }
    catch { alert(stravaText(w)); }
  };
  const prevSession = (name) => {
    for (const w of data.workouts) {
      const e = w.exercises.find(x => x.name === name);
      if (e) return { date: w.date, sets: e.sets.filter(working) };
    }
    return null;
  };

  // body metrics
  const addWeight = () => {
    const v = Number(weightInput);
    if (!v) return;
    const rest_ = data.metrics.filter(m => m.date !== today());
    persist({ ...data, metrics: [...rest_, { date: today(), kg: v }].sort((a, b) => a.date.localeCompare(b.date)) });
    setWeightInput("");
  };
  const latestW = data.metrics[data.metrics.length - 1];
  const firstW = data.metrics[0];

  const tabs = [["today", "Today"], ["exercises", "Exercises"], ["routines", "My Routines"], ["train", "Workout Sets"], ["history", "History"], ["stats", "Stats"]];
  const input = { padding: "12px 12px", border: `1px solid ${C.line}`, borderRadius: 10, fontSize: 16, fontFamily: body, background: C.card, color: C.ink };

  return (
    <div style={{ ...theme, background: C.bg, minHeight: "100vh", color: C.ink, fontFamily: body, transition: "background .3s ease" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Questrial&family=Karla:wght@400;500;600&family=Cormorant+Garamond:ital,wght@1,500&display=swap');
        input:focus, button:focus, select:focus { outline: 1.5px solid var(--ink); outline-offset: 2px; }
        input::placeholder { color: var(--sub); opacity: .6; }
        @keyframes ww-pr { 0%{transform:scale(1)} 40%{transform:scale(1.25)} 100%{transform:scale(1)} }
        .ww-pr { animation: ww-pr .5s ease; display: inline-block; }
        @keyframes ww-pop { 0%{transform:scale(1)} 35%{transform:scale(1.04)} 100%{transform:scale(1)} }
        .ww-pop { animation: ww-pop .6s ease; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>

      {/* header */}
      <header style={{ textAlign: "center", padding: "26px 16px 0", position: "relative" }}>
        <button onClick={() => persist({ ...data, settings: { ...data.settings, dark: !data.settings.dark } })} title="Light / dark"
          style={{ position: "absolute", right: 14, top: 18, background: "none", border: `1px solid ${C.line}`, borderRadius: 999, width: 38, height: 38, cursor: "pointer", color: C.ink, fontSize: 16 }}>
          {data.settings.dark ? "☀" : "☾"}
        </button>
        <img src={LOGO} alt="Wildwood" style={{ width: 200, maxWidth: "60%", display: "block", margin: "0 auto", filter: data.settings.dark ? "invert(1)" : "none" }} />
        <div style={{ fontFamily: disp, letterSpacing: "0.34em", textTransform: "uppercase", fontSize: 11, color: C.sub, marginTop: 6 }}>
          Raw power · Resilient strength
        </div>
        <button onClick={() => setQuoteIdx(i => (i + 1) % quotes.length)} title="Next quote" style={{ background: "none", border: "none", cursor: "pointer", margin: "18px auto 0", display: "block", maxWidth: 460, padding: 0 }}>
          <div style={{ width: 36, height: 1, background: C.clay, margin: "0 auto 10px" }} />
          <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 21, lineHeight: 1.35, color: C.ink }}>“{quotes[quoteIdx]}”</div>
          <div style={{ width: 36, height: 1, background: C.clay, margin: "10px auto 0" }} />
        </button>
        <nav style={{ display: "flex", gap: 22, justifyContent: "flex-start", overflowX: "auto", marginTop: 22, borderBottom: `1px solid ${C.line}`, padding: "0 8px" }}>
          {tabs.map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              background: "none", border: "none", cursor: "pointer", padding: "8px 2px 12px", whiteSpace: "nowrap",
              fontFamily: disp, fontSize: 12.5, letterSpacing: "0.18em", textTransform: "uppercase",
              color: tab === id ? C.ink : C.sub, borderBottom: tab === id ? `2px solid ${C.ink}` : "2px solid transparent",
            }}>{label}{id === "train" && active ? " ·" : ""}</button>
          ))}
        </nav>
      </header>

      <main style={{ maxWidth: 660, margin: "0 auto", padding: "4px 18px 120px" }}>

        {/* ============ TODAY ============ */}
        {tab === "today" && (
          <>
            <Label right={<Btn small onClick={() => setEditGoals(g => !g)}>{editGoals ? "Done" : "Goals"}</Btn>}>
              {new Date().toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" })}
            </Label>

            {editGoals && (
              <Card>
                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 14, color: C.sub }}>
                  Water <input inputMode="numeric" value={data.goals.water} onChange={e => persist({ ...data, goals: { ...data.goals, water: Number(e.target.value) || 0 } })} style={{ ...input, width: 80 }} /> ml ·
                  Protein <input inputMode="numeric" value={data.goals.protein} onChange={e => persist({ ...data, goals: { ...data.goals, protein: Number(e.target.value) || 0 } })} style={{ ...input, width: 64 }} /> g ·
                  Sessions/week <input inputMode="numeric" value={data.goals.sessions} onChange={e => persist({ ...data, goals: { ...data.goals, sessions: Number(e.target.value) || 0 } })} style={{ ...input, width: 50 }} /> ·
                  Rest <select value={data.settings.restSec} onChange={e => persist({ ...data, settings: { ...data.settings, restSec: Number(e.target.value) } })} style={{ ...input, width: 86 }}>
                    {[30, 60, 90, 120, 180].map(s => <option key={s} value={s}>{s}s</option>)}
                  </select>
                </div>
              </Card>
            )}

            {nudge && (
              <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 16.5, color: C.clay, margin: "4px 0 10px", textAlign: "center" }}>{nudge}</div>
            )}

            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8, alignItems: "flex-end" }}>
              <Arch value={day.water} goal={data.goals.water} color={C.water} label="Water" unit="ml" />
              <Ring value={sessionsThisWeek} goal={data.goals.sessions} streak={streak} />
              <Arch value={day.protein} goal={data.goals.protein} color={C.clay} label="Protein" unit="g" />
            </div>

            <Label>Add water</Label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[250, 500, 750].map(ml => <Btn key={ml} small onClick={() => setDay({ water: day.water + ml })}>+{ml} ml</Btn>)}
              <Btn small kind="danger" onClick={() => setDay({ water: 0 })}>Reset</Btn>
            </div>

            <Label>Add protein</Label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              {[10, 20, 30].map(g => <Btn key={g} small onClick={() => setDay({ protein: day.protein + g })}>+{g} g</Btn>)}
              <input inputMode="numeric" value={proteinInput} onChange={e => setProteinInput(e.target.value)} placeholder="custom g" style={{ ...input, width: 92 }} />
              <Btn small kind="primary" onClick={() => { const v = Number(proteinInput); if (v) { setDay({ protein: day.protein + v }); setProteinInput(""); } }}>Add</Btn>
              <Btn small kind="danger" onClick={() => setDay({ protein: 0 })}>Reset</Btn>
            </div>

            <Label>Body weight</Label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <input inputMode="decimal" value={weightInput} onChange={e => setWeightInput(e.target.value)} placeholder="kg today" style={{ ...input, width: 100 }} />
              <Btn small kind="primary" onClick={addWeight}>Log</Btn>
              {latestW && <span style={{ fontSize: 13.5, color: C.sub }}>
                Latest {latestW.kg}kg{firstW && firstW !== latestW ? ` · ${(latestW.kg - firstW.kg) > 0 ? "+" : ""}${(latestW.kg - firstW.kg).toFixed(1)}kg since ${fmtDate(firstW.date)}` : ""}
              </span>}
            </div>

            <Label>Last 7 days</Label>
            <Card style={{ padding: "12px 16px" }}>
              {[...Array(7)].map((_, i) => {
                const d = new Date(Date.now() - i * 864e5);
                const k = d.toISOString().slice(0, 10);
                const rec = data.daily[k];
                const trained = data.workouts.some(w => w.date.slice(0, 10) === k);
                return (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: i < 6 ? `1px solid ${C.sand}` : "none", fontSize: 14 }}>
                    <span style={{ color: C.sub }}>{d.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" })}</span>
                    <span style={{ fontFamily: disp, letterSpacing: "0.05em" }}>
                      {rec ? `${rec.water || 0}ml · ${rec.protein || 0}g` : "—"}{trained ? "  ⛰" : ""}
                    </span>
                  </div>
                );
              })}
            </Card>
          </>
        )}

        {/* ============ EXERCISES ============ */}
        {tab === "exercises" && (
          <>
            <Label>Exercise library — {DB.length} movements</Label>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" style={{ ...input, width: "100%", boxSizing: "border-box" }} />
            <div style={{ display: "flex", gap: 6, margin: "12px 0 16px", flexWrap: "wrap" }}>
              {GROUPS.map(g => (
                <button key={g} onClick={() => setGroup(g)} style={{
                  fontFamily: disp, fontSize: 11.5, letterSpacing: "0.14em", textTransform: "uppercase",
                  padding: "7px 14px", borderRadius: 999, cursor: "pointer",
                  border: `1px solid ${group === g ? C.ink : C.line}`,
                  background: group === g ? C.ink : "transparent", color: group === g ? C.bg : C.sub,
                }}>{g}</button>
              ))}
            </div>

            {draft && (
              <div style={{ position: "sticky", top: 8, zIndex: 4, background: C.ink, color: C.bg, borderRadius: 14, padding: "10px 14px", marginBottom: 12, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontFamily: disp, letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 12 }}>Routine · {draft.exercises.length}</span>
                <input value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} placeholder="Name (e.g. Upper A)" style={{ flex: 1, minWidth: 130, padding: "8px 10px", borderRadius: 8, border: "none", fontSize: 15, fontFamily: body }} />
                <Btn small onClick={saveDraft} style={{ borderColor: C.bg, color: C.bg }}>Save</Btn>
                <Btn small onClick={() => setDraft(null)} style={{ borderColor: C.sub, color: C.sub }}>Cancel</Btn>
              </div>
            )}

            {filtered.map(ex => {
              const inDraft = draft?.exercises.includes(ex.n);
              return (
                <Card key={ex.n} style={{ padding: "13px 16px", marginBottom: 8, borderColor: inDraft ? C.ink : C.line }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
                        <span style={{ fontFamily: disp, fontSize: 15.5, letterSpacing: "0.06em", textTransform: "uppercase" }}>{ex.n}</span>
                        <span style={{ fontFamily: disp, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: C.clay }}>{ex.g}</span>
                        {prMap[ex.n] && <span style={{ fontSize: 12, color: C.sub }}>best {prMap[ex.n]}kg</span>}
                      </div>
                      <div style={{ fontSize: 13.5, color: C.sub, marginTop: 3 }}>{ex.tip}{" "}
                        <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(ex.n + " exercise form")}`} target="_blank" rel="noreferrer"
                          style={{ color: C.clay, fontFamily: disp, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", whiteSpace: "nowrap" }}>▶ demo</a>
                      </div>
                    </div>
                    <Btn small kind={inDraft ? "primary" : "ghost"} onClick={() => toggleInDraft(ex.n)} style={{ flexShrink: 0 }}>{inDraft ? "✓" : "+ Add"}</Btn>
                  </div>
                </Card>
              );
            })}
            {filtered.length === 0 && <p style={{ color: C.sub, fontSize: 14, fontFamily: serif, fontStyle: "italic", textAlign: "center" }}>Nothing in the woods by that name.</p>}
          </>
        )}

        {/* ============ ROUTINES ============ */}
        {tab === "routines" && (
          <>
            <Label right={<Btn small onClick={() => { setDraft({ name: "", exercises: [] }); setTab("exercises"); }}>+ New</Btn>}>My routines</Label>
            {data.routines.length === 0 && <p style={{ color: C.sub, fontSize: 15, fontFamily: serif, fontStyle: "italic", textAlign: "center", margin: "30px 0" }}>The trail starts here — tap + New and gather your movements.</p>}
            {data.routines.map(r => (
              <Card key={r.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <div style={{ fontFamily: disp, fontSize: 16, letterSpacing: "0.1em", textTransform: "uppercase" }}>{r.name}</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn small kind="primary" onClick={() => startWorkout(r)}>Start</Btn>
                    <Btn small kind="danger" onClick={() => deleteRoutine(r.id)}>✕</Btn>
                  </div>
                </div>
                <div style={{ marginTop: 8, color: C.sub, fontSize: 14, lineHeight: 1.7 }}>{r.exercises.join(" · ")}</div>
              </Card>
            ))}
          </>
        )}

        {/* ============ TRAIN ============ */}
        {tab === "train" && !active && (
          <>
            {data.routines.length > 0 && (
              <>
                <Label>My routines</Label>
                {data.routines.map(r => (
                  <Card key={r.id} style={{ padding: "13px 16px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontFamily: disp, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 15 }}>{r.name}</div>
                      <div style={{ fontSize: 13, color: C.sub }}>{r.exercises.length} exercises</div>
                    </div>
                    <Btn small kind="primary" onClick={() => startWorkout(r)}>Start</Btn>
                  </Card>
                ))}
              </>
            )}

            <Label>Ready-made plans</Label>
            <p style={{ fontSize: 13, color: C.sub, margin: "0 0 12px" }}>Pick one and go — every plan ends with a 10-minute deep-core (TvA) finisher.</p>
            <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
              {PLAN_CATS.map(c => (
                <button key={c} onClick={() => setPlanCat(c)} style={{
                  fontFamily: disp, fontSize: 11.5, letterSpacing: "0.14em", textTransform: "uppercase",
                  padding: "7px 14px", borderRadius: 999, cursor: "pointer",
                  border: `1px solid ${planCat === c ? C.ink : C.line}`,
                  background: planCat === c ? C.ink : "transparent", color: planCat === c ? C.bg : C.sub,
                }}>{c}</button>
              ))}
            </div>
            {PLANS.filter(p => p.cat === planCat).map(p => (
              <Card key={p.name}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <div style={{ fontFamily: disp, fontSize: 16, letterSpacing: "0.1em", textTransform: "uppercase" }}>{p.name}</div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <Btn small kind="primary" onClick={() => startWorkout({ exercises: planSession(p) })}>Start</Btn>
                    <Btn small onClick={() => persist({ ...data, routines: [...data.routines, { id: uid(), name: p.name, exercises: planSession(p) }] })}>Save</Btn>
                  </div>
                </div>
                <div style={{ marginTop: 8, color: C.sub, fontSize: 14, lineHeight: 1.7 }}>{p.ex.join(" · ")}</div>
                <div style={{ marginTop: 6, fontFamily: disp, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: C.clay }}>
                  + 10 min deep core · {FINISHER.filter(f => !p.ex.includes(f)).length} movements
                </div>
              </Card>
            ))}
          </>
        )}

        {tab === "train" && active && (
          <>
            <Label>In session — {fmtDate(active.date)}</Label>
            <p style={{ fontSize: 12.5, color: C.sub, margin: "0 0 12px" }}>Tap ○ when a set is done to start your {data.settings.restSec}s rest timer. W = warm-up (kept out of PRs and volume).</p>
            {active.exercises.map(ex => {
              const best = prMap[ex.name] || 0;
              const tip = DB.find(d => d.n === ex.name)?.tip;
              const prev = prevSession(ex.name);
              return (
                <Card key={ex.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                    <div style={{ fontFamily: disp, fontSize: 15.5, letterSpacing: "0.08em", textTransform: "uppercase" }}>{ex.name}</div>
                    {best > 0 && <span style={{ fontSize: 12, color: C.sub }}>best {best}kg</span>}
                  </div>
                  {tip && <div style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{tip}</div>}
                  {prev && prev.sets.length > 0 && (
                    <div style={{ fontSize: 12.5, color: C.clay, marginTop: 4, fontFamily: disp, letterSpacing: "0.04em" }}>
                      Last time ({fmtDate(prev.date)}): {prev.sets.map(s => `${s.weight || 0}×${s.reps || 0}`).join("  ")}
                    </div>
                  )}
                  {ex.sets.map((s, i) => {
                    const isPR = working(s) && Number(s.weight) > best && best > 0;
                    return (
                      <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 10 }}>
                        <button onClick={() => toggleDone(ex.id, s.id, s)} aria-label="set done" style={{
                          width: 30, height: 30, borderRadius: 999, cursor: "pointer", fontSize: 14, flexShrink: 0,
                          border: `1.5px solid ${s.done ? C.clay : C.line}`, background: s.done ? C.clay : "transparent", color: s.done ? "#FAF8F3" : C.sub,
                        }}>{s.done ? "✓" : i + 1}</button>
                        <input inputMode="decimal" value={s.weight} placeholder="kg" onChange={e => updateSet(ex.id, s.id, "weight", e.target.value)} style={{ ...input, width: 64, opacity: s.warm ? 0.65 : 1 }} />
                        <span style={{ color: C.sub }}>×</span>
                        <input inputMode="numeric" value={s.reps} placeholder="reps" onChange={e => updateSet(ex.id, s.id, "reps", e.target.value)} style={{ ...input, width: 58, opacity: s.warm ? 0.65 : 1 }} />
                        <button onClick={() => updateSet(ex.id, s.id, "warm", !s.warm)} title="Warm-up set" style={{
                          width: 26, height: 26, borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: disp, flexShrink: 0,
                          border: `1px solid ${s.warm ? C.water : C.line}`, background: s.warm ? C.water : "transparent", color: s.warm ? "#FAF8F3" : C.sub,
                        }}>W</button>
                        {isPR && <span className="ww-pr" style={{ fontFamily: disp, fontSize: 11, letterSpacing: "0.16em", color: C.clay }}>PR ✦</span>}
                        <button onClick={() => removeSet(ex.id, s.id)} aria-label="remove set" style={{ marginLeft: "auto", background: "none", border: "none", color: C.sub, cursor: "pointer", fontSize: 16, padding: 6 }}>–</button>
                      </div>
                    );
                  })}
                  <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center" }}>
                    <Btn small onClick={() => addSet(ex.id)}>+ set</Btn>
                    <input value={ex.note} onChange={e => updEx(ex.id, x => ({ ...x, note: e.target.value }))} placeholder="note (e.g. left shoulder — go lighter)" style={{ ...input, flex: 1, fontSize: 13.5, padding: "8px 10px" }} />
                  </div>
                </Card>
              );
            })}
            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
              <Btn kind="primary" onClick={finishWorkout} style={{ flex: 1 }}>Finish workout</Btn>
              <Btn kind="danger" onClick={() => { setActive(null); setRest(null); }}>Discard</Btn>
            </div>
          </>
        )}

        {/* ============ HISTORY ============ */}
        {tab === "history" && (
          <>
            <Label>History — {data.workouts.length} session{data.workouts.length !== 1 ? "s" : ""}</Label>
            {data.workouts.length === 0 && <p style={{ color: C.sub, fontSize: 15, fontFamily: serif, fontStyle: "italic", textAlign: "center", margin: "30px 0" }}>No tracks in the snow yet — finish a workout and it lands here.</p>}
            {data.workouts.map(w => {
              const totalSets = w.exercises.reduce((n, e) => n + e.sets.length, 0);
              return (
                <Card key={w.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6 }}>
                    <div style={{ fontFamily: disp, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 14.5 }}>{fmtDate(w.date)}</div>
                    <div style={{ fontSize: 12.5, color: C.sub }}>{totalSets} sets · {Math.round(workoutVol(w))}kg volume</div>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    {w.exercises.map(e => (
                      <div key={e.id} style={{ marginBottom: 5, fontSize: 14 }}>
                        {e.name} <span style={{ color: C.sub }}>{e.sets.map(s => `${s.warm ? "(w)" : ""}${s.weight || 0}×${s.reps || 0}`).join("  ")}</span>
                        {e.note && <div style={{ fontSize: 12.5, color: C.clay, fontStyle: "italic" }}>{e.note}</div>}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                    <Btn small kind="primary" onClick={() => copyForStrava(w)}>{copied === w.id ? "✓ Copied — paste in Strava" : "Copy for Strava"}</Btn>
                    <Btn small kind="danger" onClick={() => deleteWorkout(w.id)}>Delete</Btn>
                  </div>
                </Card>
              );
            })}
            {data.workouts.length > 0 && (
              <p style={{ fontSize: 12.5, color: C.sub, marginTop: 16, lineHeight: 1.6 }}>
                <b>To Strava:</b> Copy a session, then ＋ → Manual activity → Weight Training in the Strava app and paste into the description. Garmin Connect picks it up via your Strava↔Garmin link.
              </p>
            )}
          </>
        )}

        {/* ============ STATS ============ */}
        {tab === "stats" && (
          <>
            <Label>Training map</Label>
            <Card><Heatmap workouts={data.workouts} /></Card>

            <Label>Weekly volume (kg)</Label>
            <Card><Bars workouts={data.workouts} /></Card>

            <Label right={
              <select value={chartEx} onChange={e => setChartEx(e.target.value)} style={{ ...input, padding: "8px 10px", fontSize: 13.5, maxWidth: 220 }}>
                <option value="">Choose exercise…</option>
                {Object.keys(exerciseHistory).sort().map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            }>Exercise progress</Label>
            <Card>
              {chartEx
                ? <LineChart unit="kg" color={C.clay} points={exerciseHistory[chartEx].map(p => ({ v: p.max, label: fmtDate(p.date) }))} />
                : <p style={{ color: C.sub, fontSize: 13.5 }}>Pick an exercise above to see your top working weight per session.</p>}
            </Card>

            <Label>Body weight</Label>
            <Card>
              <LineChart unit="kg" color={C.water} points={data.metrics.map(m => ({ v: m.kg, label: fmtDate(m.date) }))} />
              <p style={{ fontSize: 12.5, color: C.sub, marginTop: 8 }}>Log your weight on the Today tab — once a week at the same time of day gives the cleanest line.</p>
            </Card>
          </>
        )}
      </main>

      {/* rest timer bar */}
      {rest !== null && (
        <div style={{
          position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 20,
          background: C.ink, color: C.bg, padding: "14px 18px",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 14,
        }}>
          <span style={{ fontFamily: disp, fontSize: 22, letterSpacing: "0.1em", minWidth: 64, textAlign: "center" }}>
            {rest > 0 ? `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, "0")}` : "GO ✦"}
          </span>
          <span style={{ fontFamily: disp, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.7 }}>
            {rest > 0 ? "Rest" : "Next set"}
          </span>
          {rest > 0 && <Btn small onClick={() => setRest(r => r + 15)} style={{ borderColor: C.sub, color: C.bg }}>+15s</Btn>}
          <Btn small onClick={() => setRest(null)} style={{ borderColor: C.sub, color: C.bg }}>{rest > 0 ? "Skip" : "Dismiss"}</Btn>
        </div>
      )}

      <footer style={{ textAlign: "center", padding: "0 0 40px", fontFamily: disp, letterSpacing: "0.3em", textTransform: "uppercase", fontSize: 10, color: C.sub }}>
        Wildwood · Raw power, resilient strength
      </footer>
    </div>
  );
}
