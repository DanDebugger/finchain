import React, { useState, useEffect, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { 
  ArrowDown, 
  Wallet, 
  Shield, 
  Zap, 
  Globe, 
  TrendingUp,
  Menu,
  X,
  CheckCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Hero3D } from '../components/animations/Hero3D';
import { Background3D } from '../components/animations/Background3D';
import { Section3D } from '../components/animations/Section3D';

export const Landing: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const scrollThreshold = 20;
          
          setIsScrolled(currentScrollY > scrollThreshold);
          
          // Hide navbar when scrolling down, show when scrolling up
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setNavbarVisible(false);
          } else if (currentScrollY < lastScrollY) {
            setNavbarVisible(true);
          }
          
          setLastScrollY(currentScrollY);
          
          // Determine active section based on scroll position
          const sections = ['about', 'solutions', 'features'];
          const scrollPosition = currentScrollY + 200;
          
          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const offsetTop = element.offsetTop;
              const offsetHeight = element.offsetHeight;
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection(section);
                break;
              }
            }
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set(prev).add(entry.target.id));
        }
      });
    }, observerOptions);

    const sections = ['about', 'solutions', 'features'];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navbarVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-800/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent group-hover:from-green-700 group-hover:via-emerald-700 group-hover:to-teal-700 transition-all duration-300">
                FinChain
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={() => scrollToSection('about')}
                className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeSection === 'about'
                    ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                About
                {activeSection === 'about' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-600 dark:bg-green-400"></span>
                )}
              </button>
              <button
                onClick={() => scrollToSection('solutions')}
                className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeSection === 'solutions'
                    ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Solutions
                {activeSection === 'solutions' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-600 dark:bg-green-400"></span>
                )}
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeSection === 'features'
                    ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Features
                {activeSection === 'features' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-600 dark:bg-green-400"></span>
                )}
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => navigate('/login')}
                size="sm"
                className="px-5 py-2 text-sm font-medium border-gray-300 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500"
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                onClick={() => navigate('/register')}
                size="sm"
                className="px-6 py-2 text-sm font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl transition-all duration-300 ${
                mobileMenuOpen
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50">
            <div className="px-4 py-4 space-y-2">
              <button
                onClick={() => scrollToSection('about')}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeSection === 'about'
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('solutions')}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeSection === 'solutions'
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Solutions
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeSection === 'features'
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Features
              </button>
              <div className="pt-4 space-y-3 border-t border-gray-200 dark:border-gray-800">
                <Button
                  variant="outline"
                  onClick={() => {
                    navigate('/login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full font-medium"
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    navigate('/register');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full font-medium shadow-lg"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
        
        {/* Three.js 3D Background */}
        <div className="absolute inset-0 w-full h-full opacity-30 dark:opacity-20">
          <Canvas
            camera={{ position: [0, 0, 5], fov: 75 }}
            style={{ width: '100%', height: '100%' }}
          >
            <Suspense fallback={null}>
              <Background3D />
            </Suspense>
          </Canvas>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200/30 dark:bg-green-900/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200/30 dark:bg-emerald-900/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* 3D Hero Scene */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-1/2 h-full opacity-40 dark:opacity-30 pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 5], fov: 75 }}
            style={{ width: '100%', height: '100%' }}
          >
            <Suspense fallback={null}>
              <Hero3D />
            </Suspense>
          </Canvas>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
          {/* 3D Elements Overlay for Mobile */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full md:w-1/2 h-full opacity-20 dark:opacity-10 pointer-events-none md:hidden">
            <Canvas
              camera={{ position: [0, 0, 5], fov: 75 }}
              style={{ width: '100%', height: '100%' }}
            >
              <Suspense fallback={null}>
                <Background3D />
              </Suspense>
            </Canvas>
          </div>
          {/* Animated Typography */}
          <div className="space-y-6 lg:space-y-8">
            <div className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-full border border-green-200 dark:border-green-800">
              <span className="text-sm font-medium text-green-700 dark:text-green-400">
                🚀 Next-Generation Blockchain Finance
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block text-gray-900 dark:text-white animate-fade-in">
                Revolutionize Your
              </span>
              <span className="block bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent animate-gradient">
                Financial Future
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed animate-slide-up">
              Experience seamless blockchain transactions, secure wallet management, and real-time asset tracking. 
              Built for the future of decentralized finance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-delay">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/register')}
                className="w-full sm:w-auto px-8 py-4 text-lg"
              >
                Get Started Free
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('about')}
                className="w-full sm:w-auto px-8 py-4 text-lg"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button
              onClick={() => scrollToSection('about')}
              className="flex flex-col items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <ArrowDown className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        className={`py-20 lg:py-32 bg-white dark:bg-gray-900 transition-all duration-1000 ${
          visibleSections.has('about')
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 lg:mb-20 transition-all duration-1000 delay-200 ${
            visibleSections.has('about')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-5'
          }`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About <span className="text-green-600 dark:text-green-400">FinChain</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We're building the future of decentralized finance, one transaction at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className={`p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border border-green-100 dark:border-gray-700 hover:shadow-xl transition-all duration-500 ${
              visibleSections.has('about')
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: visibleSections.has('about') ? '300ms' : '0ms' }}>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-6">
                <Wallet className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Secure Wallets
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your digital assets with enterprise-grade security and multi-signature support.
              </p>
            </div>

            <div className={`p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 border border-emerald-100 dark:border-gray-700 hover:shadow-xl transition-all duration-500 ${
              visibleSections.has('about')
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: visibleSections.has('about') ? '450ms' : '0ms' }}>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Trusted Security
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your funds are protected by advanced encryption and smart contract audits.
              </p>
            </div>

            <div className={`p-8 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 border border-teal-100 dark:border-gray-700 hover:shadow-xl transition-all duration-500 ${
              visibleSections.has('about')
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: visibleSections.has('about') ? '600ms' : '0ms' }}>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Process transactions in seconds with our optimized blockchain infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section 
        id="solutions" 
        className={`relative py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-green-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden transition-all duration-1000 ${
          visibleSections.has('solutions')
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10'
        }`}
      >
        {/* 3D Background for Solutions */}
        <div className="absolute inset-0 w-full h-full opacity-10 dark:opacity-5 pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 5], fov: 75 }}
            style={{ width: '100%', height: '100%' }}
          >
            <Suspense fallback={null}>
              <Section3D />
            </Suspense>
          </Canvas>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 lg:mb-20 transition-all duration-1000 delay-200 ${
            visibleSections.has('solutions')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-5'
          }`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our <span className="text-green-600 dark:text-green-400">Solutions</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive blockchain finance tools designed for individuals and businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Solution Card 1 */}
            <div className={`bg-white dark:bg-gray-800 rounded-2xl p-8 lg:p-10 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-700 ${
              visibleSections.has('solutions')
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-8'
            }`} style={{ transitionDelay: visibleSections.has('solutions') ? '300ms' : '0ms' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Multi-Chain Support
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                Connect and manage assets across multiple blockchain networks from a single, unified interface.
              </p>
              <ul className="space-y-3">
                {['Ethereum', 'Polygon', 'Binance Smart Chain', 'Internet Computer'].map((chain) => (
                  <li key={chain} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{chain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution Card 2 */}
            <div className={`bg-white dark:bg-gray-800 rounded-2xl p-8 lg:p-10 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-700 ${
              visibleSections.has('solutions')
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-8'
            }`} style={{ transitionDelay: visibleSections.has('solutions') ? '450ms' : '0ms' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Real-Time Analytics
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                Track your portfolio performance with real-time updates and comprehensive analytics dashboard.
              </p>
              <ul className="space-y-3">
                {['Portfolio Tracking', 'Transaction History', 'Price Alerts', 'Performance Metrics'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        id="features" 
        className={`py-20 lg:py-32 bg-white dark:bg-gray-900 transition-all duration-1000 ${
          visibleSections.has('features')
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 lg:mb-20 transition-all duration-1000 delay-200 ${
            visibleSections.has('features')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-5'
          }`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful <span className="text-green-600 dark:text-green-400">Features</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Everything you need to manage your blockchain assets effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: Wallet, title: 'Wallet Management', desc: 'Secure multi-wallet support' },
              { icon: Shield, title: 'Security First', desc: 'Enterprise-grade protection' },
              { icon: Zap, title: 'Fast Transactions', desc: 'Lightning-quick processing' },
              { icon: TrendingUp, title: 'Portfolio Tracking', desc: 'Real-time asset monitoring' },
            ].map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border border-green-100 dark:border-gray-700 hover:scale-105 transition-all duration-500 ${
                  visibleSections.has('features')
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ transitionDelay: visibleSections.has('features') ? `${300 + index * 100}ms` : '0ms' }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-50 mb-8">
            Join thousands of users managing their blockchain assets with FinChain.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/register')}
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg"
            >
              Create Free Account
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/login')}
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <span className="text-white font-bold">F</span>
                </div>
                <span className="text-xl font-bold text-white">FinChain</span>
              </div>
              <p className="text-sm">
                Revolutionizing blockchain finance for everyone.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-green-400 transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection('solutions')} className="hover:text-green-400 transition-colors">Solutions</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-green-400 transition-colors">About</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} FinChain. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
