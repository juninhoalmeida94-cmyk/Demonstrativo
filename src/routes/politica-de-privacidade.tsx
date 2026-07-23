import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/client/company";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({ meta: [{ title: `Política de Privacidade | ${company.shortName}` }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <main
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "80px 24px",
        fontFamily: "Manrope, sans-serif",
        lineHeight: 1.8,
        color: "#382D31",
      }}
    >
      <a href="/" style={{ color: "#9A3F6B" }}>
        ← Voltar ao site
      </a>
      <h1
        style={{
          fontFamily: "Cormorant Garamond, serif",
          fontSize: 54,
          lineHeight: 1,
          marginTop: 35,
        }}
      >
        Política de Privacidade
      </h1>
      <p>
        Esta página integra uma demonstração comercial e deverá ser revisada antes da publicação
        definitiva.
      </p>
      <h2>Contato</h2>
      <p>
        Ao iniciar uma conversa pelo WhatsApp ou Instagram, o tratamento dos dados ocorre também
        conforme as políticas dessas plataformas. Este site demonstrativo não possui formulário nem
        armazena dados pessoais de visitantes.
      </p>
      <h2>Atualizações</h2>
      <p>
        A política definitiva será ajustada de acordo com as ferramentas e integrações aprovadas
        para a versão oficial do site.
      </p>
    </main>
  );
}
