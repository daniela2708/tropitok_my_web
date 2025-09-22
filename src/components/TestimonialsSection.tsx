import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "María González",
      role: "Creadora de contenido",
      image: "/chica.png",
      quote: "Tropitok transformó mi pasión por TikTok en una carrera real. Su apoyo estratégico y humano me ayudó a monetizar mi talento de manera sostenible.",
      rating: 5,
      achievement: "Crecimiento del 400% en 6 meses"
    },
    {
      name: "Carlos Ramírez", 
      role: "Streamer profesional",
      image: "/creator-1.jpg",
      quote: "No solo me ayudaron a crecer en números, sino que me enseñaron a construir una comunidad real. Ahora tengo una marca personal sólida.",
      rating: 5,
      achievement: "Comunidad de 50K seguidores activos"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Análisis inicial",
      description: "Evaluamos tu perfil, audiencia y potencial de crecimiento con datos reales"
    },
    {
      step: "02", 
      title: "Estrategia personalizada",
      description: "Diseñamos un plan específico basado en tus objetivos y el algoritmo"
    },
    {
      step: "03",
      title: "Implementación",
      description: "Ejecutamos la estrategia con acompañamiento profesional constante"
    },
    {
      step: "04",
      title: "Optimización continua",
      description: "Ajustamos y mejoramos basados en resultados y tendencias"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-tropitok-aqua/10 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-tropitok-fuchsia/10 rounded-full animate-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-arial-black text-4xl md:text-5xl lg:text-6xl mb-6">
            Casos de <span className="gradient-text">Éxito</span>
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce las historias reales de creadores que transformaron su talento 
            en carreras sostenibles con Tropitok
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-card hover:shadow-neon-aqua transition-all duration-300 animate-fade-in border border-gray-100"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Quote Icon */}
              <div className="text-tropitok-aqua mb-6">
                <Quote className="w-10 h-10" />
              </div>

              {/* Testimonial Text */}
              <p className="font-franklin text-lg md:text-xl mb-8 text-gray-700 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Rating */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="relative">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-gradient-primary"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-neon opacity-20" />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-subtitle text-lg text-gray-900">{testimonial.name}</h4>
                    <p className="font-body text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="bg-gradient-primary text-white px-4 py-2 rounded-lg text-sm font-semibold">
                    {testimonial.achievement}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="animate-fade-in">
          <div className="text-center mb-12">
            <h3 className="font-arial-black text-3xl md:text-4xl mb-4">
              Nuestro <span className="gradient-text">Proceso</span>
            </h3>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              Un método probado que garantiza resultados sostenibles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div 
                key={index}
                className="text-center group animate-slide-in-left"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="bg-white rounded-2xl p-6 shadow-card hover:shadow-neon-fuchsia transition-all duration-300 group-hover:scale-105 border border-gray-100">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-arial-black text-xl group-hover:scale-110 transition-transform duration-300">
                    {step.step}
                  </div>
                  <h4 className="font-subtitle text-lg md:text-xl mb-3 text-gray-900">
                    {step.title}
                  </h4>
                  <p className="font-body text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;