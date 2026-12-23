import points from "./paths.json";

/*
 * إضاءة حيّة فوق صورة الـHero. الإحداثيات في paths.json مُتتبَّعة من الصورة نفسها (1774×887)،
 * فتبقى منطبقة على حواف القوس ومسارات الضوء في كل المقاسات، ومعكوسة معها في العربية.
 */

/** منحنى ناعم يمر بكل النقاط (Catmull-Rom → Bézier). */
function smooth(p: number[][]) {
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] ?? c;
    const r = (n: number) => Math.round(n * 10) / 10;
    d += ` C${r(b[0] + (c[0] - a[0]) / 6)} ${r(b[1] + (c[1] - a[1]) / 6)} ${r(c[0] - (e[0] - b[0]) / 6)} ${r(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`;
  }
  return d;
}

type Light = {
  path: keyof typeof points;
  tone: "cool" | "warm";
  length: number; // طول الومضة من أصل 1000
  delay: number; // ثوانٍ ضمن دورة 18 ثانية
  width: number;
};

const lights: Light[] = [
  { path: "archOuter", tone: "cool", length: 190, delay: 0, width: 3.2 },
  { path: "archInner", tone: "cool", length: 160, delay: -12, width: 2.6 },
  { path: "archRib", tone: "cool", length: 200, delay: -6, width: 2.4 },
  { path: "loopTop", tone: "warm", length: 170, delay: -15, width: 2.8 },
  { path: "loopInner", tone: "cool", length: 170, delay: -9, width: 2.2 },
  { path: "trailMain", tone: "warm", length: 150, delay: -3, width: 4.5 },
  { path: "trailMain", tone: "warm", length: 90, delay: -12, width: 3.5 },
  { path: "trailThin", tone: "warm", length: 130, delay: -8, width: 2 },
];

const tones = {
  cool: { halo: "#38dcff", core: "#ffffff" },
  warm: { halo: "#ffa940", core: "#fffaf0" },
};

export function HeroLights() {
  return (
    <svg
      viewBox="0 0 1774 887"
      className="nh-lights absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
    >
      {lights.map((light, index) => {
        const d = smooth(points[light.path]);
        const style = { animationDelay: `${light.delay}s` };
        const dash = `${light.length} 1400`;
        const tone = tones[light.tone];
        return (
          // ثلاث طبقات بدل مرشّح blur: توهج ناعم دون كلفة إعادة رسم
          <g key={index}>
            <path className="nh-beam" style={style} d={d} pathLength={1000} strokeDasharray={dash} stroke={tone.halo} strokeWidth={light.width * 6} strokeOpacity={0.24} />
            <path className="nh-beam" style={style} d={d} pathLength={1000} strokeDasharray={dash} stroke={tone.halo} strokeWidth={light.width * 2.6} strokeOpacity={0.55} />
            <path className="nh-beam" style={style} d={d} pathLength={1000} strokeDasharray={dash} stroke={tone.core} strokeWidth={light.width * 1.15} />
          </g>
        );
      })}
    </svg>
  );
}
