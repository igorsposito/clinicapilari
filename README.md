# Pilari Odontologia Especializada: prévia do site

Prévia do site institucional da Pilari Odontologia Especializada (antiga Odontoclipho), proposta da Ágave Lab.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Vercel Analytics.

> **Esta é uma prévia.** O site está configurado para **não ser indexado** pelos buscadores. Veja [Antes de publicar oficialmente](#antes-de-publicar-oficialmente).

---

## Rodar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Outros comandos:

```bash
npm run lint    # verificação de código
npm run build   # build de produção
npm run start   # serve o build (depois do build)
```

---

## Subir na Vercel

### Pelo GitHub (recomendado)

1. Suba este projeto para um repositório no GitHub.
2. Em https://vercel.com/new, clique em **Import** no repositório.
3. A Vercel detecta o framework **Next.js** sozinha. Não precisa mudar nenhuma configuração.
4. Clique em **Deploy**.

A cada `git push` na branch principal, a Vercel publica de novo.

### Pela linha de comando

```bash
npm i -g vercel
vercel          # primeiro deploy (cria o projeto e gera uma URL de prévia)
vercel --prod   # publica em produção
```

### Ativar o Analytics

No painel do projeto na Vercel, abra a aba **Analytics** e clique em **Enable**. O componente `<Analytics />` já está no layout ([src/app/layout.tsx](src/app/layout.tsx)). Ele só é carregado quando o build roda na Vercel, então localmente o console fica limpo.

---

## Onde trocar cada coisa

Todo o conteúdo fica em `src/content/`. Não é preciso mexer nos componentes.

| O quê | Onde |
| --- | --- |
| Números de WhatsApp e mensagem pré-preenchida | [src/content/site.ts](src/content/site.ts): `WHATSAPP` e `MENSAGEM_PADRAO` |
| Endereços, horários, CEP, telefone e busca do mapa de cada unidade | [src/content/site.ts](src/content/site.ts): `UNIDADES` |
| Responsável técnico, CRO da clínica, CNPJ, domínio, Instagram | [src/content/site.ts](src/content/site.ts): `SITE` |
| Menu do header e do rodapé | [src/content/site.ts](src/content/site.ts): `MENU` |
| Textos da seção Sobre e os três pilares | [src/content/sobre.ts](src/content/sobre.ts) |
| Especialidades e "Também atendemos" | [src/content/especialidades.ts](src/content/especialidades.ts) |
| Equipe (nomes, especialidades, trajetória, CRO) | [src/content/equipe.ts](src/content/equipe.ts) |
| Texto de apoio da Estrutura | [src/content/estrutura.ts](src/content/estrutura.ts) |
| Depoimentos e link do Google | [src/content/depoimentos.ts](src/content/depoimentos.ts) |
| Dúvidas frequentes (também geram o JSON-LD FAQPage) | [src/content/faq.ts](src/content/faq.ts) |
| Título e texto do CTA final, título de Unidades | [src/content/site.ts](src/content/site.ts): `CTA_FINAL` e `UNIDADES_INTRO` |
| **Imagens** (caminho, texto alternativo, dimensões) | [src/content/imagens.ts](src/content/imagens.ts) + arquivos em `public/imagens/<secao>/` |
| **Logo oficial** | Salve em `public/imagens/marca/logo-pilari.svg` (e `logo-pilari-dourado.svg` para fundo verde) e troque `USAR_LOGO_OFICIAL = true` em [src/components/marca/LogoPilari.tsx](src/components/marca/LogoPilari.tsx). Ajuste `largura`/`altura` na mesma constante. |
| Ícone da aba e do iOS | [src/app/icon.svg](src/app/icon.svg) e [src/app/apple-icon.png](src/app/apple-icon.png) |
| Cores e fontes | [src/app/globals.css](src/app/globals.css) (`@theme`) e [src/app/layout.tsx](src/app/layout.tsx) |

### Como trocar uma foto

1. Coloque o arquivo em `public/imagens/<secao>/` (por exemplo, `public/imagens/hero/equipe.jpg`).
2. Em [src/content/imagens.ts](src/content/imagens.ts), troque o `src`, ajuste `largura` e `altura` para as dimensões reais e revise o `alt` para descrever o que aparece na foto.
3. O Next.js gera AVIF/WebP no tamanho certo automaticamente.

Regras do CFO: **nenhuma foto de paciente e nenhum antes/depois.**

---

## Fotos esperadas

Hoje todas são placeholders SVG da marca, com a legenda "Foto: … - substituir".

| Arquivo (em `public/imagens/`) | Uso | Proporção | Tamanho recomendado |
| --- | --- | --- | --- |
| `hero/equipe.jpg` | Hero: os três especialistas juntos | 4:5 (vertical) | 1200 × 1500 px |
| `sobre/recepcao.jpg` | Sobre: recepção / parede de madeira com a logo | 4:5 (vertical) | 1200 × 1500 px |
| `especialidades/ortodontia.jpg` | Bloco Ortodontia | 5:4 | 1600 × 1280 px |
| `especialidades/implantes.jpg` | Bloco Implantes | 5:4 | 1600 × 1280 px |
| `especialidades/estetica.jpg` | Bloco Estética do sorriso e da face | 5:4 | 1600 × 1280 px |
| `equipe/luize-piropo.jpg` | Retrato Dra. Luize Pirôpo (uniforme verde, como no Instagram) | 4:5 (vertical) | 1200 × 1500 px |
| `equipe/guido-barros.jpg` | Retrato Dr. Guido Barros | 4:5 (vertical) | 1200 × 1500 px |
| `equipe/ricardo-calmon.jpg` | Retrato Dr. Ricardo Calmon | 4:5 (vertical) | 1200 × 1500 px |
| `estrutura/recepcao.jpg` | Mosaico: foto grande (2×2) | 4:3 | 1600 × 1200 px |
| `estrutura/consultorio.jpg` | Mosaico: vertical | 2:3 | 1000 × 1500 px |
| `estrutura/sala-de-espera.jpg` | Mosaico: vertical | 2:3 | 1000 × 1500 px |
| `estrutura/equipamentos.jpg` | Mosaico: horizontal larga | 16:9 | 1600 × 900 px |
| `estrutura/esterilizacao.jpg` | Mosaico: quadrada | 1:1 | 1000 × 1000 px |
| `estrutura/detalhe.jpg` | Mosaico: quadrada | 1:1 | 1000 × 1000 px |
| `og/og-pilari.jpg` | Imagem de compartilhamento (WhatsApp, redes) | 1,91:1 | 1200 × 630 px |
| `marca/logo-pilari.svg` | Logo oficial para fundo claro | vetor | SVG |
| `marca/logo-pilari-dourado.svg` | Logo oficial para fundo verde | vetor | SVG |

Use JPG com qualidade de 80 a 85% e no máximo cerca de 500 KB por arquivo. O site cuida da compressão final.

---

## Lista completa de placeholders

Gerada com uma busca por `PLACEHOLDER` em todo o projeto (exceto `node_modules` e `.next`). Para conferir de novo: `grep -rn "PLACEHOLDER" src`.

### Dados da clínica ([src/content/site.ts](src/content/site.ts))

| Linha | Pendência |
| --- | --- |
| [63](src/content/site.ts#L63) | CEP da unidade de Vitória da Conquista |
| [68](src/content/site.ts#L68) | Horário de atendimento em Vitória da Conquista |
| [81](src/content/site.ts#L81) | Horário de atendimento em Belo Campo |
| [93](src/content/site.ts#L93) | Domínio oficial (hoje `https://pilari-previa.vercel.app`; usado em SEO, OG, sitemap e JSON-LD) |
| [100](src/content/site.ts#L100) | Nome do responsável técnico |
| [102](src/content/site.ts#L102) | CRO-BA do responsável técnico |
| [105](src/content/site.ts#L105) | Inscrição da clínica no CRO-BA |
| [106](src/content/site.ts#L106) | CNPJ |
| [109](src/content/site.ts#L109) | Link da Ágave Lab (crédito no rodapé) |
| [10-11](src/content/site.ts#L10) | Comentário explicativo (não é pendência) |

### Equipe ([src/content/equipe.ts](src/content/equipe.ts))

| Linha | Pendência |
| --- | --- |
| [37](src/content/equipe.ts#L37) | CRO-BA do Dr. Guido Barros |
| [49](src/content/equipe.ts#L49) | CRO-BA da Dra. Luize Pirôpo |
| [65](src/content/equipe.ts#L65) | CRO-BA do Dr. Ricardo Calmon |
| [5](src/content/equipe.ts#L5) | Comentário explicativo |

### Depoimentos ([src/content/depoimentos.ts](src/content/depoimentos.ts))

| Linha | Pendência |
| --- | --- |
| [17](src/content/depoimentos.ts#L17) | URL do perfil no Google |
| [23](src/content/depoimentos.ts#L23) | Depoimento 1 (com autorização do paciente) |
| [28](src/content/depoimentos.ts#L28) | Depoimento 2 |
| [33](src/content/depoimentos.ts#L33) | Depoimento 3 |
| [9](src/content/depoimentos.ts#L9) | Comentário explicativo |

Os nomes dos autores também estão como `[Nome do paciente]` no mesmo arquivo.

### Textos para validar com a clínica

| Arquivo e linha | Pendência |
| --- | --- |
| [src/content/sobre.ts:14](src/content/sobre.ts#L14) | Os três pilares do atendimento (Escuta, Planejamento, Acompanhamento) |
| [src/content/estrutura.ts:7](src/content/estrutura.ts#L7) | Texto de apoio da seção Estrutura |
| [src/content/faq.ts:40](src/content/faq.ts#L40) | Quais especialidades são atendidas em Belo Campo |

### Imagens ([src/content/imagens.ts](src/content/imagens.ts))

| Linha | Pendência |
| --- | --- |
| [17](src/content/imagens.ts#L17) | Foto da equipe para a hero |
| [26](src/content/imagens.ts#L26) | Foto da recepção (Sobre) |
| [35](src/content/imagens.ts#L35) | Fotos das especialidades |
| [56](src/content/imagens.ts#L56) | Retratos da equipe |
| [80](src/content/imagens.ts#L80) | Fotos da estrutura |
| [91](src/content/imagens.ts#L91) | Imagem de compartilhamento (OG) |

### Outros

| Arquivo e linha | Pendência |
| --- | --- |
| [src/app/icon.svg:3](src/app/icon.svg) | Trocar pelo vetor oficial do símbolo (o `apple-icon.png` também) |
| [src/app/layout.tsx:93](src/app/layout.tsx#L93) | Não é pendência: é o código que deixa o CEP fora do JSON-LD enquanto for placeholder |

---

## Antes de publicar oficialmente

- [ ] **Remover o noindex**: apague a linha `robots: { index: false, follow: false }` em [src/app/layout.tsx](src/app/layout.tsx) (marcada com `// PRÉVIA`) e troque `PREVIA = false` em [src/app/robots.ts](src/app/robots.ts).
- [ ] Trocar o domínio em `SITE.url` ([src/content/site.ts](src/content/site.ts)).
- [ ] Preencher todos os placeholders acima. Uma busca por `PLACEHOLDER` não deve retornar nada visível no site.
- [ ] Confirmar com a clínica e com o CRO-BA as regras para uso de depoimentos.
- [ ] Revisar os textos alternativos (`alt`) das fotos reais em `imagens.ts`.
- [ ] Ativar o Analytics na Vercel.

---

## Estrutura do projeto

```
src/
  app/            layout (metadata, fontes, JSON-LD), página, ícones, robots, sitemap
  components/
    layout/       Header, Footer, WhatsAppFlutuante
    secoes/       Hero, Sobre, Especialidades, Equipe, Estrutura, Depoimentos, Unidades, Faq, CtaFinal
    marca/        SimboloPilari, LogoPilari, MarcaDagua, Grain
    ui/           Botao, Reveal, RevelaImagem, Container, EscolhaUnidade, MotionProvider
  content/        todo o conteúdo editável
  lib/            whatsapp.ts, useIndiceCarrossel.ts
public/imagens/   fotos por seção
```
