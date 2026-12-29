// Dollhouse-style drawing for the virtual tour card: a furnished house with the
// front walls cut away and the camera positions a visitor steps between.
// An illustration, not a client's home; swap it for a real tour embed when there is one.
//
// Plan units: x runs along the front of the house, y runs front (0) to back.
// Low, slightly turned camera so it reads as rooms, not a floor plan.
const TURN = (28 * Math.PI) / 180;
const TILT = (27 * Math.PI) / 180;
const U = 34;
const view = (x, y, z = 0) => {
  const across = x * Math.cos(TURN) - y * Math.sin(TURN);
  const deep = x * Math.sin(TURN) + y * Math.cos(TURN);
  return [across * U, -(deep * Math.sin(TILT) + z * Math.cos(TILT)) * U];
};
const pts = (list) => list.map((p) => view(...p).map((n) => n.toFixed(1)).join(",")).join(" ");

const W = 13;
const D = 6.4;
const H = 2.5;
const EDGE = "#8d9097";

const Face = ({ p, fill, stroke = EDGE, w = 1 }) => (
  <polygon points={pts(p)} fill={fill} stroke={stroke} strokeWidth={w} strokeLinejoin="round" />
);

// Wall along x (at depth y) or along y (at position x), from floor to height h.
const WallX = ({ y, a, b, z = 0, h = H, fill = "#33373e" }) => (
  <Face p={[[a, y, z], [b, y, z], [b, y, h], [a, y, h]]} fill={fill} />
);
const WallY = ({ x, a, b, z = 0, h = H, fill = "#24272c" }) => (
  <Face p={[[x, a, z], [x, b, z], [x, b, h], [x, a, h]]} fill={fill} />
);

// Furniture block: the three faces this camera can see (front, left side, top).
const Box = ({ x, y, w, d, h, z = 0, tone = ["#4a4f58", "#3a3e46", "#626873"] }) => (
  <g>
    <Face p={[[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]]} fill={tone[1]} stroke="none" />
    <Face p={[[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]} fill={tone[0]} stroke="none" />
    <Face p={[[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]} fill={tone[2]} stroke="none" />
  </g>
);

const Window = ({ y, a, b }) => (
  <g>
    <WallX y={y} a={a} b={b} z={0.95} h={1.95} fill="#17464d" />
    <line {...seg([(a + b) / 2, y, 0.95], [(a + b) / 2, y, 1.95])} stroke={EDGE} strokeWidth="0.9" />
  </g>
);
const seg = (p, q) => {
  const [x1, y1] = view(...p);
  const [x2, y2] = view(...q);
  return { x1, y1, x2, y2 };
};

const LINEN = ["#a39f97", "#8a867f", "#c9c5bc"];
const STOPS = [[2.1, 1.1], [6.6, 1], [6.5, 3.3], [10.9, 1.1]];

export default function TourGraphic() {
  return (
    <svg
      viewBox="-112 -262 520 270"
      role="img"
      aria-label="Illustration of a virtual tour: a furnished house with the front walls cut away, showing the spots a visitor can step between"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", padding: 14 }}
    >
      <Face p={[[0, 0], [W, 0], [W, D], [0, D]]} fill="#1a1d21" />
      {/* back and right-hand walls */}
      <WallX y={D} a={0} b={W} />
      <Window y={D} a={1.2} b={3} />
      <Window y={D} a={5.6} b={7.6} />
      <Window y={D} a={10.2} b={12} />
      <WallY x={W} a={0} b={D} fill="#2b2e34" />

      {/* right room: dining */}
      <Box x={9.9} y={2.6} w={2} d={1.5} h={0.75} />
      <Box x={9.3} y={3.1} w={0.4} d={0.5} h={0.5} />
      <Box x={12.1} y={3.1} w={0.4} d={0.5} h={0.5} />
      <Box x={9.2} y={5.6} w={3.4} d={0.7} h={0.95} />
      {/* wall between living and dining, with a doorway at the front */}
      <WallY x={8.7} a={2.3} b={D} h={1.7} />

      {/* middle room: living */}
      <Face p={[[5.2, 2.3], [7.9, 2.3], [7.9, 4.4], [5.2, 4.4]]} fill="#22393c" stroke="none" />
      <Box x={5.2} y={5.75} w={2.7} d={0.4} h={1.05} />
      <Box x={5.2} y={4.85} w={2.7} d={0.9} h={0.5} />
      <Box x={7.65} y={4.85} w={0.25} d={0.9} h={0.72} />
      <Box x={5.2} y={4.85} w={0.25} d={0.9} h={0.72} />
      {/* wall between bedroom and living */}
      <WallY x={4.3} a={2.3} b={D} h={1.7} />

      {/* left room: bedroom */}
      <Box x={1.1} y={5.9} w={2.1} d={0.25} h={1.15} />
      <Box x={1.1} y={3.2} w={2.1} d={2.7} h={0.55} tone={LINEN} />
      <Box x={1.25} y={5.2} w={0.8} d={0.5} h={0.14} z={0.55} tone={["#d9d6ce", "#b5b1a9", "#ece9e3"]} />
      <Box x={2.25} y={5.2} w={0.8} d={0.5} h={0.14} z={0.55} tone={["#d9d6ce", "#b5b1a9", "#ece9e3"]} />
      {/* left outside wall is cut low so the rooms stay visible */}
      <Face p={[[0, 0, 0], [0, D, 0], [0, D, 0.35], [0, 0, 0.35]]} fill="#24272c" />
      <WallX y={0} a={0} b={5.7} h={0.35} />
      <WallX y={0} a={7.1} b={W} h={0.35} />

      {[[0, 1], [1, 2], [1, 3]].map(([a, b]) => (
        <line key={`${a}-${b}`} {...seg(STOPS[a], STOPS[b])} stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 5" />
      ))}
      {STOPS.map((s) => {
        const [cx, cy] = view(...s);
        return (
          <g key={s.join()}>
            <ellipse cx={cx} cy={cy} rx="15" ry="7" fill="rgba(11,12,14,0.55)" stroke="var(--orange)" strokeWidth="1.6" />
            <ellipse cx={cx} cy={cy} rx="6.5" ry="3" fill="var(--orange)" />
          </g>
        );
      })}
    </svg>
  );
}
