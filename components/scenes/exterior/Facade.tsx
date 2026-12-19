import { SITE, STATION_BOARD } from "@/data/site";
import Clock from "./Clock";
import { arch, C, range } from "./draw";

/** Domed kiosk (chhatri). Origin is the centre of its floor. */
function Chhatri({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.line} strokeWidth={2 / s}>
      <path d="M-30 0v-40h60v40z" fill="#8c5a3c" />
      <path d="M-30 0v-40h7v40zM-11 0v-40h6v40zM6 0v-40h6v40zM23 0v-40h7v40z" fill={C.stoneLit} />
      <path d="M-30-30q10-10 20-10M-8-40q8 0 15 0M30-30q-10-10-20-10" fill="none" />
      <path d="M-42-40h84l-8-10h-68z" fill={C.stoneShade} />
      <path d="M-28-50C-40-74-22-92 0-112 22-92 40-74 28-50z" fill={C.stone} />
      <path d="M6-105C24-88 36-72 28-50H12C22-70 16-88 6-105z" fill={C.stoneShade} stroke="none" />
      <path d="M-14-50C-22-72-12-92 0-112 12-92 22-72 14-50" fill="none" strokeWidth={1.4 / s} />
      <path d="M0-112v-20" strokeWidth={3.5 / s} />
      <circle cy="-120" r="4.5" fill={C.sign} />
    </g>
  );
}

/** One bay of a wing: shuttered pair above, arcade arch below. */
function Bay({ x, i }: { x: number; i: number }) {
  const open = i % 3 === 1;
  return (
    <g stroke={C.line} strokeWidth="2">
      <path d={arch(x, 70, 560, 494, 462)} fill={C.brick} />
      <path d={arch(x, 56, 560, 496, 471)} fill={C.dark} />
      {/* Louvred shutters, some left open */}
      <path d={open ? `M${x - 28} 500h-12v60h12zM${x + 28} 500h12v60h-12z` : `M${x - 27} 500h25v59h-25zM${x + 2} 500h25v59h-25z`} fill={C.louvre} />
      {!open && range(6).map((r) => <path key={r} d={`M${x - 23} ${508 + r * 9}h17M${x + 6} ${508 + r * 9}h17`} strokeWidth="1.4" stroke="#33504a" />)}
      <path d={`M${x - 36} 560h72v7h-72z`} fill={C.stoneLit} />
      {/* Sun-faded streak under the sill */}
      <path d={`M${x - 20} 567l3 ${18 + (i % 3) * 7} 5-${10 + i} 4 ${14 + i * 2} 3-${22 + i}z`} fill={C.stoneDeep} opacity=".45" stroke="none" />

      <path d={arch(x, 78, 722, 652, 610)} fill={C.brick} />
      {range(5).map((k) => (
        <path key={k} d={`M${x} 652L${(x + Math.cos(Math.PI * (0.14 + k * 0.18)) * 40).toFixed(1)} ${(652 - Math.sin(Math.PI * (0.14 + k * 0.18)) * 42).toFixed(1)}`} stroke={C.stoneLit} strokeWidth="5" />
      ))}
      <path d={arch(x, 60, 722, 654, 622)} fill={C.dark} />
      <path d={`M${x - 30} 722v-58q12 4 12 58z`} fill="#4a2d20" stroke="none" />
    </g>
  );
}

