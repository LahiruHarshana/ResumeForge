import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ResumeData } from "@/types/resume";

Font.register({
  family: "DejaVu",
  fonts: [
    { src: "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/DejaVuSans.ttf" },
    { src: "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/DejaVuSans-Bold.ttf", fontWeight: "bold" },
  ],
});

const s = StyleSheet.create({
  page: { padding: 40, fontFamily: "DejaVu", fontSize: 10, lineHeight: 1.5, color: "#111" },
  name: { fontSize: 20, fontWeight: "bold", marginBottom: 2 },
  title: { fontSize: 11, color: "#555", marginBottom: 4 },
  contact: { fontSize: 9, color: "#555", marginBottom: 16 },
  sectionHeading: { fontSize: 10, fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1, borderBottom: "1pt solid #111", paddingBottom: 2, marginTop: 12, marginBottom: 6 },
  item: { marginBottom: 6 },
  itemHeader: { flexDirection: "row", justifyContent: "space-between" },
  bold: { fontWeight: "bold" },
  muted: { fontSize: 9, color: "#555" },
  bullet: { marginLeft: 10, marginTop: 1 },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View wrap={false}>
      <Text style={s.sectionHeading}>{title}</Text>
      {children}
    </View>
  );
}

export function MinimalATSPDF({ data }: { data: ResumeData }) {
  const contact = [data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location, data.personalInfo.linkedin, data.personalInfo.github]
    .filter(Boolean)
    .join("  |  ");

  return (
    <Document>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{data.personalInfo.fullName || "Your Name"}</Text>
        <Text style={s.title}>{data.personalInfo.title}</Text>
        <Text style={s.contact}>{contact}</Text>

        {data.summary ? (
          <Section title="Summary">
            <Text>{data.summary}</Text>
          </Section>
        ) : null}

        {data.experience.length > 0 && (
          <Section title="Experience">
            {data.experience.map((item) => (
              <View key={item.id} style={s.item}>
                <View style={s.itemHeader}>
                  <Text style={s.bold}>{item.role}{item.company ? ` · ${item.company}` : ""}</Text>
                  <Text style={s.muted}>{item.startDate}{item.endDate ? ` – ${item.endDate}` : ""}</Text>
                </View>
                {item.bullets.filter(Boolean).map((b, i) => (
                  <Text key={i} style={s.bullet}>• {b}</Text>
                ))}
              </View>
            ))}
          </Section>
        )}

        {data.projects.length > 0 && (
          <Section title="Projects">
            {data.projects.map((item) => (
              <View key={item.id} style={s.item}>
                <Text style={s.bold}>{item.name}</Text>
                {item.technologies.length > 0 && <Text style={s.muted}>{item.technologies.join(", ")}</Text>}
                <Text>{item.description}</Text>
                {item.bullets.filter(Boolean).map((b, i) => (
                  <Text key={i} style={s.bullet}>• {b}</Text>
                ))}
              </View>
            ))}
          </Section>
        )}

        {data.skills.length > 0 && (
          <Section title="Skills">
            {data.skills.map((group) => (
              <Text key={group.id}><Text style={s.bold}>{group.category}: </Text>{group.items.join(", ")}</Text>
            ))}
          </Section>
        )}

        {data.education.length > 0 && (
          <Section title="Education">
            {data.education.map((item) => (
              <View key={item.id} style={s.item}>
                <View style={s.itemHeader}>
                  <Text style={s.bold}>{item.degree}{item.institution ? `, ${item.institution}` : ""}</Text>
                  <Text style={s.muted}>{item.startDate}{item.endDate ? ` – ${item.endDate}` : ""}</Text>
                </View>
                {item.details ? <Text style={s.muted}>{item.details}</Text> : null}
              </View>
            ))}
          </Section>
        )}

        {data.certifications.length > 0 && (
          <Section title="Certifications">
            {data.certifications.map((item) => (
              <Text key={item.id}>{item.name}{item.issuer ? ` · ${item.issuer}` : ""}{item.date ? ` (${item.date})` : ""}</Text>
            ))}
          </Section>
        )}

        {data.languages.length > 0 && (
          <Section title="Languages">
            <Text>{data.languages.map((l) => `${l.name}: ${l.level}`).join("  |  ")}</Text>
          </Section>
        )}

        {data.awards.length > 0 && (
          <Section title="Awards">
            {data.awards.map((item) => (
              <Text key={item.id}>{item.title}{item.issuer ? ` · ${item.issuer}` : ""}{item.date ? ` (${item.date})` : ""}</Text>
            ))}
          </Section>
        )}
      </Page>
    </Document>
  );
}
