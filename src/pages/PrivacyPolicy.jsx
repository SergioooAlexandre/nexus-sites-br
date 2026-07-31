import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Mail, Phone } from 'lucide-react';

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

export default function PrivacyPolicy({ onNavigate }) {
  const handleBackClick = (e) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="bg-black text-white min-h-screen pt-24 pb-16 relative overflow-hidden tech-grid">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />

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
              Segurança e Privacidade
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-black text-white mb-4">
            Política de Privacidade
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed">
            Saiba como a Nexus Sites BR utiliza e protege as informações enviadas pelos visitantes.
          </p>
        </div>

        {/* Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass p-8 sm:p-12 rounded-3xl space-y-8 border border-white/5 shadow-2xl"
        >
          <div className="p-4 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex items-start space-x-3 text-sm text-brand-blue">
            <Shield className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span className="font-medium">
              Política elaborada para observar as disposições da Lei Geral de Proteção de Dados Pessoais — LGPD.
            </span>
          </div>

          {/* 1. Responsável */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              1. Quem é o responsável pelo tratamento
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A <strong className="text-white">Nexus Sites BR</strong> é a controladora e responsável pelas informações fornecidas diretamente por meio de seus canais digitais. Tratamos os dados pessoais que você compartilha conosco de forma segura, limitando a utilização estritamente aos propósitos operacionais descritos neste documento.
            </p>
          </section>

          {/* 2. Dados Coletados */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              2. Dados que podem ser coletados
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Coletamos e processamos unicamente os dados necessários para responder às suas solicitações. Os campos coletados em nosso formulário de contato e canais oficiais limitam-se a:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-300 font-light pl-2 space-y-1">
              <li><strong className="text-white">Nome:</strong> para identificar e personalizar o atendimento;</li>
              <li><strong className="text-white">E-mail:</strong> para retorno de mensagens e envio de orçamentos;</li>
              <li><strong className="text-white">WhatsApp:</strong> para agilizar o contato direto e alinhamentos comerciais;</li>
              <li><strong className="text-white">Mensagem (Detalhes do Projeto):</strong> para entender as necessidades técnicas do site que será desenvolvido.</li>
            </ul>
            <p className="text-sm text-gray-300 font-light leading-relaxed italic">
              Não coletamos dados pessoais sensíveis, dados de localização geográfica precisa, dados financeiros ou documentos como CPF e RG através do nosso site.
            </p>
          </section>

          {/* 3. Formas de Coleta e Fluxo de Dados */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              3. Formas de coleta e fluxo de dados
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A coleta ocorre de forma inteiramente voluntária, quando você preenche os campos do nosso formulário de contato na Home ou clica em nossos botões direcionais de WhatsApp ou e-mail.
            </p>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              <strong className="text-white">Fluxo Real de Dados do Formulário:</strong> Diferente de sistemas tradicionais, nosso formulário de contato não armazena as suas informações em nenhum banco de dados e não as envia para servidores próprios ou de terceiros. Ao preencher o formulário e clicar em enviar, os dados (Nome, E-mail, WhatsApp e mensagem) são apenas compilados localmente em uma mensagem de texto e o usuário é redirecionado, por meio de link externo, para o aplicativo de mensagens WhatsApp Oficial da Nexus Sites BR, onde a conversa continuará em canal seguro de chat privado.
            </p>
          </section>

          {/* 4. Finalidades */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              4. Finalidades do tratamento
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Os dados de contato fornecidos serão utilizados estritamente para as seguintes finalidades:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-300 font-light pl-2 space-y-1">
              <li>Responder às mensagens de dúvidas recebidas;</li>
              <li>Elaborar propostas comerciais, simulações e orçamentos formais;</li>
              <li>Prestar suporte técnico relacionado aos projetos;</li>
              <li>Realizar procedimentos de desenvolvimento e publicação de software contratados pelo cliente;</li>
              <li>Cumprir obrigações legais, regulatórias ou contratuais inerentes aos serviços de desenvolvimento prestados.</li>
            </ul>
          </section>

          {/* 5. Bases Legais */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              5. Bases legais para processamento
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Tratamos as suas informações fundamentados nas seguintes hipóteses legais autorizadas pela LGPD:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-300 font-light pl-2 space-y-1">
              <li><strong className="text-white">Execução de Contrato ou Procedimentos Preliminares:</strong> quando os dados são processados para responder ao seu contato comercial, elaborar orçamentos e executar o desenvolvimento contratado;</li>
              <li><strong className="text-white">Consentimento:</strong> fornecido voluntariamente pelo usuário ao enviar a mensagem e iniciar o chat;</li>
              <li><strong className="text-white">Legítimo Interesse:</strong> para o aprimoramento da navegação e segurança interna de nossos sistemas.</li>
            </ul>
          </section>

          {/* 6. Compartilhamento de Dados */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              6. Compartilhamento de dados
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              A Nexus Sites BR declara expressamente que <strong className="text-white">não vende, aluga ou comercializa</strong> dados pessoais coletados com terceiros.
            </p>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Para o fluxo de navegação e atendimento, as únicas interações que demandam envio de sinal são as APIs oficiais das plataformas de contato utilizadas, tais como:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-300 font-light pl-2 space-y-1">
              <li><strong className="text-white">WhatsApp (Meta):</strong> para onde o usuário é direcionado para estabelecer o chat;</li>
              <li><strong className="text-white">Serviço de E-mail (Gmail/Google):</strong> no caso de disparos de correspondências voluntárias enviadas por você.</li>
            </ul>
          </section>

          {/* 7. Armazenamento e Retenção */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              7. Armazenamento e retenção
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Uma vez que as informações inseridas no formulário do site não são salvas em bancos de dados da Nexus Sites BR, a retenção de dados pessoais ocorre apenas no histórico das conversas privadas estabelecidas pelo WhatsApp ou e-mail comercial. Essas conversas são arquivadas de forma segura e mantidas unicamente pelo tempo estritamente necessário para prestar atendimento comercial, suporte ao projeto contratado, ou para cumprimento de exigências e prazos de guarda previstos em legislações fiscais e contratuais.
            </p>
          </section>

          {/* 8. Segurança */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              8. Segurança das informações
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Adotamos boas práticas técnicas e organizacionais para salvaguardar suas informações, incluindo o uso de conexões seguras sob protocolo HTTPS e criptografia de segurança ativa (SSL) em todo o tráfego do site. Apesar dos esforços contínuos, é importante destacar que nenhum sistema na internet possui segurança 100% absoluta contra acessos ilícitos.
            </p>
          </section>

          {/* 9. Direitos do Titular */}
          <section className="space-y-4">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              9. Direitos do titular de dados
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Em observância à LGPD, você possui diversos direitos relativos aos seus dados pessoais, tais como: confirmação de tratamento, acesso, retificação, oposição e revogação de consentimento caso as informações passem a ser tratadas de forma irregular. 
            </p>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Caso deseje exercer algum desses direitos ou requerer maiores esclarecimentos, clique no botão abaixo para nos enviar uma mensagem por e-mail:
            </p>
            <div className="pt-2 text-center sm:text-left">
              <a
                href="mailto:nexusssitesbr@gmail.com?subject=Solicita%C3%A7%C3%A3o%20relacionada%20aos%20meus%20dados%20pessoais"
                className="inline-flex items-center space-x-2 px-6 py-3.5 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-lg shadow-brand-blue/20 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                <span>Solicitar informações sobre meus dados</span>
              </a>
            </div>
          </section>

          {/* 10. Cookies */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              10. Cookies de navegação
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Realizamos uma auditoria completa e técnica em todo o projeto. <strong className="text-white">Este site não faz uso de cookies de terceiros, pixels de rastreamento, Google Analytics ou cookies opcionais de marketing.</strong>
            </p>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              O site utiliza apenas dados técnicos essenciais ao carregamento básico do front-end da aplicação React e exibição dos ícones/imagens. Por não conter sistemas de vigilância de navegação ou cookies de terceiros instalados, não há a necessidade de exibição de caixas ou banners de consentimento de cookies na interface.
            </p>
          </section>

          {/* 11. Links Externos */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              11. Links externos
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Ao navegar, você pode ser direcionado para domínios externos pertencentes a terceiros. A Nexus Sites BR não responde pelas políticas de privacidade aplicadas por essas outras organizações externas.
            </p>
          </section>

          {/* 12. Alterações e Contato */}
          <section className="space-y-3">
            <h2 className="text-xl font-display font-bold text-white border-l-2 border-brand-blue pl-3">
              12. Alterações e contato
            </h2>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Esta política poderá ser atualizada periodicamente. Se tiver dúvidas, sugestões ou solicitações, fale conosco pelos canais oficiais:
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

          <div className="pt-8 border-t border-white/5 text-right text-xs text-gray-500 italic">
            Última atualização: 31 de julho de 2026.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
