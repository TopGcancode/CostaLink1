import { Building2, Home, Layers, Ruler, Package, Menu, X, ChevronRight, Mail, Phone, MapPin, Coins, Globe } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Building2,
      title: "Real Estate",
      description: "Strategic real estate consulting and investment advisory for commercial and residential properties."
    },
    {
      icon: Layers,
      title: "Commercial Development",
      description: "End-to-end development solutions for commercial projects, from concept to completion."
    },
    {
      icon: Ruler,
      title: "BIM Renderings",
      description: "Cutting-edge Building Information Modeling and photorealistic 3D renderings."
    },
    {
      icon: Home,
      title: "Architectural Services",
      description: "Comprehensive architectural design and planning services for projects of any scale."
    },
    {
      icon: Package,
      title: "Modular Housing",
      description: "Innovative productized modular housing solutions that combine quality with efficiency."
    },
    {
      icon: Coins,
      title: "Real Estate Tokenization",
      description: "Democratize property ownership through blockchain-based tokenization of real estate and land assets."
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-sm border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <img src="/whatsapp_image_2025-12-04_at_1.51.59_pm_(1).jpeg" alt="Costa Link" className="h-10 w-auto" />
            </div>

            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('services')} className="text-neutral-300 hover:text-amber-500 transition-colors">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-neutral-300 hover:text-amber-500 transition-colors">About</button>
              <button onClick={() => scrollToSection('global')} className="text-neutral-300 hover:text-amber-500 transition-colors">Global</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-neutral-300 hover:text-amber-500 transition-colors">Portfolio</button>
              <button onClick={() => scrollToSection('contact')} className="text-neutral-300 hover:text-amber-500 transition-colors">Contact</button>
            </div>

            <button
              className="md:hidden text-neutral-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-neutral-800 border-t border-neutral-700">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left text-neutral-300 hover:text-amber-500 transition-colors py-2">Services</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-neutral-300 hover:text-amber-500 transition-colors py-2">About</button>
              <button onClick={() => scrollToSection('global')} className="block w-full text-left text-neutral-300 hover:text-amber-500 transition-colors py-2">Global</button>
              <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left text-neutral-300 hover:text-amber-500 transition-colors py-2">Portfolio</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-neutral-300 hover:text-amber-500 transition-colors py-2">Contact</button>
            </div>
          </div>
        )}
      </nav>

      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        <div className="absolute inset-0">
          <svg className="absolute w-full h-full" style={{ opacity: 0.15 }} preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: 'rgba(251, 191, 36, 0.4)', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: 'rgba(251, 191, 36, 0.1)', stopOpacity: 1 }} />
              </linearGradient>
              <linearGradient id="heroGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: 'rgba(217, 119, 6, 0.3)', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: 'rgba(217, 119, 6, 0.05)', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGrad1)" />
            <circle cx="20%" cy="30%" r="150" fill="url(#heroGrad2)" />
            <circle cx="80%" cy="70%" r="200" fill="url(#heroGrad1)" opacity="0.5" />
          </svg>

          <div className="animated-building-1 absolute bottom-0 left-5" style={{ width: '300px', height: '400px' }}>
            <svg viewBox="0 0 150 250" className="w-full h-full">
              <defs>
                <linearGradient id="build1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: 'rgba(251, 191, 36, 0.6)', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: 'rgba(251, 191, 36, 0.2)', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <rect x="30" y="80" width="90" height="170" fill="url(#build1)" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1"/>
              <rect x="45" y="100" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="65" y="100" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="85" y="100" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="45" y="125" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="65" y="125" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="85" y="125" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="45" y="150" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="65" y="150" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <rect x="85" y="150" width="12" height="15" fill="rgba(255, 255, 255, 0.2)"/>
              <polygon points="75,40 120,80 30,80" fill="rgba(251, 191, 36, 0.3)" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1"/>
            </svg>
          </div>

          <div className="animated-building-2 absolute bottom-20 right-10" style={{ width: '250px', height: '350px' }}>
            <svg viewBox="0 0 120 200" className="w-full h-full">
              <defs>
                <linearGradient id="build2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: 'rgba(217, 119, 6, 0.5)', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: 'rgba(217, 119, 6, 0.15)', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <rect x="20" y="60" width="80" height="140" fill="url(#build2)" stroke="rgba(217, 119, 6, 0.4)" strokeWidth="1"/>
              <rect x="30" y="75" width="10" height="12" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="50" y="75" width="10" height="12" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="70" y="75" width="10" height="12" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="30" y="100" width="10" height="12" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="50" y="100" width="10" height="12" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="70" y="100" width="10" height="12" fill="rgba(255, 255, 255, 0.15)"/>
              <polygon points="60,20 100,60 20,60" fill="rgba(217, 119, 6, 0.25)" stroke="rgba(217, 119, 6, 0.35)" strokeWidth="1"/>
            </svg>
          </div>

          <div className="animated-building-3 absolute bottom-40 left-1/3" style={{ width: '200px', height: '280px' }}>
            <svg viewBox="0 0 100 180" className="w-full h-full">
              <defs>
                <linearGradient id="build3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: 'rgba(251, 191, 36, 0.4)', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: 'rgba(251, 191, 36, 0.1)', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <rect x="15" y="50" width="70" height="130" fill="url(#build3)" stroke="rgba(251, 191, 36, 0.3)" strokeWidth="1"/>
              <rect x="25" y="65" width="8" height="10" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="42" y="65" width="8" height="10" fill="rgba(255, 255, 255, 0.15)"/>
              <rect x="59" y="65" width="8" height="10" fill="rgba(255, 255, 255, 0.15)"/>
              <polygon points="50,15 85,50 15,50" fill="rgba(251, 191, 36, 0.25)" stroke="rgba(251, 191, 36, 0.3)" strokeWidth="1"/>
            </svg>
          </div>

          <div className="animated-shape absolute top-1/4 left-1/4" style={{ width: '200px', height: '200px' }}>
            <svg viewBox="0 0 100 100" className="w-full h-full" opacity="0.1">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(251, 191, 36, 0.6)" strokeWidth="2"/>
              <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1.5"/>
              <path d="M 50 10 L 50 90 M 10 50 L 90 50" stroke="rgba(251, 191, 36, 0.3)" strokeWidth="1"/>
            </svg>
          </div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-8 inline-block hero-logo">
            <img src="/whatsapp_image_2025-12-04_at_1.51.59_pm_(1).jpeg" alt="Costa Link Logo" className="h-48 w-auto mx-auto mb-8" style={{ filter: 'drop-shadow(0 0 40px rgba(251, 191, 36, 0.6))' }} />
          </div>

          <div className="mb-6 inline-block">
            <div className="flex items-center justify-center space-x-2 text-amber-500 mb-4">
              <div className="h-px w-12 bg-amber-500"></div>
              <span className="text-sm tracking-widest uppercase">Premium Consulting</span>
              <div className="h-px w-12 bg-amber-500"></div>
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight mb-6 leading-tight">
            Elevating Architecture<br />
            <span className="text-amber-500 font-normal">& Development</span>
          </h1>
          <p className="text-xl text-neutral-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Strategic consulting expertise in real estate, commercial development, and innovative architectural solutions.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="group inline-flex items-center space-x-2 bg-amber-500 text-neutral-900 px-8 py-4 text-lg font-medium hover:bg-amber-400 transition-all duration-300 hover:scale-105"
          >
            <span>Start Your Project</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-neutral-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-amber-500 rounded-full"></div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Our <span className="text-amber-500">Services</span></h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Comprehensive solutions tailored to transform your vision into reality
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-neutral-900 p-8 border border-neutral-700 hover:border-amber-500 transition-all duration-300 hover:transform hover:scale-105"
              >
                <service.icon className="w-12 h-12 text-amber-500 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light mb-4">{service.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Redefining <span className="text-amber-500">Excellence</span>
              </h2>
              <p className="text-neutral-300 text-lg mb-6 leading-relaxed">
                COSTA LINK stands at the intersection of innovation and tradition, delivering world-class consulting services that shape the future of real estate and architecture.
              </p>
              <p className="text-neutral-400 leading-relaxed mb-8">
                With decades of combined expertise, our team brings unparalleled insight into commercial development, cutting-edge BIM technology, and sustainable modular housing solutions. We don't just build projects—we create lasting legacies.
              </p>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-800">
                <div>
                  <div className="text-3xl font-light text-amber-500 mb-2">500+</div>
                  <div className="text-neutral-400 text-sm">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-amber-500 mb-2">25+</div>
                  <div className="text-neutral-400 text-sm">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-amber-500 mb-2">98%</div>
                  <div className="text-neutral-400 text-sm">Client Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative h-[600px]">
              <img
                src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern architecture"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="global" className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Global <span className="text-amber-500">Presence</span></h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Operating across three continents with local expertise and international standards
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-neutral-800 p-8 border border-neutral-700 hover:border-amber-500 transition-all duration-300">
              <Globe className="w-12 h-12 text-amber-500 mb-6" />
              <h3 className="text-2xl font-light mb-4">United States</h3>
              <p className="text-neutral-400 mb-4">Miami, Florida - Primary operations hub serving North American markets with comprehensive consulting services.</p>
              <p className="text-amber-500 font-medium">HQ & Strategic Center</p>
            </div>
            <div className="bg-neutral-800 p-8 border border-neutral-700 hover:border-amber-500 transition-all duration-300">
              <Globe className="w-12 h-12 text-amber-500 mb-6" />
              <h3 className="text-2xl font-light mb-4">El Salvador</h3>
              <p className="text-neutral-400 mb-4">San Salvador - Regional development office focusing on Central American real estate and infrastructure projects.</p>
              <p className="text-amber-500 font-medium">Central America Hub</p>
            </div>
            <div className="bg-neutral-800 p-8 border border-neutral-700 hover:border-amber-500 transition-all duration-300">
              <Globe className="w-12 h-12 text-amber-500 mb-6" />
              <h3 className="text-2xl font-light mb-4">Vietnam</h3>
              <p className="text-neutral-400 mb-4">Ho Chi Minh City - Asian development hub specializing in emerging market opportunities and modular housing solutions.</p>
              <p className="text-amber-500 font-medium">Asia-Pacific Hub</p>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-24 bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Featured <span className="text-amber-500">Projects</span></h2>
            <p className="text-neutral-400 text-lg">
              A showcase of our commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Coastal Commercial Tower",
                category: "Commercial Development",
                image: "https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800"
              },
              {
                title: "Luxury Residential Complex",
                category: "Real Estate",
                image: "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800"
              },
              {
                title: "Modular Housing Community",
                category: "Modular Solutions",
                image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
              },
              {
                title: "Urban Mixed-Use Development",
                category: "Architectural Services",
                image: "https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=800"
              }
            ].map((project, index) => (
              <div key={index} className="group relative h-96 overflow-hidden cursor-pointer">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <div className="text-amber-500 text-sm mb-2 tracking-wider uppercase">{project.category}</div>
                  <h3 className="text-2xl font-light mb-2">{project.title}</h3>
                  <div className="flex items-center text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm">View Project</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Let's Build <span className="text-amber-500">Together</span>
              </h2>
              <p className="text-neutral-300 text-lg mb-12 leading-relaxed">
                Ready to transform your vision into reality? Our team of experts is here to guide you through every step of your project journey.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-amber-500 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Email</div>
                    <div className="text-neutral-400">contact@costalink.com</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-amber-500 mt-1" />
                  <div>
                    <div className="font-medium mb-1">Phone</div>
                    <div className="text-neutral-400">+1 (555) 123-4567 (US)</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-amber-500 mt-1" />
                  <div>
                    <div className="font-medium mb-3">Global Offices</div>
                    <div className="text-neutral-400 space-y-2 text-sm">
                      <p>Miami, FL 33131 - United States</p>
                      <p>San Salvador - El Salvador</p>
                      <p>Ho Chi Minh City - Vietnam</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-neutral-800 border border-neutral-700 px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-neutral-800 border border-neutral-700 px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">Service Interest</label>
                <select
                  id="service"
                  className="w-full bg-neutral-800 border border-neutral-700 px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option>Real Estate</option>
                  <option>Commercial Development</option>
                  <option>BIM Renderings</option>
                  <option>Architectural Services</option>
                  <option>Modular Housing</option>
                  <option>Real Estate Tokenization</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full bg-neutral-800 border border-neutral-700 px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-amber-500 text-neutral-900 px-8 py-4 text-lg font-medium hover:bg-amber-400 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-neutral-950 py-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <img src="/whatsapp_image_2025-12-04_at_1.51.59_pm_(1).jpeg" alt="Costa Link" className="h-12 w-auto" />
            </div>
            <div className="text-neutral-400 text-sm">
              © 2024 Costa Link. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
