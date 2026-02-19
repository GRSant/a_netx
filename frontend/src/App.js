import { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import { 
  Globe, 
  BarChart, 
  PenTool, 
  Printer, 
  Layout, 
  ShoppingBag,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
  Send,
  MessageCircle,
  Star
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Navigation Component
const Navigation = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#nosotros', label: 'Quiénes Somos' },
    { href: '#servicios', label: 'Qué Hacemos' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <>
      <nav 
        data-testid="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2" data-testid="logo-link">
            <span className="font-bold text-2xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              <span className="text-[#FF6600]">PXS</span>
              <span className={isScrolled ? 'text-zinc-900' : 'text-zinc-900'}> Comunicación</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link font-medium ${
                  isScrolled ? 'text-zinc-700 hover:text-[#FF6600]' : 'text-zinc-700 hover:text-[#FF6600]'
                }`}
                data-testid={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            data-testid="mobile-menu-button"
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className={isScrolled ? 'text-zinc-900' : 'text-zinc-900'} size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} data-testid="mobile-menu">
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="font-bold text-xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              <span className="text-[#FF6600]">PXS</span> Comunicación
            </span>
            <button onClick={() => setMobileMenuOpen(false)} data-testid="close-mobile-menu">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-medium text-zinc-700 hover:text-[#FF6600] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section 
      id="inicio"
      data-testid="hero-section"
      className="hero-section min-h-screen flex items-center relative"
      style={{
        backgroundImage: `url('https://customer-assets.emergentagent.com/job_marketing-agencia/artifacts/vieg3yjq_portrait-young-designer-sitting-graphic-studio-front-laptop-computer-while-working-online.jpg')`,
      }}
    >
      <div className="hero-overlay" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32">
        <div className="max-w-3xl">
          <p className="text-[#FF6600] font-semibold uppercase tracking-wider text-sm mb-4 animate-fade-in-up">Desde 1992 en Baleares</p>
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-up stagger-1 text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Ideas que hacen{' '}
            <span className="text-[#FF6600]">crecer</span>{' '}
            las empresas
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 animate-fade-in-up stagger-2 max-w-xl">
            Tu socio estratégico en comunicación, diseño y marketing. 
            Transformamos tu visión en resultados tangibles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-3">
            <a href="#contacto" className="btn-primary inline-flex items-center justify-center gap-2" data-testid="hero-cta">
              Empezar Proyecto
              <ChevronRight size={20} />
            </a>
            <a href="#servicios" className="btn-secondary inline-flex items-center justify-center gap-2" data-testid="hero-secondary-cta">
              Ver Servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const stats = [
    { number: '30+', label: 'Años de Experiencia' },
    { number: '500+', label: 'Proyectos Completados' },
    { number: '200+', label: 'Clientes Satisfechos' },
    { number: '6', label: 'Servicios Especializados' },
  ];

  return (
    <section id="nosotros" data-testid="about-section" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-subtitle mb-4">Quiénes Somos</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
              Experiencia y creatividad{' '}
              <span className="text-[#FF6600]">nos avalan</span>
            </h2>
            <p className="text-zinc-600 text-lg mb-6 leading-relaxed">
              Desde 1992, PXS Comunicación ha estado a la vanguardia del desarrollo comercial 
              en Baleares. Somos un equipo apasionado que combina experiencia y creatividad 
              para hacer crecer tu negocio.
            </p>
            <p className="text-zinc-600 text-lg mb-8 leading-relaxed">
              Nos apasiona nuestro trabajo. Desarrollamos soluciones visuales impactantes 
              para que tu negocio se destaque. Estamos comprometidos a mantener los más 
              altos estándares para que tu marca resista la prueba del tiempo.
            </p>
            <a href="#portfolio" className="btn-primary inline-flex items-center gap-2" data-testid="about-cta">
              Ver Portfolio
              <ChevronRight size={20} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-zinc-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                data-testid={`stat-${index}`}
              >
                <div className="text-4xl font-extrabold text-[#FF6600] mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  {stat.number}
                </div>
                <div className="text-zinc-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: 'Diseño y Desarrollo Web',
      description: 'Webs corporativas, e-commerce y soluciones a medida que impulsan tu presencia digital.',
    },
    {
      icon: BarChart,
      title: 'Marketing Online',
      description: 'SEO, SEM y estrategias de crecimiento digital para maximizar tu alcance.',
    },
    {
      icon: PenTool,
      title: 'Diseño Gráfico',
      description: 'Identidad corporativa, branding y creatividad visual que conecta con tu público.',
    },
    {
      icon: Printer,
      title: 'Artes Gráficas',
      description: 'Impresión de alta calidad para todos los formatos y necesidades.',
    },
    {
      icon: Layout,
      title: 'Rotulación',
      description: 'Visibilidad física para tu negocio, vehículos y espacios comerciales.',
    },
    {
      icon: ShoppingBag,
      title: 'Merchandising',
      description: 'Regalos corporativos y uniformidad laboral que refuerzan tu marca.',
    },
  ];

  return (
    <section id="servicios" data-testid="services-section" className="py-24 md:py-32 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-4">Qué Hacemos</p>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
            Nuestros <span className="text-[#FF6600]">Servicios</span>
          </h2>
          <p className="text-zinc-600 text-lg max-w-2xl mx-auto">
            Ofrecemos soluciones integrales de comunicación y marketing 
            para hacer crecer tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card bg-white border border-zinc-100 hover:border-orange-500/50 p-8 rounded-2xl h-full flex flex-col"
              data-testid={`service-card-${index}`}
            >
              <div className="service-icon w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="text-[#FF6600]" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                {service.title}
              </h3>
              <p className="text-zinc-600 flex-grow">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Portfolio Section
const PortfolioSection = () => {
  const portfolioItems = [
    {
      image: 'https://images.pexels.com/photos/139387/pexels-photo-139387.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Estudio Abogados',
      category: 'Diseño Web',
    },
    {
      image: 'https://images.pexels.com/photos/1440504/pexels-photo-1440504.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Personal Trainer',
      category: 'Branding',
    },
    {
      image: 'https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Coach Salud',
      category: 'Marketing',
    },
    {
      image: 'https://images.pexels.com/photos/6620985/pexels-photo-6620985.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Empresa Mudanzas',
      category: 'Diseño Web',
    },
    {
      image: 'https://images.pexels.com/photos/10757834/pexels-photo-10757834.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Aseo Mascotas',
      category: 'Branding',
    },
    {
      image: 'https://images.pexels.com/photos/8837598/pexels-photo-8837598.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Jardinería',
      category: 'Rotulación',
    },
  ];

  return (
    <section id="portfolio" data-testid="portfolio-section" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-4">Nuestro Portfolio</p>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
            Creamos <span className="text-[#FF6600]">impresionantes</span> proyectos
          </h2>
          <p className="text-zinc-600 text-lg max-w-2xl mx-auto">
            Descubre algunos de nuestros trabajos más destacados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="portfolio-item group cursor-pointer"
              data-testid={`portfolio-item-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="portfolio-overlay flex flex-col justify-end p-6">
                  <span className="text-orange-400 text-sm font-medium mb-1">{item.category}</span>
                  <h3 className="text-white text-xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Katherine M.',
      text: 'Pedimos un sitio web de esta agencia y lo entregaron en solo una semana. El sitio web es hermoso, receptivo y funcional. ¡Lo amamos!',
    },
    {
      name: 'Sara C.',
      text: 'Muchas gracias por el buen trabajo que habéis hecho. El equipo es muy profesional y atento a los detalles.',
    },
    {
      name: 'Sebastian T.',
      text: 'Diseño Web impecable, habéis conseguido que mi tienda funcione y atraiga más clientes. Muy recomendable.',
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section data-testid="testimonials-section" className="py-24 md:py-32 bg-zinc-900">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <p className="text-[#FF6600] font-semibold uppercase tracking-wider text-sm mb-4">
          Testimonios
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          Lo que dicen nuestros clientes
        </h2>

        <div className="testimonial-card" data-testid="testimonial-card">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-[#FF6600] fill-[#FF6600]" size={24} />
            ))}
          </div>
          <p className="text-zinc-600 text-lg md:text-xl mb-8 leading-relaxed">
            "{testimonials[currentTestimonial].text}"
          </p>
          <p className="font-bold text-zinc-900" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            — {testimonials[currentTestimonial].name} —
          </p>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentTestimonial === index ? 'bg-[#FF6600] w-8' : 'bg-zinc-600'
              }`}
              data-testid={`testimonial-dot-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" data-testid="contact-section" className="py-24 md:py-32 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="section-subtitle mb-4">Contacto</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
              ¿Tienes un proyecto{' '}
              <span className="text-[#FF6600]">en mente</span>?
            </h2>
            <p className="text-zinc-600 text-lg mb-8">
              ¡Vamos a trabajar juntos! Completa el formulario y nos pondremos 
              en contacto contigo lo antes posible.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Phone className="text-[#FF6600]" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm">Teléfono</p>
                  <a href="tel:+34600682858" className="font-semibold text-zinc-900 hover:text-[#FF6600]">
                    +34 600 682 858
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Mail className="text-[#FF6600]" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm">Email</p>
                  <a href="mailto:info@pxs.es" className="font-semibold text-zinc-900 hover:text-[#FF6600]">
                    info@pxs.es
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <MapPin className="text-[#FF6600]" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm">Ubicación</p>
                  <p className="font-semibold text-zinc-900">Baleares, España</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} data-testid="contact-form">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Tu nombre"
                    data-testid="contact-name-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="tu@email.com"
                    data-testid="contact-email-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+34 600 000 000"
                    data-testid="contact-phone-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="form-input resize-none"
                    placeholder="Cuéntanos sobre tu proyecto..."
                    data-testid="contact-message-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                  data-testid="contact-submit-button"
                >
                  {isSubmitting ? (
                    <div className="loading-spinner" />
                  ) : (
                    <>
                      Enviar Mensaje
                      <Send size={20} />
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <p className="text-green-600 text-center font-medium" data-testid="contact-success-message">
                    ¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.
                  </p>
                )}

                {submitStatus === 'error' && (
                  <p className="text-red-600 text-center font-medium" data-testid="contact-error-message">
                    Hubo un error al enviar el mensaje. Inténtalo de nuevo.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="bg-zinc-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              <span className="text-[#FF6600]">PXS</span> Comunicación
            </h3>
            <p className="text-zinc-400 mb-4">
              Desde 1992 apoyando al desarrollo del comercio y empresas de Baleares.
            </p>
            <p className="text-zinc-400">
              Ideas que hacen crecer las empresas.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Servicios
            </h4>
            <ul className="space-y-2">
              <li><a href="#servicios" className="footer-link">Diseño Web</a></li>
              <li><a href="#servicios" className="footer-link">Marketing Online</a></li>
              <li><a href="#servicios" className="footer-link">Diseño Gráfico</a></li>
              <li><a href="#servicios" className="footer-link">Artes Gráficas</a></li>
              <li><a href="#servicios" className="footer-link">Rotulación</a></li>
              <li><a href="#servicios" className="footer-link">Merchandising</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Enlaces
            </h4>
            <ul className="space-y-2">
              <li><a href="#inicio" className="footer-link">Inicio</a></li>
              <li><a href="#nosotros" className="footer-link">Quiénes Somos</a></li>
              <li><a href="#portfolio" className="footer-link">Portfolio</a></li>
              <li><a href="#contacto" className="footer-link">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#FF6600]" />
                <a href="tel:+34600682858" className="footer-link">+34 600 682 858</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#FF6600]" />
                <a href="mailto:info@pxs.es" className="footer-link">info@pxs.es</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-[#FF6600]" />
                <span className="text-zinc-400">Baleares, España</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © {currentYear} PXS Comunicación. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="footer-link text-sm">Política de Privacidad</a>
            <a href="#" className="footer-link text-sm">Aviso Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// WhatsApp Button
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/34600682858?text=Hola%20PXS%20Comunicación.%20Necesito%20más%20información"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      data-testid="whatsapp-button"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} className="text-white" />
    </a>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
