import Link from "next/link";

export default function AuthorityPillars() {
  return (
    <section
      id="tese-autoridade"
      className="w-full max-w-7xl mx-auto pt-2 pb-10 px-4 md:px-6 relative z-10 text-left"
    >
      <details className="group w-full text-left">
        {/* HEADER CLICÁVEL DO ACORDEÃO */}
        <summary className="w-full cursor-pointer py-1 select-none list-none [&::-webkit-details-marker]:hidden block text-left">
          <div className="w-full flex flex-col items-start text-left">
            <span className="text-[10px] md:text-xs text-cyan-600 font-bold uppercase tracking-widest block mb-2 text-left">
              Metodologia Exclusiva • EG Imports Paraguai
            </span>

            <div className="flex items-center gap-4 text-left">
              <h2 className="text-2xl md:text-4xl text-neutral-900 font-extrabold uppercase tracking-tight leading-tight text-left">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">
                  Importação no Paraguai
                </span>
              </h2>

              <div className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center bg-white shadow-sm group-hover:border-cyan-500 transition-all shrink-0">
                <svg
                  className="w-5 h-5 text-cyan-600 transition-transform duration-500 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </summary>

        {/* CONTEÚDO EXPANDÍVEL (12 PILARES FAT CONTENT + LINK JUICE 5 HUBS) */}
        <div className="grid grid-rows-[0fr] group-open:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-in-out">
          <div className="overflow-hidden">
            <div className="py-8 text-neutral-700 text-sm md:text-base leading-relaxed text-justify font-normal border-t border-neutral-200 mt-4">
              <p className="mb-8 text-neutral-800">
                A <strong>EG Imports Paraguai</strong> não atua como mera intermediária de pacotes; nós operamos uma estrutura proprietária de <strong>importação no Paraguai</strong> diretamente em Ciudad del Este, desenhada para proteger o capital do comprador brasileiro. Nossa metodologia une inspeção física, validação de lote ou serial e logística segurada em 12 pilares técnicos fundamentais para quem busca economizar até 60% com procedência comprovada.
              </p>

              {/* GRID RESPONSIVO: 1 COLUNA MOBILE / 2 COLUNAS PC */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                
                {/* PILAR 1 - LINK JUICE: PERSONAL SHOPPER */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    1. Importação no Paraguai com Assessoria Presencial de Elite
                  </h3>
                  <p className="text-neutral-600">
                    Comprar além da fronteira exige presença física especializada. A <strong>importação no Paraguai</strong> conduzida pela <strong>EG Imports Paraguai</strong> elimina deslocamentos cansativos, passagens aéreas e custos com hospedagem. Nossa equipe dedicada de{" "}
                    <Link href="/personal-shopper" className="text-cyan-700 font-bold hover:underline">
                      personal shopper no Paraguai
                    </Link>{" "}
                    atua presencialmente nos principais polos de Ciudad del Este, mapeando estoques em tempo real e negociando direto nas distribuidoras oficiais.
                  </p>
                </div>

                {/* PILAR 2 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    2. Como Funciona a Importação no Paraguai com Segurança Total
                  </h3>
                  <p className="text-neutral-600">
                    Nossa dinâmica de <strong>importação no Paraguai</strong> segue um protocolo objetivo: recebimento da sua lista de desejos, cotação em dólar comercial em tempo real, aquisição em lojas credenciadas, conferência técnica minuciosa no balcão e despacho nacional com rastreamento integral. Esse fluxo transparente remove qualquer incerteza do processo e garante que você receba exatamente o item contratado.
                  </p>
                </div>

                {/* PILAR 3 - LINK JUICE: IPHONE & NOTEBOOK */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    3. Importação no Paraguai de Eletrônicos, iPhones e Notebooks
                  </h3>
                  <p className="text-neutral-600">
                    A linha de tecnologia lidera a demanda por <strong>importação no Paraguai</strong> devido à enorme diferença tributária frente ao Brasil. Por meio dos nossos hubs especializados, você pode{" "}
                    <Link href="/comprar-iphone-no-paraguai" className="text-cyan-700 font-bold hover:underline">
                      comprar iPhone no Paraguai
                    </Link>{" "}
                    com IMEI checado na Apple ou{" "}
                    <Link href="/comprar-notebook-no-paraguai" className="text-cyan-700 font-bold hover:underline">
                      comprar notebook no Paraguai
                    </Link>{" "}
                    (MacBooks e estações profissionais) lacrados e com garantia global.
                  </p>
                </div>

                {/* PILAR 4 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    4. Importação no Paraguai de Produtos 100% Originais e Lacrados
                  </h3>
                  <p className="text-neutral-600">
                    A proliferação de réplicas e aparelhos recondicionados (swap) é o maior risco do comprador desavisado. Na <strong>importação no Paraguai</strong> feita pela EG Imports, cada item é comprado exclusivamente em importadoras autorizadas pelas fabricantes (Apple, Sony, DJI, Dior, Chanel). Validamos selos holográficos, lacres celofane e números de série diretamente no balcão da loja.
                  </p>
                </div>

                {/* PILAR 5 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    5. Economia Real na Importação no Paraguai Frente ao Varejo Nacional
                  </h3>
                  <p className="text-neutral-600">
                    Ao comparar a carga de impostos sobre consumo no Brasil com a estrutura tributária paraguaia, a vantagem financeira da <strong>importação no Paraguai</strong> supera qualquer promoção ou programa de pontos nacional. Mesmo somando taxa operacional e frete segurado, a economia final alcança de 40% a 60% em compras pessoais e equipamentos de trabalho.
                  </p>
                </div>

                {/* PILAR 6 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    6. Importação no Paraguai com Auditoria em Vídeo ao Vivo no Balcão
                  </h3>
                  <p className="text-neutral-600">
                    Transparência absoluta é o pilar central da nossa operação. O método de <strong>importação no Paraguai</strong> da EG Imports permite acompanhar a compra ao vivo por chamada de vídeo e fotos em alta definição. Mostramos o lacre intacto, conferimos o serial ou batch code na sua frente e só seguimos para o empacotamento após a sua aprovação final.
                  </p>
                </div>

                {/* PILAR 7 - LINK JUICE: PERFUMES & COSMÉTICOS */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    7. Importação no Paraguai de Perfumes de Grife e Cosméticos
                  </h3>
                  <p className="text-neutral-600">
                    O setor de beleza e alta perfumaria tem procura recorde na <strong>importação no Paraguai</strong>. Consolidando tudo em uma única remessa, nossos clientes aproveitam para{" "}
                    <Link href="/comprar-perfumes-no-paraguai" className="text-cyan-700 font-bold hover:underline">
                      comprar perfumes no Paraguai
                    </Link>{" "}
                    (grifes, nicho e casas árabes com batch code auditado) e{" "}
                    <Link href="/comprar-cosmeticos-no-paraguai" className="text-cyan-700 font-bold hover:underline">
                      comprar cosméticos no Paraguai
                    </Link>{" "}
                    de marcas como Kérastase e skincare importado.
                  </p>
                </div>

                {/* PILAR 8 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    8. Logística e Envio Segurado na Importação no Paraguai para Todo o Brasil
                  </h3>
                  <p className="text-neutral-600">
                    O transporte seguro na <strong>importação no Paraguai</strong> exige acondicionamento industrial com plástico bolha de alta densidade, proteção térmica e caixas rígidas discretas. Todas as encomendas contam com código de rastreamento ativo e apólice de seguro de carga integral cobrindo 100% do valor do pedido até a entrega na sua porta.
                  </p>
                </div>

                {/* PILAR 9 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    9. Cota Legal e Regras Aduaneiras na Importação no Paraguai
                  </h3>
                  <p className="text-neutral-600">
                    Atuar dentro das normas vigentes protege o patrimônio do comprador. Nossa consultoria de <strong>importação no Paraguai</strong> orienta sobre os limites de cota terrestre, procedimentos de declaração e exigências aduaneiras da fronteira, garantindo uma operação limpa, previsível e livre de retenções fiscais inesperadas.
                  </p>
                </div>

                {/* PILAR 10 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    10. Importação no Paraguai para Revendedores, Lojistas e B2B
                  </h3>
                  <p className="text-neutral-600">
                    Empreendedores, barbearias, salões e assistências técnicas utilizam a <strong>importação no Paraguai</strong> como motor de margem comercial. Estruturamos pedidos recorrentes de iPhones, perfumes árabes, cosméticos profissionais e periféricos para abastecer operações em todo o Brasil sem que o lojista precise viajar todo mês até a fronteira.
                  </p>
                </div>

                {/* PILAR 11 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    11. Importação no Paraguai em Lojas Oficiais sem Risco de Golpes
                  </h3>
                  <p className="text-neutral-600">
                    A internet está cheia de anúncios falsos e atravessadores sem lastro. Fazer sua <strong>importação no Paraguai</strong> diretamente com a <strong>EG Imports Paraguai</strong> — em parceiros históricos como Cellshop, Nissei, Monalisa e Mega Eletrônicos — e sob governança técnica da <em>EG Empório Digital</em> blinda seu dinheiro contra fraudes e produtos adulterados.
                  </p>
                </div>

                {/* PILAR 12 */}
                <div>
                  <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-cyan-500 pl-4">
                    12. Importação no Paraguai com a Estrutura da EG Imports Paraguai
                  </h3>
                  <p className="text-neutral-600">
                    Câmbio transparente via PIX sem IOF abusivo, checagem ao vivo no balcão e entrega segurada fazem da <strong>importação no Paraguai</strong> com a <strong>EG Imports Paraguai</strong> a rota mais inteligente para comprar fora do país. Chame nossa equipe no WhatsApp e receba sua cotação gratuita com valores reais do dia e prazo exato para o seu CEP.
                  </p>
                </div>

              </div>

              <p className="mt-8 border-l-4 border-cyan-500 pl-4 italic text-neutral-500 text-xs md:text-sm">
                Aviso de Transparência: A EG Imports Paraguai atua sob governança técnica da EG Empório Digital. Todas as operações respeitam as diretrizes de importação e trânsito aduaneiro dos órgãos competentes.
              </p>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}