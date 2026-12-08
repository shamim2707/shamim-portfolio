import fs from "node:fs";
import path from "node:path";

/**
 * Generates a clean, sanitized public PDF resume at public/Shamim-Akhtar-Resume.pdf
 * Contains only public professional information (no DOB, street address, or signature).
 */

const outputDir = path.join(process.cwd(), "public");
const outputPath = path.join(outputDir, "Shamim-Akhtar-Resume.pdf");

function escapePdfText(text) {
  return text
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)")
    .replaceAll("—", "-")
    .replaceAll("–", "-")
    .replaceAll("•", "-");
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const commands = [];
let y = 752;
const left = 50;

function addText(text, font = "F1", size = 10, x = left, color = "0.15 0.17 0.22") {
  commands.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`);
}

function addHeading(title) {
  y -= 10;
  addText(title.toUpperCase(), "F2", 10.5, left, "0.22 0.30 0.65");
  y -= 5;
  commands.push(`0.80 0.84 0.92 RG 0.7 w ${left} ${y} m 562 ${y} l S`);
  y -= 13;
}

function addParagraph(text, size = 9.5, maxChars = 94, indent = 0) {
  const lines = wrapText(text, maxChars);
  for (const line of lines) {
    addText(line, "F1", size, left + indent, "0.18 0.20 0.25");
    y -= 13;
  }
}

function addBullet(text, size = 9.2, maxChars = 90) {
  const lines = wrapText(text, maxChars);
  lines.forEach((line, idx) => {
    const prefix = idx === 0 ? "- " : "  ";
    addText(`${prefix}${line}`, "F1", size, left + 8, "0.18 0.20 0.25");
    y -= 12.5;
  });
}

// Header
addText("SHAMIM AKHTAR", "F2", 20, left, "0.08 0.11 0.18");
y -= 16;
addText("Front-End Web Developer | Cloud & Security (BCA) | OCI Certified Practitioner", "F2", 10, left, "0.25 0.33 0.62");
y -= 14;
addText("Kolkata, West Bengal, India  |  shamim2707@gmail.com  |  Languages: English, Hindi, Urdu", "F1", 9, left, "0.32 0.36 0.44");
y -= 6;

// Summary
addHeading("Professional Summary");
addParagraph(
  "Front-End Web Developer and BCA in Cloud and Security candidate (8.84 CGPA, Amity University Online) with four Oracle Cloud Infrastructure (OCI) certifications across Foundations, Developer, DevOps, and Multicloud Architecture. Contributed at TCS iON to building a CAPTCHA verification service using containerization, Jenkins, and CI/CD pipelines."
);

// Experience & Project
addHeading("Experience & Key Project");
addText("TCS iON - Web Security & DevOps Project Contributor", "F2", 10, left, "0.08 0.11 0.18");
addText("Aug 2025 - Oct 2025", "F1", 9, 470, "0.35 0.40 0.48");
y -= 13;
addText("Project: Understanding CAPTCHA - Build a CAPTCHA Service that Secures a Simple Web-Based Application", "F2", 9, left, "0.24 0.28 0.36");
y -= 13;
addBullet("Developed a CAPTCHA service to enhance security and user protection for a web-based application.");
addBullet("Mitigated unauthorized access and automated bot attacks through user identity verification.");
addBullet("Worked with containerization, Jenkins, and CI/CD pipelines in collaboration with the engineering team.");

// Technical Skills
addHeading("Technical Skills");
addBullet("Frontend & Web: HTML5, CSS3, JavaScript, Front-End Web Development, WordPress Core & Custom Development, Headless WordPress & API Integrations.");
addBullet("Cloud Computing: Oracle Cloud Infrastructure (OCI), Google Cloud Platform (GCP), Amazon Web Services (AWS), Enterprise Cloud Hosting & Compute, Object Storage.");
addBullet("DevOps & Infrastructure: CI/CD Pipelines, Jenkins, Containerization, LEMP/LAMP Stack, Linux Administration, CDN & Edge Performance, DNS & Traffic Management.");
addBullet("Databases & Tools: SQL, Managed Cloud Databases, Performance Optimization, Database Caching, MS Word, MS Excel, Salesforce, CRM.");

// Education
addHeading("Education");
addBullet("Bachelor of Computer Applications (BCA) in Cloud and Security | Amity University Online | Jul 2023 - Aug 2026 | 8.84 CGPA");
addBullet("ITI COPA (Computer Operator & Programming Assistant) | NCVT | 2023 | 82.12% (493/600)");
addBullet("Bachelor of Arts (B.A.) in General | Maulana Azad National Urdu University | 2021 | 62.62%");
addBullet("Higher Secondary (12th, Science) | WBCHSE | 2014 | 42.40%  |  Matriculation (10th) | WBBSE | 2010 | 48.63%");

// Certifications & Achievements
addHeading("Certifications & Achievements");
addBullet("Certified Multicloud Architect Professional - Oracle (OCI 2025)");
addBullet("Oracle Cloud Certified DevOps Professional - Oracle (OCI)");
addBullet("Oracle Cloud Certified Developer Professional - Oracle (OCI 2025)");
addBullet("Oracle Cloud Certified Foundations Associate - Oracle (OCI)");
addBullet("Computer Operator & Programming Assistant (COPA ITI) - NCVT (2023)");
addBullet("Naukri Campus Young Trunks 2025 - Naukri.com (Sep 2025) | Scored 97.99%, All India Rank 10,269");

const contentStream = commands.join("\n");
const objects = [
  "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
  "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
  "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
  "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  `6 0 obj\n<< /Length ${Buffer.byteLength(contentStream, "utf8")} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj;
}
const xrefStart = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i < offsets.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, pdf, "utf8");
console.log(`Generated sanitized resume PDF at ${outputPath}`);
