import { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { 
  Globe, 
  BarChart, 
  PenTool, 
  Printer, 
  Layout, 
  ShoppingBag,
  Shirt,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Send,
  MessageCircle,
  Star
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Service Data with pages info
const servicesData = [
  {
    id: 'desarrollo-web',
    icon: Globe,
    title: 'Diseño y Desarrollo Web',
    description: 'Webs corporativas, e-commerce y soluciones a medida que impulsan tu presencia digital.',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'En PXS Comunicación desarrollamos páginas web profesionales que no solo destacan visualmente, sino que están optimizadas para convertir visitantes en clientes. Desde webs corporativas hasta tiendas online completas, creamos soluciones digitales a medida que reflejan la identidad de tu marca y cumplen tus objetivos comerciales. Utilizamos las últimas tecnologías y mejores prácticas de SEO para garantizar que tu sitio web sea rápido, seguro y fácil de encontrar.',
  },
  {
    id: 'marketing-online',
    icon: BarChart,
    title: 'Marketing Online',
    description: 'SEO, SEM y estrategias de crecimiento digital para maximizar tu alcance.',
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Impulsa tu negocio con estrategias de marketing digital efectivas. Gestionamos tus redes sociales, campañas de publicidad en Google y Facebook, email marketing y mucho más. Nuestro equipo de expertos analiza tu mercado y competencia para crear estrategias personalizadas que generen resultados medibles. Desde el posicionamiento SEO hasta las campañas de pago por clic, te ayudamos a alcanzar a tu público objetivo donde esté.',
  },
  {
    id: 'diseno-grafico',
    icon: PenTool,
    title: 'Diseño Gráfico',
    description: 'Identidad corporativa, branding y creatividad visual que conecta con tu público.',
    image: 'https://images.pexels.com/photos/6224/hands-people-woman-working.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Tu imagen corporativa es tu carta de presentación. Diseñamos logotipos, tarjetas de visita, papelería corporativa y todo el material gráfico que necesitas para transmitir profesionalidad y confianza. Nuestro equipo creativo trabaja contigo para entender la esencia de tu marca y plasmarla en diseños únicos que te diferencien de la competencia. Desde el concepto inicial hasta la entrega final, cuidamos cada detalle.',
  },
  {
    id: 'artes-graficas',
    icon: Printer,
    title: 'Artes Gráficas',
    description: 'Impresión de alta calidad para todos los formatos y necesidades.',
    image: 'https://images.pexels.com/photos/6565759/pexels-photo-6565759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Ofrecemos servicios de impresión de alta calidad para todo tipo de materiales: folletos, catálogos, trípticos, flyers, carteles, packaging y mucho más. Trabajamos con las mejores técnicas de impresión offset y digital para garantizar resultados impecables en cada proyecto. Nuestro control de calidad exhaustivo asegura que cada pieza impresa cumpla con los más altos estándares, con colores vibrantes y acabados profesionales.',
  },
  {
    id: 'rotulacion',
    icon: Layout,
    title: 'Rotulación',
    description: 'Visibilidad física para tu negocio, vehículos y espacios comerciales.',
    image: 'https://images.pexels.com/photos/1108715/pexels-photo-1108715.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Dale visibilidad a tu negocio con rotulación profesional. Fabricamos e instalamos todo tipo de rótulos: letras corpóreas, vinilos, lonas, banderolas, señalética y rotulación de vehículos. Utilizamos materiales de primera calidad y técnicas avanzadas como el fresado de letras en PVC, metacrilato o aluminio. Cada proyecto se diseña a medida para adaptarse a tu espacio y maximizar el impacto visual de tu marca.',
  },
  {
    id: 'merchandising',
    icon: ShoppingBag,
    title: 'Merchandising',
    description: 'Regalos corporativos y artículos promocionales que refuerzan tu marca.',
    image: 'https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Los artículos promocionales son una herramienta poderosa para mantener tu marca presente en la mente de tus clientes. Ofrecemos una amplia gama de productos personalizables: bolígrafos, tazas, bolsas, USB, libretas, llaveros y mucho más. Todos los artículos se personalizan con tu logo mediante técnicas de serigrafía, bordado, grabado láser o impresión digital, según el material y tus preferencias.',
  },
  {
    id: 'uniformidad',
    icon: Shirt,
    title: 'Uniformidad',
    description: 'Ropa laboral y uniformes corporativos que proyectan profesionalismo.',
    image: 'https://images.pexels.com/photos/5698851/pexels-photo-5698851.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Unifica la imagen de tu equipo con uniformes corporativos de calidad. Diseñamos y confeccionamos camisetas, polos, chaquetas, chalecos y todo tipo de ropa laboral personalizada con tu marca. La uniformidad proyecta profesionalismo, refuerza la identidad visual de tu empresa y genera confianza en tus clientes. Trabajamos con tejidos de alta calidad y técnicas de personalización duraderas como el bordado y la serigrafía.',
  },
];

// Navigation Component
const Navigation = ({ isScrolled: propIsScrolled }) => {
  const [isScrolled, setIsScrolled] = useState(propIsScrolled || false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/#inicio', label: 'Inicio' },
    { href: '/#nosotros', label: 'Quiénes Somos' },
    { href: '/#servicios', label: 'Qué Hacemos' },
    { href: '/#contacto', label: 'Contacto' },
  ];

  return (
    <>
      <nav 
        data-testid="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || propIsScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
            <img 
              src="https://customer-assets.emergentagent.com/job_marketing-agencia/artifacts/zj4qerrt_PXS-ON.svg" 
              alt="PXS Comunicación" 
              className="h-10"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link font-medium ${
                  isScrolled || propIsScrolled ? 'text-zinc-700 hover:text-[#FF6600]' : 'text-white hover:text-[#FF6600]'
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
            <Menu className={isScrolled || propIsScrolled ? 'text-zinc-900' : 'text-white'} size={28} />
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
            <img 
              src="https://customer-assets.emergentagent.com/job_marketing-agencia/artifacts/zj4qerrt_PXS-ON.svg" 
              alt="PXS Comunicación" 
              className="h-8"
            />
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
    { number: '+30', label: 'Años de Experiencia' },
    { number: '+3500', label: 'Proyectos Completados' },
    { number: '+700', label: 'Clientes Satisfechos' },
    { number: '7', label: 'Servicios Especializados' },
  ];

  return (
    <section id="nosotros" data-testid="about-section" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-subtitle mb-4">Quiénes Somos</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
              EXPERIENCIA Y CREATIVIDAD{' '}
              <span className="text-[#FF6600]">NOS AVALAN</span>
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
            <a href="#servicios" className="btn-primary inline-flex items-center gap-2" data-testid="about-cta">
              Ver Servicios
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
  return (
    <section id="servicios" data-testid="services-section" className="py-24 md:py-32 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-4">Qué Hacemos</p>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
            NUESTROS <span className="text-[#FF6600]">SERVICIOS</span>
          </h2>
          <p className="text-zinc-600 text-lg max-w-2xl mx-auto">
            Ofrecemos soluciones integrales de comunicación y marketing 
            para hacer crecer tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <Link
              to={`/servicio/${service.id}`}
              key={index}
              className="service-card bg-white border border-zinc-100 hover:border-orange-500/50 p-6 rounded-2xl h-full flex flex-col cursor-pointer"
              data-testid={`service-card-${index}`}
            >
              <div className="service-icon w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5">
                <service.icon className="text-[#FF6600]" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                {service.title}
              </h3>
              <p className="text-zinc-600 text-sm flex-grow mb-4">{service.description}</p>
              <span className="text-[#FF6600] font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Ver más <ChevronRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// Service Detail Page
const ServicePage = () => {
  const navigate = useNavigate();
  const path = window.location.pathname;
  const serviceId = path.split('/').pop();
  const service = servicesData.find(s => s.id === serviceId);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Servicio no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={true} />
      
      {/* Hero del servicio */}
      <div className="pt-24 pb-16 bg-zinc-900 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('${service.image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16">
          <button 
            onClick={() => navigate('/#servicios')}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors"
          >
            <ChevronLeft size={20} />
            Volver a servicios
          </button>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-[#FF6600] rounded-2xl flex items-center justify-center">
              <service.icon className="text-white" size={32} />
            </div>
          </div>
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {service.title.toUpperCase()}
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            {service.description}
          </p>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={service.image} 
              alt={service.title}
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              ¿QUÉ OFRECEMOS?
            </h2>
            <p className="text-zinc-600 text-lg leading-relaxed mb-8">
              {service.fullDescription}
            </p>
            <a 
              href="/#contacto" 
              className="btn-primary inline-flex items-center gap-2"
            >
              Solicitar Presupuesto
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Otros servicios */}
      <div className="bg-zinc-50 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h3 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            OTROS SERVICIOS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {servicesData.filter(s => s.id !== serviceId).map((s) => (
              <Link
                key={s.id}
                to={`/servicio/${s.id}`}
                className="bg-white p-4 rounded-xl text-center hover:shadow-lg transition-shadow group"
              >
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-[#FF6600] transition-colors">
                  <s.icon className="text-[#FF6600] group-hover:text-white transition-colors" size={24} />
                </div>
                <p className="text-sm font-medium text-zinc-700">{s.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

// Legal Page Component
const LegalPage = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={true} />
      
      <div className="pt-24 pb-16 bg-zinc-900">
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-16">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors"
          >
            <ChevronLeft size={20} />
            Volver al inicio
          </Link>
          <h1 
            className="text-4xl sm:text-5xl font-bold text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {title}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16">
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

// Aviso Legal Page
const AvisoLegalPage = () => {
  return (
    <LegalPage title="AVISO LEGAL">
      <h2 className="text-xl font-bold mt-8 mb-4">1. Datos de Identificación</h2>
      <p className="text-zinc-600 mb-4">
        En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), a continuación se exponen los datos identificativos de la entidad:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 mb-4">
        <li>Nombre de la empresa: PXS Comunicación</li>
        <li>NIF/CIF: [Tu NIF/CIF]</li>
        <li>Dirección: Baleares, España</li>
        <li>Teléfono: +34 600 682 858</li>
        <li>Correo electrónico: info@pxs.es</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">2. Acceso al Sitio Web</h2>
      <p className="text-zinc-600 mb-4">
        El acceso y/o uso de este sitio web atribuye la condición de USUARIO, que acepta, desde dicho acceso y/o uso, los presentes términos de uso. El acceso y/o uso de ciertos contenidos y servicios puede estar sujeto a condiciones particulares que, según el caso, sustituyen, completan y/o modifican este aviso legal.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Uso del Sitio Web</h2>
      <p className="text-zinc-600 mb-4">
        El USUARIO se compromete a utilizar el sitio web y sus servicios y contenidos de forma conforme a la ley, la moral, el orden público y los presentes términos de uso. Asimismo, se compromete a hacer un uso adecuado de los servicios y/o contenidos del sitio web y a no emplearlos para realizar actividades ilícitas o constitutivas de delito, que atenten contra los derechos de terceros y/o que infrinjan la regulación sobre propiedad intelectual e industrial, o cualesquiera otras normas del ordenamiento jurídico aplicable.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">4. Responsabilidad</h2>
      <p className="text-zinc-600 mb-4">
        El titular del sitio web no se hace responsable de los daños y perjuicios de cualquier naturaleza que pudieran derivarse de:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 mb-4">
        <li>La falta de disponibilidad, mantenimiento y efectivo funcionamiento del sitio web y/o de sus servicios o contenidos.</li>
        <li>La existencia de virus, programas maliciosos o lesivos en los contenidos.</li>
        <li>El uso ilícito, negligente, fraudulento o contrario a este aviso legal.</li>
        <li>La falta de licitud, calidad, fiabilidad, utilidad y disponibilidad de los servicios prestados por terceros y puestos a disposición de los usuarios en el sitio web.</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">5. Propiedad Intelectual e Industrial</h2>
      <p className="text-zinc-600 mb-4">
        Todos los derechos de propiedad intelectual e industrial sobre los contenidos de este sitio web están reservados y, por tanto, queda prohibida su reproducción, distribución, comunicación pública y transformación, salvo autorización expresa del titular.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">6. Política de Privacidad</h2>
      <p className="text-zinc-600 mb-4">
        La recogida y tratamiento de datos personales se realizará de conformidad con nuestra <Link to="/politica-privacidad" className="text-[#FF6600] hover:underline">Política de Privacidad</Link>.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">7. Ley Aplicable y Jurisdicción</h2>
      <p className="text-zinc-600 mb-4">
        Las presentes condiciones se rigen por la legislación española. Para cualquier controversia que pudiera surgir, las partes se someten a los Juzgados y Tribunales de Palma de Mallorca.
      </p>
    </LegalPage>
  );
};

// Política de Privacidad Page
const PoliticaPrivacidadPage = () => {
  return (
    <LegalPage title="POLÍTICA DE PRIVACIDAD">
      <h2 className="text-xl font-bold mt-8 mb-4">1. Introducción</h2>
      <p className="text-zinc-600 mb-4">
        Esta Política de Privacidad tiene como objetivo informarte sobre cómo PXS Comunicación recopila, utiliza y protege tus datos personales cuando visitas nuestro sitio web. Queremos que te sientas seguro y protegido al proporcionarnos tus datos personales, y nos comprometemos a utilizarlos de manera responsable y conforme a la normativa vigente en materia de protección de datos.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">2. Datos Personales que Recopilamos</h2>
      <p className="text-zinc-600 mb-4">
        Cuando visitas nuestro sitio web, es posible que recopilemos los siguientes datos personales:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 mb-4">
        <li>Información de contacto, como nombre, dirección de correo electrónico y número de teléfono.</li>
        <li>Información demográfica, como tu edad, género, ubicación y preferencias.</li>
        <li>Datos de inicio de sesión, como nombre de usuario y contraseña.</li>
        <li>Información sobre tu dispositivo y navegación, como la dirección IP, tipo de navegador, sistema operativo y páginas visitadas.</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Uso de tus Datos Personales</h2>
      <p className="text-zinc-600 mb-4">
        Utilizamos tus datos personales para los siguientes fines:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 mb-4">
        <li>Para proporcionarte los servicios y contenidos solicitados.</li>
        <li>Para mejorar y personalizar tu experiencia en nuestro sitio web.</li>
        <li>Para enviarte información relevante sobre nuestros productos, servicios y promociones, siempre que hayas dado tu consentimiento.</li>
        <li>Para responder a tus preguntas y proporcionarte asistencia al cliente.</li>
        <li>Para cumplir con las obligaciones legales y regulaciones aplicables.</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">4. Compartir tus Datos Personales</h2>
      <p className="text-zinc-600 mb-4">
        Podemos compartir tus datos personales con terceros en las siguientes circunstancias:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 mb-4">
        <li>Con proveedores de servicios que nos ayudan a operar y mantener nuestro sitio web.</li>
        <li>Con autoridades competentes cuando sea necesario para cumplir con la ley o proteger nuestros derechos, privacidad, seguridad u otros intereses legítimos.</li>
        <li>Con tu consentimiento expreso.</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">5. Seguridad de tus Datos Personales</h2>
      <p className="text-zinc-600 mb-4">
        Tomamos medidas de seguridad razonables para proteger tus datos personales contra el acceso no autorizado, la divulgación, la alteración o la destrucción. Sin embargo, ten en cuenta que ninguna transmisión por internet o sistema de almacenamiento de datos es completamente seguro.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">6. Tus Derechos de Privacidad</h2>
      <p className="text-zinc-600 mb-4">
        Tienes ciertos derechos en relación con tus datos personales, que incluyen el derecho de acceder, corregir, eliminar, limitar el procesamiento y oponerte al procesamiento. Si deseas ejercer alguno de estos derechos, ponte en contacto con nosotros a través de info@pxs.es
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">7. Contacto</h2>
      <p className="text-zinc-600 mb-4">
        Si tienes alguna pregunta o comentario sobre nuestra Política de Privacidad, no dudes en ponerte en contacto con nosotros a través de info@pxs.es.
      </p>
    </LegalPage>
  );
};

// Política de Cookies Page
const PoliticaCookiesPage = () => {
  return (
    <LegalPage title="POLÍTICA DE COOKIES">
      <h2 className="text-xl font-bold mt-8 mb-4">1. Introducción</h2>
      <p className="text-zinc-600 mb-4">
        Esta Política de Cookies tiene como objetivo informarte sobre el uso de cookies y tecnologías similares en el sitio web de PXS Comunicación. Al utilizar nuestro sitio web, aceptas el uso de cookies de acuerdo con esta política.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">2. ¿Qué son las Cookies?</h2>
      <p className="text-zinc-600 mb-4">
        Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Estos archivos contienen información que se utiliza para mejorar la experiencia de navegación, como recordar tus preferencias y realizar un seguimiento de tu actividad en el sitio.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Tipos de Cookies que Utilizamos</h2>
      <p className="text-zinc-600 mb-4">
        Utilizamos los siguientes tipos de cookies en nuestro sitio web:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 mb-4">
        <li><strong>Cookies esenciales:</strong> Estas cookies son necesarias para el funcionamiento básico del sitio web y te permiten navegar por él y utilizar sus funciones. No se pueden desactivar.</li>
        <li><strong>Cookies de rendimiento:</strong> Estas cookies recopilan información anónima sobre cómo los usuarios utilizan nuestro sitio web, como las páginas que visitan con más frecuencia y cualquier error que puedan experimentar. Utilizamos esta información para mejorar la funcionalidad y el rendimiento del sitio.</li>
        <li><strong>Cookies de funcionalidad:</strong> Estas cookies permiten que el sitio web recuerde tus preferencias (como el idioma o la región) y te ofrecen una experiencia más personalizada.</li>
        <li><strong>Cookies de seguimiento y publicidad:</strong> Estas cookies se utilizan para rastrear tus actividades de navegación en nuestro sitio web y en otros sitios web para proporcionarte publicidad personalizada. No compartimos información personal identificable con terceros anunciantes.</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">4. Control de Cookies</h2>
      <p className="text-zinc-600 mb-4">
        Puedes gestionar tus preferencias de cookies y configurar tu navegador para que acepte, rechace o elimine cookies según tus preferencias. Ten en cuenta que desactivar ciertas cookies puede afectar la funcionalidad de nuestro sitio web.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">5. Cambios en esta Política de Cookies</h2>
      <p className="text-zinc-600 mb-4">
        Nos reservamos el derecho de actualizar y modificar esta Política de Cookies en cualquier momento. Cualquier cambio significativo será notificado a través de nuestro sitio web. Te recomendamos que revises periódicamente esta política para estar informado sobre cómo utilizamos las cookies.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">6. Contacto</h2>
      <p className="text-zinc-600 mb-4">
        Si tienes alguna pregunta o comentario sobre nuestra Política de Cookies, no dudes en ponerte en contacto con nosotros a través de info@pxs.es
      </p>
    </LegalPage>
  );
};

// Términos y Condiciones Page
const TerminosCondicionesPage = () => {
  return (
    <LegalPage title="TÉRMINOS Y CONDICIONES">
      <h2 className="text-xl font-bold mt-8 mb-4">1. Introducción</h2>
      <p className="text-zinc-600 mb-4">
        Estos Términos y Condiciones regulan el uso del sitio web de PXS Comunicación. Al acceder y utilizar este sitio web, aceptas cumplir con estos términos.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">2. Servicios</h2>
      <p className="text-zinc-600 mb-4">
        PXS Comunicación ofrece servicios de diseño web, marketing online, diseño gráfico, artes gráficas, rotulación, merchandising y uniformidad. Los detalles específicos de cada servicio se acordarán individualmente con cada cliente.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Propiedad Intelectual</h2>
      <p className="text-zinc-600 mb-4">
        Todo el contenido de este sitio web, incluyendo textos, imágenes, logotipos y diseños, son propiedad de PXS Comunicación o de sus respectivos propietarios y están protegidos por las leyes de propiedad intelectual.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">4. Limitación de Responsabilidad</h2>
      <p className="text-zinc-600 mb-4">
        PXS Comunicación no será responsable de ningún daño directo, indirecto, incidental o consecuente que resulte del uso o la imposibilidad de usar este sitio web o los servicios ofrecidos.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">5. Modificaciones</h2>
      <p className="text-zinc-600 mb-4">
        Nos reservamos el derecho de modificar estos Términos y Condiciones en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en el sitio web.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">6. Ley Aplicable</h2>
      <p className="text-zinc-600 mb-4">
        Estos Términos y Condiciones se rigen por las leyes de España. Cualquier disputa será sometida a los tribunales de Palma de Mallorca.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">7. Contacto</h2>
      <p className="text-zinc-600 mb-4">
        Para cualquier consulta sobre estos Términos y Condiciones, puedes contactarnos en info@pxs.es o llamando al +34 600 682 858.
      </p>
    </LegalPage>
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
          LO QUE DICEN NUESTROS CLIENTES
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
              ¿TIENES UN PROYECTO{' '}
              <span className="text-[#FF6600]">EN MENTE</span>?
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
            <img 
              src="https://customer-assets.emergentagent.com/job_marketing-agencia/artifacts/a82ga1fi_PXS%20EN%20BLANCO.svg" 
              alt="PXS Comunicación" 
              className="h-10 mb-4"
            />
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
              <li><Link to="/servicio/desarrollo-web" className="footer-link">Diseño Web</Link></li>
              <li><Link to="/servicio/marketing-online" className="footer-link">Marketing Online</Link></li>
              <li><Link to="/servicio/diseno-grafico" className="footer-link">Diseño Gráfico</Link></li>
              <li><Link to="/servicio/artes-graficas" className="footer-link">Artes Gráficas</Link></li>
              <li><Link to="/servicio/rotulacion" className="footer-link">Rotulación</Link></li>
              <li><Link to="/servicio/merchandising" className="footer-link">Merchandising</Link></li>
              <li><Link to="/servicio/uniformidad" className="footer-link">Uniformidad</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Compañía
            </h4>
            <ul className="space-y-2">
              <li><Link to="/aviso-legal" className="footer-link">Aviso Legal</Link></li>
              <li><Link to="/terminos-condiciones" className="footer-link">Términos y Condiciones</Link></li>
              <li><Link to="/politica-privacidad" className="footer-link">Política de Privacidad</Link></li>
              <li><Link to="/politica-cookies" className="footer-link">Política de Cookies</Link></li>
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

// Home Page
const HomePage = () => {
  return (
    <>
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servicio/:id" element={<ServicePage />} />
          <Route path="/aviso-legal" element={<AvisoLegalPage />} />
          <Route path="/politica-privacidad" element={<PoliticaPrivacidadPage />} />
          <Route path="/politica-cookies" element={<PoliticaCookiesPage />} />
          <Route path="/terminos-condiciones" element={<TerminosCondicionesPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
