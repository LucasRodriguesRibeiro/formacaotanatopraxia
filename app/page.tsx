import {
  CheckCircle2,
  TrendingUp,
  Briefcase,
  Users,
  Calendar,
  Building,
  Star,
  BookOpen,
  ShieldCheck,
  Award,
  ChevronDown,
  Navigation,
  ArrowRight,
  BedDouble,
  Utensils,
  MapPin,
  AlertTriangle,
  CreditCard,
  Lock
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import TestimonialVideo from './components/TestimonialVideo';

export default function Home() {
  const whatsappLink = "https://wa.me/5574999564177?text=Ol%C3%A1%2C%20vim%20pelo%20an%C3%BAncio%20do%20Curso%20de%20Tanatopraxia%20e%20quero%20mais%20informa%C3%A7%C3%B5es!";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30 overflow-x-hidden">

      {/* Top Bar - Mobile text-xs */}
      <div className="bg-blue-600/10 border-b border-blue-500/20 text-blue-400 text-[10px] md:text-sm py-3 px-4 flex justify-center items-center gap-2 relative z-50 backdrop-blur-md text-center">
        <MapPin className="w-3 h-3 md:w-4 md:h-4 animate-pulse shrink-0" />
        <span className="font-semibold tracking-wide leading-tight">TURMA PRESENCIAL EM IRECÊ - BA • VAGAS LIMITADAS</span>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[60vh] md:min-h-[95vh] flex flex-col justify-center pt-16 md:pt-20 pb-8 md:pb-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute top-1/4 -right-[20%] w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />


        <div className="container mx-auto px-5 md:px-6 relative z-10 max-w-5xl w-full flex flex-col items-center justify-center text-center mt-2 md:mt-12">

          <div className="inline-flex items-center justify-center text-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 mb-6 md:mb-8 text-[10px] md:text-xs font-bold uppercase tracking-widest backdrop-blur-sm max-w-[90%]">
            <MapPin className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
            <span className="truncate whitespace-normal">100% Presencial em Irecê (BA) • Com Certificação</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight md:leading-[1.1] mb-4 md:mb-6 tracking-tight text-white drop-shadow-2xl">
            Curso Presencial de Formação em
            <span className="block mt-1 md:mt-2 bg-gradient-to-r from-blue-400 via-blue-500 to-amber-400 bg-clip-text text-transparent">
              Tanatopraxia.
            </span>
          </h1>

          <p className="text-base md:text-2xl leading-relaxed md:leading-relaxed mb-8 md:mb-10 text-slate-300 font-light tracking-wide max-w-3xl">
            Uma especialização 100% prática ministrada pelo especialista <strong className="font-semibold text-white">Evaldo Belinato</strong>. Destaque-se no mercado aprendendo as técnicas completas e receba seu <strong className="font-semibold text-white">Certificado Nacional</strong>.
          </p>

          <div className="flex flex-col items-center justify-center w-full max-w-2xl px-2 sm:px-0">
            <Link
              href="#investimento"
              className="group relative w-full sm:w-auto flex items-center justify-center gap-3 px-6 md:px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-base md:text-lg rounded-2xl transition-all shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] hover:scale-x-100 hover:md:scale-105 duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              FAZER MINHA INSCRIÇÃO
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-400 font-medium">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden">
                  <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Profissional" width={32} height={32} />
                </div>
              ))}
            </div>
            <p>Faça parte da turma exclusiva do <span className="text-blue-400 font-bold">Mentor Evaldo Belinato</span></p>
          </div>
        </div>
      </section>

      {/* 2. REALIDADE DO MERCADO (Bento Box) */}
      <section className="py-16 md:py-24 relative z-20">
        <div className="container mx-auto px-5 md:px-6 max-w-6xl">
          {/* Focado em grid-cols-1 para mobile */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

            <div className="col-span-1 md:col-span-2 bg-slate-900/50 backdrop-blur-xl border border-white/5 p-6 md:p-12 rounded-3xl md:rounded-[2.5rem] group hover:border-blue-500/30 transition-colors">
              <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4 leading-tight">Um Serviço Essencial de <span className="text-blue-400">Alta Responsabilidade</span></h2>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                A área funerária lida com o momento mais delicado da jornada humana. Existe uma carência profunda no Brasil por profissionais que unam excelência técnica, ética estruturada e extremo respeito às famílias enlutadas.
              </p>
              <div className="flex items-center gap-4">
                <TrendingUp className="w-10 h-10 md:w-12 md:h-12 text-amber-400 p-2 bg-amber-400/10 rounded-xl shrink-0" />
                <div>
                  <h4 className="font-bold text-lg md:text-xl">Lacuna no Setor</h4>
                  <p className="text-xs md:text-sm text-slate-500">A busca constante por profissionais humanizados</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] flex md:flex-col justify-start md:justify-center items-center md:text-center text-left group hover:border-blue-500/30 transition-colors gap-4 md:gap-0">
              <Briefcase className="w-12 h-12 md:w-16 md:h-16 text-blue-500 md:mb-6 shrink-0 group-hover:scale-110 transition-transform duration-500" />
              <div>
                <h3 className="text-2xl md:text-4xl font-black text-white md:mb-2">Missão</h3>
                <p className="text-blue-400 font-bold tracking-widest uppercase text-xs md:text-sm">Oportunidade de Carreira</p>
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] flex md:flex-col justify-start md:justify-center items-center md:text-center text-left group hover:border-blue-500/30 transition-colors gap-4 md:gap-0">
              <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-blue-500 md:mb-6 shrink-0 group-hover:scale-110 transition-transform duration-500" />
              <div>
                <h3 className="text-2xl md:text-4xl font-black text-white md:mb-2">Demanda</h3>
                <p className="text-blue-400 font-bold tracking-widest uppercase text-xs md:text-sm">Contínua</p>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-blue-900/40 to-slate-900/50 backdrop-blur-xl border border-blue-500/20 p-6 md:p-12 rounded-3xl md:rounded-[2.5rem] overflow-hidden relative">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/20 blur-3xl rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 relative z-10">Valorização e Respeito Institucional</h2>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed relative z-10">
                Um trabalho guiado pelo respeito e conhecimento técnico rigoroso não apenas dignifica as famílias, mas edifica uma carreira sólida. Como reflexo de tamanha reponsabilidade, nossos especialistas encontram reconhecimento e natural estabilidade financeira no setor.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. O QUE VOCÊ APRENDERÁ */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 bg-slate-900/80 border-y border-white/5" />
        <div className="container mx-auto px-5 md:px-6 max-w-6xl relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6">Sua Especialização <span className="text-blue-500 block md:inline">Técnica e Humana</span></h2>
            <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">O curso é completo e abrange:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {[
              { title: "Tanatopraxia", icon: BookOpen },
              { title: "Tanatopraxia Avançada", icon: Star },
              { title: "Agente Funerário", icon: Briefcase },
              { title: "Necromaquiagem", icon: ShieldCheck },
              { title: "Reconstrução e Restauração Facial", icon: Users },
              { title: "Da prática à teoria em cadáver", icon: CheckCircle2 }
            ].map((item, idx) => (
              <div key={idx} className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/40 transition-all duration-300 group flex flex-row md:flex-col items-center md:items-start text-left gap-4 md:gap-0">
                <item.icon className="w-8 h-8 md:w-10 md:h-10 text-blue-400 md:mb-6 shrink-0 group-hover:text-amber-400 transition-colors" />
                <h3 className="text-lg md:text-xl font-bold text-white leading-tight">{item.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-10 md:mt-16 bg-slate-900 border border-white/10 rounded-[2.5rem] p-8 md:p-14 relative overflow-hidden shadow-2xl shadow-blue-900/20 group">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none group-hover:bg-blue-500/20 transition-colors duration-700" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-12 md:gap-16 items-center">
              
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6">
                  <Award className="w-4 h-4" /> Qualidade Garantida
                </div>
                <h3 className="text-3xl md:text-4xl font-black mb-6 text-white leading-tight">
                  Tudo o que está incluso no seu <span className="text-blue-400 block md:inline">investimento</span>
                </h3>
                <p className="text-slate-400 mb-8 max-w-md mx-auto md:mx-0 text-sm md:text-base leading-relaxed hidden md:block">
                  Além do acompanhamento impecável e das aulas práticas de excelência, sua especialização acompanha o suporte essencial para o seu aprendizado.
                </p>

                <div className="space-y-4 md:space-y-5">
                  <div className="flex items-start gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm md:text-lg">Material Didático</h4>
                      <p className="text-slate-400 text-[10px] md:text-sm mt-0.5 md:mt-1">Apostila exclusiva desenvolvida com técnicas manuais e protocolos detalhados.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm md:text-lg">Carteira Profissional</h4>
                      <p className="text-slate-400 text-[10px] md:text-sm mt-0.5 md:mt-1">Identificação formal de qualificação técnica para atestar seu preparo na área.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm md:text-lg">Certificado Oficial</h4>
                      <p className="text-slate-400 text-[10px] md:text-sm mt-0.5 md:mt-1">Certificado de conclusão chancelado e com prestígio nacional no mercado.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center shrink-0">
                      <Utensils className="w-5 h-5 md:w-6 md:h-6 text-slate-300" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm md:text-lg">Coffee Break (2x ao dia)</h4>
                      <p className="text-slate-400 text-[10px] md:text-sm mt-0.5 md:mt-1">Pausas programadas com alimentação para recarregar energias e fortalecer o networking.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-row items-start text-left gap-3 bg-red-500/5 border border-red-500/10 p-4 md:p-5 rounded-2xl">
                  <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] md:text-xs text-slate-400 leading-snug">
                    <span className="font-bold text-white block mb-0.5 md:mb-1">Termo Importante:</span> Trabalhamos com responsabilidade. Os EPIs (Equipamentos de Proteção Individual) obrigatórios são de responsabilidade do aluno, conforme a ficha de matrícula enviada pela equipe.
                  </p>
                </div>

              </div>
              
              <div className="w-full md:w-auto shrink-0 relative flex flex-col items-center">
                <div className="bg-gradient-to-b from-blue-900 via-slate-900 to-slate-950 p-[2px] rounded-[2.5rem] w-full max-w-[340px] md:w-[340px] mx-auto shadow-2xl relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-amber-500 to-blue-600 rounded-[3rem] blur opacity-40 animate-pulse" />
                  <div className="bg-slate-950 p-8 md:p-10 rounded-[2.4rem] relative z-10 flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-amber-400/20 blur-xl rounded-full" />
                      <CheckCircle2 className="w-20 h-20 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)] relative z-10" />
                    </div>
                    <h4 className="text-xl md:text-2xl font-black text-white mb-3">Turma Exclusiva</h4>
                    <p className="text-xs md:text-sm text-slate-400 mb-8 border-b border-white/10 pb-6 w-full leading-relaxed">Vagas rigorosamente limitadas para assegurar a qualidade do ensino e tempo de prática individualizado.</p>
                    
                    <Link
                      href="#investimento"
                      className="group relative w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-sm md:text-base rounded-2xl transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] hover:scale-105 overflow-hidden"
                    >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                      FAZER INSCRIÇÃO
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 4. MENTOR / AUTORIDADE */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full hidden md:block" />
        <div className="container mx-auto px-5 md:px-6 max-w-6xl relative z-10">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 md:gap-16 items-center">

            <div className="order-2 lg:order-1 space-y-6 md:space-y-8 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] md:text-xs font-bold uppercase tracking-wider mx-auto md:mx-0">
                <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" /> Coordenação e Mentoria
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-white">
                Aprenda com quem dedicou a vida à <span className="text-blue-500 block md:inline">preservação da dignidade</span>.
              </h2>
              <p className="text-base md:text-xl text-slate-300 leading-relaxed font-light text-left md:text-left">
                <strong className="text-white font-semibold">Evaldo Belinato</strong> transcende a figura de um instrutor. Com décadas de prática rigorosa e sensibilidade ímpar no trato com as famílias, ele forma não apenas técnicos, mas verdadeiros zeladores da memória.
              </p>

              <div className="grid grid-cols-2 gap-4 md:gap-6 pt-2 md:pt-4 text-center md:text-left">
                <div className="border border-white/10 rounded-2xl p-4 md:p-6 bg-slate-900/50 backdrop-blur-sm">
                  <span className="block text-3xl md:text-4xl font-black text-amber-400 mb-1">+20</span>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-slate-400 font-bold">Anos de Cuidado</span>
                </div>
                <div className="border border-white/10 rounded-2xl p-4 md:p-6 bg-slate-900/50 backdrop-blur-sm">
                  <span className="block text-3xl md:text-4xl font-black text-blue-400 mb-1">+500</span>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-slate-400 font-bold">Especialistas Treinados</span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 w-full max-w-md mx-auto relative px-4 md:px-0">
              <div className="aspect-[4/5] rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-white/10 relative shadow-[0_0_50px_rgba(59,130,246,0.15)] group">
                <div className="absolute inset-0 bg-slate-800 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />
                <Image
                  src="/imagens/tutor.jpg"
                  alt="Evaldo Belinato"
                  fill
                  className="object-cover object-bottom scale-[1.15] grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-90 md:opacity-80" />
                <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8">
                  <p className="text-2xl font-black text-white">Evaldo Belinato</p>
                  <p className="text-blue-400 font-medium tracking-wide text-sm md:text-base">Mestre em Tanatopraxia</p>
                </div>
              </div>
            </div>

          </div>

          {/* Vídeos do Professor */}
          <div className="mt-12 md:mt-20 grid grid-cols-2 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-2xl mx-auto">
            <div className="aspect-[9/16] rounded-2xl md:rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900/50 shadow-xl md:shadow-2xl relative group">
              <video
                src="/imagens/video1.mp4"
                controls
                playsInline
                preload="metadata"
                controlsList="nodownload"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[9/16] rounded-2xl md:rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900/50 shadow-xl md:shadow-2xl relative group">
              <video
                src="/imagens/video2.mp4"
                controls
                playsInline
                preload="metadata"
                controlsList="nodownload"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-12 md:mt-16 flex justify-center w-full">
            <Link
              href={whatsappLink}
              target="_blank"
              className="group relative inline-flex items-center justify-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-sm md:text-lg rounded-2xl transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              FAZER MINHA INSCRIÇÃO
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PROVA SOCIAL (VIDEOS) */}
      <section className="py-16 md:py-24 bg-black/40 border-y border-white/5 relative">
        <div className="container mx-auto px-5 md:px-6 max-w-7xl">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6">Profissionais Que <span className="text-blue-500 block md:inline">Dignificam a Área</span></h2>
            <p className="text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">Ouvir nossos alunos é compreender a seriedade e o respeito com que transformamos o setor funerário no Brasil.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {[
              { id: 't_3RsU9FxNw', name: 'João Fábio', role: 'Rede Cuidar' },
              { id: 'ndREEnMMPbU', name: 'Amara', role: 'Eco Memorial' },
              { id: 's8TASG_iAbk', name: 'Veridiano', role: 'Monte Verde' },
              { id: 'WItTp-pfntw', name: 'Fernanda', role: 'Profissional da Saúde' }
            ].map((video, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl p-3 md:p-4 backdrop-blur-md hover:border-blue-500/50 transition-all group overflow-hidden">
                <div className="aspect-[9/16] rounded-xl md:rounded-2xl overflow-hidden bg-slate-900 border border-white/5 mb-3 md:mb-4 relative z-10">
                  <TestimonialVideo videoId={video.id} />
                </div>
                <div className="px-1 md:px-2 pb-1 md:pb-2 text-center sm:text-left">
                  <div className="flex justify-center sm:justify-start gap-1 mb-1.5 md:mb-2">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-2.5 h-2.5 md:w-4 md:h-4 text-amber-400 fill-amber-400" />)}
                  </div>
                  <h4 className="font-bold text-sm md:text-lg text-white truncate">{video.name}</h4>
                  <p className="text-[9px] md:text-xs text-blue-400 uppercase tracking-wider font-bold truncate">{video.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-16 flex justify-center w-full">
            <Link
              href={whatsappLink}
              target="_blank"
              className="group relative inline-flex items-center justify-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-sm md:text-lg rounded-2xl transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              FAZER MINHA INSCRIÇÃO
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. LOGÍSTICA E LOCAL */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-5 md:px-6 max-w-5xl">
          <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-12 items-center">

            <div className="w-full flex flex-col">
              <div className="text-center md:text-left mb-6 md:mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4 mx-auto md:mx-0">
                  <MapPin className="w-3 h-3 md:w-4 md:h-4" /> Informações do Evento
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4">
                  Local do <span className="text-amber-500">Curso</span>
                </h3>
                <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-sm mx-auto md:mx-0">
                  A imersão prática acontece em ambiente funerário real, consolidando toda a teoria e realidade da área.
                </p>
              </div>
              
              <div className="space-y-4 md:space-y-6">
                
                {/* Info Card - Dates */}
                <div className="p-1 md:p-1.5 rounded-2xl md:rounded-3xl bg-gradient-to-b from-blue-900/20 to-transparent border border-white/10 relative group">
                  <div className="bg-slate-900/80 backdrop-blur-md rounded-[1.15rem] md:rounded-[1.35rem] p-5 md:p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                        <Calendar className="w-6 h-6 md:w-7 md:h-7 text-blue-400" />
                      </div>
                      <div className="text-left w-full">
                        <p className="text-[10px] md:text-xs font-bold tracking-widest text-slate-500 uppercase mb-0.5">Datas Oficiais</p>
                        <div className="flex flex-col md:flex-row md:items-end justify-between w-full">
                          <p className="text-lg md:text-xl font-bold text-white leading-none mb-1 md:mb-0">13 a 17 de Abril</p>
                          <p className="text-xs md:text-sm text-blue-400/80 font-medium">Das 08:00 às 18:00</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Card - Location */}
                <div className="p-1 md:p-1.5 rounded-2xl md:rounded-3xl bg-gradient-to-b from-amber-900/20 to-transparent border border-white/10 relative group">
                  <div className="bg-slate-900/80 backdrop-blur-md rounded-[1.15rem] md:rounded-[1.35rem] p-4 md:p-6 flex flex-col gap-4 md:gap-5">
                    
                    <div className="flex items-center gap-4 px-1">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                        <Building className="w-6 h-6 md:w-7 md:h-7 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs font-bold tracking-widest text-slate-500 uppercase mb-0.5">Estrutura Funerária Matriz</p>
                        <h4 className="font-bold text-lg md:text-xl text-white leading-none">Bahia Prev Funerária</h4>
                      </div>
                    </div>
                    
                    {/* Fachada Image */}
                    <div className="relative w-full h-48 md:h-56 rounded-xl md:rounded-2xl overflow-hidden border border-white/5 transition-all shadow-lg">
                      <Image
                        src="/imagens/fachada.jpeg"
                        alt="Fachada Bahia Prev Funerária"
                        fill
                        className="object-cover object-bottom group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 flex flex-col items-start gap-1 z-10">
                        <span className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold text-amber-400 uppercase tracking-widest bg-slate-950/70 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-amber-500/20">
                          <MapPin className="w-3 h-3" /> Polo de Ensino Principal
                        </span>
                      </div>
                    </div>

                    {/* Address and Route Button */}
                    <div className="bg-slate-950/50 rounded-xl md:rounded-2xl p-4 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 mt-1">
                      <div className="text-center sm:text-left text-xs md:text-sm text-slate-400 leading-relaxed">
                        Rua Benedito Oliveira Dias, 90<br />São José - Irecê / BA
                      </div>
                      <Link
                        href="https://www.google.com/maps/dir//BAHIA+PREV,+RUA+BENEDITO+OLIVEIRA+DIAS,+N%C2%BA+90+-+S%C3%83O+JOS%C3%89,+Irec%C3%AA+-+BA,+44867-054/@-11.3034028,-41.8501411,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x76ed5dab4563f19:0x6ab97d268d6c9877!2m2!1d-41.8460118!2d-11.3039566?entry=ttu&g_ep=EgoyMDI2MDMwOC4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs md:text-sm font-bold rounded-xl transition-all"
                      >
                        <Navigation className="w-4 h-4 shrink-0" />
                        COMO CHEGAR
                      </Link>
                    </div>

                  </div>
                </div>

              </div>
            </div>

            <div className="w-full flex flex-col">
              <div className="text-center md:text-left mb-6 md:mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4 mx-auto md:mx-0">
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" /> Suporte ao Aluno
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4">
                  Acolhimento e <span className="text-blue-500">Logística</span>
                </h3>
                <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-sm mx-auto md:mx-0">
                  Para alunos de outras regiões, preparamos recomendações seguras, organizadas e próximas ao polo.
                </p>
              </div>

              <div className="space-y-4 md:space-y-6">
                
                {/* Hospedagem Card */}
                <div className="p-1 md:p-1.5 rounded-2xl md:rounded-3xl bg-gradient-to-b from-blue-900/20 to-transparent border border-white/10 relative group">
                  <div className="bg-slate-900/80 backdrop-blur-md rounded-[1.15rem] md:rounded-[1.35rem] p-5 md:p-6">
                    <div className="flex items-center gap-4 mb-5 border-b border-white/5 pb-5">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                        <BedDouble className="w-6 h-6 md:w-7 md:h-7 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg md:text-xl text-white">Praticidade em Hospedagem</h4>
                        <p className="text-[10px] md:text-xs text-blue-400/80 font-medium mt-0.5">Clique nos parceiros para ver as diárias</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <details className="group/acc bg-white/5 border border-white/5 rounded-xl overflow-hidden transition-all hover:border-blue-500/40 hover:bg-white/10">
                        <summary className="flex items-center justify-between p-4 cursor-pointer font-bold text-sm text-white list-none gap-4">
                          <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" /> Hotel 4 Rodas</span>
                          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-open/acc:bg-blue-500/20 transition-colors">
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-open/acc:text-blue-400 transition-transform group-open/acc:rotate-180" />
                          </div>
                        </summary>
                        <div className="px-4 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 mx-4 mt-2">
                          <div className="mb-4 space-y-1.5 mt-3">
                            <p className="flex items-start gap-2"><strong className="text-slate-300 min-w-[60px]">Local:</strong> <span>Primeiro de Janeiro, 61</span></p>
                            <p className="flex items-start gap-2"><strong className="text-slate-300 min-w-[60px]">Contato:</strong> <span className="text-amber-400 font-semibold">(74) 99905-3172</span></p>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-1">
                            <div className="bg-slate-950/50 p-3 rounded-lg border border-white/5">
                              <p className="font-bold text-slate-300 mb-1 border-b border-white/5 pb-1">Individual</p>
                              <p className="text-[10px]">Ar: <span className="text-white">R$ 150</span> / Vent: <span className="text-white">R$ 110</span></p>
                            </div>
                            <div className="bg-slate-950/50 p-3 rounded-lg border border-white/5">
                              <p className="font-bold text-slate-300 mb-1 border-b border-white/5 pb-1">Duplo</p>
                              <p className="text-[10px]">Ar: <span className="text-white">R$ 230</span> / Vent: <span className="text-white">R$ 190</span></p>
                            </div>
                            <div className="bg-slate-950/50 p-3 rounded-lg border border-white/5 md:col-span-2">
                              <p className="font-bold text-slate-300 mb-1 border-b border-white/5 pb-1">Triplo</p>
                              <p className="text-[10px]">Ar: <span className="text-white">R$ 340</span> / Vent: <span className="text-white">R$ 250</span></p>
                            </div>
                          </div>
                        </div>
                      </details>

                      <details className="group/acc bg-white/5 border border-white/5 rounded-xl overflow-hidden transition-all hover:border-blue-500/40 hover:bg-white/10">
                        <summary className="flex items-center justify-between p-4 cursor-pointer font-bold text-sm text-white list-none gap-4">
                          <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" /> Pousada Maná</span>
                          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-open/acc:bg-blue-500/20 transition-colors">
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-open/acc:text-blue-400 transition-transform group-open/acc:rotate-180" />
                          </div>
                        </summary>
                        <div className="px-4 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 mx-4 mt-2">
                          <div className="mb-4 mt-3">
                            <p className="flex items-start gap-2"><strong className="text-slate-300 min-w-[60px]">Local:</strong> <span>Av. 1º de Janeiro, Centro</span></p>
                          </div>
                          <div className="bg-blue-500/10 border border-blue-500/20 rounded-md p-2 mb-4">
                            <p className="text-blue-400 text-[10px] uppercase font-bold tracking-wider text-center">Inclui Ar Condicionado e Café da Manhã</p>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-slate-950/50 p-2.5 rounded-lg border border-white/5 flex justify-between items-center">
                              <span className="font-semibold text-slate-300 text-[10px]">Individual:</span> <span className="font-bold text-white">R$ 100</span>
                            </div>
                            <div className="bg-slate-950/50 p-2.5 rounded-lg border border-white/5 flex justify-between items-center">
                              <span className="font-semibold text-slate-300 text-[10px]">Duplo:</span> <span className="font-bold text-white">R$ 170</span>
                            </div>
                            <div className="bg-slate-950/50 p-2.5 rounded-lg border border-white/5 flex justify-between items-center">
                              <span className="font-semibold text-slate-300 text-[10px]">Triplo:</span> <span className="font-bold text-white">R$ 240</span>
                            </div>
                            <div className="bg-slate-950/50 p-2.5 rounded-lg border border-white/5 flex justify-between items-center">
                              <span className="font-semibold text-slate-300 text-[10px]">Quádruplo:</span> <span className="font-bold text-white">R$ 280</span>
                            </div>
                          </div>
                        </div>
                      </details>
                    </div>
                  </div>
                </div>

                {/* Alimentação Card */}
                <div className="p-1 md:p-1.5 rounded-2xl md:rounded-3xl bg-gradient-to-b from-amber-900/20 to-transparent border border-white/10 relative group">
                  <div className="bg-slate-900/80 backdrop-blur-md rounded-[1.15rem] md:rounded-[1.35rem] p-5 md:p-6">
                    <div className="flex items-center gap-4 mb-5 border-b border-white/5 pb-5">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                        <Utensils className="w-6 h-6 md:w-7 md:h-7 text-amber-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg md:text-xl text-white">Alimentação Segura</h4>
                        <p className="text-[10px] md:text-xs text-amber-400/80 font-medium mt-0.5">Opções próximas para suas refeições</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <details className="group/acc bg-white/5 border border-white/5 rounded-xl overflow-hidden transition-all hover:border-amber-500/40 hover:bg-white/10">
                        <summary className="flex items-center justify-between p-4 cursor-pointer font-bold text-sm text-white list-none gap-4">
                          <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-500" /> Restaurante 4 Rodas</span>
                          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-open/acc:bg-amber-500/20 transition-colors">
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-open/acc:text-amber-400 transition-transform group-open/acc:rotate-180" />
                          </div>
                        </summary>
                        <div className="px-4 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 mx-4 mt-2">
                          <div className="flex flex-col gap-2 mt-3">
                            <div className="bg-slate-950/50 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                              <span className="font-semibold text-slate-300">Valor do KG</span>
                              <span className="font-black text-amber-400 text-sm">R$ 75,00</span>
                            </div>
                            <div className="bg-slate-950/50 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                              <span className="font-semibold text-slate-300">Valor da Quentinha</span>
                              <span className="font-black text-amber-400 text-sm">R$ 35,00</span>
                            </div>
                          </div>
                        </div>
                      </details>

                      <details className="group/acc bg-white/5 border border-white/5 rounded-xl overflow-hidden transition-all hover:border-amber-500/40 hover:bg-white/10">
                        <summary className="flex items-center justify-between p-4 cursor-pointer font-bold text-sm text-white list-none gap-4">
                          <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-500" /> Portal Café</span>
                          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-open/acc:bg-amber-500/20 transition-colors">
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-open/acc:text-amber-400 transition-transform group-open/acc:rotate-180" />
                          </div>
                        </summary>
                        <div className="px-4 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 mx-4 mt-2">
                          <div className="mb-4 space-y-1.5 mt-3">
                            <p className="flex items-start gap-2"><strong className="text-slate-300 min-w-[60px]">Local:</strong> <span>Rua Benedito O. Dias (Acoplado à Matriz)</span></p>
                            <p className="flex items-start gap-2"><strong className="text-slate-300 min-w-[60px]">Contato:</strong> <span className="text-amber-400 font-semibold">(74) 99959-0205</span></p>
                          </div>
                          <div className="bg-slate-950/50 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                            <span className="font-semibold text-slate-300">Refeição Principal (PF)</span>
                            <span className="font-black text-amber-400 text-sm">R$ 15,00</span>
                          </div>
                        </div>
                      </details>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. PRICING AESTHETIC - MOBILE FIRST CHECKOUT */}
      <section id="investimento" className="py-16 md:py-24 bg-gradient-to-b from-slate-950 to-blue-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-blue-600/10 blur-[120px] md:blur-[200px] rounded-full" />
        <div className="container mx-auto px-5 md:px-6 max-w-5xl relative z-10 w-full">

          <div className="text-center mb-10 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 mb-6 text-[10px] md:text-xs font-bold uppercase tracking-widest animate-pulse backdrop-blur-sm">
              <AlertTriangle className="w-3 h-3 md:w-4 md:h-4" /> Restam poucas vagas para a próxima turma
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 text-white leading-tight">Garanta Seu Lugar na Formação Mais Completa do <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent block md:inline">Setor Funerário.</span></h2>
            <p className="text-base md:text-xl text-slate-300 leading-relaxed px-2 max-w-3xl mx-auto">Devido à necessidade de imersão 100% prática, trabalhamos com turmas rigorosamente reduzidas. Domine uma metodologia validada, obtenha certificação de peso nacional e saia pronto para liderar o mercado.</p>
          </div>

          <div className="flex justify-center max-w-3xl mx-auto w-full">

            {/* Oferta Única e Exclusiva */}
            <div className="bg-gradient-to-b from-blue-900 via-[#0a1930] to-slate-900 border-2 border-amber-500/50 hover:border-amber-400 rounded-3xl md:rounded-[2.5rem] p-8 flex flex-col relative shadow-[0_0_50px_rgba(245,158,11,0.15)] transform w-full group transition-colors">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 px-5 md:px-6 py-1 lg:py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(245,158,11,0.4)] whitespace-nowrap z-10 animate-pulse">
                Condição Especial
              </div>

              <div className="mb-8 mt-2 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-black text-white mb-3 group-hover:text-amber-400 transition-colors">Formação Presencial + Certificação</h3>
                <p className="text-blue-200 text-sm md:text-base leading-relaxed">Invista de forma segura no seu futuro. Escolha a melhor condição de pagamento e dê este salto definitivo na sua trajetória profissional:</p>
              </div>

              {/* Opções de Pagamento - Consolidado */}
              <div className="flex flex-col gap-4 w-full mb-10">
                {/* 1. Parcelado */}
                <div className="flex items-center justify-between p-4 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                    <div>
                      <span className="block text-sm md:text-base text-white font-bold">Parcelamento Flexível</span>
                      <span className="block text-[10px] md:text-xs text-slate-400 mt-0.5">Em até 12x no cartão (com taxa da operadora)</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <span className="block text-lg md:text-xl font-black text-white leading-none">R$ 1.800<span className="text-sm font-medium text-slate-400">,00</span></span>
                  </div>
                </div>

                {/* 2. À Vista */}
                <div className="flex items-center justify-between p-4 md:p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                    <div>
                      <span className="block text-sm md:text-base text-white font-bold">Pagamento à Vista com Desconto</span>
                      <span className="block text-[10px] md:text-xs text-slate-400 mt-0.5">Acesso imediato e vaga totalmente assegurada</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <span className="block text-lg md:text-xl font-black text-white leading-none">R$ 1.600<span className="text-sm font-medium text-slate-400">,00</span></span>
                  </div>
                </div>

                {/* 3. Matrícula (Destaque Interno) */}
                <div className="flex flex-col p-4 md:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 w-full overflow-hidden">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="block text-sm md:text-base text-amber-50 font-bold">Inscrição Inteligente (Reserva de Vaga)</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center bg-slate-950/40 p-3 rounded-xl border border-amber-500/20 mb-2 gap-2">
                    <span className="text-xs text-amber-200">Garanta sua vaga hoje com apenas:</span>
                    <span className="text-base font-black text-amber-400">R$ 500,00</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center p-2 rounded-xl border border-white/5 gap-1">
                    <span className="text-[10px] md:text-xs text-slate-400">Quite o saldo restante apenas 10 dias antes:</span>
                    <span className="text-[10px] md:text-xs font-bold text-white">R$ 1.300,00</span>
                  </div>
                </div>
              </div>

              <Link
                href={whatsappLink}
                target="_blank"
                className="block w-full py-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm md:text-lg rounded-2xl text-center transition-all shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] mt-auto"
              >
                FAZER MINHA INSCRIÇÃO
              </Link>

              {/* Trust Badges */}
              <div className="mt-6 pt-5 border-t border-amber-500/10 flex items-center justify-center gap-6 text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-green-400/80" />
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Transação Protegida</span>
                    <span className="text-[9px] leading-none mt-0.5">Sua privacidade garantida</span>
                  </div>
                </div>
                <div className="w-px h-6 bg-white/5"></div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Ambiente Seguro</span>
                    <span className="text-[9px] leading-none mt-0.5">Criptografia Ponta a Ponta</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-16 md:py-24 bg-slate-950 relative">
        <div className="container mx-auto px-5 md:px-6 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-black mb-10 md:mb-12 text-center text-white leading-tight">Orientações <span className="text-blue-500 block md:inline">Frequentes</span></h2>

          <div className="space-y-3 md:space-y-4">
            {[
              {
                q: "A formação exige qualificação prévia em saúde?",
                a: "A especialização abrange o protocolo desde os fundamentos ao rigor da técnica avançada, preparando o aluno do zero para exercer o respeito e dever da área."
              },
              {
                q: "A certificação concedida tem validade técnica?",
                a: "O aluno receberá documentação e certificado formal de capacitação, preenchendo todos os requisitos legais para atuar de forma ética como Tanatopraxista nacionalmente."
              },
              {
                q: "Como ocorre o plano de pagamento por Reserva?",
                a: "Para mantermos a excelência do ensino prático, reduzimos o número de turmas. Com R$ 500 hoje, você garante seu lugar, e dispõe de mais tempo para complementar o investimento integral na véspera ou no dia da formação."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-colors">
                <summary className="flex items-center justify-between p-5 md:p-6 cursor-pointer font-bold text-sm md:text-lg text-white list-none gap-4">
                  <span className="leading-snug">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-blue-500 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="p-5 pt-0 md:p-6 md:pt-0 text-xs md:text-base text-slate-400 leading-relaxed border-t border-white/5 mt-2 md:mt-0">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 md:py-12 bg-black border-t border-white/10 text-center relative overflow-hidden">
        <div className="container mx-auto px-5 md:px-6 relative z-10 flex flex-col items-center">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-5 md:mb-6">
            <span className="font-serif font-bold text-lg md:text-xl text-blue-400">EB</span>
          </div>
          <p className="text-slate-500 text-xs md:text-sm mb-2">© 2026 Curso Técnico em Tanatopraxia.</p>
          <p className="text-slate-600 text-[10px] md:text-xs">Mantendo a ética e respeito no setor funerário. • Irecê, Bahia</p>
        </div>
      </footer>
    </main >
  );
}
