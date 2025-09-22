import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users, TrendingUp } from "lucide-react";

const CTASection = () => {
  const benefits = [
    {
      icon: Sparkles,
      text: "Estrategias personalizadas con datos reales"
    },
    {
      icon: Users,
      text: "Acompañamiento humano y profesional"
    },
    {
      icon: TrendingUp,
      text: "Crecimiento sostenible garantizado"
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/studio.jpg"
          alt="Estudio profesional Tropitok"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-tropitok-aqua/30 to-tropitok-fuchsia/30" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-tropitok-aqua/20 rounded-full animate-pulse-neon blur-xl" />
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-tropitok-fuchsia/20 rounded-full animate-pulse-neon blur-xl" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/10 rounded-full animate-float blur-2xl" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA */}
          <div className="animate-fade-in mb-12">
            <h2 className="font-arial-black text-4xl md:text-5xl lg:text-6xl mb-6">
              ¿Listo para convertir tu <span className="gradient-text">talento</span> en resultados?
            </h2>
            <p className="font-subtitle text-xl md:text-2xl lg:text-3xl mb-8 text-white/90">
              Únete a la comunidad de creadores que ya están creciendo de manera sostenible
            </p>
          </div>

          {/* Benefits */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12 animate-slide-in-left">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <benefit.icon className="w-6 h-6 text-tropitok-aqua" />
                <span className="font-body text-white whitespace-nowrap">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="animate-slide-in-right">
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <Button variant="cta" size="xl" className="group min-w-[250px]">
                Aplica Ahora
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="neon" size="xl" className="group min-w-[250px]">
                Agenda una Consulta
              </Button>
            </div>
            
            <p className="font-body text-sm text-white/70">
              * Consulta inicial gratuita para evaluar tu potencial
            </p>
          </div>

          {/* Bottom Message */}
          <div className="mt-16 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <p className="font-franklin text-2xl md:text-3xl mb-4">
                <span className="text-tropitok-aqua">No improvisamos.</span> 
                <span className="text-white mx-4">Trabajamos con</span>
                <span className="text-tropitok-fuchsia">datos reales.</span>
              </p>
              <p className="font-body text-lg text-white/90 max-w-3xl mx-auto">
                Porque entendemos que un creador es más que un usuario: es una figura pública, 
                un artista y un líder de comunidad. Tu disciplina + nuestra estrategia = 
                crecimiento sostenible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;