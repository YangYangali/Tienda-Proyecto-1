import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

// Cortes de escena detectados en el vídeo original (segundos)
const CORTES = [0, 6.67, 13.83, 27.7, 32.63, 43.47, 50.1, 55.2, 58.23, 62.43, 68.7, 82.87, 89.67, 93.67];
export const DURACION_MENTIR = s(CORTES[CORTES.length - 1]);

const C = {
  tinta: "#1f2a44",
  crema: "#fbf6ec",
  azul: "#4f7cac",
  azulClaro: "#cfe3f2",
  oro: "#e9b949",
  rojo: "#c0392b",
  piel: "#f1c7a0",
  gris: "#7d8597",
};

// ---------- utilidades ----------
const useEntrada = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 14 } });
};

const Titulo: React.FC<{ children: React.ReactNode; top?: number; color?: string; size?: number; delay?: number }> = ({
  children,
  top = 220,
  color = C.tinta,
  size = 84,
  delay = 0,
}) => {
  const p = useEntrada(delay);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        fontSize: size,
        fontWeight: 900,
        lineHeight: 1.15,
        color,
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Fondo: React.FC<{ color: string; children?: React.ReactNode }> = ({ color, children }) => (
  <AbsoluteFill style={{ background: color, fontFamily: "Helvetica, Arial, sans-serif", overflow: "hidden" }}>
    {children}
  </AbsoluteFill>
);

// Personaje sencillo de frente / perfil, con nariz variable (mentira)
const Persona: React.FC<{
  x: number;
  y: number;
  escala?: number;
  nariz?: number; // largo de nariz extra
  color?: string;
  mirada?: 1 | -1;
  brazoArriba?: boolean;
}> = ({ x, y, escala = 1, nariz = 0, color = C.azul, mirada = 1, brazoArriba = false }) => (
  <g transform={`translate(${x} ${y}) scale(${escala * mirada} ${escala})`}>
    {/* piernas */}
    <rect x={-38} y={170} width={30} height={170} rx={14} fill={C.tinta} />
    <rect x={8} y={170} width={30} height={170} rx={14} fill={C.tinta} />
    {/* cuerpo */}
    <rect x={-60} y={10} width={120} height={180} rx={40} fill={color} />
    {/* brazos */}
    <rect x={-82} y={30} width={26} height={140} rx={13} fill={color} />
    <g transform={brazoArriba ? "rotate(-140 69 40)" : ""}>
      <rect x={56} y={30} width={26} height={140} rx={13} fill={color} />
    </g>
    {/* cabeza */}
    <circle cx={0} cy={-50} r={60} fill={C.piel} />
    <path d="M-60 -60 Q-50 -125 10 -115 Q60 -110 60 -60 Q30 -90 -60 -60Z" fill="#5a3b26" />
    <circle cx={22} cy={-55} r={7} fill={C.tinta} />
    {/* nariz */}
    <path d={`M52 -48 L${70 + nariz} -38 L52 -28 Z`} fill="#e0a77e" />
    <path d="M10 -15 Q25 -8 40 -18" stroke={C.tinta} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

const Cita: React.FC<{ texto: string; ref_: string; fondo: string }> = ({ texto, ref_, fondo }) => {
  const frame = useCurrentFrame();
  const p = useEntrada(5);
  const letras = Math.floor(interpolate(frame, [10, 10 + texto.length * 1.2], [0, texto.length], { extrapolateRight: "clamp" }));
  return (
    <Fondo color={fondo}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* pergamino */}
        <g transform={`translate(540 620) scale(${p})`}>
          <rect x={-200} y={-260} width={400} height={520} rx={30} fill="#f3e2b8" stroke="#b08a4a" strokeWidth={8} />
          <rect x={-230} y={-290} width={460} height={60} rx={30} fill="#d9bf86" />
          <rect x={-230} y={230} width={460} height={60} rx={30} fill="#d9bf86" />
          {[...Array(7)].map((_, i) => (
            <rect key={i} x={-150} y={-180 + i * 60} width={i % 2 ? 240 : 300} height={14} rx={7} fill="#c8a868" />
          ))}
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 90,
          right: 90,
          textAlign: "center",
          fontSize: 70,
          fontWeight: 700,
          fontStyle: "italic",
          color: C.tinta,
          lineHeight: 1.25,
        }}
      >
        “{texto.slice(0, letras)}”
      </div>
      <div
        style={{
          position: "absolute",
          top: 1560,
          width: "100%",
          textAlign: "center",
          fontSize: 56,
          fontWeight: 800,
          color: C.rojo,
          opacity: interpolate(frame, [texto.length * 1.2 + 10, texto.length * 1.2 + 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {ref_}
      </div>
    </Fondo>
  );
};

// ---------- escenas ----------
const EscenaPregunta: React.FC = () => {
  const frame = useCurrentFrame();
  const bote = Math.abs(Math.sin(frame / 8)) * -30;
  return (
    <Fondo color={C.crema}>
      <Titulo>¿Mentir es siempre pecado?</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Persona x={540} y={1100} escala={1.6} />
        <text x={680} y={820 + bote} fontSize={220} fontWeight={900} fill={C.rojo}>
          ?
        </text>
      </svg>
    </Fondo>
  );
};

const EscenaPan: React.FC = () => {
  const frame = useCurrentFrame();
  const avance = interpolate(frame, [0, s(7)], [0, 180], { extrapolateRight: "clamp" });
  const grito = useEntrada(s(1.5));
  return (
    <Fondo color="#fff3dc">
      <Titulo top={180}>¿Y si es para hacer un bien?</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <rect x={0} y={1440} width={1080} height={480} fill="#e8d3ad" />
        {/* mostrador con panes */}
        <rect x={60} y={1130} width={330} height={310} rx={20} fill="#a86b3c" />
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={130 + i * 95} cy={1115} rx={48} ry={30} fill="#d99a4e" />
        ))}
        {/* hombre llevando pan */}
        <g transform={`translate(${avance} 0)`}>
          <Persona x={470} y={1100} escala={1.1} color="#8a6d4b" mirada={-1} />
          <ellipse cx={420} cy={1110} rx={45} ry={28} fill="#d99a4e" />
        </g>
        {/* guardia */}
        <Persona x={900} y={1100} escala={1.1} color="#2b4c7e" mirada={-1} brazoArriba />
        <g transform={`translate(860 760) scale(${grito})`}>
          <ellipse cx={0} cy={0} rx={150} ry={90} fill="white" stroke={C.tinta} strokeWidth={6} />
          <text x={0} y={25} textAnchor="middle" fontSize={76} fontWeight={900} fill={C.rojo}>
            ¡Oye!
          </text>
        </g>
      </svg>
    </Fondo>
  );
};

