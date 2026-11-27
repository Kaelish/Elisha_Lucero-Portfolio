import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(root, "public", "resume.pdf");
const encoder = new TextEncoder();
const lines = [];
let y = 790;

function safeText(value) {
  return value
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/·/g, " | ")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function text(value, { size = 10, font = "F1", color = "0.91 0.90 0.94", x = 54, gap = 17 } = {}) {
  lines.push(`BT /${font} ${size} Tf ${color} rg ${x} ${y} Td (${safeText(value)}) Tj ET`);
  y -= gap;
}

function rule() {
  lines.push(`0.29 0.26 0.34 RG 54 ${y + 6} m 541 ${y + 6} l S`);
  y -= 14;
}

function heading(value) {
  y -= 8;
  text(value.toUpperCase(), { size: 9, font: "F2", color: "0.76 0.64 0.96", gap: 18 });
}

function paragraph(value, maxLength = 92) {
  const words = value.split(/\s+/);
  let current = "";
  for (const word of words) {
    if (`${current} ${word}`.trim().length > maxLength && current) {
      text(current, { size: 9, color: "0.70 0.69 0.74", gap: 14 });
      current = word;
    } else {
      current = `${current} ${word}`.trim();
    }
  }
  if (current) text(current, { size: 9, color: "0.70 0.69 0.74", gap: 14 });
}

text("ELISHA GLAIKHA P. LUCERO", { size: 24, font: "F2", color: "0.95 0.92 1.00", gap: 27 });
text("FRONTEND DEVELOPER  |  UI/UX DESIGN ENTHUSIAST  |  BSIT STUDENT", {
  size: 9,
  font: "F2",
  color: "0.76 0.64 0.96",
  gap: 20,
});
text("Cebu City, Philippines  |  elishalucero611@gmail.com", {
  size: 9,
  color: "0.70 0.69 0.74",
  gap: 18,
});
rule();

heading("Profile");
paragraph(
  "Fourth-year Information Technology student at Cebu Technological University - Main Campus, interested in frontend development and UI/UX design. Academic project experience includes web interfaces, prototypes, project coordination, and technical documentation.",
);

heading("Education");
text("BS Information Technology", { size: 10, font: "F2", gap: 15 });
text("Cebu Technological University - Main Campus  |  Expected July 2027", {
  size: 9,
  color: "0.70 0.69 0.74",
  gap: 15,
});

heading("Skills");
paragraph("Frontend: HTML, CSS, JavaScript, React");
paragraph("UI/UX: Figma, wireframing, prototyping, interface design");
paragraph("Programming and data: Python (basic), SQL (basic)");
paragraph("Tools: Git, GitHub, Visual Studio Code");
paragraph("Additional: project management, technical documentation, team collaboration");

heading("Selected academic projects");
text("JKL Vince Furniture - Client Services and Inventory Management System", {
  size: 10,
  font: "F2",
  gap: 15,
});
paragraph(
  "Project Manager, Frontend Developer, and Documentation contributor. Coordinated team work, contributed to frontend interfaces, and prepared system requirements and workflows.",
);
text("MindPulse - Emotional Stress Detection Through Facial Analysis", {
  size: 10,
  font: "F2",
  gap: 15,
});
text("Hacker / Programmer, Frontend Development, and UI/UX Design contributor.", {
  size: 9,
  color: "0.70 0.69 0.74",
  gap: 14,
});
paragraph(
  "Participated in system development, built web layouts, designed application screens, and created interface prototypes.",
);

heading("Interests");
paragraph("Accessible web experiences, interface design, application development, and continuous learning.");

const stream = `${lines.join("\n")}\n`;
const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${encoder.encode(stream).length} >>\nstream\n${stream}endstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let index = 0; index < objects.length; index += 1) {
  offsets.push(encoder.encode(pdf).length);
  pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
}
const xrefOffset = encoder.encode(pdf).length;
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, encoder.encode(pdf));
console.log(`Generated ${outputPath}`);
