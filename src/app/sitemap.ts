import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // =========================================================
    // 1. HOME (PRIORIDADE MÁXIMA: 1.0)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'daily',
      priority: 1.0,
    },

    // =========================================================
    // 2. HUBS PRINCIPAIS (PRIORIDADE ALTA: 0.9)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br/personal-shopper',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-notebook-no-paraguai',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-cosmeticos-no-paraguai',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },

    // =========================================================
    // 3. HUB IPHONE ( PÁGINAS LOCAIS - PRIORIDADE 0.8)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/sao-paulo',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/teotonio-vilela',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/av-sapopemba',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/carrao',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/guarulhos',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/itaquera',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/jd-imperador',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/santo-andre',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/sao-bernardo',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/sao-caetano',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/tatuape',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/vila-prudente',
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/alphaville',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/campinas',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/cerquilho',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/faria-lima',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/itaim-bibi',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/moema',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/mogi-das-cruzes',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/morumbi',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/pinheiros',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-iphone-no-paraguai/ribeirao-preto',
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },

    // =========================================================
    // 4. HUB COSMÉTICOS (2 PÁGINAS LOCAIS - PRIORIDADE 0.8)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br/comprar-cosmeticos-no-paraguai/sao-paulo',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-cosmeticos-no-paraguai/teotonio-vilela',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },

    // =========================================================
    // 5. HUB NOTEBOOK (2 PÁGINAS LOCAIS - PRIORIDADE 0.8)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br/comprar-notebook-no-paraguai/sao-paulo',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-notebook-no-paraguai/teotonio-vilela',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },

    // =========================================================
    // 6. HUB PERFUMES ( PÁGINAS LOCAIS - PRIORIDADE 0.8)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/sao-paulo',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/teotonio-vilela',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/alphaville',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/av-sapopemba',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/campinas',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/carrao',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/cerquilho',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/faria-lima',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/guarulhos',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/itaim-bibi',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/itaquera',
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/tatuape',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/moema',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/pinheiros',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/morumbi',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/santo-andre',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/sao-bernardo',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/sao-caetano',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/vila-prudente',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/ribeirao-preto',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/mogi-das-cruzes',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/comprar-perfumes-no-paraguai/jd-imperador',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },

    // =========================================================
    // 7. HUB PERSONAL SHOPPER ( PÁGINAS LOCAIS - PRIORIDADE 0.8)
    // =========================================================
    {
      url: 'https://importsparaguai.com.br/personal-shopper/sao-paulo',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/teotonio-vilela',
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/avenida-sapopemba',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/carrao',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/guarulhos',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/itaquera',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/jardim-imperador',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/santo-andre',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/sao-bernardo-do-campo',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/sao-caetano-do-sul',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/tatuape',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://importsparaguai.com.br/personal-shopper/vila-prudente',
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];
}