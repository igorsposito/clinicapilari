/**
 * Dados estruturados (schema.org, JSON-LD) do site, gerados a partir do
 * conteúdo em src/content. O Google usa isso para entender a clínica
 * (busca local, Maps, painel lateral) e IAs de busca também leem.
 * Validar em: https://search.google.com/test/rich-results
 */
import { HORARIO, SITE, UNIDADES } from "@/content/site";
import { IMAGENS } from "@/content/imagens";
import { EQUIPE } from "@/content/equipe";
import { AREAS, TAMBEM_ATENDEMOS } from "@/content/especialidades";

const abs = (caminho: string) => `${SITE.url}${caminho}`;
const ID_ORG = `${SITE.url}/#organizacao`;
const ID_SITE = `${SITE.url}/#site`;

/** Serviços oferecidos (blocos de especialidade + "também atendemos"). */
const servicos = [
  ...AREAS.flatMap((a) => [a.titulo, ...a.inclui]),
  ...TAMBEM_ATENDEMOS.itens.map((i) => i.nome),
];

const profissionais = EQUIPE.map((p) => ({
  "@type": "Person",
  "@id": `${SITE.url}/#${p.id}`,
  name: p.nome,
  jobTitle: `Cirurgião-dentista · ${p.especialidades.join(", ")}`,
  image: abs(p.foto.src),
  // número do CRO como identificador profissional
  identifier: p.cro,
  worksFor: { "@id": ID_ORG },
}));

export const jsonLdSite = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ID_SITE,
      url: SITE.url,
      name: SITE.nome,
      alternateName: [
        SITE.nomeCurto,
        `Clínica ${SITE.nomeCurto}`,
        SITE.nomeAnterior,
      ],
      inLanguage: "pt-BR",
      publisher: { "@id": ID_ORG },
    },
    {
      "@type": ["Organization", "MedicalOrganization"],
      "@id": ID_ORG,
      name: SITE.nome,
      alternateName: [SITE.nomeCurto, SITE.nomeAnterior],
      url: SITE.url,
      logo: abs("/imagens/marca/logo-pilari-web.png"),
      image: abs(IMAGENS.og.src),
      description: SITE.descricao,
      sameAs: [SITE.instagram.url],
      employee: profissionais,
      subOrganization: UNIDADES.map((u) => ({ "@id": `${SITE.url}/#${u.id}` })),
    },
    ...UNIDADES.map((u) => ({
      "@type": "Dentist",
      "@id": `${SITE.url}/#${u.id}`,
      name: `${SITE.nome} · ${u.nome}`,
      description: SITE.descricao,
      url: `${SITE.url}/#unidades`,
      telephone: `+${u.whatsapp}`,
      image: [abs(IMAGENS.og.src), ...IMAGENS.estrutura.map((f) => abs(f.src))],
      logo: abs("/imagens/marca/logo-pilari-web.png"),
      parentOrganization: { "@id": ID_ORG },
      sameAs: [SITE.instagram.url],
      address: {
        "@type": "PostalAddress",
        // schema.org não tem campo de bairro: ele entra no streetAddress
        streetAddress: u.bairro ? `${u.rua}, ${u.bairro}` : u.rua,
        addressLocality: u.cidade,
        addressRegion: u.uf,
        ...(u.cep && !u.cep.includes("PLACEHOLDER")
          ? { postalCode: u.cep }
          : {}),
        addressCountry: "BR",
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.consultaMaps)}`,
      areaServed: [
        { "@type": "City", name: u.cidade },
        { "@type": "AdministrativeArea", name: "Sudoeste da Bahia" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: HORARIO.dias,
        opens: HORARIO.abre,
        closes: HORARIO.fecha,
      },
      medicalSpecialty: ["Dentistry"],
      availableService: servicos.map((nome) => ({
        "@type": "MedicalProcedure",
        name: nome,
      })),
      employee: profissionais.map((p) => ({ "@id": p["@id"] })),
      currenciesAccepted: "BRL",
    })),
  ],
};
