import { useState, useEffect, useRef } from 'react';

const INITIAL_BUBBLES = Array.from({ length: 20 }).map(() => ({
  width: `${Math.random() * 100 + 20}px`,
  height: `${Math.random() * 100 + 20}px`,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  animationDuration: `${Math.random() * 10 + 5}s`,
  opacity: Math.random() * 0.3 + 0.1
}));
import { Star, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ChevronUp, Heart, Sparkles, Droplet, IceCream, Candy, ShoppingCart } from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [_showOrderForm, _setShowOrderForm] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const [isSlidePaused, setIsSlidePaused] = useState(false);
  
  // Form fields state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    instructions: ''
  });
  
  const bubbles = INITIAL_BUBBLES;

  const products = [
    {
      id: 1,
      name: 'Watalappan',
      description: 'Traditional Sri Lankan coconut custard with cardamom and jaggery',
      price: '',
      image: '/watalappan.jpeg',
      category: 'Traditional',
      color: 'from-red-200 to-orange-200'
    },
    {
      id: 2,
      name: 'Caramel Pudding',
      description: 'Creamy vanilla pudding with rich caramel topping',
      price: '',
      image: '/caramelpuddng.jpeg',
      category: 'Classic',
      color: 'from-orange-200 to-yellow-200'
    },
    {
      id: 3,
      name: 'Jelly Pudding',
      description: 'Layered colorful jelly with creamy milk base',
      price: '',
      image: '/jellypuddibg.jpeg',
      category: 'Fun',
      color: 'from-pink-200 to-purple-200'
    },
    {
      id: 4,
      name: 'Jelly Yoghurt',
      description: 'Refreshing yogurt with fruit jelly pieces',
      price: '',
      image: '/jellyyoghurt.jpeg',
      category: 'Healthy',
      color: 'from-green-200 to-teal-200'
    },
    {
      id: 5,
      name: 'Biscuit Pudding',
      description: 'Crunchy biscuit layers with sweet chocolate cream filling',
      price: '',
      image: '/biscuitpudding.jpeg',
      category: 'Crunchy',
      color: 'from-amber-200 to-red-200'
    },
    {
      id: 6,
      name: 'Fruit Salad',
      description: 'Fresh seasonal fruits',
      price: '',
      image: '/fruitsalad.jpeg',
      category: 'Fresh',
      color: 'from-red-200 to-pink-200'
    }
  ];

  const testimonials = [
    {
      name: "Nimal Perera",
      text: "The Watalappan is absolutely authentic! Just like my grandmother used to make. Perfect for our family gatherings.",
      rating: 5
    },
    {
      name: "Chamari Silva",
      text: "Ordered the jelly pudding for my daughter's birthday party and all the kids loved it! Will definitely order again.",
      rating: 5
    },
    {
      name: "Rajitha Fernando",
      text: "Their desserts are consistently delicious and fresh. I've been ordering for our office events for years!",
      rating: 5
    }
  ];

  // Track mouse position for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const _handleContactClick = () => {
    _setShowOrderForm(true);
  };

  // Handle form input changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission - Send to WhatsApp
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    
    // Format the message
    const message = `*New Order from Anjana Products*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Delivery Address:* ${formData.address}%0A` +
      `*Special Instructions:* ${formData.instructions || 'None'}%0A%0A` +
      `_This order was submitted from our website_`;
    
    // Open WhatsApp with the message
    const whatsappNumber = '94718387397'; // Sri Lanka number without +
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      instructions: ''
    });
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Auto-rotate slides (pauses when user interacts)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (isSlidePaused ? prev : (prev + 1) % products.length));
    }, 4000);
    return () => clearInterval(interval);
  }, [products.length, isSlidePaused]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsSlidePaused(true);
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current == null || touchEndX.current == null) {
      setIsSlidePaused(false);
      touchStartX.current = null;
      touchEndX.current = null;
      return;
    }
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50; // minimal px to count as swipe
    if (diff > threshold) {
      setCurrentSlide((prev) => (prev + 1) % products.length);
    } else if (diff < -threshold) {
      setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setIsSlidePaused(false);
  };

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 overflow-x-hidden">
      {/* Animated background bubbles */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {bubbles.map((b, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/20 animate-pulse"
            style={{
              width: b.width,
              height: b.height,
              left: b.left,
              top: b.top,
              animationDuration: b.animationDuration,
              opacity: b.opacity
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-white/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="Anjana Logo" className="h-12 w-auto" />
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'products', 'about', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize font-medium transition-all duration-300 relative ${
                    activeSection === section 
                      ? 'text-red-600 font-bold' 
                      : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-400 to-orange-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-sm text-gray-600">Follow us</span>
              <a href="https://www.facebook.com/profile.php?id=61585869355764&mibextid=ZbWKwL" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                <Facebook className="w-5 h-5 text-blue-600" />
              </a>
              <a href="https://www.instagram.com/anjana_desserts?igsh=OWx5MnA5aWVybHJx&utm_source=ig_contact_invite" aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                <Instagram className="w-5 h-5 text-pink-500" />
              </a>
              <a href="https://www.linkedin.com/company/anjana-products-sl/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                <Linkedin className="w-5 h-5 text-blue-700" />
              </a>
            </div>
            
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              {['home', 'products', 'about', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left py-2 capitalize font-medium ${
                    activeSection === section 
                      ? 'text-red-600 font-bold' 
                      : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  {section}
                </button>
              ))}
              <div className="mt-3 flex items-center space-x-4">
                <span className="text-sm text-gray-600">Follow us</span>
                <a href="https://www.facebook.com/profile.php?id=61585869355764&mibextid=ZbWKwL" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                  <Facebook className="w-5 h-5 text-blue-600" />
                </a>
                <a href="https://www.instagram.com/anjana_desserts?igsh=OWx5MnA5aWVybHJx&utm_source=ig_contact_invite" aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                  <Instagram className="w-5 h-5 text-pink-500" />
                </a>
                <a href="https://www.linkedin.com/company/anjana-products-sl/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                  <Linkedin className="w-5 h-5 text-blue-700" />
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-24 px-4 relative overflow-hidden bg-gradient-to-br from-white/80 via-blue-100/40 to-white/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-radial from-red-200/20 via-orange-200/10 to-transparent rounded-full blur-3xl -z-10"></div>
        <div className="absolute inset-0 backdrop-blur-sm -z-10" style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.6), rgba(200,220,255,0.3))'}}></div>
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12 relative">
          <div className="lg:w-1/2 space-y-8">
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 inline-flex border border-red-200">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-semibold text-red-600">Trusted for 10 Years</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                Sweet Delights
              </span>
              <br />
              <span className="text-gray-800">Unforgettable Memories</span>
            </h1>
            <div className="bg-gradient-to-r from-red-100 to-orange-100 border-l-4 border-red-500 p-6 rounded-r-2xl mb-6 shadow-lg">
              <p className="text-2xl font-bold text-gray-800 italic">
                "මතක හිටින රසයක්"
              </p>
              <p className="text-gray-600 mt-2">A taste that stays in your memory</p>
            </div>
            <p className="text-xl text-gray-600 max-w-lg">
              Handcrafted desserts made with love and the finest ingredients. Perfect for events, restaurants, hotels, and your everyday cravings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('products')}
                className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Explore Our Products
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:shadow-lg"
              >
                Get In Touch
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="relative">
              <div>
                {/* Desktop slideshow (lg+) */}
                <div className="hidden lg:block relative overflow-hidden rounded-3xl shadow-2xl h-96 md:h-[500px]">
                  <div className="relative w-full h-full" onMouseEnter={() => setIsSlidePaused(true)} onMouseLeave={() => setIsSlidePaused(false)}>
                    {products.map((product, index) => (
                      <div
                        key={product.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ${
                          index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-3xl" />
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + products.length) % products.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/40 hover:bg-white/60 text-white p-3 rounded-full transition-all duration-300"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % products.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/40 hover:bg-white/60 text-white p-3 rounded-full transition-all duration-300"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                    {products.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentSlide 
                            ? 'bg-white w-8' 
                            : 'bg-white/50 w-2 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Mobile/Tablet simplified slide (visible on <lg) */}
                <div className="block lg:hidden relative overflow-hidden rounded-3xl shadow-2xl h-72">
                  <div
                    className="w-full h-full"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onMouseEnter={() => setIsSlidePaused(true)}
                    onMouseLeave={() => setIsSlidePaused(false)}
                  >
                    <img
                      src={products[currentSlide]?.image}
                      alt={products[currentSlide]?.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-3xl" />
                  </div>

                  {/* Mobile nav buttons (larger, visible) */}
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + products.length) % products.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 text-red-600 p-3 rounded-full shadow-lg"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % products.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 text-red-600 p-3 rounded-full shadow-lg"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Mobile dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                    {products.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentSlide ? 'bg-white w-6' : 'bg-white/50 w-2'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-gradient-to-r from-red-300 to-orange-300 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                <IceCream className="w-14 h-14 text-white drop-shadow-lg" />
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-300 to-red-300 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                <Candy className="w-12 h-12 text-white drop-shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 px-4 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-800 mb-6">Our Delicious Products</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each dessert is crafted with premium ingredients and traditional Sri Lankan flavors to create moments of pure delight.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="group cursor-pointer"
                onMouseEnter={() => setSelectedProduct(product)}
                onMouseLeave={() => setSelectedProduct(null)}
              >
                <div className={`bg-gradient-to-br ${product.color} rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative`}>
                  <div className="relative overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition-colors">{product.name}</h3>
                      <span className="text-2xl font-bold text-red-600">{product.price}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex items-center space-x-2 text-red-500 font-medium">
                      <Droplet className="w-4 h-4" />
                      <span>Freshly Made</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-semibold py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Order Your Sweet Delight</span>
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-red-100 to-orange-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.1),transparent_50%)] -z-10"></div>
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">Sweet Words from Our Customers</h2>
            <p className="text-xl text-gray-600">Don't just take our word for it!</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 text-center border border-red-200">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-yellow-400 fill-current mx-1" />
                ))}
              </div>
              <p className="text-2xl text-gray-700 italic mb-8 leading-relaxed">
                "{testimonials[currentTestimonial].text}"
              </p>
              <p className="font-bold text-red-600 text-xl">{testimonials[currentTestimonial].name}</p>
              
              <div className="flex justify-center mt-8 space-x-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? 'bg-red-500 scale-125' : 'bg-red-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">About Anjana Products</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Where tradition meets passion since 2016.
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src="https://placehold.co/500x400/FF4D4D/FFFFFF?text=Our+Story" 
                  alt="Anjana Products Story" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/10 to-transparent rounded-3xl" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-r from-red-500 to-orange-500 p-8 rounded-2xl shadow-2xl text-white">
                <div className="flex items-center space-x-3 mb-2">
                  <Heart className="w-8 h-8" />
                  <span className="font-bold text-2xl">10 Years</span>
                </div>
                <p className="text-sm opacity-90">of trusted service</p>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <p className="text-lg text-gray-600 leading-relaxed">
                At Anjana Products, we believe that every dessert tells a story. Founded with a passion for traditional Sri Lankan sweets and modern dessert innovations, we craft each treat with care, using only the freshest ingredients.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our journey began in the heart of Bandaragama, where we started making Watalappan for family gatherings. Today, we serve restaurants, hotels, and individuals across the Western Province, bringing joy through our delicious creations.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-gradient-to-br from-red-100 to-orange-100 p-6 rounded-2xl border border-red-200">
                  <Droplet className="w-10 h-10 text-red-500 mb-3" />
                  <h3 className="font-bold text-lg text-gray-800 mb-2">Premium Ingredients</h3>
                  <p className="text-gray-600 text-sm">Only the finest, locally-sourced ingredients</p>
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-2xl border border-orange-200">
                  <IceCream className="w-10 h-10 text-orange-500 mb-3" />
                  <h3 className="font-bold text-lg text-gray-800 mb-2">Custom Orders</h3>
                  <p className="text-gray-600 text-sm">Personalized desserts for any occasion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-gradient-to-r from-orange-100 to-red-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.1),transparent_50%)] -z-10"></div>
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Let's create something sweet together!</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-red-200">
                  <MapPin className="text-red-500 w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-800">Our Location</h3>
                  <p className="text-gray-600 text-lg">131/D Lenawara Halthota, Bandaragama, Western, Sri Lanka</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-red-200">
                  <Phone className="text-red-500 w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-800">Call Us</h3>
                  <p className="text-gray-600 text-lg">071 838 7397</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-red-200">
                  <Mail className="text-red-500 w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-800">Email Us</h3>
                  <p className="text-gray-600 text-lg">info@anjanaproducts.lk</p>
                </div>
              </div>
              
              <div className="pt-4">
                <h3 className="font-bold text-xl text-gray-800 mb-4">Follow Us</h3>
                <div className="flex space-x-6">
                  <a href="https://www.facebook.com/profile.php?id=61585869355764&mibextid=ZbWKwL" className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-red-500 hover:text-red-600 transition-colors border border-red-200">
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a href="https://www.instagram.com/anjana_desserts?igsh=OWx5MnA5aWVybHJx&utm_source=ig_contact_invite" className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-red-500 hover:text-red-600 transition-colors border border-red-200">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://www.linkedin.com/company/anjana-products-sl/" className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-red-500 hover:text-red-600 transition-colors border border-red-200">
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-red-200">
              <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Order Form</h3>
              <form onSubmit={handleOrderSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-3 font-medium text-lg">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-3 focus:ring-red-500 focus:border-transparent text-lg"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-3 font-medium text-lg">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-3 focus:ring-red-500 focus:border-transparent text-lg"
                    placeholder="Your Phone Number"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-3 font-medium text-lg">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-3 focus:ring-red-500 focus:border-transparent text-lg"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-3 font-medium text-lg">Delivery Address</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleFormChange}
                    required
                    className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-3 focus:ring-red-500 focus:border-transparent text-lg"
                    rows="3"
                    placeholder="Your Delivery Address"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-gray-700 mb-3 font-medium text-lg">Special Instructions</label>
                  <textarea 
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleFormChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-3 focus:ring-red-500 focus:border-transparent text-lg"
                    rows="3"
                    placeholder="Any special requests or instructions"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 text-xl shadow-xl hover:shadow-2xl"
                >
                  Place Your Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-red-900 to-orange-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-4">
                <img src="/logo.png" alt="Anjana Logo" className="h-16 w-auto" />
              </div>
              <p className="mt-4 text-red-200 text-lg">Sweet treats made with love since 2016</p>
              <div className="mt-4 bg-white/20 px-6 py-3 rounded-full inline-block">
                <span className="text-lg font-semibold">මතක හිටින රසයක් • 10 Years of Trust</span>
              </div>
            </div>
            
            <div className="flex space-x-8">
              <a href="https://www.facebook.com/profile.php?id=61585869355764&mibextid=ZbWKwL" className="text-red-200 hover:text-white transition-colors text-2xl">
                <Facebook className="w-8 h-8" />
              </a>
              <a href="https://www.instagram.com/anjana_desserts?igsh=OWx5MnA5aWVybHJx&utm_source=ig_contact_invite" className="text-red-200 hover:text-white transition-colors text-2xl">
                <Instagram className="w-8 h-8" />
              </a>
              <a href="https://www.linkedin.com/company/anjana-products-sl/" className="text-red-200 hover:text-white transition-colors text-2xl">
                <Linkedin className="w-8 h-8" />
              </a>
            </div>
          </div>
          
          <div className="border-t border-red-800 pt-8 text-center text-red-200">
            <p className="text-lg">&copy; 2026 Anjana Products. All rights reserved.</p>
            <p className="mt-4 text-lg">131/D Lenawara Halthota, Bandaragama, Western, Sri Lanka | Tel: 071 838 7397 | Email: info@anjanaproducts.lk</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white p-5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl z-40"
      >
        <ChevronUp className="w-7 h-7" />
      </button>

      {/* Floating droplet effect */}
      <div 
        className="fixed pointer-events-none z-30"
        style={{
          left: mousePosition.x - 20,
          top: mousePosition.y - 20,
          opacity: selectedProduct ? 0.7 : 0,
          transition: 'opacity 0.3s ease'
        }}
      >
        <Droplet className="w-10 h-10 text-red-400" />
      </div>
    </div>
  );
};

export default App;