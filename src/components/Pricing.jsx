import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

export default function Pricing() {
  const whatsappNumber = '5579998476431';
  
  const plans = [
    {
      name: 'Plano Básico',
      price: '400',
      description: 'Indicado para profissionais autônomos, pequenos negócios e empresas que precisam começar a marcar presença na internet.',
      features: [
        'Site institucional profissional',
        'Página inicial moderna',
        'Apresentação da empresa',
        'Seção de serviços',
        'Informações de contato',
        'Integração direta com WhatsApp',
        'Links para redes sociais',
        'Formulário de contato',
        'Design responsivo (celular, tablet, PC)',
        'Configuração de domínio',
        'Publicação e configuração da hospedagem',
        'GitHub e Vercel configurados',
        'SEO básico',
        'AEO e GEO aplicados à estrutura do site',
        'Botões de chamada para ação',
        'Rodapé profissional com os dados da empresa',
      ],
      whatsappMsg: 'Olá! Conheci a Nexus Sites BR pelo site e tenho interesse no Plano Básico de R$ 400. Gostaria de receber mais informações.',
      buttonText: 'Quero o Plano Básico',
      highlighted: false,
      isCustomPrice: false,
    },
    {
      name: 'Plano Profissional',
      price: '700',
      description: 'Indicado para empresas que precisam de um site mais completo, com maior apresentação de produtos, serviços e recursos comerciais.',
      features: [
        'Tudo do Plano Básico, mais:',
        'Estrutura de páginas e seções mais completa',
        'Catálogo de produtos ou serviços',
        'Galeria de imagens',
        'Seção de diferenciais',
        'Depoimentos de clientes',
        'Perguntas frequentes (FAQ)',
        'Botões estratégicos para conversão',
        'Formulários personalizados',
        'Integração com Google Maps',
        'Integração com Instagram/Redes sociais',
        'Animações modernas e suaves',
        'SEO mais avançado',
        'Estrutura aprimorada de AEO e GEO',
        'Organização de títulos, informações e palavras-chave',
        'Layout personalizado para o seu segmento',
      ],
      whatsappMsg: 'Olá! Conheci a Nexus Sites BR pelo site e tenho interesse no Plano Profissional de R$ 700. Gostaria de receber mais informações.',
      buttonText: 'Quero o Plano Profissional',
      highlighted: false,
      isCustomPrice: false,
    },
    {
      name: 'Plano Premium',
      price: '1.200',
      description: 'Indicado para empresas que precisam de um site avançado, com banco de dados, gerenciamento de conteúdo e recursos personalizados.',
      features: [
        'Tudo do Plano Profissional, mais:',
        'Banco de dados com Supabase',
        'Sistema de login',
        'Área administrativa',
        'Painel de gerenciamento',
        'Cadastro, edição e exclusão de informações',
        'Gerenciamento de produtos, serviços ou conteúdos',
        'Upload de imagens e arquivos',
        'Controle de informações pelo próprio cliente',
        'Formulários conectados ao banco de dados',
        'Recursos dinâmicos',
        'Automação de processos',
        'Integrações personalizadas',
        'Maior segurança',
        'Estrutura preparada para crescimento',
        'SEO avançado',
        'AEO e GEO completos',
        'Dados estruturados',
        'Otimização de desempenho',
        'Personalizações avançadas de acordo com o negócio',
      ],
      whatsappMsg: 'Olá! Conheci a Nexus Sites BR pelo site e tenho interesse no Plano Premium de R$ 1.200. Gostaria de receber mais informações.',
      buttonText: 'Quero o Plano Premium',
      highlighted: true, // "MAIS ESCOLHIDO"
      isCustomPrice: false,
    },
    {
      name: 'Plano Enterprise',
      price: '2.000',
      description: 'Indicado para empresas que precisam de sistemas completos, plataformas, dashboards, automações ou soluções digitais personalizadas.',
      features: [
        'Tudo do Plano Premium, mais:',
        'Desenvolvimento de sistemas personalizados',
        'Plataformas empresariais',
        'Dashboards administrativos',
        'Sistemas de estoque',
        'Sistemas de produtos',
        'Sistemas para imóveis',
        'Sistemas para clientes e funcionários',
        'Painéis com diferentes níveis de acesso',
        'CRM personalizado',
        'Relatórios e indicadores',
        'Gerenciamento completo de dados',
        'Automações empresariais',
        'Integrações com APIs',
        'Integrações com inteligência artificial',
        'Sistemas de orçamento e simulação',
        'Fluxos personalizados',
        'Infraestrutura preparada para projetos maiores',
        'Hospedagem ou VPS conforme a necessidade do sistema',
        'Suporte prioritário',
        'Projeto desenvolvido após análise das necessidades da empresa',
      ],
      whatsappMsg: 'Olá! Conheci a Nexus Sites BR pelo site e desejo solicitar um orçamento para o Plano Enterprise. Gostaria de receber mais informações.',
      buttonText: 'Solicitar orçamento Enterprise',
      highlighted: false,
      isCustomPrice: true,
    },
  ];

  return (
    <section id="planos" className="relative py-24 bg-black tech-grid overflow-hidden">
      {/* Background glow behind pricing cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-glow-radial pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 mb-4">
            <span className="text-xs font-semibold text-brand-blue uppercase tracking-wider font-display">
              Investimento Inteligente
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white mb-4">
            Nossos Planos e Preços
          </h2>
          <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed">
            Desenvolvimento profissional sob medida com valores justos, transparentes e suporte dedicado.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-7xl mx-auto">
          {plans.map((plan, idx) => {
            const encodedMsg = encodeURIComponent(plan.whatsappMsg);
            const waLink = `https://wa.me/${whatsappNumber}?text=${encodedMsg}`;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 h-full ${
                  plan.highlighted
                    ? 'bg-neutral-950 border-2 border-brand-blue shadow-2xl shadow-brand-blue/30 -translate-y-2 lg:-translate-y-4 z-10'
                    : 'bg-neutral-950/60 border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Highlighted/Most Chosen Badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-blue px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase text-white shadow-md shadow-brand-blue/35 border border-white/10">
                    Mais Escolhido
                  </div>
                )}

                <div className="flex flex-col h-full">
                  {/* Plan Name */}
                  <h3 className="text-xl font-display font-extrabold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-6 min-h-[50px]">{plan.description}</p>

                  {/* Plan Price */}
                  <div className="mb-6 flex flex-col min-h-[80px] justify-end">
                    <span className="text-gray-500 text-xs uppercase font-semibold mb-1">Valor de Criação</span>
                    {plan.isCustomPrice ? (
                      <div>
                        <span className="text-brand-blue text-xs font-bold uppercase tracking-wider block mb-1">A partir de</span>
                        <div className="flex items-baseline space-x-1">
                          <span className="text-white text-lg font-bold">R$</span>
                          <span className="text-white text-5xl font-display font-black tracking-tight">{plan.price}</span>
                          <span className="text-white text-lg font-bold">,00</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-baseline space-x-1">
                        <span className="text-white text-lg font-bold">R$</span>
                        <span className="text-white text-5xl font-display font-black tracking-tight">{plan.price}</span>
                        <span className="text-white text-lg font-bold">,00</span>
                      </div>
                    )}
                  </div>

                  <hr className="border-white/10 mb-6" />

                  {/* Features list */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, fIdx) => {
                      const isHeader = feature.endsWith('mais:');
                      return (
                        <li key={fIdx} className={`flex items-start text-xs ${isHeader ? 'text-brand-blue font-bold mt-4 mb-2' : 'text-gray-300'}`}>
                          {!isHeader && <Check className="w-3.5 h-3.5 text-brand-blue mr-2.5 mt-0.5 flex-shrink-0" />}
                          <span>{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Custom Note for Enterprise */}
                {plan.isCustomPrice && (
                  <p className="text-gray-500 text-[10px] leading-tight mb-4">
                    * O valor final do Plano Enterprise pode variar conforme a complexidade, as funcionalidades e as integrações solicitadas.
                  </p>
                )}

                {/* CTA Button */}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all duration-200 text-center flex items-center justify-center cursor-pointer mt-auto ${
                    plan.highlighted
                      ? 'bg-brand-blue hover:bg-brand-blue/90 text-white shadow-lg shadow-brand-blue/35 hover:-translate-y-0.5'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 hover:-translate-y-0.5'
                  }`}
                >
                  {plan.buttonText}
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-28 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 mb-4">
              <span className="text-xs font-semibold text-brand-blue uppercase tracking-wider font-display">
                Dúvidas
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-2">
              Perguntas Frequentes sobre os Planos
            </h3>
            <p className="text-gray-400 text-sm font-light">
              Tire suas dúvidas rápidas sobre a contratação, recursos e personalização dos nossos sites.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Quais são as formas de pagamento para a criação do site?",
                a: "Trabalhamos com condições flexíveis de pagamento, geralmente divididas entre entrada e entrega do projeto. Os detalhes e faturamento são combinados diretamente via WhatsApp de forma simples."
              },
              {
                q: "O domínio e a hospedagem estão inclusos nos planos?",
                a: "Sim, realizamos toda a configuração profissional de publicação e implantação na hospedagem sem custos adicionais. Te auxiliamos também a registrar e apontar o seu domínio."
              },
              {
                q: "Posso migrar de plano ou adicionar recursos futuramente?",
                a: "Com certeza! Nossos códigos são desenvolvidos de maneira modular e escalável. Você pode começar hoje com o Plano Básico ou Profissional e evoluir para o Plano Premium ou Enterprise a qualquer momento."
              },
              {
                q: "Qual é o prazo médio de entrega de um site?",
                a: "O prazo depende da complexidade do plano (em média de 7 a 15 dias úteis após o envio dos materiais institucionais e alinhamento de escopo)."
              },
              {
                q: "O que diferencia o Plano Enterprise dos demais?",
                a: "O Plano Enterprise é voltado para projetos complexos que necessitam de integrações profundas de API, inteligência artificial, painéis administrativos avançados (dashboards), CRM sob medida ou plataformas com múltiplos níveis de acesso. O valor inicia em R$ 2.000 e varia conforme os requisitos."
              }
            ].map((faq, fIdx) => (
              <details
                key={fIdx}
                className="group glass rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-brand-blue/30"
              >
                <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-white cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <span className="transition-transform duration-300 group-open:rotate-180 flex-shrink-0 ml-4">
                    <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-gray-400 font-light leading-relaxed border-t border-white/5 bg-black/20">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
