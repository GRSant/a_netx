import { useState, useEffect, useRef } from "react";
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
  Star,
  Image,
  Plus,
  Lock,
  Trash2,
  BookOpen,
  ExternalLink,
  Settings
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const ADMIN_CODE = "2852";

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
  {
    id: 'catalogos',
    icon: BookOpen,
    title: 'Catálogos',
    description: 'Accede a nuestros catálogos de productos textiles, banderas y merchandising.',
    image: 'https://images.pexels.com/photos/6956352/pexels-photo-6956352.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fullDescription: 'Explora nuestros catálogos digitales con toda nuestra oferta de productos. Disponemos de catálogos especializados en textil, banderas y expositores, y artículos de merchandising promocional. Cada catálogo te permite ver todas las opciones disponibles con precios, colores y especificaciones técnicas.',
    isCatalog: true,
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
              src="https://customer-assets.emergentagent.com/job_bf4ebf2d-e70c-4269-8975-8daa1f36cb23/artifacts/wkgiq1wb_logo%20222%20PXS.png" 
              alt="PXS Comunicación" 
              className="h-10"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link font-medium ${
                  isScrolled || propIsScrolled ? 'text-zinc-700 hover:text-[#FF6600]' : 'text-white hover:text-[#FF6600]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className={isScrolled || propIsScrolled ? 'text-zinc-900' : 'text-white'} size={28} />
          </button>
        </div>
      </nav>

      <div 
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <img 
              src="https://customer-assets.emergentagent.com/job_bf4ebf2d-e70c-4269-8975-8daa1f36cb23/artifacts/wkgiq1wb_logo%20222%20PXS.png" 
              alt="PXS Comunicación" 
              className="h-8"
            />
            <button onClick={() => setMobileMenuOpen(false)}>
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

// Image Carousel Component - Manual navigation with arrows
const ImageCarousel = ({ images, onImageClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goPrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (images.length === 0) return null;

  return (
    <div className="relative w-full aspect-square overflow-hidden group">
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`Imagen ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover cursor-pointer transition-opacity duration-300 ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => onImageClick(img)}
        />
      ))}
      {images.length > 1 && (
        <>
          <button
            onClick={goPrev}
            className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={goNext}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={14} />
          </button>
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  idx === currentIndex ? 'bg-[#FF6600]' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Enlarged Image Modal
const EnlargedImageModal = ({ image, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <img
        src={image}
        alt="Imagen ampliada"
        className="max-w-[80vw] max-h-[80vh] object-contain rounded-xl shadow-2xl animate-fade-in"
        style={{ transform: 'scale(1)' }}
      />
    </div>
  );
};

// Portfolio Work Card
const PortfolioWorkCard = ({ work, isAdmin, onDelete, onEdit }) => {
  const [enlargedImage, setEnlargedImage] = useState(null);

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      <ImageCarousel 
        images={work.images} 
        onImageClick={(img) => setEnlargedImage(img)}
      />
      <div className="p-3">
        <h3 className="text-sm font-bold mb-1 truncate" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          {work.title}
        </h3>
        <p className="text-zinc-600 text-xs line-clamp-2">{work.description}</p>
        {isAdmin && (
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => onEdit(work)}
              className="text-[#FF6600] hover:text-orange-700 flex items-center gap-1 text-xs"
            >
              <PenTool size={12} />
              Editar
            </button>
            <button
              onClick={() => onDelete(work.id)}
              className="text-red-500 hover:text-red-700 flex items-center gap-1 text-xs"
            >
              <Trash2 size={12} />
              Eliminar
            </button>
          </div>
        )}
      </div>

      {enlargedImage && (
        <EnlargedImageModal 
          image={enlargedImage} 
          onClose={() => setEnlargedImage(null)}
        />
      )}
    </div>
  );
};

// Admin Code Modal
const AdminCodeModal = ({ onSuccess, onClose }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code === ADMIN_CODE) {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex items-center justify-center w-16 h-16 bg-orange-50 rounded-full mx-auto mb-6">
          <Lock className="text-[#FF6600]" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-center mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          ACCESO ADMINISTRADOR
        </h3>
        <p className="text-zinc-600 text-center mb-6">
          Introduce el código para gestionar el portfolio
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`form-input text-center text-2xl tracking-widest mb-4 ${error ? 'border-red-500' : ''}`}
            placeholder="••••"
            maxLength={4}
            autoFocus
          />
          {error && (
            <p className="text-red-500 text-center text-sm mb-4">Código incorrecto</p>
          )}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Acceder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Add Portfolio Work Modal
const AddWorkModal = ({ serviceId, onSuccess, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 4) {
      alert('Máximo 4 imágenes permitidas');
      return;
    }

    for (let i = 0; i < files.length && images.length + i < 4; i++) {
      const file = files[i];
      setUploadingIndex(images.length + i);
      
      try {
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await axios.post(`${API}/upload-image`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        setImages(prev => [...prev, response.data.url]);
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Error al subir la imagen');
      }
    }
    setUploadingIndex(null);
    e.target.value = '';
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert('Añade al menos una imagen');
      return;
    }
    setIsSubmitting(true);

    try {
      await axios.post(`${API}/portfolio-works`, {
        service_id: serviceId,
        title,
        description,
        images
      });
      onSuccess();
    } catch (error) {
      console.error('Error creating work:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            AÑADIR TRABAJO
          </h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Título del trabajo
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
                placeholder="Ej: Diseño web para Restaurante El Sol"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Descripción
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input resize-none"
                rows={3}
                placeholder="Describe brevemente el trabajo realizado..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Imágenes (máx. 4, formato cuadrado recomendado)
              </label>
              
              {/* Image previews */}
              <div className="grid grid-cols-4 gap-3 mb-3">
                {images.map((img, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-zinc-100">
                    <img src={img} alt={`Imagen ${index + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {uploadingIndex !== null && (
                  <div className="aspect-square rounded-lg bg-zinc-100 flex items-center justify-center">
                    <div className="loading-spinner" />
                  </div>
                )}
                {images.length < 4 && uploadingIndex === null && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-lg border-2 border-dashed border-zinc-300 flex flex-col items-center justify-center gap-1 hover:border-[#FF6600] hover:bg-orange-50 transition-colors"
                  >
                    <Plus size={24} className="text-zinc-400" />
                    <span className="text-xs text-zinc-500">Añadir</span>
                  </button>
                )}
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <p className="text-xs text-zinc-500">
                Selecciona imágenes desde tu dispositivo (máx. 5MB cada una)
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting || images.length === 0}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="loading-spinner" />
                ) : (
                  <>
                    <Plus size={20} />
                    Añadir Trabajo
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Edit Portfolio Work Modal
const EditWorkModal = ({ work, onSuccess, onClose }) => {
  const [title, setTitle] = useState(work.title);
  const [description, setDescription] = useState(work.description);
  const [images, setImages] = useState(work.images || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 4) {
      alert('Máximo 4 imágenes permitidas');
      return;
    }

    for (let i = 0; i < files.length && images.length + i < 4; i++) {
      const file = files[i];
      setUploadingIndex(images.length + i);
      
      try {
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await axios.post(`${API}/upload-image`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        setImages(prev => [...prev, response.data.url]);
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Error al subir la imagen');
      }
    }
    setUploadingIndex(null);
    e.target.value = '';
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert('Añade al menos una imagen');
      return;
    }
    setIsSubmitting(true);

    try {
      await axios.put(`${API}/portfolio-works/${work.id}`, {
        title,
        description,
        images
      });
      onSuccess();
    } catch (error) {
      console.error('Error updating work:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            EDITAR TRABAJO
          </h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Título del trabajo
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Descripción
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input resize-none"
                rows={3}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Imágenes (máx. 4)
              </label>
              
              <div className="grid grid-cols-4 gap-3 mb-3">
                {images.map((img, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-zinc-100">
                    <img src={img} alt={`Imagen ${index + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {uploadingIndex !== null && (
                  <div className="aspect-square rounded-lg bg-zinc-100 flex items-center justify-center">
                    <div className="loading-spinner" />
                  </div>
                )}
                {images.length < 4 && uploadingIndex === null && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-lg border-2 border-dashed border-zinc-300 flex flex-col items-center justify-center gap-1 hover:border-[#FF6600] hover:bg-orange-50 transition-colors"
                  >
                    <Plus size={24} className="text-zinc-400" />
                    <span className="text-xs text-zinc-500">Añadir</span>
                  </button>
                )}
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting || images.length === 0}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="loading-spinner" />
                ) : (
                  <>
                    <PenTool size={20} />
                    Guardar Cambios
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Service Portfolio Section
const ServicePortfolio = ({ serviceId }) => {
  const [works, setWorks] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingWork, setEditingWork] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWorks = async () => {
    try {
      const response = await axios.get(`${API}/portfolio-works/${serviceId}`);
      setWorks(response.data);
    } catch (error) {
      console.error('Error fetching works:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorks();
  }, [serviceId]);

  const handleAdminAccess = () => {
    setIsAdmin(true);
    setShowCodeModal(false);
  };

  const handleAddSuccess = () => {
    setShowAddModal(false);
    fetchWorks();
  };

  const handleEditSuccess = () => {
    setShowEditModal(false);
    setEditingWork(null);
    fetchWorks();
  };

  const handleEdit = (work) => {
    setEditingWork(work);
    setShowEditModal(true);
  };

  const handleDelete = async (workId) => {
    if (window.confirm('¿Estás seguro de eliminar este trabajo?')) {
      try {
        await axios.delete(`${API}/portfolio-works/${workId}`);
        fetchWorks();
      } catch (error) {
        console.error('Error deleting work:', error);
      }
    }
  };

  return (
    <div className="bg-zinc-50 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            TRABAJOS REALIZADOS
          </h3>
          <button
            onClick={() => isAdmin ? setShowAddModal(true) : setShowCodeModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            {isAdmin ? <Plus size={20} /> : <Lock size={20} />}
            {isAdmin ? 'Añadir Trabajo' : 'Gestionar Portfolio'}
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="loading-spinner" />
          </div>
        ) : works.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl">
            <Image size={48} className="mx-auto text-zinc-300 mb-4" />
            <p className="text-zinc-500">Aún no hay trabajos en este portfolio</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {works.map((work) => (
              <PortfolioWorkCard 
                key={work.id} 
                work={work} 
                isAdmin={isAdmin}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </div>

      {showCodeModal && (
        <AdminCodeModal 
          onSuccess={handleAdminAccess}
          onClose={() => setShowCodeModal(false)}
        />
      )}

      {showAddModal && (
        <AddWorkModal
          serviceId={serviceId}
          onSuccess={handleAddSuccess}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {showEditModal && editingWork && (
        <EditWorkModal
          work={editingWork}
          onSuccess={handleEditSuccess}
          onClose={() => {
            setShowEditModal(false);
            setEditingWork(null);
          }}
        />
      )}
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section 
      id="inicio"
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
            <a href="#contacto" className="btn-primary inline-flex items-center justify-center gap-2">
              Empezar Proyecto
              <ChevronRight size={20} />
            </a>
            <a href="#servicios" className="btn-secondary inline-flex items-center justify-center gap-2">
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
    <section id="nosotros" className="py-24 md:py-32 bg-white">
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
            <a href="#servicios" className="btn-primary inline-flex items-center gap-2">
              Ver Servicios
              <ChevronRight size={20} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-zinc-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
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
    <section id="servicios" className="py-24 md:py-32 bg-zinc-50">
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
              to={service.isCatalog ? '/catalogos' : `/servicio/${service.id}`}
              key={index}
              className="service-card bg-white border border-zinc-100 hover:border-orange-500/50 p-6 rounded-2xl h-full flex flex-col cursor-pointer"
              data-testid={`service-${service.id}`}
            >
              <div className="service-icon w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5">
                <service.icon className="text-[#FF6600]" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                {service.title}
              </h3>
              <p className="text-zinc-600 text-sm flex-grow mb-4">{service.description}</p>
              <span className="text-[#FF6600] font-semibold text-sm inline-flex items-center gap-1">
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

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Servicio no encontrado</p>
      </div>
    );
  }

  const scrollToContact = () => {
    window.location.href = '/#contacto';
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={true} />
      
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
            onClick={() => navigate('/')}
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
            <button 
              onClick={scrollToContact}
              className="btn-primary inline-flex items-center gap-2"
            >
              Solicitar Presupuesto
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <ServicePortfolio serviceId={serviceId} />

      {/* Otros servicios */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h3 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            OTROS SERVICIOS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {servicesData.filter(s => s.id !== serviceId).map((s) => (
              <Link
                key={s.id}
                to={`/servicio/${s.id}`}
                className="bg-zinc-50 p-4 rounded-xl text-center hover:shadow-lg transition-shadow group"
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

// Catalogs Page Component
const CatalogsPage = () => {
  const navigate = useNavigate();
  const [catalogs, setCatalogs] = useState({});
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editUrl, setEditUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const categories = [
    { id: 'TEXTIL', name: 'Textil', description: 'Catálogo de productos textiles: camisetas, polos, chaquetas y más.', icon: Shirt },
    { id: 'FLAG_BANNERS', name: 'Flag / Banners', description: 'Banderas, roll-ups, expositores y sistemas de señalización.', icon: Layout },
    { id: 'MERCHANDISING', name: 'Merchandising', description: 'Artículos promocionales y regalos de empresa personalizados.', icon: ShoppingBag },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCatalogs();
  }, []);

  const fetchCatalogs = async () => {
    try {
      const response = await axios.get(`${API}/catalogs`);
      const catalogsMap = {};
      response.data.forEach(cat => {
        catalogsMap[cat.category] = cat.url;
      });
      setCatalogs(catalogsMap);
    } catch (error) {
      console.error('Error fetching catalogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminAccess = () => {
    setIsAdmin(true);
    setShowCodeModal(false);
  };

  const openEditModal = (categoryId) => {
    setEditingCategory(categoryId);
    setEditUrl(catalogs[categoryId] || '');
  };

  const handleSave = async () => {
    if (!editingCategory || !editUrl.trim()) return;
    
    setSaving(true);
    try {
      await axios.put(`${API}/catalogs/${editingCategory}`, { url: editUrl });
      setCatalogs(prev => ({ ...prev, [editingCategory]: editUrl }));
      setEditingCategory(null);
      setEditUrl('');
    } catch (error) {
      console.error('Error saving catalog:', error);
      alert('Error al guardar el catálogo');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={true} />
      
      {/* Hero */}
      <div className="pt-24 pb-16 bg-zinc-900 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/6956352/pexels-photo-6956352.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16">
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors"
          >
            <ChevronLeft size={20} />
            Volver a inicio
          </button>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-[#FF6600] rounded-2xl flex items-center justify-center">
              <BookOpen className="text-white" size={32} />
            </div>
          </div>
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            CATÁLOGOS
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Explora nuestros catálogos de productos y encuentra todo lo que necesitas para tu empresa.
          </p>
        </div>
      </div>

      {/* Admin Button */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
        <div className="flex justify-end">
          <button
            onClick={() => isAdmin ? null : setShowCodeModal(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              isAdmin 
                ? 'bg-green-100 text-green-700 cursor-default' 
                : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
            }`}
          >
            {isAdmin ? <Settings size={18} /> : <Lock size={18} />}
            {isAdmin ? 'Modo Administrador Activo' : 'Gestionar Catálogos'}
          </button>
        </div>
      </div>

      {/* Catalogs Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="loading-spinner" />
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category) => {
              const hasUrl = !!catalogs[category.id];
              const IconComponent = category.icon;
              
              return (
                <div 
                  key={category.id}
                  className="bg-white border border-zinc-200 rounded-2xl p-8 hover:shadow-xl transition-shadow"
                  data-testid={`catalog-${category.id.toLowerCase()}`}
                >
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
                    <IconComponent className="text-[#FF6600]" size={32} />
                  </div>
                  <h2 
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {category.name.toUpperCase()}
                  </h2>
                  <p className="text-zinc-600 mb-6">{category.description}</p>
                  
                  {hasUrl ? (
                    <a
                      href={catalogs[category.id]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2"
                      data-testid={`view-catalog-${category.id.toLowerCase()}`}
                    >
                      <ExternalLink size={18} />
                      Ver Catálogo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-zinc-400 bg-zinc-100 px-4 py-2 rounded-lg">
                      <BookOpen size={18} />
                      Próximamente
                    </span>
                  )}

                  {isAdmin && (
                    <button
                      onClick={() => openEditModal(category.id)}
                      className="mt-4 w-full flex items-center justify-center gap-2 text-[#FF6600] border border-[#FF6600] px-4 py-2 rounded-lg hover:bg-orange-50 transition-colors"
                      data-testid={`edit-catalog-${category.id.toLowerCase()}`}
                    >
                      <PenTool size={16} />
                      {hasUrl ? 'Editar Enlace' : 'Añadir Enlace'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Other Services */}
      <div className="bg-zinc-50 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h3 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            OTROS SERVICIOS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
            {servicesData.filter(s => s.id !== 'catalogos').map((s) => (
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

      {/* Admin Code Modal */}
      {showCodeModal && (
        <AdminCodeModal 
          onSuccess={handleAdminAccess}
          onClose={() => setShowCodeModal(false)}
        />
      )}

      {/* Edit URL Modal */}
      {editingCategory && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                EDITAR ENLACE - {categories.find(c => c.id === editingCategory)?.name.toUpperCase()}
              </h3>
              <button onClick={() => setEditingCategory(null)} className="text-zinc-400 hover:text-zinc-600">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  URL del catálogo
                </label>
                <input
                  type="url"
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  className="form-input"
                  placeholder="https://ejemplo.com/catalogo.pdf"
                  data-testid="catalog-url-input"
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setEditingCategory(null)}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving || !editUrl.trim()}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
                  data-testid="save-catalog-btn"
                >
                  {saving ? <div className="loading-spinner" /> : 'Guardar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
        El acceso y/o uso de este sitio web atribuye la condición de USUARIO, que acepta, desde dicho acceso y/o uso, los presentes términos de uso.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Uso del Sitio Web</h2>
      <p className="text-zinc-600 mb-4">
        El USUARIO se compromete a utilizar el sitio web y sus servicios y contenidos de forma conforme a la ley, la moral, el orden público y los presentes términos de uso.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">4. Propiedad Intelectual e Industrial</h2>
      <p className="text-zinc-600 mb-4">
        Todos los derechos de propiedad intelectual e industrial sobre los contenidos de este sitio web están reservados.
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
        Esta Política de Privacidad tiene como objetivo informarte sobre cómo PXS Comunicación recopila, utiliza y protege tus datos personales cuando visitas nuestro sitio web.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">2. Datos Personales que Recopilamos</h2>
      <p className="text-zinc-600 mb-4">
        Información de contacto, como nombre, dirección de correo electrónico y número de teléfono.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Uso de tus Datos Personales</h2>
      <p className="text-zinc-600 mb-4">
        Utilizamos tus datos personales para proporcionarte los servicios y contenidos solicitados.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">4. Contacto</h2>
      <p className="text-zinc-600 mb-4">
        Si tienes alguna pregunta sobre nuestra Política de Privacidad, contacta en info@pxs.es
      </p>
    </LegalPage>
  );
};

// Política de Cookies Page
const PoliticaCookiesPage = () => {
  return (
    <LegalPage title="POLÍTICA DE COOKIES">
      <h2 className="text-xl font-bold mt-8 mb-4">1. ¿Qué son las Cookies?</h2>
      <p className="text-zinc-600 mb-4">
        Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">2. Tipos de Cookies que Utilizamos</h2>
      <p className="text-zinc-600 mb-4">
        Cookies esenciales, de rendimiento, de funcionalidad y de seguimiento.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Contacto</h2>
      <p className="text-zinc-600 mb-4">
        Si tienes alguna pregunta sobre nuestra Política de Cookies, contacta en info@pxs.es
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
        Estos Términos y Condiciones regulan el uso del sitio web de PXS Comunicación.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">2. Servicios</h2>
      <p className="text-zinc-600 mb-4">
        PXS Comunicación ofrece servicios de diseño web, marketing online, diseño gráfico, artes gráficas, rotulación, merchandising y uniformidad.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">3. Contacto</h2>
      <p className="text-zinc-600 mb-4">
        Para cualquier consulta, contacta en info@pxs.es o llama al +34 600 682 858.
      </p>
    </LegalPage>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    { name: 'Katherine M.', text: 'Pedimos un sitio web de esta agencia y lo entregaron en solo una semana. El sitio web es hermoso, receptivo y funcional. ¡Lo amamos!' },
    { name: 'Sara C.', text: 'Muchas gracias por el buen trabajo que habéis hecho. El equipo es muy profesional y atento a los detalles.' },
    { name: 'Sebastian T.', text: 'Diseño Web impecable, habéis conseguido que mi tienda funcione y atraiga más clientes. Muy recomendable.' },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-24 md:py-32 bg-zinc-900">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <p className="text-[#FF6600] font-semibold uppercase tracking-wider text-sm mb-4">Testimonios</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          LO QUE DICEN NUESTROS CLIENTES
        </h2>

        <div className="testimonial-card">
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
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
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
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="section-subtitle mb-4">Contacto</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6">
              ¿TIENES UN PROYECTO{' '}
              <span className="text-[#FF6600]">EN MENTE</span>?
            </h2>
            <p className="text-zinc-600 text-lg mb-8">
              ¡Vamos a trabajar juntos! Completa el formulario y nos pondremos en contacto contigo lo antes posible.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Phone className="text-[#FF6600]" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm">Teléfono</p>
                  <a href="tel:+34600682858" className="font-semibold text-zinc-900 hover:text-[#FF6600]">+34 600 682 858</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Mail className="text-[#FF6600]" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm">Email</p>
                  <a href="mailto:info@pxs.es" className="font-semibold text-zinc-900 hover:text-[#FF6600]">info@pxs.es</a>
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
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Nombre completo</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="form-input"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="form-input"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Teléfono</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="form-input"
                    placeholder="+34 600 000 000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Mensaje</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    rows={4}
                    className="form-input resize-none"
                    placeholder="Cuéntanos sobre tu proyecto..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <div className="loading-spinner" /> : <><Send size={20} /> Enviar Mensaje</>}
                </button>

                {submitStatus === 'success' && (
                  <p className="text-green-600 text-center font-medium">¡Mensaje enviado correctamente!</p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-600 text-center font-medium">Hubo un error. Inténtalo de nuevo.</p>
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
    <footer className="bg-zinc-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img 
              src="https://customer-assets.emergentagent.com/job_bf4ebf2d-e70c-4269-8975-8daa1f36cb23/artifacts/c9rtaphd_logo%20PXS%20blanco.png" 
              alt="PXS Comunicación" 
              className="h-10 mb-4"
            />
            <p className="text-zinc-400 mb-4">
              Desde 1992 apoyando al desarrollo del comercio y empresas de Baleares.
            </p>
            <p className="text-zinc-400">Ideas que hacen crecer las empresas.</p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Servicios</h4>
            <ul className="space-y-2">
              <li><Link to="/servicio/desarrollo-web" className="footer-link">Diseño Web</Link></li>
              <li><Link to="/servicio/marketing-online" className="footer-link">Marketing Online</Link></li>
              <li><Link to="/servicio/diseno-grafico" className="footer-link">Diseño Gráfico</Link></li>
              <li><Link to="/servicio/artes-graficas" className="footer-link">Artes Gráficas</Link></li>
              <li><Link to="/servicio/rotulacion" className="footer-link">Rotulación</Link></li>
              <li><Link to="/servicio/merchandising" className="footer-link">Merchandising</Link></li>
              <li><Link to="/servicio/uniformidad" className="footer-link">Uniformidad</Link></li>
              <li><Link to="/catalogos" className="footer-link">Catálogos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Compañía</h4>
            <ul className="space-y-2">
              <li><Link to="/aviso-legal" className="footer-link">Aviso Legal</Link></li>
              <li><Link to="/terminos-condiciones" className="footer-link">Términos y Condiciones</Link></li>
              <li><Link to="/politica-privacidad" className="footer-link">Política de Privacidad</Link></li>
              <li><Link to="/politica-cookies" className="footer-link">Política de Cookies</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>Contacto</h4>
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
          <p className="text-zinc-500 text-sm">© {currentYear} PXS Comunicación. Todos los derechos reservados.</p>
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
          <Route path="/catalogos" element={<CatalogsPage />} />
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
