import { TrendingUp, Users, Heart, Globe } from "lucide-react";

const ImpactSection = () => {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Creadores apoyados",
      description: "Talento latino potenciado",
      color: "text-tropitok-aqua"
    },
    {
      icon: Heart,
      number: "10M+",
      label: "Interacciones generadas",
      description: "Engagement auténtico",
      color: "text-tropitok-fuchsia"
    },
    {
      icon: Globe,
      number: "15+",
      label: "Países alcanzados",
      description: "Presencia en LATAM",
      color: "text-tropitok-aqua"
    },
    {
      icon: TrendingUp,
      number: "300%",
      label: "Crecimiento promedio",
      description: "Resultados comprobados",
      color: "text-tropitok-fuchsia"
    }
  ];

  const achievements = [
    "Mayor alcance y visibilidad en el algoritmo de TikTok",
    "Crecimiento sostenido en seguidores y engagement",
    "Monetización optimizada a través de regalos, batallas y campañas",
    "Desarrollo de una marca personal sólida y artística",
    "Cumplimiento de objetivos personales y profesionales como creador"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-tropitok-aqua/10 rounded-full blur-3xl animate-pulse-neon" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tropitok-fuchsia/10 rounded-full blur-3xl animate-pulse-neon" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-arial-black text-4xl md:text-5xl lg:text-6xl mb-6">
            Impacto en <span className="gradient-text">Números</span>
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Resultados reales que demuestran nuestro compromiso con el crecimiento 
            sostenible de nuestros creadores
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center group animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-neon-aqua group-hover:scale-105">
                <div className={`${stat.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-12 h-12 mx-auto" />
                </div>
                
                <div className="font-franklin text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                
                <div className="font-subtitle text-lg md:text-xl mb-2 text-white">
                  {stat.label}
                </div>
                
                <div className="font-body text-sm text-gray-400">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="max-w-4xl mx-auto animate-fade-in">
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
            <h3 className="font-arial-black text-3xl md:text-4xl text-center mb-8">
              Lo que lograrás con <span className="gradient-text">nosotros</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 group animate-slide-in-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-3 h-3 bg-gradient-primary rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                  <p className="font-body text-gray-300 group-hover:text-white transition-colors duration-300">
                    {achievement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="font-franklin text-2xl md:text-3xl mb-4">
            <span className="text-tropitok-aqua">"Confiamos en tu talento."</span>
          </p>
          <p className="font-body text-lg text-gray-300 max-w-2xl mx-auto">
            Con disciplina y estrategia, lo convertiremos en una carrera sólida.
            No estás solo: eres parte de una comunidad que cree en ti.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;