function Wing({ x, flip }: { x: number; flip?: boolean }) {
  const bays = [0, 1, 2, 3, 4];
  return (
    <g id={flip ? "wing-right" : "wing-left"}>
      <path d={`M${x} 722V436h450v286z`} fill={C.stone} stroke={C.line} strokeWidth="2.5" />
      {/* Striped courses of brick */}
      <path d={`M${x} 578h450M${x} 592h450M${x} 700h450M${x} 712h450`} stroke={C.brick} strokeWidth="5" opacity=".8" />
      <path d={`M${x} 452h450`} stroke={C.brick} strokeWidth="6" />
      {bays.map((i) => <Bay key={i} x={x + 45 + i * 90} i={flip ? i + 1 : i} />)}
      {/* Pilasters */}
      {[1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${x + i * 90 - 5} 436h10v286h-10z`} fill={C.stoneLit} stroke={C.line} strokeWidth="1.6" />
      ))}
      {/* Chajja: the deep sun-shade eave, with its shadow */}
      <path d={`M${x} 446h450v12h-450z`} fill={C.stoneDeep} opacity=".55" />
      <path d={`M${x - 8} 434h466l-6 12h-454z`} fill={C.stoneLit} stroke={C.line} strokeWidth="2" />
      {range(23).map((i) => <path key={i} d={`M${x + 4 + i * 20} 446h7l-2 8h-5z`} fill={C.stoneShade} stroke={C.line} strokeWidth="1" />)}
      {/* Parapet merlons; one has fallen off and nobody has filed the form */}
      <path d={`M${x} 434v-14h450v14z`} fill={C.stone} stroke={C.line} strokeWidth="2" />
      {range(15).map((i) =>
        i === (flip ? 10 : 4) ? null : (
          <path key={i} d={`M${x + 5 + i * 30} 420v-12q0-8 10-14 10 6 10 14v12z`} fill={C.stoneLit} stroke={C.line} strokeWidth="1.8" />
        ),
      )}
      {/* Plaster gone, brick showing */}
      <g transform={flip ? `translate(${x + 318} 586)` : `translate(${x + 206} 588)`}>
        <path d="M0 0l14-7 18 3 9 12-4 16-16 6-19-5-6-13z" fill={C.brick} stroke={C.stoneDeep} strokeWidth="2" />
        <path d="M2 8h34M0 17h36M12 0v8M24 8v9M10 17v9" stroke={C.brickShade} strokeWidth="1.5" />
      </g>
    </g>
  );
}

function Pavilion({ x }: { x: number }) {
  return (
    <g stroke={C.line} strokeWidth="2.5">
      <path d={`M${x - 56} 722V392h112v330z`} fill={C.stone} />
      <path d={`M${x + 26} 722V392h30v330z`} fill={C.stoneShade} stroke="none" />
      <path d={`M${x - 56} 722V392h112v330z`} fill="none" />
      <path d={`M${x - 56} 452h112M${x - 56} 578h112M${x - 56} 592h112`} stroke={C.brick} strokeWidth="6" />
      <path d={arch(x, 66, 560, 486, 446)} fill={C.brick} />
      <path d={arch(x, 50, 560, 488, 458)} fill={C.dark} />
      <path d={arch(x, 72, 722, 650, 606)} fill={C.brick} />
      <path d={arch(x, 54, 722, 652, 620)} fill={C.dark} />
      <path d={`M${x - 66} 380h132l-8 14h-116z`} fill={C.stoneLit} />
      <Chhatri x={x} y={380} s={1.15} />
    </g>
  );
}

/** Cast-iron awning with the serrated timber valance every station has. */
function Awning({ x, w }: { x: number; w: number }) {
  const n = Math.round(w / 14);
  const step = w / n;
  return (
    <g>
      <path d={`M${x} 722V616M${x + w / 3} 722V616M${x + (2 * w) / 3} 722V616M${x + w} 722V616`} stroke={C.line} strokeWidth="8" />
      <path d={`M${x} 722V616M${x + w / 3} 722V616M${x + (2 * w) / 3} 722V616M${x + w} 722V616`} stroke="#35524a" strokeWidth="4.5" />
      {range(4).map((i) => {
        const cx = x + (i * w) / 3;
        return <path key={i} d={`M${cx - 26} 618q22 2 26 28 4-26 26-28M${cx - 8} 722h16v-9h-16z`} fill={i ? "none" : "none"} stroke={C.line} strokeWidth="3" />;
      })}
      <path d={`M${x - 14} 604l14-26h${w}l14 26z`} fill="#8f9a86" stroke={C.line} strokeWidth="2.5" />
      {range(n).map((i) => (
        <path key={i} d={`M${(x + i * step + 4).toFixed(1)} 579L${(x - 12 + i * (step * ((w + 24) / w)) + 4).toFixed(1)} 603`} stroke="#6f7a68" strokeWidth="1.8" />
      ))}
      <path d={`M${x + w * 0.3} 580l34 0 6 22-44 0z`} fill="#a8613a" opacity=".75" />
      <path
        d={`M${x - 14} 604h${w + 28}v7${range(n).map(() => `l${(-(w + 28) / n / 2).toFixed(2)} 10l${(-(w + 28) / n / 2).toFixed(2)} -10`).join("")}z`}
        fill={C.stoneLit}
        stroke={C.line}
        strokeWidth="1.8"
      />
    </g>
  );
}

export default function Facade() {
  return (
    <svg id="layer-facade" className="world-svg" viewBox="0 0 1600 900" aria-hidden="true">
      {/* Boundary wall and railings, so the building never just stops */}
      <g stroke={C.line} strokeWidth="2">
        <path d="M-500 722v-62h560v62zM1540 722v-62h560v62z" fill={C.stoneShade} />
        <path d="M-500 660h560v-9h-560zM1540 660h560v-9h-560z" fill={C.stoneLit} />
        {range(24).map((i) => <path key={i} d={`M${-490 + i * 23} 651v-40M${1552 + i * 23} 651v-40`} stroke={C.iron} strokeWidth="4" />)}
        <path d="M-500 622h560M1540 622h560" stroke={C.iron} strokeWidth="3" />
      </g>

      <Wing x={150} />
      <Wing x={1000} flip />
      <Pavilion x={100} />
      <Pavilion x={1500} />

      {/* Central block */}
      <g id="central-block" stroke={C.line} strokeWidth="2.5">
        {/* Stops behind the porch, so the main arch is a real opening */}
        <path d="M604 570V262h392v308z" fill={C.stone} />
        <path d="M604 300h392M604 316h392" stroke={C.brick} strokeWidth="6" />
        {[668, 932].map((x) => (
          <g key={x}>
            <path d={arch(x, 72, 420, 366, 328)} fill={C.brick} />
            <path d={arch(x, 56, 420, 368, 338)} fill={C.dark} />
            <path d={`M${x} 340v80M${x - 28} 376h56`} stroke={C.stoneLit} strokeWidth="3" />
          </g>
        ))}
        {/* Great fan window behind the sign */}
        <path d={arch(800, 148, 430, 384, 322)} fill={C.brick} />
        <path d={arch(800, 124, 430, 386, 334)} fill="#4b3a33" />
        {range(7).map((i) => (
          <path key={i} d={`M800 430L${(800 + Math.cos(Math.PI * (0.1 + i * 0.133)) * 62).toFixed(1)} ${(430 - Math.sin(Math.PI * (0.1 + i * 0.133)) * 94).toFixed(1)}`} stroke={C.stoneLit} strokeWidth="2.6" />
        ))}
        <path d="M594 262h412l-9-13H603z" fill={C.stoneLit} />
        <path d="M604 262h392v10H604z" fill={C.stoneDeep} opacity=".6" stroke="none" />
        {range(13).map((i) =>
          Math.abs(i - 6) < 3 ? null : <path key={i} d={`M${609 + i * 30} 249v-10q0-8 10-14 10 6 10 14v10z`} fill={C.stoneLit} strokeWidth="1.8" />,
        )}
      </g>

      {/* Flanking turrets */}
      {[604, 996].map((x) => (
        <g key={x} stroke={C.line} strokeWidth="2.5">
          <path d={`M${x - 25} 722V236h50v486z`} fill={C.stoneLit} />
          <path d={`M${x + 8} 722V236h17v486z`} fill={C.stoneShade} stroke="none" />
          <path d={`M${x - 8} 722V236M${x + 8} 722V236`} strokeWidth="1.4" />
          <path d={`M${x - 25} 280h50M${x - 25} 294h50M${x - 25} 340h50M${x - 25} 354h50`} stroke={C.brick} strokeWidth="6" />
          <path d={`M${x - 25} 722V236h50v486z`} fill="none" />
          <path d={`M${x - 34} 236h68l-6 11h-56z`} fill={C.stoneLit} />
          <Chhatri x={x} y={236} s={0.9} />
        </g>
      ))}

      {/* Clock tower */}
      <g id="clock-tower" stroke={C.line} strokeWidth="2.5">
        <path d="M736 250V122h128v128z" fill={C.stone} />
        <path d="M838 250V122h26v128z" fill={C.stoneShade} stroke="none" />
        <path d="M736 138h128M736 246h128" stroke={C.brick} strokeWidth="7" />
        <path d="M736 250V122h128v128z" fill="none" />
        <path d="M724 122h152l-9-12H733z" fill={C.stoneLit} />
        <path d="M742 152h12v84h-12zM846 152h12v84h-12z" fill={C.stoneLit} strokeWidth="1.8" />
        <Chhatri x={800} y={110} s={0.82} />
      </g>
      <Clock />

      <Awning x={170} w={372} />
      <Awning x={1058} w={372} />

      {/* Porch */}
      <g id="porch" stroke={C.line} strokeWidth="2.5">
        <path fillRule="evenodd" d={`M548 722V556h504v166z${arch(800, 176, 722, 648, 572)}${arch(630, 92, 722, 654, 606)}${arch(970, 92, 722, 654, 606)}`} fill={C.stoneLit} />
        <path d={arch(630, 92, 722, 654, 606) + arch(970, 92, 722, 654, 606)} fill={C.dark} />
        {/* Striped voussoirs */}
        {range(11).map((i) => {
          const a = Math.PI * (0.02 + i * 0.096);
          const c = Math.cos(a);
          const s = Math.sin(a);
          return (
            <path key={i} d={`M${(800 + c * 90).toFixed(1)} ${(648 - s * 72).toFixed(1)}L${(800 + c * 108).toFixed(1)} ${(648 - s * 88).toFixed(1)}`} stroke={C.brick} strokeWidth="13" />
          );
        })}
        <path d="M712 722v-74h-14v74zM888 722v-74h14v74z" fill={C.stone} />
        <path d="M548 596h36M676 596h20M904 596h20M1016 596h36" stroke={C.brick} strokeWidth="6" />
        <path d="M734 612a13 13 0 1 1-.1 0z" fill={C.brick} transform="translate(-52 -24)" />
        <path d="M734 612a13 13 0 1 1-.1 0z" fill={C.brick} transform="translate(184 -24)" />
        {/* Hand-painted fascia board */}
        <path d="M536 556h528v-40H536z" fill="#6b1f24" />
        <path d="M542 550h516v-28H542z" fill="none" stroke="#e8c98a" strokeWidth="1.6" />
        <path d="M1030 516l12 9-6 8 10 10-4 13h22v-40z" fill="#8a5a3c" stroke="none" />
        <path d="M536 556h528v-40H536z" fill="none" />
        <text x="800" y="543.5" textAnchor="middle" fill="#fbe9bf" stroke="none" fontSize="23.5" fontWeight="600" letterSpacing=".4" style={{ fontFamily: "var(--font-sign)", fontStretch: "92%" }}>
          {SITE.tagline}
        </text>
      </g>

      {/* Station name board on its iron legs */}
      <g id="name-board">
        <path d="M560 516V398M1040 516V398M640 516v-20M960 516v-20M560 470l60 46M1040 470l-60 46" stroke={C.line} strokeWidth="8" />
        <path d="M528 378h544v120H528z" fill={C.sign} stroke={C.line} strokeWidth="3" />
        <path d="M537 387h526v102H537z" fill="none" stroke="#15120e" strokeWidth="4" />
        <g textAnchor="middle" fill="#15120e" style={{ fontFamily: "var(--font-sign)", fontStretch: "80%" }}>
          <text x="800" y="411" fontSize="23" fontWeight="700" lang="hi">{STATION_BOARD.hindi}</text>
          <text x="800" y="460" fontSize="59" fontWeight="800" letterSpacing="1">{STATION_BOARD.english}</text>
          <text x="676" y="479.5" fontSize="15" style={{ fontFamily: "var(--font-urdu)" }} lang="ur">{STATION_BOARD.urdu}</text>
          <text x="868" y="481" fontSize="17" fontWeight="600" style={{ fontStretch: "88%" }}>{STATION_BOARD.altitude}</text>
        </g>
        {/* Chipped enamel and what the monsoon did to it */}
        <path d="M528 378h26l-8 7 4 8-13 2-2 13-7 4zM1072 498h-34l9-7-3-9 14-1 4-15 10-5z" fill="#8a4423" stroke={C.line} strokeWidth="1.2" />
        <path d="M1046 408l7-4 5 6-5 7zM566 474l6-3 4 5-6 4z" fill="#8a4423" />
        <path d="M548 498l3 30 4-18 3 26 3-38zM1034 498l3 24 4-12 2 22 4-34z" fill="#8a4423" opacity=".5" />
      </g>

      {/* Pigeon droppings have their own heritage status */}
      <path d="M700 378v9M706 378v5M948 378v7M742 250v12M858 250v9" stroke="#fffaf0" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** The dark passage seen through the open main arch before he starts walking. The hall fades in over it. */
export function Passage() {
  return (
    <svg className="world-svg" viewBox="0 0 1600 900" aria-hidden="true">
      <g id="passage" stroke={C.line} strokeWidth="2.5">
        <path d={arch(800, 176, 722, 648, 572)} fill="#3a241a" />
        {/* Light from the platforms at the far end of the concourse */}
        <path d={arch(800, 112, 722, 664, 612)} fill="#5c3a26" strokeWidth="1.5" />
        <path d={arch(800, 64, 718, 680, 644)} fill="#f2b45c" strokeWidth="1.5" />
        <path d="M768 718l-34 4h132l-34-4z" fill="#f2b45c" stroke="none" opacity=".6" />
        <path d="M790 718v-16q0-6 5-6t5 6v16zM806 718v-13q0-5 4-5t4 5v13z" fill={C.dark} stroke="none" />
      </g>
    </svg>
  );
}
