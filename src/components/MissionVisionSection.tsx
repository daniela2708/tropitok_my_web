import { Target, Eye, Users, TrendingUp } from "lucide-react";

const MissionVisionSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-arial-black text-4xl md:text-5xl lg:text-6xl mb-6">
            Quiénes <span className="gradient-text">Somos</span>
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
            Somos una agencia conformada por profesionales en marketing, análisis de datos, 
            tecnología, diseño y artes visuales. Nuestro propósito es brindar a los creadores 
            de TikTok LIVE el apoyo estratégico y humano necesario para convertir su talento 
            en una carrera sostenible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="animate-slide-in-left">
            <div className="relative">
              <img 
                src="/team-workspace.jpg" 
                alt="Equipo Tropitok trabajando" 
                className="rounded-2xl shadow-card w-full"
              />
              <div className="absolute inset-0 bg-gradient-neon rounded-2xl opacity-20" />
            </div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="space-y-8 animate-slide-in-right">
            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 shadow-card hover:shadow-neon-aqua transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-primary p-3 rounded-xl mr-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-arial-black text-2xl md:text-3xl">Nuestra Misión</h3>
              </div>
              <p className="font-body text-lg text-gray-700 leading-relaxed">
                Ayudar a los creadores de TikTok LIVE en toda Latinoamérica a crecer como 
                <span className="text-tropitok-aqua font-semibold"> artistas y figuras públicas</span>. 
                Trabajamos con datos reales, análisis profesional del algoritmo y estrategias 
                personalizadas para que cada creador alcance sus metas.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 shadow-card hover:shadow-neon-fuchsia transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-tropitok-fuchsia to-purple-500 p-3 rounded-xl mr-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-arial-black text-2xl md:text-3xl">Nuestra Visión</h3>
              </div>
              <p className="font-body text-lg text-gray-700 leading-relaxed">
                Ser la <span className="text-tropitok-fuchsia font-semibold">primera agencia especializada 
                en TikTok Live Group</span> reconocida en Colombia y LATAM, transformando 
                el talento en comunidades sólidas y monetizables con un enfoque auténtico.
              </p>
            </div>

            {/* Why Choose Us */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-neon-aqua transition-all duration-300">
                <Users className="w-10 h-10 text-tropitok-aqua mb-4" />
                <h4 className="font-subtitle text-lg mb-2">Enfoque Humano</h4>
                <p className="text-gray-600 text-sm">Combinamos análisis profesional con apoyo humano integral</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-neon-fuchsia transition-all duration-300">
                <TrendingUp className="w-10 h-10 text-tropitok-fuchsia mb-4" />
                <h4 className="font-subtitle text-lg mb-2">Datos Reales</h4>
                <p className="text-gray-600 text-sm">Decisiones basadas en análisis profundo y algoritmos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;