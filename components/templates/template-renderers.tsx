import type { ResumeData } from "@/types/resume";
import type { ResumeTheme } from "@/types/template";

function Section({ title, children, accent }: { title: string; children: React.ReactNode; accent: string }) {
  return (
    <section className="break-inside-avoid">
      <h3 className="mb-2 border-b pb-1 text-[12px] font-bold uppercase tracking-wide" style={{ color: accent, borderColor: accent }}>{title}</h3>
      {children}
    </section>
  );
}

function renderSection(key: string, data: ResumeData, theme: ResumeTheme) {
  const accent = theme.accent;
  switch (key) {
    case "summary":
      return data.summary && <Section title="Summary" accent={accent}><p>{data.summary}</p></Section>;
    case "experience":
      return data.experience.length > 0 && (
        <Section title="Experience" accent={accent}>
          <div className="space-y-3">{data.experience.map((item) => <div key={item.id}><div className="flex justify-between gap-3 font-semibold"><span>{item.role} · {item.company}</span><span>{item.startDate} - {item.endDate}</span></div><ul className="mt-1 list-disc pl-5">{item.bullets.filter(Boolean).map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>)}</div>
        </Section>
      );
    case "projects":
      return data.projects.length > 0 && <Section title="Projects" accent={accent}><div className="space-y-3">{data.projects.map((item) => <div key={item.id}><p className="font-semibold">{item.name}</p><p>{item.description}</p><p className="text-[12px]">{item.technologies.join(", ")}</p></div>)}</div></Section>;
    case "skills":
      return data.skills.length > 0 && <Section title="Skills" accent={accent}><div className="space-y-1">{data.skills.map((group) => <p key={group.id}><strong>{group.category}:</strong> {group.items.join(", ")}</p>)}</div></Section>;
    case "education":
      return data.education.length > 0 && <Section title="Education" accent={accent}>{data.education.map((item) => <p key={item.id}><strong>{item.degree}</strong>, {item.institution} · {item.startDate} - {item.endDate}</p>)}</Section>;
    case "certifications":
      return data.certifications.length > 0 && <Section title="Certifications" accent={accent}>{data.certifications.map((item) => <p key={item.id}>{item.name} · {item.issuer} · {item.date}</p>)}</Section>;
    case "languages":
      return data.languages.length > 0 && <Section title="Languages" accent={accent}>{data.languages.map((item) => <p key={item.id}>{item.name} · {item.level}</p>)}</Section>;
    default:
      return null;
  }
}

export function BaseResumeTemplate({ data, theme, variant = "modern" }: { data: ResumeData; theme: ResumeTheme; variant?: "modern" | "minimal" | "technical" | "executive" | "student" }) {
  const compact = theme.spacing === "compact";
  return (
    <article className="resume-page p-8 text-[13px] leading-6" style={{ fontFamily: theme.fontFamily, fontSize: theme.fontSize === "small" ? 12 : theme.fontSize === "large" ? 14 : 13 }}>
      <header className={variant === "minimal" ? "border-b pb-4" : "rounded-md p-5 text-white"} style={variant === "minimal" ? { borderColor: theme.accent } : { backgroundColor: theme.accent }}>
        <h1 className="text-3xl font-bold">{data.personalInfo.fullName || "Your Name"}</h1>
        <p className="text-base">{data.personalInfo.title || "Target Role"}</p>
        <p className="mt-2 text-[12px]">{[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location, data.personalInfo.linkedin, data.personalInfo.github].filter(Boolean).join(" | ")}</p>
      </header>
      <div className={compact ? "mt-5 space-y-4" : "mt-6 space-y-5"}>
        {data.sectionOrder.map((key) => <div key={key}>{renderSection(key, data, theme)}</div>)}
      </div>
    </article>
  );
}

export function ModernProfessional(props: { data: ResumeData; theme: ResumeTheme }) { return <BaseResumeTemplate {...props} variant="modern" />; }
export function MinimalATS(props: { data: ResumeData; theme: ResumeTheme }) { return <BaseResumeTemplate {...props} variant="minimal" />; }
export function TechnicalDeveloper(props: { data: ResumeData; theme: ResumeTheme }) { return <BaseResumeTemplate {...props} variant="technical" />; }
export function ExecutiveClassic(props: { data: ResumeData; theme: ResumeTheme }) { return <BaseResumeTemplate {...props} variant="executive" />; }
export function StudentGraduate(props: { data: ResumeData; theme: ResumeTheme }) { return <BaseResumeTemplate {...props} variant="student" />; }
