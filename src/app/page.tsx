'use client';

import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Fundo com estrada noturna */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
          {/* Efeito de estrada com perspectiva */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-1/3 bg-gradient-to-t from-[#2a2a2a] to-transparent">
              {/* Linhas da estrada */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-full bg-yellow-400/20"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-0.5 border-t-2 border-dashed border-yellow-400/30"></div>
            </div>
          </div>
          
          {/* Silhuetas de motociclistas */}
          <div className="absolute bottom-20 left-1/4 w-32 h-32 opacity-20">
            <div className="w-full h-full bg-gradient-to-t from-black to-transparent rounded-full blur-xl"></div>
          </div>
          <div className="absolute bottom-20 right-1/4 w-32 h-32 opacity-20">
            <div className="w-full h-full bg-gradient-to-t from-black to-transparent rounded-full blur-xl"></div>
          </div>
          
          {/* Efeito de faróis */}
          <div className="absolute bottom-32 left-1/4 w-40 h-20 bg-yellow-400/10 blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-32 right-1/4 w-40 h-20 bg-yellow-400/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
          
          {/* Partículas de blockchain */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-[#00d9ff] rounded-full animate-blockchain"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  opacity: Math.random() * 0.5 + 0.2,
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Conteúdo do Hero */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Logo da Moeda */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 animate-float">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ffd700] via-[#d4af37] to-[#b8941f] shadow-2xl shadow-[#d4af37]/50 animate-pulse-glow"></div>
              <div className="absolute inset-2 rounded-full bg-[#1a1a1a] flex items-center justify-center">
                <div className="text-4xl sm:text-6xl font-bold text-[#ffd700]">🐐</div>
              </div>
              {/* Brilho metálico */}
              <div className="absolute inset-0 rounded-full animate-shimmer"></div>
            </div>
          </div>

          {/* Título Principal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            <span className="block text-white">A CRIPTO OFICIAL</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#d4af37] to-[#ffd700]">
              DOS BODES DO ASFALTO
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Investimento, troca de serviços e beneficência. Fortalecendo a irmandade e gerando valor.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#ffd700] text-black font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]">
              <span className="relative z-10">COMPRAR A CRIPTO</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ffd700] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button className="px-8 py-4 border-2 border-[#d4af37] text-[#d4af37] font-bold text-lg rounded-lg transition-all duration-300 hover:bg-[#d4af37] hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              BAIXAR WHITEPAPER
            </button>
          </div>

          {/* Elementos de blockchain */}
          <div className="mt-16 flex justify-center gap-2 opacity-30">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-[#00d9ff] rounded-full animate-blockchain"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção com Imagem dos Bodes */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="relative w-full flex justify-center items-center">
            <div className="relative w-full max-w-6xl">
              <Image
                src="/bodes.png"
                alt="A Cripto Oficial dos Bodes do Asfalto"
                width={1200}
                height={600}
                className="w-full h-auto object-contain rounded-lg"
                priority
                quality={90}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seção Sobre a Moeda */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#d4af37]">
            A MOEDA DA IRMANDADE SOBRE DUAS RODAS
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6 rounded-lg border border-[#d4af37]/20 bg-[#0a0a0a] hover:border-[#d4af37]/40 transition-all">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3 text-[#d4af37]">INVESTIMENTO</h3>
              <p className="text-gray-400">
                Facilite investimentos entre membros da comunidade, gerando valor e crescimento conjunto.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg border border-[#d4af37]/20 bg-[#0a0a0a] hover:border-[#d4af37]/40 transition-all">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-3 text-[#d4af37]">TROCA DE SERVIÇOS</h3>
              <p className="text-gray-400">
                Permita troca de serviços e produtos dentro da comunidade dos Bodes do Asfalto.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg border border-[#d4af37]/20 bg-[#0a0a0a] hover:border-[#d4af37]/40 transition-all">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-bold mb-3 text-[#d4af37]">FILANTROPIA</h3>
              <p className="text-gray-400">
                Fomente ações beneficentes e filantrópicas ligadas ao motoclube e à comunidade.
              </p>
            </div>
          </div>

          <p className="text-center text-gray-300 mt-12 max-w-3xl mx-auto text-lg leading-relaxed">
            A criptomoeda oficial do motoclube Bodes do Asfalto foi criada para unir tecnologia blockchain 
            ao espírito de irmandade que move nossa comunidade. Com transparência, segurança e propósito, 
            fortalecemos os laços entre irmãos enquanto geramos valor e impacto positivo.
          </p>
        </div>
      </section>

      {/* Seção Como Funciona */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#d4af37]">
            DO ASFALTO PARA A BLOCKCHAIN
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'ADQUIRA A CRIPTO',
                description: 'Compre pelo exchange/parceiro oficial ou carteira recomendada.',
                icon: '🛒'
              },
              {
                step: '02',
                title: 'USE NA COMUNIDADE',
                description: 'Pague serviços de irmãos, produtos, eventos e encontros.',
                icon: '💳'
              },
              {
                step: '03',
                title: 'APOIE PROJETOS',
                description: 'Parte das transações pode ser destinada a causas sociais e ações beneficentes.',
                icon: '🎯'
              },
              {
                step: '04',
                title: 'CRESÇA COM A IRMANDADE',
                description: 'Potencial de valorização junto com o crescimento do motoclube e da comunidade.',
                icon: '📈'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="relative p-6 rounded-lg border border-[#d4af37]/20 bg-[#1a1a1a] hover:border-[#d4af37] transition-all group"
              >
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#d4af37] rounded-full flex items-center justify-center text-black font-bold text-sm">
                  {item.step}
                </div>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#d4af37]">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Benefícios */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#d4af37]">
            POR QUE ESSA CRIPTO É DIFERENTE?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: '👥',
                title: 'FOCADA NA COMUNIDADE',
                description: 'Feita por e para os Bodes do Asfalto, com valores e necessidades da irmandade em primeiro lugar.'
              },
              {
                icon: '🔒',
                title: 'TRANSPARÊNCIA E SEGURANÇA',
                description: 'Tecnologia blockchain, rastreabilidade completa e confiança em cada transação.'
              },
              {
                icon: '💝',
                title: 'FILANTROPIA INTEGRADA',
                description: 'Parte do ecossistema voltada a projetos sociais, fazendo o bem enquanto cresce.'
              },
              {
                icon: '🚀',
                title: 'VALORIZAÇÃO COM PROPÓSITO',
                description: 'Crescimento alinhado à expansão do motoclube e fortalecimento da comunidade.'
              },
              {
                icon: '📱',
                title: 'FACILIDADE DE USO',
                description: 'Carteira amigável, integração com serviços da irmandade e suporte dedicado.'
              },
              {
                icon: '⚡',
                title: 'TECNOLOGIA DE PONTA',
                description: 'Blockchain moderna, rápida e eficiente, preparada para o futuro digital.'
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-lg border border-[#d4af37]/20 bg-[#0a0a0a] hover:border-[#d4af37]/50 transition-all"
              >
                <div className="text-4xl flex-shrink-0">{benefit.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-[#d4af37]">{benefit.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Tokenomics */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#d4af37]">
            ARQUITETURA DA MOEDA
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                {[
                  { label: 'Comunidade', value: 40, color: '#ffd700' },
                  { label: 'Tesouraria do Motoclube', value: 25, color: '#d4af37' },
                  { label: 'Ações Beneficentes', value: 20, color: '#dc2626' },
                  { label: 'Liquidez / Parcerias', value: 15, color: '#00d9ff' }
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-white">{item.label}</span>
                      <span className="text-[#d4af37] font-bold">{item.value}%</span>
                    </div>
                    <div className="h-4 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${item.value}%`,
                          background: `linear-gradient(to right, ${item.color}, ${item.color}dd)`,
                          boxShadow: `0 0 10px ${item.color}40`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                {/* Gráfico de pizza simplificado */}
                <svg viewBox="0 0 200 200" className="transform -rotate-90">
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#1a1a1a"
                    strokeWidth="40"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#ffd700"
                    strokeWidth="40"
                    strokeDasharray={`${40 * 2 * Math.PI * 80 / 100} ${2 * Math.PI * 80}`}
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#d4af37"
                    strokeWidth="40"
                    strokeDasharray={`${25 * 2 * Math.PI * 80 / 100} ${2 * Math.PI * 80}`}
                    strokeDashoffset={`-${40 * 2 * Math.PI * 80 / 100}`}
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="40"
                    strokeDasharray={`${20 * 2 * Math.PI * 80 / 100} ${2 * Math.PI * 80}`}
                    strokeDashoffset={`-${(40 + 25) * 2 * Math.PI * 80 / 100}`}
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#00d9ff"
                    strokeWidth="40"
                    strokeDasharray={`${15 * 2 * Math.PI * 80 / 100} ${2 * Math.PI * 80}`}
                    strokeDashoffset={`-${(40 + 25 + 20) * 2 * Math.PI * 80 / 100}`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#d4af37]">100M</div>
                    <div className="text-sm text-gray-400">TOKENS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Comunidade e Irmandade */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#d4af37]">
            IRMANDADE EM CADA BLOCO DA REDE
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            <div>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  A cultura dos <span className="text-[#d4af37] font-bold">Bodes do Asfalto</span> é fundamentada 
                  em valores sólidos: <span className="text-white font-semibold">companheirismo</span>, 
                  <span className="text-white font-semibold"> apoio mútuo</span>, 
                  <span className="text-white font-semibold"> respeito</span> e o espírito 
                  <span className="text-[#dc2626] font-bold"> T.F.A.</span>
                </p>
                <p>
                  Nossa criptomoeda formaliza esse espírito de irmandade no ambiente digital, criando uma ponte 
                  entre a estrada e a blockchain. Cada transação reforça os laços entre irmãos, cada investimento 
                  fortalece a comunidade, e cada ação beneficente demonstra nosso compromisso com o bem.
                </p>
                <p className="text-[#d4af37] font-bold text-xl">
                  "Do asfalto à blockchain: a união da irmandade agora digital."
                </p>
              </div>
            </div>
            
            <div className="relative">
              {/* Mockup visual de comunidade */}
              <div className="relative p-8 rounded-lg border border-[#d4af37]/30 bg-[#0a0a0a]">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-2xl opacity-80"
                    >
                      🐐
                    </div>
                  ))}
                </div>
                {/* Linhas de conexão blockchain */}
                <div className="absolute inset-0 pointer-events-none">
                  <svg className="w-full h-full opacity-20">
                    <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="#00d9ff" strokeWidth="2" />
                    <line x1="80%" y1="30%" x2="50%" y2="50%" stroke="#00d9ff" strokeWidth="2" />
                    <line x1="20%" y1="70%" x2="50%" y2="50%" stroke="#00d9ff" strokeWidth="2" />
                    <line x1="80%" y1="70%" x2="50%" y2="50%" stroke="#00d9ff" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Fundo cinematográfico */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-[#2a2a2a] to-transparent"></div>
          </div>
        </div>
        
        {/* Moeda em destaque */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-10">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ffd700] via-[#d4af37] to-[#b8941f] blur-3xl animate-pulse-glow"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="block text-white">ENTRE PARA A REVOLUÇÃO</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#d4af37] to-[#ffd700]">
              DOS BODES NA BLOCKCHAIN
            </span>
          </h2>
          
          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Invista, apoie irmãos e faça o bem. A cripto oficial dos Bodes do Asfalto já está na estrada.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative px-10 py-5 bg-gradient-to-r from-[#d4af37] to-[#ffd700] text-black font-bold text-xl rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.8)]">
              <span className="relative z-10">COMEÇAR AGORA</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ffd700] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button className="px-10 py-5 border-2 border-[#d4af37] text-[#d4af37] font-bold text-xl rounded-lg transition-all duration-300 hover:bg-[#d4af37] hover:text-black hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]">
              VER COMO FUNCIONA
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-[#d4af37]/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            © 2024 Bodes do Asfalto. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500">
            A criptomoeda oficial da irmandade. T.F.A.
          </p>
        </div>
      </footer>
    </div>
  );
}
