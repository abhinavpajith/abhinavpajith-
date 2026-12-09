import {
  PORTFOLIO_CONFIG,
  EXPERIENCES,
  PROJECTS,
  PUBLICATIONS,
  SKILL_CATEGORIES,
} from "@/data/portfolioData";

export async function handleResumeDownload() {
  try {
    const response = await fetch(PORTFOLIO_CONFIG.resumePdfPath, { method: "HEAD" });
    if (response.ok) {
      const link = document.createElement("a");
      link.href = PORTFOLIO_CONFIG.resumePdfPath;
      link.download = "Abhinav_P_Ajith_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
  } catch {
    // Graceful fallback if public/resume.pdf has not yet been uploaded
  }

  const lines: string[] = [
    `${PORTFOLIO_CONFIG.name.toUpperCase()}`,
    PORTFOLIO_CONFIG.headlineRole,
    `Location: ${PORTFOLIO_CONFIG.location} | Open to: Bengaluru & Hyderabad`,
    `Email: ${PORTFOLIO_CONFIG.email} | GitHub: ${PORTFOLIO_CONFIG.github} | LinkedIn: ${PORTFOLIO_CONFIG.linkedin}`,
    "",
    "EDUCATION",
    `${PORTFOLIO_CONFIG.education.degree}`,
    `${PORTFOLIO_CONFIG.education.institution} (${PORTFOLIO_CONFIG.education.standing}) | CGPA: ${PORTFOLIO_CONFIG.education.cgpa}`,
    "",
    "EXPERIENCE",
    ...EXPERIENCES.map(
      (exp) => `- ${exp.role}, ${exp.organisation} (${exp.period})
  ${exp.summary}`
    ),
    "",
    "SELECTED ENGINEERING PROJECTS",
    ...PROJECTS.map(
      (proj) =>
        `- [${proj.number}] ${proj.title} (${proj.period} | ${proj.status})
  ${proj.shortDescription}`
    ),
    "",
    "PUBLICATIONS",
    ...PUBLICATIONS.map((pub) => `- ${pub.title} — ${pub.conference} (${pub.year})`),
    "",
    "TECHNICAL SKILLS",
    ...SKILL_CATEGORIES.map(
      (cat) => `- ${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`
    ),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Abhinav_P_Ajith_Engineering_Profile.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