const EscenaSombras: React.FC = () => {
  const frame = useCurrentFrame();
  const nariz = interpolate(frame, [s(1), s(10)], [0, 260], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return (
    <Fondo color={C.azul}>
      <Titulo color="white">La mentira deja su sombra</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <circle cx={700} cy={1000} r={420} fill="rgba(255,255,255,0.12)" />
        {/* sombras con nariz larga */}
        <g opacity={0.45}>
          <Persona x={640} y={1060} escala={1.35} color="#1d2f4d" nariz={nariz} />
          <Persona x={880} y={1060} escala={1.35} color="#1d2f4d" nariz={nariz * 0.6} mirada={-1} />
        </g>
        <Persona x={260} y={1180} escala={1} color="white" brazoArriba />
        <Persona x={460} y={1180} escala={1} color="#e8eef5" mirada={-1} />
      </svg>
    </Fondo>
  );
};

const EscenaMartillo: React.FC = () => {
  const frame = useCurrentFrame();
  const golpe = Math.sin(frame / 5);
  const ang = interpolate(golpe, [-1, 1], [-60, 10]);
  const grietas = Math.min(1, frame / s(3));
  return (
    <Fondo color={C.crema}>
      <Titulo>La mentira rompe la verdad</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* bloque VERDAD */}
        <rect x={420} y={1000} width={460} height={300} rx={24} fill="#cfd3da" stroke={C.gris} strokeWidth={8} />
        <text x={650} y={1175} textAnchor="middle" fontSize={92} fontWeight={900} fill={C.tinta}>
          VERDAD
        </text>
        <path
          d="M650 1000 L620 1080 L680 1130 L630 1210 L660 1300"
          stroke={C.tinta}
          strokeWidth={8}
          fill="none"
          strokeDasharray={500}
          strokeDashoffset={500 * (1 - grietas)}
        />
        {/* martillo MENTIRA */}
        <g transform={`rotate(${ang} 260 1300)`}>
          <rect x={245} y={850} width={30} height={450} rx={12} fill="#7a4a24" />
          <rect x={170} y={780} width={260} height={130} rx={16} fill="#3c3c46" />
          <text x={300} y={862} textAnchor="middle" fontSize={44} fontWeight={900} fill="white">
            MENTIRA
          </text>
        </g>
      </svg>
    </Fondo>
  );
};

