const WHATSAPP_NUMBER = "5511916053292";

const HUB_NAMES: Record<string, string> = {
  "personal-shopper": "Personal Shopper",
  "comprar-iphone-no-paraguai": "iPhone",
  "comprar-perfumes-no-paraguai": "Perfumes",
  "comprar-notebook-no-paraguai": "Notebook",
  "comprar-cosmeticos-no-paraguai": "Cosméticos",
};

const LOCATION_NAMES: Record<string, string> = {
  "sao-paulo": "São Paulo",
  "teotonio-vilela": "Teotônio Vilela",
  "av-sapopemba": "Av. Sapopemba",
  "avenida-sapopemba": "Avenida Sapopemba",
  "carrao": "Carrão",
  "guarulhos": "Guarulhos",
  "itaquera": "Itaquera",
  "jd-imperador": "Jd. Imperador",
  "jardim-imperador": "Jardim Imperador",
  "santo-andre": "Santo André",
  "sao-bernardo": "São Bernardo",
  "sao-bernardo-do-campo": "São Bernardo do Campo",
  "sao-caetano": "São Caetano",
  "sao-caetano-do-sul": "São Caetano do Sul",
  "tatuape": "Tatuapé",
  "vila-prudente": "Vila Prudente",
  "alphaville": "Alphaville",
  "campinas": "Campinas",
  "cerquilho": "Cerquilho",
  "faria-lima": "Faria Lima",
  "itaim-bibi": "Itaim Bibi",
  "moema": "Moema",
  "mogi-das-cruzes": "Mogi das Cruzes",
  "morumbi": "Morumbi",
  "pinheiros": "Pinheiros",
  "ribeirao-preto": "Ribeirão Preto",
};

function formatSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getWhatsAppUrl(pathname: string | null): string {
  const segments = (pathname ?? "").split("/").filter(Boolean);
  const hubSlug = segments[0];
  const locationSlug = segments[1];

  let message =
    "Olá! Vim pelo site da Imports Paraguai e gostaria de fazer uma cotação.";

  if (hubSlug && HUB_NAMES[hubSlug]) {
    const hubName = HUB_NAMES[hubSlug];

    if (locationSlug) {
      const locationName =
        LOCATION_NAMES[locationSlug] ?? formatSlug(locationSlug);
      message = `Olá! Vim pela página de ${hubName} - ${locationName} da Imports Paraguai e gostaria de fazer uma cotação.`;
    } else {
      message = `Olá! Vim pela página de ${hubName} da Imports Paraguai e gostaria de fazer uma cotação.`;
    }
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}