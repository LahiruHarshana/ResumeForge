import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ResumeData } from "@/types/resume";
import type { ResumeTheme } from "@/types/template";

Font.register({
  family: "DejaVu",
  fonts: [
    { src: "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/DejaVuSans.ttf" },
    { src: "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/DejaVuSans-Bold.ttf", fontWeight: "bold" },
  ],
});

function makeStyles(accent: string) {
  return StyleSheet.create({
    page: { padding: 0, fontFamily: "DejaVu", fontSize: 10, lineHeight: 1.5, color: "#111" },
    header: { backgroundColor: accent, padding: 24, color: "white" },
    name: { fontSize: 22, fontWeight: "bold", color: "white" },
    title: { fontSize: 11, color: "rgba(255,255,255,0.85)", marginTop: 2 },
    contact: { fontSize: 9, color: "rgba(255,255,255,0.75)", marginTop: 4 },
    body: { padding: "20 24" },
    sectionHeading: { fontSize: 10, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1, color: accent, borderBottom: `1pt solid ${accent}`, paddingBottom: 2, marginTop: 12, marginBottom: 6 },
    item: { marginBottom: 6 },
    itemHeader: { flexDirection: "row", justifyContent: "space-between" },
    bold: { fontWeight: "bold" },
    muted: { fontSize: 9, color: "#666" },
    bullet: { marginLeft: 10, marginTop: 1 },
  });
}

function Section({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  const styles = makeStyles(accent);
  return (
    <View wrap={false}>
      <Text style={styles.sectionHeading}>{title}</Text>
      {children}
    </View>
  );
}

export function ModernProfessionalPDF({ data, theme }: { data: ResumeData; theme: ResumeTheme }) {
  const accent = theme.accent;
  const styles = makeStyles(accent);
  const contact = [data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location, data.personalInfo.linkedin]
    .filter(Boolean)
    .join("  |  ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.personalInfo.fullName || "Your Name"}</Text>
          <Text style={styles.title}>{data.personalInfo.title}</Text>
          <Text style={styles.contact}>{contact}</Text>
        </View>
        <View style={styles.body}>
          {data.summary ? (
            <Section title="Summary" accent={accent}><Text>{data.summary}</Text></Section>
          ) : null}

          {data.experience.length > 0 && (
            <Section title="Experience" accent={accent}>
              {data.experience.map((item) => (
                <View key={item.id} style={styles.item}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.bold}>{item.role}{item.company ? ` · ${item.company}` : ""}</Text>
                    <Text style={styles.muted}>{item.startDate}{item.endDate ? ` – ${item.endDate}` : ""}</Text>
                  </View>
                  {item.bullets.filter(Boolean).map((b, i) => (
                    <Text key={i} style={styles.bullet}>• {b}</Text>
                  ))}
                </View>
              ))}
            </Section>
          )}

          {data.projects.length > 0 && (
            <Section title="Projects" accent={accent}>
              {data.projects.map((item) => (
                <View key={item.id} style={styles.item}>
                  <Text style={styles.bold}>{item.name}</Text>
                  {item.technologies.length > 0 && <Text style={styles.muted}>{item.technologies.join(", ")}</Text>}
                  <Text>{item.description}</Text>
                </View>
              ))}
            </Section>
          )}

          {data.skills.length > 0 && (
            <Section title="Skills" accent={accent}>
              {data.skills.map((group) => (
                <Text key={group.id}><Text style={styles.bold}>{group.category}: </Text>{group.items.join(", ")}</Text>
              ))}
            </Section>
          )}

          {data.education.length > 0 && (
            <Section title="Education" accent={accent}>
              {data.education.map((item) => (
                <View key={item.id} style={styles.item}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.bold}>{item.degree}{item.institution ? `, ${item.institution}` : ""}</Text>
                    <Text style={styles.muted}>{item.startDate}{item.endDate ? ` – ${item.endDate}` : ""}</Text>
                  </View>
                </View>
              ))}
            </Section>
          )}

          {data.certifications.length > 0 && (
            <Section title="Certifications" accent={accent}>
              {data.certifications.map((item) => (
                <Text key={item.id}>{item.name}{item.issuer ? ` · ${item.issuer}` : ""}{item.date ? ` (${item.date})` : ""}</Text>
              ))}
            </Section>
          )}

          {data.languages.length > 0 && (
            <Section title="Languages" accent={accent}>
              <Text>{data.languages.map((l) => `${l.name}: ${l.level}`).join("  |  ")}</Text>
            </Section>
          )}
        </View>
      </Page>
    </Document>
  );
}
