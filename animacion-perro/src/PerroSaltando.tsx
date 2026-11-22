import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Easing,
  useCurrentFrame,
} from "remotion";

// Cada salto: agacharse -> vuelo -> aterrizaje
const INICIO = 20; // pausa inicial
const CICLO = 50; // frames por salto
const SALTOS = 3;
export const DURACION = INICIO + CICLO * SALTOS + 30; // 200 frames

const AGACHE = 10;
const VUELO = 28;
const ALTURA = 260;
const SUELO_Y = 600; // línea del suelo

type Estado = { y: number; escalaX: number; escalaY: number; rot: number; salto: number; enAire: boolean };

const calcular = (frame: number): Estado => {
  const reposo = { y: 0, escalaX: 1, escalaY: 1, rot: 0, salto: -1, enAire: false };
  const t = frame - INICIO;
  if (t < 0 || t >= CICLO * SALTOS) return reposo;

  const salto = Math.floor(t / CICLO);
  const f = t % CICLO;

  // 1) Agacharse (squash)
  if (f < AGACHE) {
    const p = interpolate(f, [0, AGACHE], [0, 1], { easing: Easing.out(Easing.quad) });
    return { ...reposo, salto, escalaX: 1 + 0.15 * p, escalaY: 1 - 0.2 * p };
  }
  // 2) Vuelo (parábola + estirarse)
  if (f < AGACHE + VUELO) {
    const p = (f - AGACHE) / VUELO;
    const y = -ALTURA * 4 * p * (1 - p);
    const estira = Math.abs(1 - 2 * p); // más estirado al despegar/caer
    return {
      y,
      escalaX: 1 - 0.1 * estira,
      escalaY: 1 + 0.15 * estira,
      rot: interpolate(p, [0, 0.5, 1], [-14, 0, 12]),
      salto,
      enAire: true,
    };
  }
  // 3) Aterrizaje (rebote amortiguado)
  const p = (f - AGACHE - VUELO) / (CICLO - AGACHE - VUELO);
  const amort = Math.exp(-5 * p) * Math.cos(p * Math.PI * 3);
  return { ...reposo, salto, escalaX: 1 + 0.18 * amort, escalaY: 1 - 0.22 * amort };
};

const Perro: React.FC<{ enAire: boolean; frame: number }> = ({ enAire, frame }) => {
  const cola = Math.sin(frame * 0.6) * 20;
  const patas = enAire ? 28 : 0;
  const oreja = enAire ? -35 : Math.sin(frame * 0.2) * 5;
  return (
    <svg width={300} height={220} viewBox="0 0 300 220" style={{ overflow: "visible" }}>
      {/* cola */}
      <g transform={`rotate(${cola - 30} 60 100)`}>
        <path d="M60 100 Q20 70 30 40" stroke="#b5651d" strokeWidth={14} fill="none" strokeLinecap="round" />
      </g>
      {/* patas traseras */}
      <g transform={`rotate(${patas} 85 140)`}>
        <rect x={72} y={130} width={22} height={60} rx={10} fill="#a0561a" />
      </g>
      <g transform={`rotate(${patas} 110 140)`}>
        <rect x={98} y={130} width={22} height={60} rx={10} fill="#b5651d" />
      </g>
      {/* patas delanteras */}
      <g transform={`rotate(${-patas} 185 140)`}>
        <rect x={172} y={130} width={22} height={60} rx={10} fill="#a0561a" />
      </g>
      <g transform={`rotate(${-patas} 210 140)`}>
        <rect x={198} y={130} width={22} height={60} rx={10} fill="#b5651d" />
      </g>
      {/* cuerpo */}
      <ellipse cx={150} cy={120} rx={95} ry={45} fill="#c97a2b" />
      <ellipse cx={150} cy={135} rx={60} ry={22} fill="#e8b27a" />
      {/* collar */}
      <rect x={208} y={88} width={14} height={50} rx={6} fill="#d62828" transform="rotate(-20 215 113)" />
      <circle cx={226} cy={132} r={7} fill="#ffd60a" />
      {/* cabeza */}
      <circle cx={245} cy={80} r={42} fill="#c97a2b" />
      {/* oreja */}
      <g transform={`rotate(${oreja} 232 48)`}>
        <ellipse cx={226} cy={70} rx={14} ry={30} fill="#7a3e10" />
      </g>
      {/* hocico */}
      <ellipse cx={282} cy={92} rx={24} ry={18} fill="#e8b27a" />
      <ellipse cx={300} cy={84} rx={9} ry={7} fill="#222" />
      {/* ojo */}
      <circle cx={258} cy={68} r={7} fill="#222" />
      <circle cx={260} cy={66} r={2.5} fill="#fff" />
      {/* boca / lengua */}
      {enAire ? (
        <>
          <path d="M270 104 Q284 116 298 102" stroke="#222" strokeWidth={3} fill="#7a1f1f" />
          <ellipse cx={286} cy={114} rx={7} ry={9} fill="#ff6b8b" />
        </>
      ) : (
        <path d="M272 104 Q284 110 296 102" stroke="#222" strokeWidth={3} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

export const PerroSaltando: React.FC = () => {
  const frame = useCurrentFrame();
  const e = calcular(frame);

  // la sombra se achica cuando el perro sube
  const altura = -e.y / ALTURA;
  const sombraEscala = 1 - 0.6 * altura;

  const contador = e.salto + 1;
  const textoOpacidad = e.salto >= 0 ? 1 : 0;
  const finOpacidad = interpolate(frame, [INICIO + CICLO * SALTOS, INICIO + CICLO * SALTOS + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#87ceeb 0%, #cdeffd 70%)", fontFamily: "sans-serif" }}>
      {/* sol */}
      <div style={{ position: "absolute", top: 60, right: 120, width: 110, height: 110, borderRadius: "50%", background: "#ffd60a", boxShadow: "0 0 60px #ffd60a" }} />
      {/* nubes */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 80 + i * 70,
            left: ((i * 450 + frame * (0.6 + i * 0.3)) % 1500) - 200,
            width: 180,
            height: 55,
            borderRadius: 40,
            background: "white",
            opacity: 0.9,
          }}
        />
      ))}
      {/* césped */}
      <div style={{ position: "absolute", top: SUELO_Y, left: 0, right: 0, bottom: 0, background: "#6abf4b" }} />

      {/* sombra */}
      <div
        style={{
          position: "absolute",
          left: 640 - 110,
          top: SUELO_Y - 15,
          width: 220,
          height: 30,
          borderRadius: "50%",
          background: "rgba(0,0,0,0.25)",
          transform: `scale(${sombraEscala})`,
        }}
      />

      {/* perro */}
      <div
        style={{
          position: "absolute",
          left: 640 - 160,
          top: SUELO_Y - 190,
          transformOrigin: "50% 100%",
          transform: `translateY(${e.y}px) rotate(${e.rot}deg) scale(${e.escalaX}, ${e.escalaY})`,
        }}
      >
        <Perro enAire={e.enAire} frame={frame} />
      </div>

      {/* contador */}
      <div style={{ position: "absolute", top: 40, left: 60, fontSize: 64, fontWeight: 800, color: "#1d3557", opacity: textoOpacidad }}>
        Salto {Math.min(contador, SALTOS)} / {SALTOS}
      </div>
      <div style={{ position: "absolute", width: "100%", top: 260, textAlign: "center", fontSize: 90, fontWeight: 900, color: "#e63946", opacity: finOpacidad }}>
        ¡Guau! 🐶
      </div>
    </AbsoluteFill>
  );
};
