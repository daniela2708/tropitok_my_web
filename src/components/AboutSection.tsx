const AboutSection = () => {
  return (
    <section className="bg-black py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-24 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* Columna Izquierda - 40% */}
          <div className="lg:pr-8">
            <h1 className="font-serif text-white text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight lg:leading-none mb-12 lg:mb-16 tracking-wide">
              Acerca de<br />Tropitok
            </h1>

            <div className="flex justify-start">
              <img
                src="/images_for webpage/Logo_T-03.png"
                alt="Logotipo de Tropitok"
                className="w-64 lg:w-72 xl:w-80 h-auto object-contain"
              />
            </div>
          </div>

          {/* Columna Derecha - 60% */}
          <div className="lg:pl-8">
            <h2 className="font-sans text-gray-300 text-sm lg:text-base uppercase tracking-wide mb-8 lg:mb-12">
              Nuestra Misión
            </h2>

            <div className="max-w-prose">
              <p className="font-sans text-white text-lg lg:text-xl xl:text-2xl leading-relaxed lg:leading-loose">
                Tropitok es una agencia moderna y profesional centrada en TikTok Live,
                brindando servicios especializados a creadores LATAM. Nuestra misión es
                ofrecer estrategias de gestión y crecimiento, monetización de talento,
                representación de creadores, construcción de comunidades y creatividad digital.
                Trabajamos para mejorar la presencia en línea a través del SEO y las redes
                sociales, colaborando con marcas en alianzas estratégicas y destacando en la
                educación y el éxito en la cultura digital.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;