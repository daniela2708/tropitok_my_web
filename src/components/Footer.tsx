import { Heart, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  const footerSections = {
    company: {
      title: "Tropitok",
      links: [
        { name: "Inicio", href: "#hero" },
        { name: "Servicios", href: "#services" },
        { name: "Casos de Éxito", href: "#testimonials" },
        { name: "Contacto", href: "#contact" }
      ]
    },
    services: {
      title: "Servicios",
      links: [
        { name: "TikTok Live Growth", href: "#services" },
        { name: "Monetización", href: "#services" },
        { name: "Representación", href: "#services" },
        { name: "Comunidades Digitales", href: "#services" }
      ]
    },
    legal: {
      title: "Legal",
      links: [
        { name: "Política de Privacidad", href: "/privacy" },
        { name: "Términos de Servicio", href: "/terms" },
        { name: "Cookies", href: "/cookies" },
        { name: "FAQ", href: "/faq" }
      ]
    }
  };

  const socialLinks = [
    { name: "TikTok", href: "#", icon: "M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" },
    { name: "Instagram", href: "#", icon: "M7.5 7.5h.01M12 17.5A5.5 5.5 0 1 1 17.5 12 5.5 5.5 0 0 1 12 17.5Z" },
    { name: "YouTube", href: "#", icon: "M2.5 12A9.5 9.5 0 1 1 12 21.5 9.5 9.5 0 0 1 2.5 12Z" }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-tropitok-aqua/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-tropitok-fuchsia/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="font-arial-black text-3xl mb-4">
                <span className="gradient-text">Tropitok</span>
              </h3>
              <p className="font-body text-gray-300 leading-relaxed mb-6">
                La primera agencia especializada en TikTok Live Group en Colombia. 
                Transformamos talento en crecimiento sostenible.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-400">
                <MapPin className="w-4 h-4 mr-3 text-tropitok-aqua" />
                Colombia, LATAM
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Mail className="w-4 h-4 mr-3 text-tropitok-fuchsia" />
                hola@tropitok.com
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Phone className="w-4 h-4 mr-3 text-tropitok-aqua" />
                +57 (xxx) xxx-xxxx
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-subtitle text-lg mb-4 text-white">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="font-body text-gray-400 hover:text-tropitok-aqua transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h4 className="font-subtitle text-lg mb-4 text-white">Síguenos</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gradient-primary transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <svg className="w-5 h-5 text-gray-300 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="text-center md:text-right">
              <h4 className="font-subtitle text-lg mb-2 text-white">Newsletter</h4>
              <p className="font-body text-sm text-gray-400 mb-4">
                Recibe tendencias y tips exclusivos
              </p>
              <div className="flex max-w-sm">
                <input 
                  type="email" 
                  placeholder="tu@email.com"
                  className="bg-white/10 border border-white/20 rounded-l-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-tropitok-aqua transition-colors"
                />
                <button className="bg-gradient-primary text-white px-6 py-2 rounded-r-lg hover:scale-105 transition-transform duration-300 text-sm font-semibold">
                  Suscribir
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <div className="mb-4 md:mb-0">
            <p>© 2024 Tropitok. Todos los derechos reservados.</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <span>Hecho con</span>
            <Heart className="w-4 h-4 text-tropitok-fuchsia" />
            <span>para la comunidad latina</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;