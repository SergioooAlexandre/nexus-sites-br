import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Mail } from 'lucide-react';

const InstagramIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function TermsOfUse({ onNavigate }) {
  const handleBackClick = (e) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="bg-black text-white min-h-screen pt-24 pb-16 relative overflow-hidden tech-grid">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-400 hover:text-brand-blue transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Voltar ao site</span>
          </a>
        </motion.div>

        {/* Page Header */}
        <div className="mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 mb-4">
            <span className="text-xs font-semibold text-brand-blue uppercase tracking-wider font-display">
              Documento Legal
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-black text-white mb-4">
            Termos de Uso
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed">
            Conheça as condições para utilização do site e contratação dos serviços da Nexus Sites BR.
          </p>
        </div>

        {/* Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass p-8 sm:p-12 rounded-3xl space-y-8 border border-white/5 shadow-2xl"
        >
          {/* 1. Identificação */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              1. Identificação da prestadora
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A <strong className="text-white">Nexus Sites BR</strong> é uma prestadora de serviços digitais e desenvolvimento de software, atuando de forma autônoma e sem sede física fixa.
            </p>
            <div className="flex flex-col space-y-2 pt-2 text-xs text-gray-400">
              <span className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-brand-blue" />
                <span>WhatsApp: (79) 99847-6431</span>
              </span>
              <span className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-brand-blue" />
                <span>E-mail: nexusssitesbr@gmail.com</span>
              </span>
              <span className="flex items-center space-x-2">
                <InstagramIcon className="text-brand-blue" />
                <span>Instagram: @nexussitesbr</span>
              </span>
            </div>
          </section>

          {/* 2. Aceitação */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              2. Aceitação dos termos
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Ao navegar por este website, solicitar orçamentos ou efetuar a contratação de quaisquer serviços, o usuário declara ter lido, compreendido e concordado integralmente com as condições dispostas nestes Termos de Uso.
            </p>
          </section>

          {/* 3. Serviços Oferecidos */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              3. Serviços oferecidos
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A Nexus Sites BR trabalha com soluções digitais integradas que incluem:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-300 font-light pl-2 space-y-1">
              <li>Criação de sites profissionais e institucionais;</li>
              <li>Landing pages de alta conversão;</li>
              <li>Lojas virtuais e e-commerces;</li>
              <li>Sistemas empresariais sob demanda;</li>
              <li>Dashboards e painéis de dados;</li>
              <li>Áreas administrativas simplificadas;</li>
              <li>Configuração e integração de banco de dados;</li>
              <li>Automação de processos digitais;</li>
              <li>Integrações com APIs de terceiros;</li>
              <li>Integração com Inteligência Artificial (IA);</li>
              <li>Desenvolvimento de software personalizado;</li>
              <li>Publicação, auxílio no registro de domínio e hospedagem conforme o plano contratado.</li>
            </ul>
          </section>

          {/* 4. Orçamentos e Contratação */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              4. Orçamentos e contratação
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Os valores divulgados no site servem unicamente como referências comerciais para os escopos padrões ali descritos. O escopo final de entrega, os prazos, valores exatos e formas de pagamento de cada projeto serão devidamente firmados em proposta comercial ou contrato formal de prestação de serviços. 
            </p>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Adições ou modificações de escopo fora das especificações padrões do plano contratado poderão alterar o orçamento inicial e o cronograma. O desenvolvimento é iniciado somente após o cumprimento das condições prévias acordadas. O Plano Enterprise, por possuir um valor de partida referencial, exige análise técnica detalhada para precificação definitiva.
            </p>
          </section>

          {/* 5. Responsabilidade */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              5. Responsabilidade pelas informações
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              O cliente contratante compromete-se a fornecer informações verdadeiras, atualizadas e completas para o desenvolvimento do projeto. É de total responsabilidade do cliente assegurar que todos os textos, logomarcas, fotos, documentos e mídias fornecidos à Nexus Sites BR possuem as devidas autorizações, licenças ou propriedade intelectual para uso comercial, isentando a Nexus Sites BR de qualquer responsabilidade perante terceiros.
            </p>
          </section>

          {/* 6. Propriedade Intelectual */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              6. Propriedade intelectual
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A identidade visual, logotipo, textos, código-fonte e elementos gráficos deste website são de propriedade exclusiva da Nexus Sites BR.
            </p>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Nos projetos desenvolvidos para clientes, a transferência de direitos do código-fonte e materiais criados ocorrerá conforme as condições estipuladas no contrato individual. O cliente compromete-se a não replicar, revender ou fazer uso não autorizado de bibliotecas ou ferramentas proprietárias de terceiros sem a devida licença. Salvo veto formal e expresso em contrato, a Nexus Sites BR reserva-se o direito de exibir capturas e links dos projetos entregues em seu portfólio comercial.
            </p>
          </section>

          {/* 7. Links de Terceiros */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              7. Links e serviços de terceiros
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Nosso site ou os projetos desenvolvidos podem conter direcionamentos e integrações com plataformas externas (ex: WhatsApp, Instagram, GitHub, Vercel, Google Maps, provedores de domínio, hospedagem, bancos de dados, entre outros). A Nexus Sites BR não possui controle sobre essas plataformas, cabendo ao usuário e cliente observar os respectivos termos e políticas de uso dessas empresas terceiras.
            </p>
          </section>

          {/* 8. Disponibilidade */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              8. Disponibilidade do site
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A Nexus Sites BR trabalha continuamente para manter a estabilidade e o bom funcionamento do site. Contudo, indisponibilidades temporárias podem ocorrer devido a manutenções preventivas, falhas de conexão ou problemas técnicos em servidores de terceiros. Não oferecemos garantias de funcionamento ininterrupto de serviços ou plataformas sob gerência de outras empresas.
            </p>
          </section>

          {/* 9. Limitação de Responsabilidade */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              9. Limitação de responsabilidade
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Dentro do limite permitido pela legislação brasileira, a Nexus Sites BR não será responsável por danos indiretos, lucros cessantes, perda de dados ou prejuízos decorrentes do uso indevido do site por parte dos usuários ou de falhas decorrentes de serviços de infraestrutura externa. Este termo não exclui ou limita quaisquer responsabilidades que não possam ser legalmente afastadas por lei.
            </p>
          </section>

          {/* 10. Alterações dos Termos */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              10. Alterações dos termos
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Estes Termos de Uso poderão ser revisados e atualizados a qualquer tempo para refletir novos recursos ou exigências regulatórias. Quando houver alterações significativas, a data de atualização no final deste documento será ajustada.
            </p>
          </section>

          {/* 11. Legislação Aplicável e Foro */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              11. Legislação aplicável e foro
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Estes termos são regidos e interpretados de acordo com a legislação da República Federativa do Brasil. Fica indicado o foro da Comarca de Propriá, Sergipe, quando legalmente aplicável, para dirimir eventuais dúvidas ou litígios, sem prejuízo dos direitos e prerrogativas assegurados ao consumidor pela legislação brasileira em vigor.
            </p>
          </section>

          {/* 12. Contato */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              12. Contato
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Para esclarecer qualquer dúvida em relação a este documento ou para falar com a Nexus Sites BR, entre em contato através de um dos canais dispostos na seção de identificação no início desta página.
            </p>
          </section>

          <div className="pt-8 border-t border-white/5 text-right text-xs text-gray-500 italic">
            Última atualização: 31 de julho de 2026.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