const EscenaPensar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Fondo color="#f4f4f2">
      <Titulo>¿El fin justifica los medios?</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* silueta sentada pensando */}
        <g transform="translate(540 1150)" fill="#2d2d33">
          <circle cx={30} cy={-260} r={75} />
          <path d="M-60 -180 Q30 -210 90 -150 L120 40 L-90 60 Z" />
          <path d="M-90 40 L160 30 L230 210 L180 230 L120 100 L-80 110 Z" />
          <path d="M110 -120 Q150 -60 100 -200" stroke="#2d2d33" strokeWidth={40} fill="none" strokeLinecap="round" />
          <rect x={-200} y={230} width={500} height={24} rx={12} fill="#bbb" />
        </g>
        {/* pensamientos */}
        {[0, 1, 2].map((i) => {
          const o = interpolate((frame - i * 20) % 120, [0, 30, 90, 120], [0, 1, 1, 0], { extrapolateLeft: "clamp" });
          return <circle key={i} cx={720 + i * 70} cy={780 - i * 90} r={18 + i * 14} fill={C.gris} opacity={o} />;
        })}
      </svg>
    </Fondo>
  );
};

const EscenaJesus: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Fondo color="#fdf1d8">
      <Titulo top={200}>Jesús enseña la verdad</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* rayos */}
        <g transform={`translate(540 1000) rotate(${frame * 0.3})`}>
          {[...Array(16)].map((_, i) => (
            <rect key={i} x={-12} y={-700} width={24} height={360} fill={C.oro} opacity={0.35} transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
        <circle cx={540} cy={860} r={130} fill="none" stroke={C.oro} strokeWidth={18} />
        <circle cx={540} cy={900} r={95} fill={C.piel} />
        <path d="M445 900 Q450 790 540 790 Q630 790 635 900 L620 990 Q540 1040 460 990 Z" fill="#6b4226" opacity={0.85} />
        <circle cx={540} cy={905} r={80} fill={C.piel} />
        <path d="M400 1100 Q540 990 680 1100 L740 1600 L340 1600 Z" fill="#c0392b" />
        <path d="M470 1050 L610 1050 L640 1600 L440 1600 Z" fill="#fbf6ec" />
      </svg>
    </Fondo>
  );
};

const EscenaVerdadVence: React.FC = () => {
  const frame = useCurrentFrame();
  const rasgado = interpolate(frame, [s(1), s(3)], [0, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const brillo = 0.6 + 0.4 * Math.sin(frame / 6);
  return (
    <Fondo color="#2a1f1a">
      <Titulo color="white">La verdad vence a la mentira</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* cruz luminosa */}
        <g opacity={brillo}>
          <circle cx={540} cy={1000} r={300} fill={C.oro} opacity={0.25} />
        </g>
        <rect x={510} y={720} width={60} height={560} rx={10} fill={C.oro} />
        <rect x={380} y={850} width={320} height={60} rx={10} fill={C.oro} />
        {/* pergamino MENTIRA roto */}
        <g transform={`translate(${-rasgado} ${rasgado / 2}) rotate(${-rasgado / 6} 300 1500)`}>
          <rect x={170} y={1400} width={260} height={160} fill="#8a7a5c" />
          <text x={300} y={1500} textAnchor="middle" fontSize={50} fontWeight={900} fill="#2a1f1a">MENT</text>
        </g>
        <g transform={`translate(${rasgado} ${rasgado / 2}) rotate(${rasgado / 6} 560 1500)`}>
          <rect x={430} y={1400} width={200} height={160} fill="#8a7a5c" />
          <text x={530} y={1500} textAnchor="middle" fontSize={50} fontWeight={900} fill="#2a1f1a">IRA</text>
        </g>
        <text x={540} y={1720} textAnchor="middle" fontSize={96} fontWeight={900} fill={C.oro}>
          VERDAD
        </text>
      </svg>
    </Fondo>
  );
};

const EscenaEspiritu: React.FC = () => {
  const frame = useCurrentFrame();
  const aleteo = Math.sin(frame / 4) * 25;
  const sube = Math.sin(frame / 20) * 20;
  return (
    <Fondo color="#fff8e1">
      <Titulo>El Espíritu Santo nos guía a la verdad</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(540 ${1050 + sube})`}>
          {[...Array(24)].map((_, i) => (
            <rect key={i} x={-6} y={-520} width={12} height={260} fill={C.oro} opacity={0.5} transform={`rotate(${i * 15 + frame * 0.2})`} />
          ))}
          <circle r={250} fill={C.oro} opacity={0.3} />
          {/* paloma */}
          <g transform={`rotate(${-aleteo} -20 -20)`}>
            <path d="M-20 -20 Q-200 -220 -330 -90 Q-200 -100 -20 20 Z" fill="white" stroke="#d9c58a" strokeWidth={5} />
          </g>
          <g transform={`rotate(${aleteo} 20 -20)`}>
            <path d="M20 -20 Q200 -220 330 -90 Q200 -100 20 20 Z" fill="white" stroke="#d9c58a" strokeWidth={5} />
          </g>
          <ellipse cx={0} cy={30} rx={60} ry={110} fill="white" stroke="#d9c58a" strokeWidth={5} />
          <circle cx={0} cy={-90} r={45} fill="white" stroke="#d9c58a" strokeWidth={5} />
          <path d="M-12 -55 L0 -25 L12 -55 Z" fill={C.oro} />
          <path d="M-40 130 L0 230 L40 130 Z" fill="white" stroke="#d9c58a" strokeWidth={5} />
        </g>
      </svg>
    </Fondo>
  );
};

const EscenaCaraACara: React.FC = () => {
  const frame = useCurrentFrame();
  const nariz = interpolate(frame, [0, s(12)], [0, 320], { extrapolateRight: "clamp" });
  const duda = useEntrada(s(2));
  return (
    <Fondo color={C.azulClaro}>
      <Titulo>Cada mentira hace crecer la desconfianza</Titulo>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <circle cx={540} cy={1150} r={400} fill="white" opacity={0.5} />
        <Persona x={260} y={1150} escala={1.7} color="#2c3e50" nariz={nariz / 1.7} />
        <Persona x={830} y={1150} escala={1.7} color="#34495e" mirada={-1} />
        <text x={860} y={830} fontSize={180} fontWeight={900} fill={C.azul} opacity={duda} textAnchor="middle">
          ?
        </text>
      </svg>
    </Fondo>
  );
};

const EscenaFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const p = useEntrada(0);
  return (
    <Fondo color={C.tinta}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(540 950) scale(${p})`}>
          <circle r={260} fill={C.oro} opacity={0.2 + 0.1 * Math.sin(frame / 5)} />
          <rect x={-30} y={-200} width={60} height={400} rx={10} fill={C.oro} />
          <rect x={-130} y={-110} width={260} height={60} rx={10} fill={C.oro} />
        </g>
      </svg>
      <Titulo top={300} color="white" size={96}>
        Mentir es siempre pecado
      </Titulo>
      <Titulo top={1380} color={C.oro} size={72} delay={15}>
        Vive en la verdad
      </Titulo>
    </Fondo>
  );
};

const ESCENAS: React.FC[] = [
  EscenaPregunta,
  EscenaPan,
  EscenaSombras,
  EscenaMartillo,
  EscenaPensar,
  () => <Cita texto="¿Y por qué no hacer el mal para que venga el bien? De ninguna manera" ref_="Romanos 3,8" fondo={C.crema} />,
  EscenaJesus,
  () => <Cita texto="Yo soy el camino, la verdad y la vida" ref_="Juan 14,6" fondo="#fff8e1" />,
  EscenaVerdadVence,
  EscenaEspiritu,
  EscenaCaraACara,
  () => <Cita texto="¿Cómo creerán en Aquel de quien no han oído?" ref_="Romanos 10,14" fondo={C.crema} />,
  EscenaFinal,
];

// Fundido de entrada/salida de cada escena
const ConFundido: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 8, dur - 8, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const MentirPecado: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    <Audio src={staticFile("audio-mentir.mp3")} />
    {ESCENAS.map((Escena, i) => {
      const from = s(CORTES[i]);
      const dur = s(CORTES[i + 1]) - from;
      return (
        <Sequence key={i} from={from} durationInFrames={dur}>
          <ConFundido dur={dur}>
            <Escena />
          </ConFundido>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

// Frame central de cada escena (para revisar fotogramas clave)
export const FRAMES_CLAVE = CORTES.slice(0, -1).map((c, i) => Math.round((s(c) + s(CORTES[i + 1])) / 2));
