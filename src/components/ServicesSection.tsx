import { 
  TrendingUp, 
  DollarSign, 
  Users2, 
  Heart, 
  Lightbulb, 
  BarChart3,
  Shield,
  Headphones,
  Calendar
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Gestión y Crecimiento en TikTok Live",
      description: "Acompañamos a los creadores para optimizar su rendimiento en transmisiones en vivo y aumentar su alcance.",
      details: [
        "Análisis profundo de audiencia: horarios, demografía, retención",
        "Estrategias personalizadas basadas en datos del algoritmo",
        "Optimización continua de contenido para mejorar alcance"
      ]
    },
    {
      icon: DollarSign,
      title: "Monetización de Talento",
      description: "Estrategias efectivas para generar ingresos reales a través de TikTok.",
      details: [
        "Monetización optimizada: regalos, batallas y campañas",
        "Gestión profesional de redes sociales",
        "Automatización de procesos comerciales"
      ]
    },
    {
      icon: Users2,
      title: "Representación de Creadores",
      description: "Conectamos talento latino con audiencias globales, marcas y oportunidades de colaboración.",
      details: [
        "Capacitación en comunicación y marketing",
        "Construcción de marca personal como artista",
        "Conexión con marcas y anunciantes estratégicos"
      ]
    },
    {
      icon: Heart,
      title: "Construcción de Comunidades Digitales",
      description: "Transformamos seguidores en comunidades fieles y activas.",
      details: [
        "Desarrollo de estrategias de engagement",
        "Creación de calendarios de contenido y lives",
        "Análisis de tendencias diarias por región"
      ]
    },
    {
      icon: Lightbulb,
      title: "Estrategia y Creatividad Digital",
      description: "Diseñamos contenidos innovadores alineados con las tendencias y cultura digital.",
      details: [
        "Inteligencia de tendencias en tiempo real",
        "Temas sugeridos para lives y contenido",
        "Técnicas audiovisuales profesionales"
      ]
    },
    {
      icon: Shield,
      title: "Protección y Cumplimiento",
      description: "Te protegemos de sanciones y te ayudamos en procesos de apelación.",
      details: [
        "Supervisión de Normas de la Comunidad",
        "Asesoría en apelaciones ante sanciones",
        "Análisis y corrección estratégica preventiva"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-tropitok-aqua/10 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-tropitok-fuchsia/10 rounded-full animate-float hidden lg:block" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-arial-black text-4xl md:text-5xl lg:text-6xl mb-6">
            Qué <span className="gradient-text">Hacemos</span>
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Servicios especializados para potenciar creadores y marcas en TikTok Live 
            y el ecosistema digital completo
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-card hover:shadow-neon-aqua transition-all duration-300 group animate-fade-in border border-gray-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-gradient-primary p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="font-subtitle text-xl md:text-2xl mb-4 text-gray-900">
                {service.title}
              </h3>
              
              <p className="font-body text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start text-sm text-gray-500">
                    <div className="w-2 h-2 bg-tropitok-aqua rounded-full mt-2 mr-3 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Services Banner */}
        <div className="relative rounded-3xl overflow-hidden animate-fade-in">
          <div className="absolute inset-0">
            <img 
              src="/linea.jpg" 
              alt="Workspace profesional Tropitok" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-neon opacity-30" />
          </div>
          
          <div className="relative z-10 py-16 px-8 text-center text-white">
            <h3 className="font-arial-black text-3xl md:text-4xl mb-6">
              Nuestro Acompañamiento Integral
            </h3>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-tropitok-aqua" />
                <h4 className="font-subtitle text-lg mb-2">Planificación Estratégica</h4>
                <p className="text-sm text-gray-300">Calendarios de contenido y seguimiento constante</p>
              </div>
              <div className="text-center">
                <BarChart3 className="w-12 h-12 mx-auto mb-4 text-tropitok-fuchsia" />
                <h4 className="font-subtitle text-lg mb-2">Análisis de Rendimiento</h4>
                <p className="text-sm text-gray-300">Ajustes basados en datos de performance</p>
              </div>
              <div className="text-center">
                <Headphones className="w-12 h-12 mx-auto mb-4 text-tropitok-aqua" />
                <h4 className="font-subtitle text-lg mb-2">Staff Profesional</h4>
                <p className="text-sm text-gray-300">Equipo multidisciplinario dedicado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;