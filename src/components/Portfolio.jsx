import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'GP Empréstimos Consignados',
      subtitle: 'CRÉDITO E SOLUÇÕES FINANCEIRAS',
      description: 'Site institucional profissional desenvolvido para apresentação dos serviços de crédito, simulação financeira e captação de novos atendimentos.',
      image: '/assets/gp_emprestimos.png',
      url: 'https://www.gpemprestimos.com/',
      domain: 'gpemprestimos.com',
      tags: ['React', 'Tailwind CSS', 'Simulação', 'WhatsApp', 'Responsivo', 'SEO', 'AEO', 'GEO'],
    },
    {
      title: 'Eribaldo Pinheiro Advocacia',
      subtitle: 'ADVOCACIA',
      description: 'Site institucional desenvolvido para fortalecer a presença digital do escritório, transmitir credibilidade e facilitar o contato com potenciais clientes.',
      image: '/assets/eribaldo_pinheiro.png',
      url: 'https://www.eribaldopinheiroadv.com.br/',
      domain: 'eribaldopinheiroadv.com.br',
      tags: ['Site institucional', 'Design responsivo', 'WhatsApp', 'E-mail', 'Informações jurídicas', 'SEO', 'AEO', 'GEO'],
    },
    {
      title: 'Dr. Sergio Elias Advocacia',
      subtitle: 'ADVOCACIA',
      description: 'Site institucional para advocacia com foco em credibilidade, atendimento em todo o estado de Sergipe e contato rápido pelo WhatsApp.',
      image: '/assets/dr_sergio_elias_v2.png',
      url: 'https://dr-sergio-elias-advocacia.vercel.app/',
      domain: 'dr-sergio-elias-advocacia.vercel.app',
      tags: ['Site institucional', 'Responsivo', 'WhatsApp', 'Google Maps', 'SEO', 'AEO', 'GEO', 'Credibilidade'],
    },
    {
      title: 'SuperMax Delivery',
      subtitle: 'SUPERMERCADO E DELIVERY',
      description: 'Plataforma de supermercado online com catálogo de produtos, carrinho de compras e envio de pedidos pelo WhatsApp.',
      image: '/assets/supermax_delivery_v2.png',
      url: 'https://supermax-psi.vercel.app/',
      domain: 'supermax-psi.vercel.app',
      tags: ['Catálogo', 'Carrinho', 'WhatsApp', 'Responsivo', 'React', 'Vercel'],
    },
  ];

  return (
    <section id="portfolio" className="relative py-24 bg-black overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 mb-4">
            <span className="text-xs font-semibold text-brand-blue uppercase tracking-wider font-display">
              Projetos de Sucesso
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white mb-4">
            Portfólio em Destaque
          </h2>
          <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed">
            Desenvolvemos sites focados na experiência do usuário e otimizados para converter visitas em vendas e contatos.
          </p>
        </div>

        {/* Portfolio List */}
        <div className="flex flex-col space-y-28">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
              >
                {/* Project Image in Browser Frame (Desktop alternating using CSS order, mobile naturally image first) */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8 }}
                  className={`w-full lg:w-1/2 flex-shrink-0 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  {/* Simulated Browser Frame with Neon Shadow Glow on Hover */}
                  <div className="border border-white/10 rounded-2xl overflow-hidden bg-[#0A0A0C] shadow-2xl shadow-brand-blue/5 hover:border-brand-blue/40 hover:shadow-[0_0_35px_rgba(10,132,255,0.18)] transition-all duration-300 group relative">
                    
                    {/* Browser Topbar */}
                    <div className="bg-white/5 border-b border-white/5 px-4 py-3 flex items-center space-x-4">
                      {/* Traffic Lights */}
                      <div className="flex space-x-1.5 flex-shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                      </div>
                      {/* URL Bar */}
                      <div className="flex-1 max-w-xs mx-auto bg-black/40 border border-white/5 rounded-md py-1 px-3 text-center text-xs text-gray-500 font-mono tracking-tight select-none truncate">
                        {project.domain}
                      </div>
                    </div>
                    
                    {/* Preview Image with fixed aspect-ratio and no-crop rendering */}
                    <div className="relative overflow-hidden aspect-[16/10] bg-[#030303] flex items-center justify-center">
                      {/* Real Project Badge */}
                      <div className="absolute top-4 left-4 z-20 bg-brand-blue/90 border border-white/20 text-white text-[9px] sm:text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md shadow-lg shadow-brand-blue/20 select-none">
                        Projeto Real
                      </div>

                      <img
                        src={project.image}
                        alt={`Site ${project.title} desenvolvido pela Nexus Sites BR`}
                        className="w-full h-full object-contain object-top group-hover:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                      
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 z-10 cursor-pointer"
                          title={`Visitar site de ${project.title}`}
                          aria-label={`Visitar site de ${project.title} (abre em nova aba)`}
                        >
                          {/* Hover overlay visible only on hover on larger/hoverable devices */}
                          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center">
                            {/* Floating Circular Premium Action Button */}
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-blue to-blue-600 border border-white/20 text-white flex items-center justify-center shadow-lg shadow-brand-blue/30 transform scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 group-hover:shadow-[0_0_25px_rgba(10,132,255,0.6)] transition-all duration-300">
                              <ExternalLink className="w-6 h-6" />
                            </div>
                          </div>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Project Description (Desktop alternating using CSS order) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className={`w-full lg:w-1/2 flex flex-col space-y-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-brand-blue tracking-wider uppercase font-display">
                      {project.subtitle}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-display font-black text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 select-none"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Footer Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-24 pt-8 border-t border-white/5"
        >
          <p className="text-sm text-gray-500 font-light italic">
            "Projetos reais desenvolvidos e publicados para demonstrar qualidade, velocidade e presença digital profissional."
          </p>
        </motion.div>

      </div>
    </section>
  );
}
