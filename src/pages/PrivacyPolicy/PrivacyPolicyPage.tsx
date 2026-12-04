import Header from "@/components/Header";

const sectionClass = "mb-8";
const headingClass = "font-serif text-2xl text-[#3D2C1E] mb-3";
const paragraphClass = "text-[#6B5240] leading-relaxed mb-3";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FAF7F2] px-4 py-12 md:py-16">
        <article className="max-w-3xl mx-auto bg-white border border-[#E8DDD0] rounded-2xl p-6 md:p-10 shadow-sm">
          <p className="text-xs font-sans tracking-[0.15em] uppercase text-[#B07D4A] mb-3">
            Privacidade
          </p>
          <h1 className="font-serif text-4xl text-[#3D2C1E] mb-2">Política de Privacidade — COEZMUC</h1>
          <p className="text-sm text-[#8C7355] mb-8">Atualizada em 4 de dezembro de 2026.</p>

          <p className={paragraphClass}>
            Esta política explica como o site da <strong>COEZMUC</strong> trata os dados usados para criar contas e fazer inscrições no evento.
          </p>

          <section className={sectionClass}>
            <h2 className={headingClass}>Dados tratados</h2>
            <p className={paragraphClass}>
              Para criar uma conta, o site solicita <strong>nome de usuário, e-mail e senha</strong>. A senha é armazenada em formato protegido por hash.
            </p>
            <p className={paragraphClass}>
              Para fazer uma inscrição, são solicitados <strong>nome completo, CPF, idade, telefone, cidade, centro espírita, nome para crachá e endereço</strong>. Também podem ser informados <strong>nome do responsável por menor de idade, contato de emergência, restrições alimentares, alergias ou restrições médicas e necessidades especiais</strong>. O site registra ainda o aceite do regulamento e a autorização de uso de imagem.
            </p>
            <p className={paragraphClass}>
              O CPF é armazenado como um código derivado por hash, e não em texto legível. Os dados da inscrição também incluem valores e situação do pagamento e da inscrição; o sistema não solicita dados de cartão ou de conta bancária.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Para que usamos os dados</h2>
            <p className={paragraphClass}>
              Usamos esses dados para criar e proteger sua conta, administrar sua inscrição, organizar o evento, atender necessidades informadas, acompanhar pagamentos e enviar mensagens sobre a inscrição ou a recuperação de senha. As informações de saúde são solicitadas para ajudar a equipe a considerar necessidades e cuidados durante o evento.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Armazenamento e acesso</h2>
            <p className={paragraphClass}>
              Os dados são enviados ao servidor e guardados em banco de dados MongoDB. A localização do banco e os prazos de retenção dependem da configuração dos serviços usados pela COEZMUC e não estão especificados no código do site.
            </p>
            <p className={paragraphClass}>
              Pessoas com acesso administrativo podem consultar dados de inscrição para organizar o evento e atualizar informações e pagamentos. O código não define um prazo fixo para exclusão dos dados.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Cookies e serviços externos</h2>
            <p className={paragraphClass}>
              Ao entrar na conta, o site usa um cookie de sessão para manter você autenticado. O cookie é configurado como inacessível ao JavaScript do navegador e é apagado ao sair da conta.
            </p>
            <p className={paragraphClass}>
              O site envia e-mails de confirmação e de recuperação de senha por um serviço SMTP configurado pela COEZMUC. Também carrega recursos externos, como fontes e imagens do Google e do Unsplash, e disponibiliza um regulamento no Google Drive. Ao acessar esses recursos, seu navegador pode se comunicar diretamente com esses serviços, que podem receber dados técnicos da conexão, como o endereço IP.
            </p>
          </section>


          <section>
            <h2 className={headingClass}>Seus direitos e exclusão</h2>
            <p className={paragraphClass}>
              Você pode solicitar acesso, correção ou exclusão dos seus dados, conforme a LGPD. O site não oferece uma função automática para apagar a conta. Para fazer uma solicitação, entre em contato pelo canal oficial da COEZMUC: <strong>coezmuc123@gmail.com</strong>.
            </p>
          </section>
        </article>
      </main>
    </>
  );
}
