// Flat-style SVG illustrations for the picture-description trainer.
// Every scene is 800x480 and composed from a handful of reusable primitives,
// so the drawings stay consistent and need no external image files.

const SKIN = ["#f6cfa8", "#e6b184", "#c48f63", "#9a6640", "#6f4a2d"];
const HAIR = ["#2c2118", "#4b3224", "#8a5a2b", "#d8b46a", "#8c3b33", "#6b6b6b"];
const SHIRT = ["#2f6f8f", "#c8553d", "#5b8c5a", "#8a6fbf", "#e0a13c", "#3d5a80", "#d96a8a", "#4f9d9d"];
const PANTS = ["#33415c", "#4a4a4a", "#5c6b73", "#2b3a4a", "#6d5b4a"];

function pick(list, i) {
  return list[i % list.length];
}

/** A flat, front-facing person. (x, y) is the point between the feet. */
export function person(x, y, h, o = {}) {
  const skin = o.skin || pick(SKIN, o.variant || 0);
  const hair = o.hair || pick(HAIR, o.variant || 0);
  const shirt = o.shirt || pick(SHIRT, o.variant || 0);
  const pants = o.pants || pick(PANTS, o.variant || 0);
  const headR = h * 0.085;
  const headCY = y - h + headR;
  const torsoTop = headCY + headR * 1.35;
  const torsoH = h * 0.34;
  const torsoW = h * 0.2;
  const hipY = torsoTop + torsoH;
  const shoulderY = torsoTop + h * 0.05;
  const legW = h * 0.07;
  const armW = h * 0.055;
  const eyeR = Math.max(1.4, h * 0.011);
  let legs = "";
  let arms = "";

  if (o.seated) {
    const kneeX = x + h * 0.22;
    const kneeY = hipY + h * 0.03;
    legs += `<line x1="${x - torsoW * 0.25}" y1="${hipY}" x2="${kneeX}" y2="${kneeY}" stroke="${pants}" stroke-width="${legW}" stroke-linecap="round"/>`;
    legs += `<line x1="${kneeX}" y1="${kneeY}" x2="${kneeX}" y2="${kneeY + h * 0.34}" stroke="${pants}" stroke-width="${legW}" stroke-linecap="round"/>`;
    legs += `<line x1="${x - torsoW * 0.05}" y1="${hipY}" x2="${kneeX + h * 0.06}" y2="${kneeY + h * 0.03}" stroke="${pants}" stroke-width="${legW}" stroke-linecap="round"/>`;
    legs += `<line x1="${kneeX + h * 0.06}" y1="${kneeY + h * 0.03}" x2="${kneeX + h * 0.06}" y2="${kneeY + h * 0.04 + h * 0.34}" stroke="${pants}" stroke-width="${legW}" stroke-linecap="round"/>`;
    arms += `<line x1="${x - torsoW * 0.45}" y1="${shoulderY}" x2="${x - torsoW * 0.35}" y2="${shoulderY + h * 0.26}" stroke="${shirt}" stroke-width="${armW}" stroke-linecap="round"/>`;
    arms += `<line x1="${x + torsoW * 0.45}" y1="${shoulderY}" x2="${x + h * 0.24}" y2="${shoulderY + h * 0.14}" stroke="${shirt}" stroke-width="${armW}" stroke-linecap="round"/>`;
    arms += `<circle cx="${x + h * 0.24}" cy="${shoulderY + h * 0.14}" r="${armW * 0.7}" fill="${skin}"/>`;
    arms += `<circle cx="${x - torsoW * 0.35}" cy="${shoulderY + h * 0.26}" r="${armW * 0.7}" fill="${skin}"/>`;
  } else {
    legs += `<line x1="${x - torsoW * 0.22}" y1="${hipY}" x2="${x - torsoW * 0.3}" y2="${y}" stroke="${pants}" stroke-width="${legW}" stroke-linecap="round"/>`;
    legs += `<line x1="${x + torsoW * 0.22}" y1="${hipY}" x2="${x + torsoW * 0.3}" y2="${y}" stroke="${pants}" stroke-width="${legW}" stroke-linecap="round"/>`;
    if (o.armUp) {
      arms += `<line x1="${x - torsoW * 0.45}" y1="${shoulderY}" x2="${x - torsoW * 0.8}" y2="${shoulderY + h * 0.22}" stroke="${shirt}" stroke-width="${armW}" stroke-linecap="round"/>`;
      arms += `<line x1="${x + torsoW * 0.45}" y1="${shoulderY}" x2="${x + torsoW * 0.75}" y2="${shoulderY - h * 0.18}" stroke="${shirt}" stroke-width="${armW}" stroke-linecap="round"/>`;
      arms += `<circle cx="${x + torsoW * 0.75}" cy="${shoulderY - h * 0.18}" r="${armW * 0.75}" fill="${skin}"/>`;
      arms += `<circle cx="${x - torsoW * 0.8}" cy="${shoulderY + h * 0.22}" r="${armW * 0.75}" fill="${skin}"/>`;
    } else {
      arms += `<line x1="${x - torsoW * 0.45}" y1="${shoulderY}" x2="${x - torsoW * 0.7}" y2="${shoulderY + h * 0.22}" stroke="${shirt}" stroke-width="${armW}" stroke-linecap="round"/>`;
      arms += `<line x1="${x + torsoW * 0.45}" y1="${shoulderY}" x2="${x + torsoW * 0.7}" y2="${shoulderY + h * 0.22}" stroke="${shirt}" stroke-width="${armW}" stroke-linecap="round"/>`;
      arms += `<circle cx="${x - torsoW * 0.7}" cy="${shoulderY + h * 0.22}" r="${armW * 0.75}" fill="${skin}"/>`;
      arms += `<circle cx="${x + torsoW * 0.7}" cy="${shoulderY + h * 0.22}" r="${armW * 0.75}" fill="${skin}"/>`;
      if (o.holdingLeft) {
        arms += `<circle cx="${x - torsoW * 0.78}" cy="${shoulderY + h * 0.24}" r="${h * 0.035}" fill="${o.holdingLeft}" stroke="#fff" stroke-width="1.5"/>`;
      }
    }
  }

  return `<g>
    ${o.longHair ? `<rect x="${x - headR * 1.15}" y="${headCY - headR * 1.05}" width="${headR * 2.3}" height="${headR * 2.5}" rx="${headR}" fill="${hair}"/>` : ""}
    ${legs}
    <rect x="${x - torsoW / 2}" y="${torsoTop}" width="${torsoW}" height="${torsoH}" rx="${torsoW * 0.32}" fill="${o.skirt ? o.skirtColor || shirt : shirt}"/>
    ${o.skirt ? `<path d="M ${x - torsoW * 0.62} ${hipY - h * 0.02} L ${x + torsoW * 0.62} ${hipY - h * 0.02} L ${x + torsoW * 0.8} ${hipY + h * 0.13} L ${x - torsoW * 0.8} ${hipY + h * 0.13} Z" fill="${o.skirtColor || shirt}"/>` : ""}
    ${arms}
    <circle cx="${x}" cy="${headCY}" r="${headR}" fill="${skin}"/>
    <path d="M ${x - headR} ${headCY - headR * 0.1} a ${headR} ${headR} 0 0 1 ${headR * 2} 0 Z" fill="${hair}"/>
    <circle cx="${x - headR * 0.34}" cy="${headCY + headR * 0.05}" r="${eyeR}" fill="#26303a"/>
    <circle cx="${x + headR * 0.34}" cy="${headCY + headR * 0.05}" r="${eyeR}" fill="#26303a"/>
    <path d="M ${x - headR * 0.25} ${headCY + headR * 0.42} q ${headR * 0.25} ${headR * 0.18} ${headR * 0.5} 0" stroke="#26303a" stroke-width="${eyeR * 0.8}" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function tree(x, y, s = 1, color = "#5b8c5a") {
  return `<g>
    <rect x="${x - 6 * s}" y="${y - 60 * s}" width="${12 * s}" height="${60 * s}" fill="#8a6b4a"/>
    <circle cx="${x}" cy="${y - 92 * s}" r="${46 * s}" fill="${color}"/>
    <circle cx="${x - 34 * s}" cy="${y - 70 * s}" r="${32 * s}" fill="${color}"/>
    <circle cx="${x + 34 * s}" cy="${y - 70 * s}" r="${32 * s}" fill="${color}"/>
    <circle cx="${x + 12 * s}" cy="${y - 118 * s}" r="${26 * s}" fill="${color}"/>
  </g>`;
}

export function plant(x, y, s = 1) {
  return `<g>
    <path d="M ${x - 22 * s} ${y} L ${x + 22 * s} ${y} L ${x + 16 * s} ${y + 30 * s} L ${x - 16 * s} ${y + 30 * s} Z" fill="#c06a4a"/>
    <path d="M ${x} ${y} C ${x - 40 * s} ${y - 20 * s} ${x - 30 * s} ${y - 60 * s} ${x - 8 * s} ${y - 30 * s} Z" fill="#4f7d4a"/>
    <path d="M ${x} ${y} C ${x + 40 * s} ${y - 20 * s} ${x + 30 * s} ${y - 62 * s} ${x + 8 * s} ${y - 30 * s} Z" fill="#5b8c5a"/>
    <path d="M ${x} ${y} C ${x - 10 * s} ${y - 50 * s} ${x + 10 * s} ${y - 60 * s} ${x + 2 * s} ${y - 20 * s} Z" fill="#6ba368"/>
  </g>`;
}

export function windowBox(x, y, w, h, sky = "#cfe6f2") {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${sky}" stroke="#ffffff" stroke-width="7"/>
    <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#ffffff" stroke-width="6"/>
    <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="#ffffff" stroke-width="6"/>
  </g>`;
}

