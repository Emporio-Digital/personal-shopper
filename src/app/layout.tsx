import type { Metadata } from "next";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// 1. CONFIGURAÇÃO OFICIAL DE METADADOS (NEXT.JS APP ROUTER)
export const metadata: Metadata = {
  metadataBase: new URL("https://importsparaguai.com.br"),
  title: {
    default: "EG Imports Paraguai | Importação Segura do Paraguai",
    template: "%s | EG Imports Paraguai",
  },
  description:
    "Importação direta do Paraguai com a EG Imports Paraguai. Assessoria em iPhones, perfumes, notebooks, cosméticos e personal shopper com envio segurado para todo o Brasil.",
  applicationName: "EG Imports Paraguai",
  alternates: {
    canonical: "https://importsparaguai.com.br/",
  },
  openGraph: {
    title: "EG Imports Paraguai | Importação Direta e Segura do Paraguai",
    description:
      "Importação do Paraguai com a EG Imports Paraguai. iPhones, perfumes, notebooks, cosméticos e personal shopper com procedência garantida e envio segurado.",
    url: "https://importsparaguai.com.br/",
    siteName: "EG Imports Paraguai",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://importsparaguai.com.br/logo.png",
        width: 800,
        height: 800,
        alt: "EG Imports Paraguai - Importação Segura do Paraguai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EG Imports Paraguai | Importação Segura do Paraguai",
    description:
      "Importação direta do Paraguai com a EG Imports Paraguai: iPhones, perfumes, notebooks, cosméticos e personal shopper com envio segurado.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// 2. GRAFO SEMÂNTICO JSON-LD (AMARRAÇÃO GOOGLE + HIERARQUIA EG EMPÓRIO DIGITAL)
const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    // Define o Nome que o Google exibe na SERP (Site Name)
    {
      "@type": "WebSite",
      "@id": "https://importsparaguai.com.br/#website",
      "url": "https://importsparaguai.com.br/",
      "name": "EG Imports Paraguai",
      "alternateName": ["EG Imports", "Imports Paraguai", "Importação do Paraguai"],
      "inLanguage": "pt-BR",
      "publisher": {
        "@id": "https://egemporiodigital.com.br/#organization"
      }
    },
    // Entidade do Serviço / Negócio Local
    {
      "@type": "ProfessionalService",
      "@id": "https://importsparaguai.com.br/#business",
      "name": "EG Imports Paraguai",
      "url": "https://importsparaguai.com.br/",
      "image": "https://importsparaguai.com.br/logo.png",
      "logo": "https://importsparaguai.com.br/logo.png",
      "telephone": "+5511916053292",
      "hasMap": "https://share.google/ZEX1CMUlRAKlUPOPu",
      "sameAs": ["https://share.google/ZEX1CMUlRAKlUPOPu"],
      "description":
        "EG Imports Paraguai: assessoria especializada em importação segura do Paraguai, compra assistida de iPhones, perfumes, notebooks, cosméticos e personal shopper em Ciudad del Este com envio segurado para todo o Brasil.",
      "inLanguage": "pt-BR",
      "parentOrganization": {
        "@id": "https://egemporiodigital.com.br/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Brasil"
      }
    },
    // Entidade da Empresa Matriz & Criadora (EG Empório Digital)
    {
      "@type": "WebDesignCompany",
      "@id": "https://egemporiodigital.com.br/#organization",
      "name": "EG Empório Digital",
      "url": "https://egemporiodigital.com.br",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://egemporiodigital.com.br/#logo",
        "url": "https://egemporiodigital.com.br/assets/images/logo.png",
        "caption": "EG Empório Digital"
      },
      "telephone": "+5511916053292",
      "taxID": "67.096.896/0001-25",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "addressCountry": "BR"
      },
      "sameAs": [
        "https://share.google/ZEX1CMUlRAKlUPOPu", // Perfil / Localização Google
        "https://www.instagram.com/eg.emporio.digital/",
        "https://egkairos.com.br",
        "https://horizon.egemporiodigital.com.br"
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        {/* Injeção Nativa do Grafo de Autoridade */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body>
        {children}

        {/* BOTÃO FLUTUANTE WHATSAPP EG OFICIAL */}
        <WhatsAppFloat />
      </body>
    </html>
  );
}