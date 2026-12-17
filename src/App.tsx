/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ShieldCheck, Heart, Award, CheckCircle2, ArrowRight, Instagram, ChevronRight, ZoomIn } from 'lucide-react';

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.74.46 3.45 1.34 4.95L2 22l5.35-1.39c1.45.79 3.09 1.22 4.69 1.22 5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01C17.18 3.03 14.69 2 12.04 2zM12.04 20.1c-1.42 0-2.81-.38-4.03-1.1l-.29-.17-3.08.8.82-3 .19-.31c-.79-1.28-1.21-2.77-1.21-4.29 0-4.48 3.65-8.13 8.13-8.13s8.13 3.65 8.13 8.13c0 4.48-3.65 8.13-8.13 8.13zm4.51-6.08c-.25-.13-1.47-.73-1.7-.82-.23-.09-.4-.13-.57.13-.17.25-.66.82-.81.99-.15.17-.31.19-.56.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.38.11-.51.11-.11.25-.31.38-.47.13-.17.17-.29.25-.48.08-.19.04-.36-.02-.5-.06-.13-.57-1.37-.78-1.88-.2-.49-.4-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.12.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.44.53.61.19 1.17.16 1.61.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29z"/>
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const whatsappLink = "https://wa.me/5586994389405?text=Olá%20Juliana,%20gostaria%20de%20agendar%20minha%20primeira%20consulta%20gratuita.";
  const instagramLink = "https://www.instagram.com/julianaribeiroodonto/";

  const galleryImages = [
    { url: "https://i.imgur.com/CvYMhdk.png", title: "Resultado Estético & Harmonização" },
    { url: "https://i.imgur.com/87L7wuc.png", title: "Transformação de Sorriso" },
    { url: "https://i.imgur.com/LBTKfl9.png", title: "Lentes e Facetas em Porcelana" },
    { url: "https://i.imgur.com/jQO9R7l.png", title: "Restauração Estética Anterior" },
    { url: "https://i.imgur.com/HoNPcPE.png", title: "Reabilitação Oral Completa" },
    { url: "https://i.imgur.com/vLj7kRP.png", title: "Clareamento de Alta Performance" },
    { url: "https://i.imgur.com/NSApaAi.png", title: "Detalhes e Acabamento Natural" },
    { url: "https://i.imgur.com/Gis9oig.png", title: "Sorriso Renovado e Saudável" },
    { url: "https://i.imgur.com/4V7bj3Y.png", title: "Harmonia Facial e Dental" }
  ];

  const differentials = [
    {
      icon: <CheckCircle2 className="w-6 h-6 text-[#8C7A6B]" />,
      title: "Atendimento Exclusivo e Individual",
      description: "Zero pressa. Cada consulta é planejada exclusivamente para entender seus desejos e necessidades profundas."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#8C7A6B]" />,
      title: "Tecnologia e Segurança Avançada",
      description: "Materiais de ponta e técnicas minimamente invasivas que preservam a estrutura natural dos seus dentes."
    },
    {
      icon: <Heart className="w-6 h-6 text-[#8C7A6B]" />,
      title: "Zero Dor e Máximo Conforto",
      description: "Protocolos humanizados e anestesia confortável para que você se sinta acolhida do início ao fim."
    },
    {
      icon: <Award className="w-6 h-6 text-[#8C7A6B]" />,
      title: "Resultados Naturais e Duradouros",
      description: "Foco absoluto em estética que respeita seus traços faciais, proporcionando elegância e naturalidade."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Contato no WhatsApp",
      desc: "Você clica no botão do WhatsApp e fala diretamente com nossa equipe."
    },
    {
      number: "02",
      title: "Agendamento Flexível",
      desc: "Escolhemos juntas o melhor dia e horário para a sua visita em nosso espaço."
    },
    {
      number: "03",
      title: "Avaliação Gratuita",
      desc: "Realizamos sua primeira consulta de avaliação sem nenhum custo ou compromisso."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C2825] selection:bg-[#EFECE6] selection:text-[#2C2825] font-sans antialiased relative">
      
      {/* LUXURY TOP HEADER */}
      <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-12 py-8 flex items-center justify-between max-w-7xl mx-auto">
        <div className="space-y-0.5">
          <span className="font-serif font-normal text-2xl tracking-wide text-[#2C2825]">
            Juliana Ribeiro
          </span>
          <p className="text-[10px] text-[#8C7A6B] uppercase tracking-[0.2em] font-medium">
            Odontologia Especializada
          </p>
        </div>

        {/* 3-LINE HAMBURGER MENU */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="w-12 h-12 rounded-full bg-[#2C2825] text-[#FDFBF7] flex items-center justify-center shadow-md hover:bg-[#3D3733] transition-all duration-300"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Menu Overlay */}
          {menuOpen && (
            <div className="absolute right-0 top-16 w-64 bg-white text-[#2C2825] rounded-3xl shadow-2xl p-6 border border-[#EBE3DC] animate-fadeIn backdrop-blur-xl">
              <div className="flex flex-col space-y-4">
                <a
                  href="#quem-sou-eu"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium hover:text-[#8C7A6B] transition-colors py-2 border-b border-[#F4EFEA] flex items-center justify-between"
                >
                  <span>Quem sou eu</span>
                  <ChevronRight className="w-4 h-4 text-[#8C7A6B]" />
                </a>
                <a
                  href="#resultados"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium hover:text-[#8C7A6B] transition-colors py-2 border-b border-[#F4EFEA] flex items-center justify-between"
                >
                  <span>Resultados Reais</span>
                  <ChevronRight className="w-4 h-4 text-[#8C7A6B]" />
                </a>
                <a
                  href="#como-funciona"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium hover:text-[#8C7A6B] transition-colors py-2 border-b border-[#F4EFEA] flex items-center justify-between"
                >
                  <span>Como funciona</span>
                  <ChevronRight className="w-4 h-4 text-[#8C7A6B]" />
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 w-full bg-[#25D366] text-white font-semibold py-3.5 px-4 rounded-2xl text-center shadow-lg hover:bg-[#20ba59] transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>WhatsApp Gratuito</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* FLOATING WHATSAPP BUTTON (Bottom Right) */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center whatsapp-float-pulse transition-transform hover:scale-110 active:scale-95 shadow-2xl"
      >
        <WhatsAppIcon className="w-9 h-9 text-white" />
      </a>

      {/* 1. HERO SECTION */}
      <section className="relative pt-36 pb-24 px-6 sm:px-12 max-w-lg mx-auto md:max-w-3xl lg:max-w-4xl text-center">
        <div className="flex flex-col items-center space-y-8">
          
          {/* Photo on top */}
          <div className="relative w-full max-w-xs sm:max-w-sm mx-auto">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#EBE3DC]/60 to-[#F9F6F0] rounded-[2.5rem] blur-2xl -z-10"></div>
            <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-white aspect-[4/5]">
              <img
                src="https://i.imgur.com/RZDC7EY.png"
                alt="Dra. Juliana Ribeiro"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Texts below photo */}
          <div className="space-y-6 pt-2">
            <h1 className="text-4xl sm:text-6xl font-serif font-normal leading-[1.05] text-[#2C2825]">
              Cuido do seu sorriso com excelência e exclusividade.
            </h1>
            
            <p className="text-lg text-[#6E655F] leading-relaxed font-sans max-w-xl mx-auto font-light">
              Atendimento odontológico de alto padrão, focado no seu conforto, estética natural e bem-estar. Sem pressa e sem dor.
            </p>

            <div className="pt-2 flex flex-col items-center space-y-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-4 px-9 rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3 text-base sm:text-lg tracking-wide group"
              >
                <WhatsAppIcon className="w-6 h-6 text-white" />
                <span>Agendar primeira consulta gratuita</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <span className="text-xs text-[#8C7A6B] font-medium tracking-wide">
                Atendimento humanizado • Resposta rápida no WhatsApp
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. BLOCO "QUEM SOU EU" */}
      <section id="quem-sou-eu" className="py-24 px-6 sm:px-12 bg-[#F4EFEA] border-y border-[#EBE3DC]">
        <div className="max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-sm">
                <div className="rounded-[2rem] overflow-hidden shadow-xl border-4 border-white bg-white aspect-[4/5]">
                  <img
                    src="https://i.imgur.com/Ez4DKQj.png"
                    alt="Juliana Ribeiro no consultório"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-white text-[#2C2825] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#EBE3DC]">
                Quem sou eu
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#2C2825]">
                Olá! Sou a Juliana Ribeiro.
              </h2>

              <p className="text-base sm:text-lg text-[#6E655F] leading-relaxed font-light">
                Acredito que ir ao dentista não precisa ser uma experiência tensa ou impessoal. Dediquei minha carreira a transformar o cuidado com o sorriso em um momento de puro autocuidado, escuta atenta e respeito absoluto pelo seu bem-estar.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#EBE3DC] flex items-start space-x-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#8C7A6B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#2C2825]">Planejamento 100% personalizado</span>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#EBE3DC] flex items-start space-x-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#8C7A6B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#2C2825]">Ambiente acolhedor e privativo</span>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#EBE3DC] flex items-start space-x-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#8C7A6B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#2C2825]">Estética natural e durabilidade</span>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#EBE3DC] flex items-start space-x-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#8C7A6B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#2C2825]">Acompanhamento integral</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BLOCO "RESULTADOS REAIS" (PROVA VISUAL) */}
      <section id="resultados" className="py-24 px-6 sm:px-12 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl bg-[#FDFBF7]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#F4EFEA] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#5C524B] uppercase border border-[#EBE3DC]">
            Transformações
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#2C2825]">
            Resultados Reais & Antes e Depois
          </h2>
          <p className="text-base text-[#6E655F]">
            Sorrisos transformados com precisão estética, respeito aos traços naturais e sofisticação.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(item.url)}
              className="group relative rounded-[2rem] overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300 border border-[#EBE3DC] cursor-pointer aspect-[4/3]"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2825]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{item.title}</span>
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#8C7A6B] mt-10 italic">
          * Resultados podem variar de pessoa para pessoa. Cada planejamento é único e avaliado individualmente.
        </p>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-[#2C2825]/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl p-2">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#2C2825] text-white flex items-center justify-center hover:bg-[#3D3733]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage}
              alt="Ampliação"
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl mx-auto"
            />
          </div>
        </div>
      )}

      {/* 4. BLOCO "UM POUCO DO MEU DIA A DIA" */}
      <section className="py-24 px-6 sm:px-12 bg-[#F4EFEA] border-y border-[#EBE3DC]">
        <div className="max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white text-[#2C2825] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#EBE3DC]">
                Bastidores
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#2C2825]">
                Um pouco do meu dia a dia no consultório
              </h2>

              <p className="text-base sm:text-lg text-[#6E655F] leading-relaxed font-light">
                Cada atendimento é preparado com rigor técnico e sofisticação. Desde a esterilização impecável até a escolha dos melhores materiais do mercado mundial, tudo é pensado para que você tenha uma experiência incomparável.
              </p>

              <div className="pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2.5 text-[#25D366] font-semibold hover:text-[#20ba59] transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  <span>Fale comigo no WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                <div className="rounded-[2rem] overflow-hidden shadow-xl border-4 border-white bg-white aspect-[4/5]">
                  <img
                    src="https://i.imgur.com/4I9FB20.png"
                    alt="Juliana Ribeiro em atendimento"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BLOCO "POR QUE CONFIAR EM MIM?" */}
      <section className="py-24 px-6 sm:px-12 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl bg-[#FDFBF7]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#F4EFEA] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#5C524B] uppercase border border-[#EBE3DC]">
            Diferenciais
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#2C2825]">
            Por que confiar em mim?
          </h2>
          <p className="text-base text-[#6E655F]">
            Pilares que garantem um atendimento ético, humanizado e de altíssimo padrão luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-[#EBE3DC] flex flex-col justify-between space-y-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F4EFEA] flex items-center justify-center">
                {item.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-serif font-bold text-[#2C2825]">{item.title}</h3>
                <p className="text-sm text-[#6E655F] leading-relaxed font-light">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CTA INTERMEDIÁRIO */}
      <section className="py-20 px-6 sm:px-12 bg-[#F4EFEA] border-y border-[#EBE3DC] text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-5xl font-serif text-[#2C2825]">
            Tem dúvidas sobre o seu tratamento?
          </h2>
          <p className="text-base sm:text-lg text-[#6E655F] font-light">
            Sua primeira consulta é totalmente gratuita e sem nenhum compromisso. Vamos conversar pelo WhatsApp?
          </p>
          <div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-4 px-9 rounded-2xl shadow-xl transition-all text-base sm:text-lg"
            >
              <WhatsAppIcon className="w-6 h-6 text-white" />
              <span>Agendar primeira consulta gratuita</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. BLOCO "COMO FUNCIONA A PRIMEIRA CONSULTA" */}
      <section id="como-funciona" className="py-24 px-6 sm:px-12 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl bg-[#FDFBF7]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#F4EFEA] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#5C524B] uppercase border border-[#EBE3DC]">
            Passo a Passo
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#2C2825]">
            Como funciona a primeira consulta
          </h2>
          <p className="text-base text-[#6E655F]">
            Um processo simples, ágil e totalmente sem compromisso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-[#EBE3DC] relative flex flex-col justify-between space-y-6"
            >
              <div className="text-4xl font-serif font-bold text-[#8C7A6B]/40">
                {step.number}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-[#2C2825]">{step.title}</h3>
                <p className="text-sm text-[#6E655F] leading-relaxed font-light">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-white text-[#2C2825] p-6 rounded-3xl shadow-xl border border-[#EBE3DC] max-w-xl mx-auto flex items-center justify-center space-x-3.5">
          <WhatsAppIcon className="w-6 h-6 text-[#25D366] shrink-0" />
          <span className="text-sm font-medium">Lembrando: A primeira consulta é 100% gratuita via WhatsApp!</span>
        </div>
      </section>

      {/* 8. CTA FINAL (DECISÃO) */}
      <section className="py-24 px-6 sm:px-12 bg-gradient-to-b from-[#FDFBF7] to-[#F4EFEA] border-t border-[#EBE3DC] text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 bg-white text-[#2C2825] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#EBE3DC] shadow-sm">
            Decisão
          </div>
          
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#2C2825] leading-tight">
            Pronta para transformar o seu sorriso com segurança e exclusividade?
          </h2>

          <p className="text-lg sm:text-xl text-[#6E655F] max-w-xl mx-auto font-light">
            Dê o primeiro passo agora mesmo. Clique no botão abaixo e fale diretamente no WhatsApp para garantir sua consulta gratuita.
          </p>

          <div className="pt-4 flex flex-col items-center space-y-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-5 px-10 rounded-2xl shadow-2xl transition-all flex items-center justify-center space-x-3 text-lg"
            >
              <WhatsAppIcon className="w-7 h-7 text-white" />
              <span>Agendar primeira consulta gratuita</span>
            </a>
            <span className="text-xs text-[#8C7A6B] font-medium tracking-wide">
              Atendimento humanizado • Vagas limitadas por dia
            </span>
          </div>
        </div>
      </section>

      {/* 9. RODAPÉ SIMPLES (PRETO) */}
      <footer className="bg-black text-white py-14 px-6 sm:px-12 border-t border-[#222222]">
        <div className="max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          
          <div className="space-y-1">
            <p className="text-xl font-serif font-normal">Juliana Ribeiro</p>
            <p className="text-xs text-neutral-400 uppercase tracking-widest">Odontologia Especializada</p>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-neutral-800 transition-colors shadow-sm border border-neutral-800"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#20ba59] transition-colors shadow-sm"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
            </a>
          </div>

          <p className="text-xs text-neutral-400 font-light">
            © {new Date().getFullYear()} Juliana Ribeiro. Todos os direitos reservados.
          </p>

        </div>
      </footer>

    </div>
  );
}