export function laptop(x, y, s = 1) {
  return `<g>
    <rect x="${x - 30 * s}" y="${y - 22 * s}" width="${60 * s}" height="${38 * s}" rx="4" fill="#3b4a57"/>
    <rect x="${x - 25 * s}" y="${y - 18 * s}" width="${50 * s}" height="${30 * s}" rx="2" fill="#8fd0e8"/>
    <rect x="${x - 36 * s}" y="${y + 16 * s}" width="${72 * s}" height="${6 * s}" rx="3" fill="#4d5f6e"/>
  </g>`;
}

export function cup(x, y, s = 1, liquid = "#b5651d") {
  return `<g>
    <path d="M ${x - 9 * s} ${y - 18 * s} L ${x + 9 * s} ${y - 18 * s} L ${x + 7 * s} ${y} L ${x - 7 * s} ${y} Z" fill="#ffffff"/>
    <rect x="${x - 8 * s}" y="${y - 15 * s}" width="${16 * s}" height="${6 * s}" fill="${liquid}"/>
    <path d="M ${x + 7 * s} ${y - 14 * s} q ${8 * s} 2 ${2 * s} ${8 * s}" stroke="#ffffff" stroke-width="${2.5 * s}" fill="none"/>
  </g>`;
}

export const SCENES = [
  {
    id: "gym",
    el: "Στο γυμναστήριο",
    en: "At the gym",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#eef2f5"/>
      <rect y="352" width="800" height="128" fill="#dcc6b0"/>
      <rect y="352" width="800" height="10" fill="#c9b09a"/>
      ${windowBox(40, 60, 210, 140)}
      <rect x="470" y="72" width="290" height="150" rx="8" fill="#dfe9ee" stroke="#b7cdd8" stroke-width="8"/>
      <rect x="300" y="96" width="120" height="18" rx="4" fill="#8aa3b2"/>
      <rect x="300" y="126" width="120" height="10" rx="4" fill="#b9c9d4"/>
      <rect x="300" y="146" width="90" height="10" rx="4" fill="#b9c9d4"/>
      <!-- treadmill -->
      <rect x="90" y="392" width="220" height="26" rx="10" fill="#4d5f6e"/>
      <rect x="90" y="384" width="220" height="14" rx="7" fill="#3b4a57"/>
      <rect x="96" y="300" width="14" height="90" rx="6" fill="#4d5f6e"/>
      <rect x="96" y="292" width="70" height="16" rx="8" fill="#4d5f6e"/>
      ${person(185, 384, 132, { variant: 1, shirt: SHIRT[3] })}
      <!-- weight rack -->
      <rect x="560" y="300" width="180" height="12" rx="5" fill="#5c6b73"/>
      <rect x="560" y="340" width="180" height="12" rx="5" fill="#5c6b73"/>
      <rect x="560" y="380" width="180" height="12" rx="5" fill="#5c6b73"/>
      <rect x="566" y="300" width="10" height="92" fill="#4d5f6e"/>
      <rect x="724" y="300" width="10" height="92" fill="#4d5f6e"/>
      <circle cx="600" cy="288" r="13" fill="#2f3b45"/><circle cx="620" cy="288" r="13" fill="#2f3b45"/>
      <circle cx="660" cy="328" r="13" fill="#2f3b45"/><circle cx="680" cy="328" r="13" fill="#2f3b45"/>
      <circle cx="700" cy="368" r="13" fill="#2f3b45"/><circle cx="720" cy="368" r="13" fill="#2f3b45"/>
      <!-- yoga mat -->
      <rect x="300" y="430" width="170" height="16" rx="8" fill="#7fb3a3"/>
      ${person(345, 432, 118, { variant: 4, seated: true, shirt: SHIRT[5] })}
      <!-- instructor + lifter -->
      ${person(500, 438, 150, { variant: 0, shirt: SHIRT[1] })}
      <rect x="510" y="330" width="26" height="34" rx="3" fill="#ffffff" stroke="#c3ccd4" stroke-width="2"/>
      ${person(660, 438, 148, { variant: 2, shirt: SHIRT[2], armUp: true, holdingLeft: "#2f3b45" })}
      <rect x="752" y="420" width="24" height="30" rx="4" fill="#9ad1e0"/>
      <circle cx="764" cy="426" r="5" fill="#6fb4c6"/>
    </svg>`
  },
  {
    id: "supermarket",
    el: "Στο σούπερ μάρκετ",
    en: "At the supermarket",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#f4f1ea"/>
      <rect y="368" width="800" height="112" fill="#d9d2c5"/>
      <!-- shelves -->
      <rect x="40" y="120" width="250" height="248" rx="6" fill="#e8e0d2" stroke="#cbbfa9" stroke-width="5"/>
      <rect x="40" y="190" width="250" height="10" fill="#cbbfa9"/>
      <rect x="40" y="270" width="250" height="10" fill="#cbbfa9"/>
      <rect x="56" y="140" width="26" height="46" rx="4" fill="#c8553d"/>
      <rect x="90" y="146" width="26" height="40" rx="4" fill="#5b8c5a"/>
      <rect x="124" y="138" width="26" height="48" rx="4" fill="#e0a13c"/>
      <rect x="158" y="150" width="26" height="36" rx="4" fill="#8a6fbf"/>
      <rect x="192" y="142" width="26" height="44" rx="4" fill="#3d5a80"/>
      <rect x="226" y="148" width="26" height="38" rx="4" fill="#d96a8a"/>
      <rect x="56" y="212" width="34" height="54" rx="4" fill="#7fb3a3"/>
      <rect x="100" y="220" width="34" height="46" rx="4" fill="#c8553d"/>
      <rect x="144" y="210" width="34" height="56" rx="4" fill="#e0a13c"/>
      <rect x="188" y="224" width="34" height="42" rx="4" fill="#5b8c5a"/>
      <rect x="232" y="214" width="30" height="52" rx="4" fill="#3d5a80"/>
      <!-- fruit stand -->
      <rect x="330" y="290" width="220" height="20" rx="8" fill="#b98b5e"/>
      <circle cx="360" cy="282" r="16" fill="#e05a3a"/><circle cx="392" cy="284" r="14" fill="#e8b23a"/>
      <circle cx="422" cy="282" r="16" fill="#7ba83f"/><circle cx="454" cy="284" r="13" fill="#d94f6a"/>
      <circle cx="486" cy="282" r="16" fill="#e8a13c"/><circle cx="518" cy="284" r="14" fill="#9bc24a"/>
      <rect x="330" y="360" width="220" height="16" rx="8" fill="#b98b5e"/>
      <!-- trolley -->
      <path d="M 570 300 L 700 300 L 690 372 L 582 372 Z" fill="none" stroke="#8a97a3" stroke-width="7"/>
      <line x1="570" y1="300" x2="552" y2="268" stroke="#8a97a3" stroke-width="7"/>
      <circle cx="596" cy="392" r="12" fill="#4d5f6e"/><circle cx="678" cy="392" r="12" fill="#4d5f6e"/>
      <rect x="600" y="316" width="34" height="46" rx="4" fill="#c8553d"/>
      <rect x="640" y="330" width="30" height="32" rx="4" fill="#5b8c5a"/>
      ${person(760, 420, 150, { variant: 3, shirt: SHIRT[6], longHair: true })}
      <!-- cashier -->
      <rect x="620" y="150" width="160" height="70" rx="6" fill="#4d5f6e"/>
      <rect x="632" y="162" width="60" height="40" rx="4" fill="#cfe6f2"/>
      ${person(700, 240, 130, { variant: 0, shirt: SHIRT[4] })}
    </svg>`
  },
  {
    id: "bus-stop",
    el: "Στη στάση του λεωφορείου",
    en: "At the bus stop",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#dcebf3"/>
      <rect y="330" width="800" height="150" fill="#c9c6bd"/>
      <rect y="330" width="800" height="12" fill="#b3b0a7"/>
      <!-- buildings -->
      <rect x="0" y="90" width="140" height="240" fill="#cfd8dc"/>
      <rect x="152" y="140" width="110" height="190" fill="#d8cdc0"/>
      <rect x="20" y="110" width="30" height="34" fill="#eef7fb"/>
      <rect x="70" y="110" width="30" height="34" fill="#eef7fb"/>
      <rect x="20" y="170" width="30" height="34" fill="#eef7fb"/>
      <rect x="70" y="170" width="30" height="34" fill="#eef7fb"/>
      <rect x="185" y="165" width="26" height="30" fill="#eef7fb"/>
      <rect x="228" y="165" width="26" height="30" fill="#eef7fb"/>
      <!-- bus -->
      <rect x="470" y="150" width="300" height="170" rx="18" fill="#2f6f8f"/>
      <rect x="486" y="168" width="60" height="52" rx="6" fill="#cfe6f2"/>
      <rect x="556" y="168" width="60" height="52" rx="6" fill="#cfe6f2"/>
      <rect x="626" y="168" width="60" height="52" rx="6" fill="#cfe6f2"/>
      <rect x="486" y="238" width="260" height="10" rx="5" fill="#4d8fae"/>
      <rect x="700" y="150" width="54" height="170" rx="10" fill="#3d8aa8"/>
      <circle cx="522" cy="332" r="24" fill="#2b3a44"/><circle cx="522" cy="332" r="10" fill="#9aa7b0"/>
      <circle cx="716" cy="332" r="24" fill="#2b3a44"/><circle cx="716" cy="332" r="10" fill="#9aa7b0"/>
      <!-- shelter -->
      <rect x="180" y="250" width="250" height="12" rx="5" fill="#4d5f6e"/>
      <rect x="190" y="262" width="10" height="120" fill="#4d5f6e"/>
      <rect x="410" y="262" width="10" height="120" fill="#4d5f6e"/>
      <rect x="290" y="262" width="120" height="70" rx="6" fill="#8fd0e8" opacity="0.7"/>
      <rect x="180" y="330" width="250" height="14" rx="6" fill="#8a97a3"/>
      <!-- timetable -->
      <rect x="200" y="180" width="90" height="58" rx="6" fill="#ffffff" stroke="#9aa7b0" stroke-width="4"/>
      <rect x="212" y="192" width="66" height="5" fill="#9aa7b0"/>
      <rect x="212" y="204" width="46" height="5" fill="#c3ccd4"/>
      <rect x="212" y="216" width="56" height="5" fill="#c3ccd4"/>
      ${person(230, 420, 150, { variant: 2, shirt: SHIRT[2] })}
      ${person(320, 420, 142, { variant: 0, shirt: SHIRT[6], longHair: true })}
      ${person(470, 420, 148, { variant: 1, shirt: SHIRT[0] })}
      ${person(540, 420, 138, { variant: 3, shirt: SHIRT[4] })}
      <rect x="545" y="330" width="46" height="42" rx="6" fill="#c8553d"/>
      <path d="M 552 330 L 552 316 Q 568 300 584 316 L 584 330" fill="none" stroke="#8a5a2b" stroke-width="6"/>
    </svg>`
  },
  {
    id: "doctor",
    el: "Στο ιατρείο",
    en: "At the doctor's",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#f3f6f4"/>
      <rect y="356" width="800" height="124" fill="#dfe8e3"/>
      <rect y="356" width="800" height="10" fill="#c8d6cf"/>
      ${windowBox(40, 56, 170, 120)}
      <!-- cabinet -->
      <rect x="600" y="90" width="150" height="240" rx="8" fill="#e6eeea" stroke="#c2d2ca" stroke-width="5"/>
      <line x1="600" y1="170" x2="750" y2="170" stroke="#c2d2ca" stroke-width="5"/>
      <circle cx="675" cy="130" r="6" fill="#8a97a3"/>
      <circle cx="675" cy="210" r="6" fill="#8a97a3"/>
      <rect x="620" y="196" width="30" height="34" rx="4" fill="#c8553d"/>
      <!-- desk -->
      <rect x="250" y="300" width="330" height="20" rx="8" fill="#c9a87c"/>
      <rect x="270" y="320" width="16" height="90" fill="#ad8b62"/>
      <rect x="546" y="320" width="16" height="90" fill="#ad8b62"/>
      <!-- doctor -->
      ${person(330, 380, 150, { variant: 0, shirt: "#ffffff", pants: "#e6eeea" })}
      <path d="M 330 300 L 330 340" stroke="#3b4a57" stroke-width="4"/>
      <circle cx="330" cy="348" r="9" fill="#3b4a57"/>
      <!-- patient -->
      ${person(500, 430, 142, { variant: 3, shirt: SHIRT[5] })}
      <!-- items -->
      <rect x="400" y="268" width="34" height="30" rx="4" fill="#ffffff" stroke="#9aa7b0" stroke-width="3"/>
      <rect x="406" y="276" width="22" height="3" fill="#9aa7b0"/>
      <rect x="406" y="284" width="16" height="3" fill="#c3ccd4"/>
      <rect x="452" y="282" width="60" height="14" rx="4" fill="#8fb9a8"/>
      <!-- waiting chairs -->
      <rect x="90" y="352" width="90" height="14" rx="6" fill="#7fa3b8"/>
      <rect x="96" y="366" width="10" height="46" fill="#6b8fa3"/>
      <rect x="164" y="366" width="10" height="46" fill="#6b8fa3"/>
      ${person(140, 352, 118, { variant: 2, seated: true, shirt: SHIRT[2] })}
      <rect x="760" y="380" width="26" height="60" rx="4" fill="#8fb9a8"/>
      <circle cx="773" cy="366" r="26" fill="#6ba368"/>
    </svg>`
  },
  {
    id: "kitchen",
    el: "Στην κουζίνα",
    en: "In the kitchen",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#fbf3e8"/>
      <rect y="360" width="800" height="120" fill="#e2d3c0"/>
      ${windowBox(470, 60, 180, 120, "#cfe6f2")}
      <!-- upper cabinets -->
      <rect x="40" y="60" width="380" height="80" rx="6" fill="#e8dcc9" stroke="#d2c1a8" stroke-width="4"/>
      <line x1="170" y1="60" x2="170" y2="140" stroke="#d2c1a8" stroke-width="4"/>
      <line x1="300" y1="60" x2="300" y2="140" stroke="#d2c1a8" stroke-width="4"/>
      <!-- counter -->
      <rect x="20" y="290" width="520" height="26" rx="8" fill="#c9a87c"/>
      <rect x="20" y="316" width="520" height="150" fill="#e8dcc9"/>
      <rect x="60" y="336" width="120" height="100" rx="6" fill="#d8c8b2"/>
      <rect x="200" y="336" width="120" height="100" rx="6" fill="#d8c8b2"/>
      <rect x="340" y="336" width="120" height="100" rx="6" fill="#d8c8b2"/>
      <!-- stove + pot -->
      <rect x="480" y="240" width="150" height="50" rx="6" fill="#4d5f6e"/>
      <circle cx="520" cy="236" r="16" fill="#3b4a57"/><circle cx="590" cy="236" r="16" fill="#3b4a57"/>
      <rect x="555" y="196" width="60" height="40" rx="8" fill="#b0bcc4"/>
      <rect x="548" y="186" width="74" height="12" rx="6" fill="#8a97a3"/>
      <rect x="545" y="300" width="90" height="80" rx="6" fill="#8a97a3"/>
      <!-- fridge -->
      <rect x="700" y="140" width="80" height="220" rx="10" fill="#e6eeea" stroke="#c2d2ca" stroke-width="5"/>
      <line x1="700" y1="250" x2="780" y2="250" stroke="#c2d2ca" stroke-width="5"/>
      <rect x="756" y="200" width="8" height="30" rx="4" fill="#8a97a3"/>
      <rect x="756" y="270" width="8" height="30" rx="4" fill="#8a97a3"/>
      <!-- cook -->
      ${person(380, 420, 150, { variant: 1, shirt: SHIRT[1], longHair: true })}
      <!-- child at table -->
      <rect x="120" y="400" width="150" height="16" rx="6" fill="#c9a87c"/>
      ${person(196, 402, 104, { variant: 2, shirt: SHIRT[4] })}
      <circle cx="150" cy="392" r="16" fill="#ffffff"/>
      <circle cx="150" cy="392" r="10" fill="#e8a13c"/>
      <!-- vegetables -->
      <circle cx="250" cy="282" r="13" fill="#e05a3a"/>
      <circle cx="276" cy="284" r="11" fill="#7ba83f"/>
      <path d="M 300 288 q 16 -18 34 0 q -16 12 -34 0" fill="#d94f6a"/>
      <rect x="60" y="266" width="50" height="24" rx="6" fill="#8fb9a8"/>
    </svg>`
  },
  {
    id: "beach",
    el: "Στην παραλία",
    en: "At the beach",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#cfe9f5"/>
      <rect y="0" width="800" height="220" fill="#bfe0f0"/>
      <rect y="200" width="800" height="110" fill="#4fa3c7"/>
      <path d="M 0 210 Q 100 196 200 210 T 400 210 T 600 210 T 800 210 L 800 250 L 0 250 Z" fill="#6fbdd8"/>
      <rect y="300" width="800" height="180" fill="#f2e3c1"/>
      <path d="M 0 300 Q 200 286 400 300 T 800 300 L 800 316 L 0 316 Z" fill="#fbf1d9"/>
      <circle cx="690" cy="80" r="40" fill="#f7d774"/>
      <!-- umbrella -->
      <rect x="230" y="250" width="8" height="130" fill="#8a6b4a"/>
      <path d="M 120 254 Q 234 170 348 254 Z" fill="#e0574a"/>
      <path d="M 120 254 Q 177 208 234 254 Z" fill="#f5f5f0"/>
      <path d="M 234 254 Q 291 208 348 254 Z" fill="#f5f5f0"/>
      <!-- towel + seated person -->
      <rect x="150" y="372" width="170" height="26" rx="10" fill="#7fb3a3"/>
      ${person(205, 386, 96, { variant: 2, seated: true, shirt: SHIRT[3] })}
      <!-- swimmers -->
      ${person(520, 300, 118, { variant: 0, shirt: SHIRT[0] })}
      ${person(610, 306, 112, { variant: 1, shirt: SHIRT[6], longHair: true })}
      <path d="M 470 300 q 20 -10 40 0" stroke="#eaf6fb" stroke-width="6" fill="none"/>
      <path d="M 650 306 q 20 -10 40 0" stroke="#eaf6fb" stroke-width="6" fill="none"/>
      <!-- child with ball -->
      ${person(390, 420, 96, { variant: 4, shirt: SHIRT[4], armUp: true })}
      <circle cx="452" cy="350" r="18" fill="#f2f2f2"/>
      <circle cx="452" cy="350" r="18" fill="none" stroke="#e0574a" stroke-width="4"/>
      <!-- kiosk -->
      <rect x="700" y="250" width="90" height="70" rx="6" fill="#f5f5f0" stroke="#d2c1a8" stroke-width="4"/>
      <path d="M 690 250 L 800 250 L 790 232 L 700 232 Z" fill="#e0574a"/>
      <rect x="716" y="266" width="30" height="30" fill="#8fd0e8"/>
      <rect x="756" y="266" width="24" height="54" fill="#c9a87c"/>
      <!-- cooler -->
      <rect x="60" y="330" width="40" height="54" rx="6" fill="#e0574a"/>
      <rect x="60" y="330" width="40" height="14" rx="6" fill="#f5f5f0"/>
    </svg>`
  },
  {
    id: "office",
    el: "Στο γραφείο",
    en: "At the office",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#f2f4f7"/>
      <rect y="368" width="800" height="112" fill="#d5dde5"/>
      <rect y="368" width="800" height="10" fill="#c2ccd6"/>
      ${windowBox(40, 50, 240, 150, "#cfe6f2")}
      <rect x="500" y="60" width="200" height="120" rx="8" fill="#ffffff" stroke="#c3ccd4" stroke-width="5"/>
      <rect x="520" y="80" width="90" height="8" fill="#9aa7b0"/>
      <rect x="520" y="98" width="140" height="6" fill="#c3ccd4"/>
      <rect x="520" y="112" width="120" height="6" fill="#c3ccd4"/>
      <rect x="520" y="126" width="130" height="6" fill="#c3ccd4"/>
      <!-- desks -->
      <rect x="60" y="300" width="280" height="18" rx="7" fill="#c9a87c"/>
      <rect x="80" y="318" width="14" height="80" fill="#ad8b62"/>
      <rect x="306" y="318" width="14" height="80" fill="#ad8b62"/>
      ${laptop(150, 288, 1.1)}
      ${person(150, 380, 128, { variant: 2, seated: true, shirt: SHIRT[4] })}
      ${cup(260, 292, 1.1)}
      <rect x="420" y="300" width="220" height="18" rx="7" fill="#c9a87c"/>
      <rect x="440" y="318" width="14" height="80" fill="#ad8b62"/>
      <rect x="606" y="318" width="14" height="80" fill="#ad8b62"/>
      ${laptop(520, 288, 1.1)}
      ${person(520, 380, 128, { variant: 0, seated: true, shirt: SHIRT[1] })}
      <!-- standing manager -->
      ${person(700, 430, 152, { variant: 1, shirt: SHIRT[5] })}
      <rect x="690" y="300" width="34" height="44" rx="3" fill="#ffffff" stroke="#c3ccd4" stroke-width="2"/>
      ${plant(380, 430, 1.2)}
      <rect x="640" y="436" width="120" height="10" rx="5" fill="#9aa7b0"/>
    </svg>`
  },
  {
    id: "park",
    el: "Στο πάρκο",
    en: "In the park",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#d9ecf5"/>
      <rect y="0" width="800" height="200" fill="#cfe6f2"/>
      <rect y="200" width="800" height="280" fill="#8fbf72"/>
      <path d="M 0 380 Q 240 330 480 380 T 800 360 L 800 480 L 0 480 Z" fill="#c9d9b0"/>
      <path d="M 0 420 Q 250 372 520 420 T 800 400" stroke="#e2d3b0" stroke-width="34" fill="none"/>
      ${tree(90, 300, 1.3)} ${tree(710, 280, 1.5)} ${tree(300, 250, 0.95)} ${tree(560, 240, 1.05, "#4f7d4a")}
      <!-- bench -->
      <rect x="120" y="330" width="150" height="12" rx="5" fill="#a9754c"/>
      <rect x="120" y="350" width="150" height="10" rx="5" fill="#a9754c"/>
      <rect x="128" y="360" width="10" height="40" fill="#7a5433"/>
      <rect x="252" y="360" width="10" height="40" fill="#7a5433"/>
      ${person(180, 400, 128, { variant: 3, seated: true, shirt: SHIRT[0] })}
      <!-- runners -->
      ${person(360, 430, 150, { variant: 0, shirt: SHIRT[4] })}
      ${person(430, 436, 144, { variant: 1, shirt: SHIRT[2], longHair: true })}
      <!-- kids football -->
      ${person(580, 430, 104, { variant: 4, shirt: SHIRT[1] })}
      ${person(650, 430, 100, { variant: 2, shirt: SHIRT[6] })}
      <circle cx="613" cy="424" r="15" fill="#f5f5f0"/>
      <circle cx="613" cy="424" r="15" fill="none" stroke="#3b4a57" stroke-width="3"/>
      <!-- dog -->
      <path d="M 700 410 l 34 0 l 6 18 l -8 0 l -4 -10 l -22 0 l -4 12 l -8 0 Z" fill="#b98b5e"/>
      <circle cx="738" cy="404" r="9" fill="#b98b5e"/>
      <path d="M 744 396 l 8 4 l -6 5 Z" fill="#b98b5e"/>
      <rect x="706" y="424" width="5" height="14" fill="#8a6b4a"/>
      <rect x="724" y="424" width="5" height="14" fill="#8a6b4a"/>
      <!-- fountain -->
      <ellipse cx="470" cy="330" rx="54" ry="14" fill="#b7d9e8"/>
      <rect x="466" y="290" width="8" height="40" fill="#9aa7b0"/>
      <circle cx="470" cy="286" r="7" fill="#8fd0e8"/>
      <path d="M 452 286 q 18 -26 36 0" stroke="#8fd0e8" stroke-width="5" fill="none"/>
    </svg>`
  },
  {
    id: "restaurant",
    el: "Στο εστιατόριο",
    en: "At the restaurant",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#f7efe2"/>
      <rect y="360" width="800" height="120" fill="#e0cdb4"/>
      ${windowBox(50, 54, 190, 130, "#cfe6f2")}
      <rect x="300" y="60" width="200" height="16" rx="6" fill="#b98b5e"/>
      <rect x="320" y="88" width="160" height="10" rx="5" fill="#c9a87c"/>
      <circle cx="360" cy="118" r="18" fill="#e0cdb4"/>
      <circle cx="400" cy="118" r="18" fill="#e0cdb4"/>
      <circle cx="440" cy="118" r="18" fill="#e0cdb4"/>
      <!-- table -->
      <rect x="250" y="320" width="260" height="18" rx="7" fill="#b98b5e"/>
      <rect x="270" y="338" width="16" height="96" fill="#9c7047"/>
      <rect x="474" y="338" width="16" height="96" fill="#9c7047"/>
      <rect x="300" y="306" width="44" height="14" rx="7" fill="#ffffff"/>
      <circle cx="322" cy="300" r="10" fill="#7ba83f"/>
      <rect x="392" y="306" width="44" height="14" rx="7" fill="#ffffff"/>
      <circle cx="414" cy="302" r="9" fill="#e05a3a"/>
      <rect x="352" y="300" width="10" height="22" rx="4" fill="#cfe6f2"/>
      <rect x="380" y="300" width="10" height="22" rx="4" fill="#cfe6f2"/>
      ${person(310, 452, 130, { variant: 0, seated: true, shirt: SHIRT[0] })}
      ${person(450, 452, 126, { variant: 3, seated: true, shirt: SHIRT[6], longHair: true })}
      <!-- waiter -->
      ${person(640, 436, 152, { variant: 1, shirt: "#ffffff", pants: "#2b3a4a" })}
      <rect x="618" y="348" width="92" height="10" rx="5" fill="#c9a87c"/>
      <rect x="630" y="330" width="26" height="16" rx="4" fill="#ffffff"/>
      <rect x="666" y="328" width="22" height="18" rx="4" fill="#cfe6f2"/>
      <!-- another table background -->
      <rect x="60" y="300" width="130" height="14" rx="6" fill="#b98b5e"/>
      ${person(100, 420, 118, { variant: 2, seated: true, shirt: SHIRT[2] })}
      ${person(160, 420, 114, { variant: 4, seated: true, shirt: SHIRT[4] })}
      <rect x="690" y="150" width="70" height="90" rx="6" fill="#ffffff" stroke="#c3ccd4" stroke-width="4"/>
      <rect x="702" y="164" width="46" height="6" fill="#9aa7b0"/>
      <rect x="702" y="178" width="34" height="6" fill="#c3ccd4"/>
    </svg>`
  },
  {
    id: "classroom",
    el: "Στην τάξη",
    en: "In the classroom",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#fbf6ec"/>
      <rect y="360" width="800" height="120" fill="#ded2bd"/>
      <rect x="170" y="50" width="380" height="150" rx="6" fill="#3f6b52" stroke="#c9a87c" stroke-width="10"/>
      <rect x="200" y="80" width="150" height="8" rx="4" fill="#e8f0e9"/>
      <rect x="200" y="102" width="240" height="6" rx="3" fill="#cfe0d4"/>
      <rect x="200" y="120" width="200" height="6" rx="3" fill="#cfe0d4"/>
      <rect x="200" y="146" width="120" height="6" rx="3" fill="#cfe0d4"/>
      <!-- clock -->
      <circle cx="650" cy="90" r="34" fill="#ffffff" stroke="#9aa7b0" stroke-width="5"/>
      <line x1="650" y1="90" x2="650" y2="70" stroke="#4d5f6e" stroke-width="4"/>
      <line x1="650" y1="90" x2="666" y2="96" stroke="#4d5f6e" stroke-width="4"/>
      <!-- teacher -->
      ${person(360, 340, 148, { variant: 0, shirt: SHIRT[5], longHair: true })}
      <rect x="380" y="250" width="26" height="34" rx="3" fill="#ffffff" stroke="#c3ccd4" stroke-width="2"/>
      <!-- desks -->
      <rect x="60" y="360" width="120" height="14" rx="6" fill="#c9a87c"/>
      <rect x="70" y="374" width="10" height="60" fill="#ad8b62"/>
      <rect x="160" y="374" width="10" height="60" fill="#ad8b62"/>
      ${person(120, 404, 108, { variant: 2, seated: true, shirt: SHIRT[4] })}
      <rect x="230" y="360" width="120" height="14" rx="6" fill="#c9a87c"/>
      <rect x="240" y="374" width="10" height="60" fill="#ad8b62"/>
      <rect x="330" y="374" width="10" height="60" fill="#ad8b62"/>
      ${person(290, 404, 106, { variant: 1, seated: true, shirt: SHIRT[1] })}
      <rect x="400" y="360" width="120" height="14" rx="6" fill="#c9a87c"/>
      <rect x="410" y="374" width="10" height="60" fill="#ad8b62"/>
      <rect x="500" y="374" width="10" height="60" fill="#ad8b62"/>
      ${person(460, 404, 110, { variant: 3, seated: true, shirt: SHIRT[6], longHair: true })}
      <rect x="570" y="360" width="120" height="14" rx="6" fill="#c9a87c"/>
      <rect x="580" y="374" width="10" height="60" fill="#ad8b62"/>
      <rect x="670" y="374" width="10" height="60" fill="#ad8b62"/>
      ${person(630, 404, 104, { variant: 4, seated: true, shirt: SHIRT[2] })}
      <!-- bookshelf -->
      <rect x="700" y="200" width="80" height="150" rx="5" fill="#c9a87c"/>
      <rect x="708" y="214" width="12" height="40" fill="#c8553d"/>
      <rect x="724" y="210" width="12" height="44" fill="#5b8c5a"/>
      <rect x="740" y="216" width="12" height="38" fill="#3d5a80"/>
      <rect x="756" y="212" width="12" height="42" fill="#e0a13c"/>
    </svg>`
  },
  {
    id: "station",
    el: "Στον σιδηροδρομικό σταθμό",
    en: "At the railway station",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#e9eef3"/>
      <rect y="330" width="800" height="150" fill="#c8cbd0"/>
      <rect y="330" width="800" height="14" fill="#aeb3ba"/>
      <rect y="352" width="800" height="18" fill="#f2d06b"/>
      <!-- train -->
      <rect x="380" y="140" width="400" height="190" rx="16" fill="#e8ecef" stroke="#c0c7ce" stroke-width="4"/>
      <rect x="380" y="196" width="400" height="16" fill="#3d8aa8"/>
      <rect x="404" y="160" width="70" height="30" rx="6" fill="#cfe6f2"/>
      <rect x="492" y="160" width="70" height="30" rx="6" fill="#cfe6f2"/>
      <rect x="580" y="160" width="70" height="30" rx="6" fill="#cfe6f2"/>
      <rect x="668" y="160" width="70" height="30" rx="6" fill="#cfe6f2"/>
      <rect x="410" y="230" width="60" height="90" rx="6" fill="#cfe6f2"/>
      <rect x="500" y="230" width="60" height="90" rx="6" fill="#cfe6f2"/>
      <rect x="590" y="230" width="60" height="90" rx="6" fill="#cfe6f2"/>
      <rect x="680" y="230" width="60" height="90" rx="6" fill="#cfe6f2"/>
      <circle cx="440" cy="336" r="16" fill="#3b4a57"/><circle cx="720" cy="336" r="16" fill="#3b4a57"/>
      <!-- departure board -->
      <rect x="60" y="60" width="280" height="130" rx="8" fill="#2b3a44"/>
      <rect x="76" y="78" width="130" height="10" fill="#8fd0e8"/>
      <rect x="76" y="100" width="200" height="7" fill="#7d8f9a"/>
      <rect x="76" y="118" width="180" height="7" fill="#7d8f9a"/>
      <rect x="76" y="136" width="210" height="7" fill="#7d8f9a"/>
      <rect x="76" y="154" width="150" height="7" fill="#7d8f9a"/>
      <!-- luggage -->
      <rect x="130" y="352" width="56" height="74" rx="8" fill="#c8553d"/>
      <rect x="146" y="340" width="24" height="16" rx="6" fill="none" stroke="#8a3d2d" stroke-width="5"/>
      <rect x="196" y="368" width="46" height="58" rx="8" fill="#3d5a80"/>
      ${person(320, 420, 150, { variant: 0, shirt: SHIRT[4] })}
      ${person(370, 424, 138, { variant: 3, shirt: SHIRT[2], longHair: true })}
      <rect x="352" y="330" width="34" height="40" rx="4" fill="#ffffff" stroke="#c3ccd4" stroke-width="2"/>
      <!-- clock -->
      <circle cx="700" cy="90" r="30" fill="#ffffff" stroke="#9aa7b0" stroke-width="5"/>
      <line x1="700" y1="90" x2="700" y2="72" stroke="#4d5f6e" stroke-width="4"/>
      <line x1="700" y1="90" x2="714" y2="96" stroke="#4d5f6e" stroke-width="4"/>
    </svg>`
  },
  {
    id: "recycling",
    el: "Ανακύκλωση στη γειτονιά",
    en: "Recycling in the neighbourhood",
    svg: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="800" height="480" fill="#dcebf2"/>
      <rect y="300" width="800" height="180" fill="#cfd3cb"/>
      <rect y="300" width="800" height="10" fill="#b9bdb4"/>
      <rect x="0" y="100" width="180" height="200" fill="#d8cdc0"/>
      <rect x="20" y="124" width="30" height="34" fill="#eef7fb"/>
      <rect x="70" y="124" width="30" height="34" fill="#eef7fb"/>
      <rect x="120" y="124" width="30" height="34" fill="#eef7fb"/>
      <rect x="20" y="186" width="30" height="34" fill="#eef7fb"/>
      <rect x="70" y="186" width="30" height="34" fill="#eef7fb"/>
      ${tree(710, 300, 1.4)}
      <!-- bins -->
      <rect x="300" y="240" width="86" height="120" rx="10" fill="#2f6f8f"/>
      <rect x="294" y="226" width="98" height="18" rx="9" fill="#245a76"/>
      <path d="M 318 300 l 12 -22 l 12 22 Z" fill="#ffffff"/>
      <path d="M 338 300 l 12 -22 l 12 22 Z" fill="#ffffff"/>
      <rect x="400" y="240" width="86" height="120" rx="10" fill="#5b8c5a"/>
      <rect x="394" y="226" width="98" height="18" rx="9" fill="#49704a"/>
      <path d="M 424 300 l 10 -20 l 10 20 Z" fill="#ffffff"/>
      <rect x="500" y="240" width="86" height="120" rx="10" fill="#e0a13c"/>
      <rect x="494" y="226" width="98" height="18" rx="9" fill="#c08a2c"/>
      <rect x="524" y="286" width="26" height="40" rx="4" fill="#ffffff"/>
      <!-- person throwing bottle -->
      ${person(650, 430, 152, { variant: 1, shirt: SHIRT[2] })}
      <path d="M 600 300 q -26 8 -40 20" stroke="#cfe6f2" stroke-width="6" fill="none" stroke-dasharray="6 8"/>
      <rect x="548" y="312" width="18" height="44" rx="7" fill="#8fd0e8" transform="rotate(24 557 334)"/>
      <!-- bag -->
      <rect x="230" y="330" width="56" height="66" rx="8" fill="#f5f5f0" stroke="#c3ccd4" stroke-width="3"/>
      <path d="M 244 330 q 14 -18 28 0" stroke="#9aa7b0" stroke-width="5" fill="none"/>
      <!-- litter -->
      <circle cx="250" cy="420" r="7" fill="#c8553d"/>
      <rect x="400" y="400" width="22" height="10" rx="4" fill="#c3ccd4" transform="rotate(12 411 405)"/>
    </svg>`
  }
];

export const SCENE_BY_ID = Object.fromEntries(SCENES.map((s) => [s.id, s]));
