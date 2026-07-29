import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/client/company";
import { theme } from "@/config/theme";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({ meta: [{ title: `${company.privacy.pageTitle} | ${company.shortName}` }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <main
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "80px 24px",
        fontFamily: theme.fonts.body,
        lineHeight: 1.8,
        color: theme.colors.text,
      }}
    >
      <a href="/" style={{ color: theme.colors.pinkDeep }}>
        ← {company.privacy.backAction}
      </a>
      <h1
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 54,
          lineHeight: 1,
          marginTop: 35,
        }}
      >
        {company.privacy.pageTitle}
      </h1>
      <p>{company.privacy.introduction}</p>
      <h2>{company.privacy.contactTitle}</h2>
      <p>{company.privacy.contactDescription}</p>
      <h2>{company.privacy.updatesTitle}</h2>
      <p>{company.privacy.updatesDescription}</p>
    </main>
  );
}
