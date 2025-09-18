import React, { useState, useEffect } from 'react';
import { ChevronRight, Menu, X, Car, AlertTriangle, Zap, BarChart3, Leaf, Eye, Siren, Shield, Cloud, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import PageTransition from './components/PageTransition';
import AnimatedText from './components/AnimatedText';
import AnimatedCounter from './components/AnimatedCounter';
import ScrollReveal from './components/ScrollReveal';
import TrafficSimulator from './components/TrafficSimulator';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'problem', label: 'Problem & Impact' },
    { id: 'architecture', label: 'System Architecture' },
    { id: 'features', label: 'Features & Innovations' },
    { id: 'results', label: 'Results & Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToPage = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <CustomCursor />
      
      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Car className="w-8 h-8 text-yellow-500" />
              <span className="text-xl font-bold text-black">SUMO AI Traffic</span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8 relative">
              {pages.map((page, index) => (
                <motion.button
                  key={page.id}
                  onClick={() => navigateToPage(page.id)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 relative ${
                    currentPage === page.id
                      ? 'text-yellow-600'
                      : 'text-gray-700 hover:text-yellow-600'
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {page.label}
                  {currentPage === page.id && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden bg-white border-t border-gray-200"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-2 space-y-1">
                {pages.map((page, index) => (
                  <motion.button
                    key={page.id}
                    onClick={() => navigateToPage(page.id)}
                    className={`block w-full text-left px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      currentPage === page.id
                        ? 'text-yellow-600 bg-yellow-50'
                        : 'text-gray-700 hover:text-yellow-600 hover:bg-gray-50'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    {page.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Page Content */}
      <main className="pt-16">
        <PageTransition currentPage={currentPage}>
          {currentPage === 'home' && <HomePage onNavigate={navigateToPage} />}
          {currentPage === 'problem' && <ProblemPage />}
          {currentPage === 'architecture' && <ArchitecturePage />}
          {currentPage === 'features' && <FeaturesPage />}
          {currentPage === 'results' && <ResultsPage />}
        </PageTransition>
      </main>
    </div>
  );
};

// Home Page Component
const HomePage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Traffic Simulator */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-yellow-400 to-yellow-500 overflow-hidden">
        {/* Traffic Simulator Container */}
        <div className="absolute inset-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-2xl">
          <div className="absolute inset-2 rounded-xl overflow-hidden">
            <TrafficSimulator />
          </div>
        </div>
        
        {/* Logo/Title */}
        <motion.div 
          className="absolute top-8 left-8 z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center space-x-3">
            <motion.div 
              className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg"
              whileHover={{ 
                scale: 1.1,
                rotate: 360,
                transition: { duration: 0.6 }
              }}
            >
              <Car className="w-8 h-8 text-yellow-500" />
            </motion.div>
            <div>
              <AnimatedText 
                text="SUMO AI" 
                className="text-2xl font-bold text-white"
                delay={0.5}
              />
              <AnimatedText 
                text="Traffic" 
                className="text-white/80 text-lg"
                delay={0.7}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Content Sections */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 py-16">
        <div className="max-w-lg space-y-8">
          
          {/* Mobile Logo */}
          <ScrollReveal className="lg:hidden flex items-center space-x-3 mb-8">
            <motion.div 
              className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Car className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <AnimatedText 
                text="SUMO AI Traffic" 
                className="text-2xl font-bold text-black"
              />
            </div>
          </ScrollReveal>

          {/* Introduction */}
          <ScrollReveal className="space-y-4 pb-6 border-b border-gray-200" delay={0.1}>
            <AnimatedText 
              text="Introduction" 
              className="text-2xl font-bold text-black"
            />
            <motion.p 
              className="text-gray-600 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Revolutionary AI-powered traffic management system using SUMO simulation and advanced machine learning to optimize urban traffic flow and reduce congestion.
            </motion.p>
          </ScrollReveal>

          {/* Problem */}
          <ScrollReveal className="space-y-4 pb-6 border-b border-gray-200" delay={0.2}>
            <AnimatedText 
              text="Problem" 
              className="text-2xl font-bold text-black"
            />
            <motion.p 
              className="text-gray-600 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Indian cities face severe traffic congestion, with Delhi and Bengaluru among the world's most congested. Road accidents cause 150,000+ deaths annually while emissions continue rising.
            </motion.p>
          </ScrollReveal>

          {/* Solution */}
          <ScrollReveal className="space-y-4 pb-6 border-b border-gray-200" delay={0.3}>
            <AnimatedText 
              text="Solution (AI + SUMO)" 
              className="text-2xl font-bold text-black"
            />
            <motion.p 
              className="text-gray-600 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Intelligent traffic control using computer vision, IoT sensors, and reinforcement learning integrated with SUMO simulation for real-time optimization and emergency vehicle priority.
            </motion.p>
          </ScrollReveal>

          {/* Impact */}
          <ScrollReveal className="space-y-4 pb-6 border-b border-gray-200" delay={0.4}>
            <AnimatedText 
              text="Impact" 
              className="text-2xl font-bold text-black"
            />
            <motion.p 
              className="text-gray-600 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              25% reduction in crashes, 30% faster emergency response, 40% less fuel consumption, and significant improvement in air quality through optimized traffic flow.
            </motion.p>
          </ScrollReveal>

          {/* Get Started */}
          <ScrollReveal className="space-y-4" delay={0.5}>
            <AnimatedText 
              text="Get Started" 
              className="text-2xl font-bold text-black"
            />
            <motion.button
              onClick={() => onNavigate('problem')}
              className="card-hover inline-flex items-center px-6 py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition-colors duration-200 shadow-lg hover:shadow-xl"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Solution
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight className="w-5 h-5 ml-2" />
              </motion.div>
            </motion.button>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

// Problem & Impact Page
const ProblemPage = () => {
  const stats = [
    { value: 'Top 10', title: 'Global Congestion', description: 'Indian cities consistently rank in the top 10 most congested globally.' },
    { value: '150k+', title: 'Annual Fatalities', description: 'Road accidents claim over 150,000 lives in India each year.' },
    { value: '40%', title: 'Fuel Wastage', description: 'A significant portion of fuel is wasted due to idling in traffic.' },
    { value: '2.5 PM', title: 'Air Pollution', description: 'Vehicular emissions are a primary contributor to urban air pollution.' },
  ];

  const problems = [
    {
      icon: <Car className="w-8 h-8 text-red-500" />,
      title: 'Severe Congestion',
      description: 'Major cities like Delhi and Bengaluru experience crippling traffic jams, leading to massive delays and economic loss.',
      stats: ['Average commute time increased by 50% in 5 years', 'Economic loss of billions annually']
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-yellow-500" />,
      title: 'High Accident Rates',
      description: 'Lack of proper traffic management and violation detection results in a high number of road accidents and fatalities.',
      stats: ['One of the highest road accident death rates globally', 'Pedestrian and cyclist safety is a major concern']
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-500" />,
      title: 'Environmental Impact',
      description: 'Increased vehicle idling and slow-moving traffic contribute significantly to air and noise pollution in urban centers.',
      stats: ['Major contributor to greenhouse gas emissions', 'Impacts public health and quality of life']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <ScrollReveal>
              <AnimatedText 
                text="The Traffic Crisis" 
                className="text-4xl md:text-6xl font-bold mb-6"
                animationType="words"
              />
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <motion.p 
                className="text-xl md:text-2xl text-red-100 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                India's urban areas face unprecedented traffic challenges affecting millions daily
              </motion.p>
            </ScrollReveal>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => (
                <ScrollReveal key={index} delay={0.1 * index}>
                  <motion.div 
                    className="card-hover bg-white/10 backdrop-blur-sm rounded-lg p-6"
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.15)"
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div 
                      className="text-3xl font-bold text-yellow-300 mb-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        delay: 0.5 + index * 0.1,
                        type: "spring",
                        stiffness: 200
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm font-semibold mb-1">{stat.title}</div>
                    <div className="text-xs text-red-100">{stat.description}</div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <AnimatedText 
              text="Critical Problems" 
              className="text-4xl font-bold text-black mb-4"
            />
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Understanding the scope and impact of traffic-related challenges in Indian cities
            </motion.p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <ScrollReveal key={index} delay={0.2 * index}>
                <motion.div 
                  className="card-hover bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ 
                    y: -10,
                    rotateY: 5,
                    scale: 1.02
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center mb-6">
                    <motion.div
                      whileHover={{ 
                        scale: 1.2,
                        rotate: 360
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      {problem.icon}
                    </motion.div>
                    <h3 className="text-2xl font-bold text-black ml-4">{problem.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{problem.description}</p>
                  <ul className="space-y-2">
                    {problem.stats.map((stat, statIndex) => (
                      <motion.li 
                        key={statIndex} 
                        className="flex items-center text-sm text-gray-700"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + statIndex * 0.1 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-yellow-500 rounded-full mr-3"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            delay: statIndex * 0.5
                          }}
                        />
                        {stat}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// System Architecture Page
const ArchitecturePage = () => {
  const layers = [
    {
      title: 'Data Sources',
      icon: <Eye className="w-6 h-6" />,
      items: ['CCTV Cameras', 'IR Sensors', 'IoT Devices', 'GPS Maps'],
      color: 'bg-blue-500',
      description: 'Real-time data collection from multiple sources'
    },
    {
      title: 'Preprocessing',
      icon: <Zap className="w-6 h-6" />,
      items: ['Kafka Streaming', 'YOLO Detection', 'ResNet Analysis', 'Sensor Fusion'],
      color: 'bg-green-500',
      description: 'Data cleaning and feature extraction'
    },
    {
      title: 'Analytics',
      icon: <BarChart3 className="w-6 h-6" />,
      items: ['DBSCAN Clustering', 'Pattern Recognition', 'Traffic Prediction', 'Anomaly Detection'],
      color: 'bg-purple-500',
      description: 'Advanced pattern analysis and prediction'
    },
    {
      title: 'Decision Engine',
      icon: <Zap className="w-6 h-6" />,
      items: ['Reinforcement Learning', 'Q-Learning', 'Policy Optimization', 'Multi-Agent System'],
      color: 'bg-yellow-500',
      description: 'AI-powered decision making system'
    },
    {
      title: 'Simulation',
      icon: <Car className="w-6 h-6" />,
      items: ['SUMO Integration', 'TraCI Interface', 'Scenario Testing', 'Performance Validation'],
      color: 'bg-red-500',
      description: 'Traffic simulation and validation'
    },
    {
      title: 'Signal Control',
      icon: <Siren className="w-6 h-6" />,
      items: ['Traffic Lights', 'Emergency Priority', 'Adaptive Timing', 'Coordination'],
      color: 'bg-indigo-500',
      description: 'Real-time traffic signal management'
    },
    {
      title: 'Dashboard',
      icon: <BarChart3 className="w-6 h-6" />,
      items: ['Real-time Monitoring', 'Alert System', 'Performance Metrics', 'Historical Data'],
      color: 'bg-teal-500',
      description: 'Comprehensive monitoring and reporting'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <AnimatedText 
            text="System Architecture" 
            className="text-4xl md:text-6xl font-bold text-black mb-6"
            animationType="words"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            A comprehensive layered approach to intelligent traffic management
          </motion.p>
        </ScrollReveal>

        <div className="space-y-6">
          {layers.map((layer, index) => (
            <ScrollReveal key={index} delay={0.1 * index}>
              <div className="relative">
                {/* Connection Line */}
                {index < layers.length - 1 && (
                  <motion.div 
                    className="absolute left-1/2 -bottom-3 w-0.5 h-6 bg-gray-300 transform -translate-x-0.5 z-10"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                  />
                )}
                
                <motion.div 
                  className="card-hover bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ 
                    y: -5,
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                  }}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    delay: 0.2 + index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  <div className="flex items-center mb-6">
                    <motion.div 
                      className={`${layer.color} text-white p-3 rounded-lg mr-4`}
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 360
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      {layer.icon}
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-black">{layer.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{layer.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {layer.items.map((item, itemIndex) => (
                      <motion.div 
                        key={itemIndex} 
                        className="bg-gray-50 rounded-lg p-4 text-center hover:bg-yellow-50 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          delay: 0.4 + index * 0.1 + itemIndex * 0.05,
                          type: "spring",
                          stiffness: 200
                        }}
                        whileHover={{ 
                          scale: 1.05,
                          backgroundColor: "#fefce8"
                        }}
                      >
                        <span className="text-sm font-medium text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

// Features & Innovations Page
const FeaturesPage = () => {
  const features = [
    {
      icon: <Eye className="w-8 h-8 text-blue-500" />,
      title: 'IR for Fog Detection',
      description: 'Advanced infrared sensors with 95% accuracy in low visibility conditions',
      innovation: 'Group-Line Pressure & Heat Mix technology',
      accuracy: 95
    },
    {
      icon: <Siren className="w-8 h-8 text-red-500" />,
      title: 'Ambulance Green Priority',
      description: '15-second area clearance for emergency vehicles',
      innovation: 'Dynamic priority queue management',
      accuracy: 92
    },
    {
      icon: <Shield className="w-8 h-8 text-green-500" />,
      title: 'Red-Light Violation Control',
      description: '25% reduction in crash rates through intelligent monitoring',
      innovation: 'Predictive violation detection',
      accuracy: 88
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-purple-500" />,
      title: 'Real-time Dashboard',
      description: 'Comprehensive monitoring and control interface',
      innovation: 'Multi-layer data visualization',
      accuracy: 99
    },
    {
      icon: <Cloud className="w-8 h-8 text-indigo-500" />,
      title: 'Edge + Cloud Scalability',
      description: 'Support for 1000+ nodes with hybrid architecture',
      innovation: 'Distributed processing framework',
      accuracy: 97
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: 'Adaptive Signal Control',
      description: 'Dynamic traffic light timing based on real-time conditions',
      innovation: 'Reinforcement learning optimization',
      accuracy: 94
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <AnimatedText 
            text="Features & Innovations" 
            className="text-4xl md:text-6xl font-bold text-black mb-6"
            animationType="words"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Cutting-edge technologies and innovative approaches to solve traffic management challenges
          </motion.p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={index} delay={0.1 * index}>
              <motion.div 
                className="card-hover bg-gray-50 rounded-xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-100"
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0.2 + index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
              >
                <div className="flex items-center mb-6">
                  <motion.div
                    whileHover={{ 
                      scale: 1.2,
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.6 }
                    }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-black ml-4">{feature.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
                
                {/* Accuracy Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Accuracy</span>
                    <span className="text-sm font-bold text-gray-900">{feature.accuracy}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${feature.accuracy}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
                
                <motion.div 
                  className="bg-yellow-50 border border-yellow-200 rounded-lg p-4"
                  whileHover={{ backgroundColor: "#fefce8" }}
                >
                  <div className="text-sm font-semibold text-yellow-800 mb-1">Innovation:</div>
                  <div className="text-sm text-yellow-700">{feature.innovation}</div>
                </motion.div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Key Innovation Highlight */}
        <ScrollReveal delay={0.8}>
          <motion.div 
            className="mt-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-8 text-white overflow-hidden relative"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Animated background elements */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.05, 0.15, 0.05]
              }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
            
            <div className="text-center relative z-10">
              <AnimatedText 
                text="Key Innovation: Group-Line Pressure & Heat Mix" 
                className="text-2xl font-bold mb-4"
                delay={0.2}
              />
              <motion.p 
                className="text-xl text-yellow-100 max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Revolutionary fog detection technology combining thermal imaging with pressure sensors for 
                <motion.span 
                  className="font-bold text-white"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                > 95% accuracy </motion.span>
                in adverse weather conditions
              </motion.p>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </div>
  );
};

// Results & Contact Page
const ResultsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', organization: '', message: '' });
  };

  const results = [
    { metric: 'Travel Time Reduction', before: '45 min', after: '28 min', improvement: '38%' },
    { metric: 'Crash Reduction', before: '150/month', after: '112/month', improvement: '25%' },
    { metric: 'Emergency Response', before: '12 min', after: '8 min', improvement: '33%' },
    { metric: 'Fuel Consumption', before: '100%', after: '60%', improvement: '40%' }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Results Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              Results & Impact
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Measurable improvements in traffic flow, safety, and environmental impact
            </p>
          </div>

          {/* Before vs After Table */}
          <div className="bg-gray-50 rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-black mb-8 text-center">Performance Comparison</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-6 font-bold text-black">Metric</th>
                    <th className="text-center py-4 px-6 font-bold text-red-600">Before</th>
                    <th className="text-center py-4 px-6 font-bold text-green-600">After</th>
                    <th className="text-center py-4 px-6 font-bold text-yellow-600">Improvement</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-white transition-colors">
                      <td className="py-4 px-6 font-semibold text-gray-800">{result.metric}</td>
                      <td className="py-4 px-6 text-center text-red-600 font-medium">{result.before}</td>
                      <td className="py-4 px-6 text-center text-green-600 font-medium">{result.after}</td>
                      <td className="py-4 px-6 text-center">
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
                          {result.improvement}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Test Results Visualization */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-black mb-6">Accuracy Metrics</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Vehicle Detection</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <motion.div 
                        className="bg-green-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: '94%' }}
                        transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                    <AnimatedCounter end={94} suffix="%" className="text-sm font-bold" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Fog Detection</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <motion.div 
                        className="bg-blue-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: '95%' }}
                        transition={{ delay: 0.7, duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                    <AnimatedCounter end={95} suffix="%" className="text-sm font-bold" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Emergency Detection</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <motion.div 
                        className="bg-red-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: '92%' }}
                        transition={{ delay: 0.9, duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                    <AnimatedCounter end={92} suffix="%" className="text-sm font-bold" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-black mb-6">Performance Gains</h4>
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  className="text-center p-4 bg-green-50 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: "#dcfce7" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <AnimatedCounter end={38} prefix="-" suffix="%" className="text-2xl font-bold text-green-600" />
                  <div className="text-sm text-gray-700">Travel Time</div>
                </motion.div>
                <motion.div 
                  className="text-center p-4 bg-blue-50 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: "#dbeafe" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <AnimatedCounter end={25} prefix="-" suffix="%" className="text-2xl font-bold text-blue-600" />
                  <div className="text-sm text-gray-700">Accidents</div>
                </motion.div>
                <motion.div 
                  className="text-center p-4 bg-purple-50 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: "#f3e8ff" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <AnimatedCounter end={40} prefix="-" suffix="%" className="text-2xl font-bold text-purple-600" />
                  <div className="text-sm text-gray-700">Fuel Waste</div>
                </motion.div>
                <motion.div 
                  className="text-center p-4 bg-yellow-50 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: "#fefce8" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <AnimatedCounter end={33} prefix="+" suffix="%" className="text-2xl font-bold text-yellow-600" />
                  <div className="text-sm text-gray-700">Response Speed</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <ScrollReveal>
          <section className="bg-gray-900 rounded-xl p-8 lg:p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <AnimatedText 
                  text="Contact for Demo" 
                  className="text-3xl font-bold mb-6"
                />
                <motion.p 
                  className="text-gray-300 mb-8 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Interested in implementing SUMO AI Traffic in your city? Get in touch for a personalized demonstration.
                </motion.p>
                
                <div className="space-y-4">
                  <motion.div 
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Mail className="w-5 h-5 text-yellow-500 mr-3" />
                    <span className="text-gray-300">eaglevision@miet.ac.in</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Phone className="w-5 h-5 text-yellow-500 mr-3" />
                    <span className="text-gray-300">+91 191 243 7678</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <MapPin className="w-5 h-5 text-yellow-500 mr-3" />
                    <span className="text-gray-300">MIET, University of Jammu</span>
                  </motion.div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name *
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your full name"
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 0 3px rgba(245, 158, 11, 0.1)"
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
                    placeholder="your.email@example.com"
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 0 3px rgba(245, 158, 11, 0.1)"
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label htmlFor="organization" className="block text-sm font-medium text-gray-300 mb-2">
                    Organization
                  </label>
                  <motion.input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your organization/company"
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 0 3px rgba(245, 158, 11, 0.1)"
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none transition-all duration-200"
                    placeholder="Tell us about your traffic management needs..."
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 0 3px rgba(245, 158, 11, 0.1)"
                    }}
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full bg-yellow-500 text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(245, 158, 11, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.span
                    animate={{ 
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                      backgroundSize: "200% 100%"
                    }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    Request Demo
                  </motion.span>
                </motion.button>
              </form>
            </div>
          </section>
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal>
          <footer className="mt-20 pt-8 border-t border-gray-200 text-center">
            <motion.p 
              className="text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Developed by <span className="font-semibold text-black">Eagle Vision</span>, 
              <span className="font-semibold text-black"> MIET</span>, 
              <span className="font-semibold text-black"> University of Jammu</span>
            </motion.p>
          </footer>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default App;