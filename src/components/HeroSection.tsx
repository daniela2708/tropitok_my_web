import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/studio-bg.jpg"
          alt="Tropitok Studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-tropitok-aqua/20 to-tropitok-fuchsia/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="font-arial-black text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
            La agencia de <span className="gradient-text">TikTok Live</span> #1 en Colombia
          </h1>
          <p className="font-subtitle text-xl md:text-2xl lg:text-3xl mb-8 text-white/90 max-w-4xl mx-auto">
            Conectamos creatividad, estrategia y cultura digital para potenciar tu talento
          </p>
        </div>

        {/* Key Formula */}
        <div className="animate-slide-in-left mb-12">
          <p className="font-franklin text-2xl md:text-3xl text-center mb-4">
            <span className="text-tropitok-aqua">Tu disciplina</span> + 
            <span className="text-white mx-4">nuestra estrategia</span> = 
            <span className="text-tropitok-fuchsia ml-4">crecimiento sostenible</span>
          </p>
          <p className="font-franklin text-xl md:text-2xl text-tropitok-aqua animate-pulse-neon">
            Oportunidades ilimitadas.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="animate-slide-in-right flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button variant="cta" size="xl" className="group">
            Únete a Tropitok
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="neon" size="xl" className="group">
            <Play className="mr-2 group-hover:scale-110 transition-transform" />
            Conoce más
          </Button>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-tropitok-aqua/20 rounded-full animate-float hidden lg:block" />
        <div className="absolute bottom-1/4 right-10 w-16 h-16 bg-tropitok-fuchsia/20 rounded-full animate-float hidden lg:block" style={{ animationDelay: '1s' }} />
      </div>
    </section>
  );
};

export default HeroSection;