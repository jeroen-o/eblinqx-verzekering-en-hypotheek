# eBlinqx Verzekering & Hypotheek

Statische kopie van https://verzekeringhypotheek.blinqx.tech/ (gespiegeld op 8 december 2026), gepubliceerd via GitHub Pages:
https://jeroen-o.github.io/eblinqx-verzekering-en-hypotheek/

- `index.html` + pagina-mappen: de gespiegelde site (304 pagina's), links omgezet naar relatieve paden.
- `wp-content/`, `wp-includes/`: CSS, JS, fonts en afbeeldingen lokaal.
- `huisstijl/`: Blinqx-huisstijliconen (SVG/PNG) en de presentatietemplate.

Formulieren (HubSpot), cookiebanner en analytics laden nog van externe diensten.

## Verbeteringen t.o.v. de live site
- Tracking-scripts en cookiebanner verwijderd (geen cookies vóór toestemming)
- Zoomen toegestaan, skiplink, zichtbare focus, contrast verbeterd (WCAG 2.2 AA, axe: 0 fouten op steekproef)
- Alt-teksten, toegankelijke namen voor icoon-links en selects
- Dode links hersteld of verwijderd, spelling/taal gecorrigeerd, AFM-gevoelige claim afgezwakt
- Eén H1 per pagina, unieke titels, meta-descriptions, geldige JSON-LD
- Root-relatieve paden/fonts gerepareerd voor GitHub Pages
- Afbeeldingen lossless geoptimaliseerd, video 50 MB → 4 MB

## SEO/GEO-verbeteringen
- `llms.txt` handmatig samengesteld: 67 kernpagina's met omschrijving, merkcontext en prijsinformatie (licenties op aanvraag, AI-credits via tarievenpagina) (URL's wijzen naar het live domein, zodat het bestand 1-op-1 naar de live root kan)
- Organization-schema uitgebreid met `sameAs` (LinkedIn) en `parentOrganization` (Blinqx)
- `SoftwareApplication`-schema op 23 product- en modulepagina's
- Standaard deelafbeelding (`assets/og-default.jpg`, 1200×630) op 193 pagina's zonder og:image; `twitter:image` op alle pagina's
- Meta-descriptions gecorrigeerd (eBlinqx, Financiële Planner, Automatisch Actief Klantbeheer)
- Claim "voldoe je automatisch aan de Wft-zorgplicht" afgezwakt naar "ondersteunt dit je bij de Wft-zorgplicht"

## Verdieping SEO/GEO en content
- Organization-schema: hoofdkantoor Amsterdam (ook in de footer), contactpunten (support, sales, finance, marketing) en vier vestigingen
- Kennisbank: 19 feitelijke titels ("Wat is …? | Blinqx Kennisbank"), 16 FAQ-items herschreven tot echte vragen, lange FAQ-antwoorden in schema ingekort (max. ca. 65 woorden), 11 contextuele interne links en een gerelateerd-blok per artikel
- Nieuwe pagina `oplossingen/eblinqx/vergelijken.html`: vijf eBlinqx-pakketten naast elkaar (op basis van de productpagina's), met ItemList- en FAQ-schema; gelinkt vanaf alle pakketpagina's
- Contentfouten hersteld op eBlinqx Verzekering en Volmacht (verkeerde productnaam, typfout), releasenotes-typfouten
- Compliance: "Voldoe zonder gedoe aan wettelijke eisen" afgezwakt
- WCAG 2.5.8: klikdoelen op mobiel minimaal 24×24 px
- `sitemap.xml` (309 URL's, inclusief AI-tarievenpagina en vergelijkingspagina) en `llms.txt` met prijsmodel, adres en contact

## Prijzenpagina en restpunten (december 2026)
- `prijzen.html`: alle gepubliceerde tarieven (pakketten, overstapaanbod, modules, Blinqx Credits, Academy). Alle bedragen exclusief btw; niet-openbare bedragen staan als "Op aanvraag". Schema: WebPage, BreadcrumbList, OfferCatalog (alleen bekende prijzen), FAQPage. Menu-item "Prijzen" op alle pagina's.
- Superlatieven en "Wft-proof"-garanties afgezwakt; 20 lange titels ingekort; 5 dubbele meta-descriptions uniek gemaakt; foutieve add-on-kaartteksten hersteld.
- Verwijzing naar ontbrekend `lg.eot` uit de CSS gehaald.
