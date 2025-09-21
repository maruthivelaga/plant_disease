import React from 'react';
import TreeBackground from '../components/animations/TreeBackground';

const About = () => {
  const features = [
    {
      icon: '🔍',
      title: 'AI Disease Detection',
      description: 'Advanced machine learning algorithms analyze plant images to identify diseases with high accuracy and provide instant diagnostic results.',
      color: 'emerald'
    },
    {
      icon: '🌤️',
      title: 'Weather Intelligence',
      description: 'Real-time weather monitoring and predictive analytics help farmers prevent disease outbreaks and optimize crop management.',
      color: 'blue'
    },
    {
      icon: '🤖',
      title: 'Smart Assistant',
      description: 'Our AI-powered chatbot provides 24/7 expert advice on farming practices, disease prevention, and crop care.',
      color: 'purple'
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Comprehensive tracking of plant health history, treatment outcomes, and patterns to improve farming decisions.',
      color: 'amber'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Agriculture Scientist',
      image: '👩‍🔬',
      description: 'PhD in Plant Pathology, 15+ years in agricultural research and disease prevention.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Lead AI Engineer',
      image: '👨‍💻',
      description: 'Machine Learning expert specializing in computer vision and agricultural applications.'
    },
    {
      name: 'Elena Kowalski',
      role: 'UX/UI Designer',
      image: '👩‍🎨',
      description: 'Creating intuitive interfaces that make advanced farming technology accessible to everyone.'
    },
    {
      name: 'James Thompson',
      role: 'Field Operations',
      image: '👨‍🌾',
      description: 'Third-generation farmer ensuring our solutions work in real-world agricultural settings.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Farmers Helped', icon: '👨‍🌾' },
    { number: '200K+', label: 'Plants Analyzed', icon: '🌱' },
    { number: '95%', label: 'Accuracy Rate', icon: '🎯' },
    { number: '24/7', label: 'Support Available', icon: '🤖' }
  ];

  const getColorClasses = (color) => {
    const colors = {
      emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      purple: 'bg-purple-50 border-purple-200 text-purple-700',
      amber: 'bg-amber-50 border-amber-200 text-amber-700'
    };
    return colors[color] || colors.emerald;
  };

  return (
    <div className="page-container relative">
      <TreeBackground />

      <div className="content-container relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-slideInDown">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-6">
              <span className="text-4xl">🌱</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold gradient-text mb-6">
            About PlantCare
          </h1>
          <p className="text-xl text-emerald-700 max-w-3xl mx-auto leading-relaxed">
            Empowering farmers worldwide with AI-driven plant disease detection and smart farming solutions. 
            Our mission is to protect crops, increase yields, and promote sustainable agriculture for a healthier planet.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="card mb-16 text-center animate-slideInUp">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-600 mb-6">Our Mission</h2>
            <p className="text-lg text-emerald-700 leading-relaxed mb-8">
              To revolutionize agriculture through cutting-edge technology, making plant disease detection accessible, 
              accurate, and actionable for farmers of all scales. We believe that healthy crops lead to healthy communities 
              and a sustainable future.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="font-semibold text-emerald-700 mb-2">Precision</h3>
                <p className="text-sm text-emerald-600">Advanced AI algorithms provide accurate disease detection with 95%+ confidence rates.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🌍</div>
                <h3 className="font-semibold text-emerald-700 mb-2">Accessibility</h3>
                <p className="text-sm text-emerald-600">Making professional-grade plant diagnostics available to farmers everywhere.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🌱</div>
                <h3 className="font-semibold text-emerald-700 mb-2">Sustainability</h3>
                <p className="text-sm text-emerald-600">Promoting eco-friendly farming practices that protect both crops and the environment.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16 animate-fadeIn">
          <h2 className="text-3xl font-bold text-emerald-600 mb-12 text-center">
            Why Choose PlantCare?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`card card-hover ${getColorClasses(feature.color)}`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-5xl flex-shrink-0 animate-float" style={{animationDelay: `${index * 0.2}s`}}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-16 animate-slideInUp">
          <h2 className="text-3xl font-bold text-emerald-600 mb-12 text-center">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="card text-center bg-gradient-to-br from-emerald-50 to-lime-50">
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-emerald-600 mb-1">{stat.number}</div>
                <div className="text-sm text-emerald-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16 animate-fadeIn">
          <h2 className="text-3xl font-bold text-emerald-600 mb-12 text-center">
            Powered by Advanced Technology
          </h2>
          <div className="card">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-emerald-700 mb-6">
                  🧠 AI & Machine Learning
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">🔍</span>
                    <div>
                      <div className="font-semibold text-emerald-700">Computer Vision</div>
                      <div className="text-sm text-emerald-600">Deep learning models trained on millions of plant images</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">🌐</span>
                    <div>
                      <div className="font-semibold text-emerald-700">Neural Networks</div>
                      <div className="text-sm text-emerald-600">Advanced CNN architectures for accurate disease classification</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">📊</span>
                    <div>
                      <div className="font-semibold text-emerald-700">Data Analytics</div>
                      <div className="text-sm text-emerald-600">Real-time processing and pattern recognition algorithms</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-emerald-50 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">🧬</div>
                <h4 className="text-xl font-bold text-emerald-700 mb-2">
                  95%+ Accuracy
                </h4>
                <p className="text-emerald-600 text-sm">
                  Our AI models achieve industry-leading accuracy rates in plant disease detection, 
                  validated against expert diagnoses and field tests.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16 animate-slideInUp">
          <h2 className="text-3xl font-bold text-emerald-600 mb-12 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center card-hover">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-lg font-bold text-emerald-700 mb-1">{member.name}</h3>
                <div className="text-sm text-emerald-600 font-medium mb-3">{member.role}</div>
                <p className="text-xs text-emerald-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="card text-center bg-gradient-to-r from-emerald-600 to-lime-600 text-white animate-slideInUp">
          <div className="max-w-3xl mx-auto">
            <div className="text-5xl mb-6">🚀</div>
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Farming?</h2>
            <p className="text-xl mb-8 text-emerald-100">
              Join thousands of farmers who are already using PlantCare to protect their crops and increase yields.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = '/disease-recognition'}
                className="bg-white text-emerald-600 font-bold py-3 px-8 rounded-full hover:bg-emerald-50 transition-colors"
              >
                🔍 Try Disease Detection
              </button>
              <button
                onClick={() => window.location.href = '/chatbot'}
                className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-400 transition-colors"
              >
                🤖 Chat with AI Assistant
              </button>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-16 text-center text-emerald-600 animate-fadeIn">
          <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <span>📧</span>
              <span>support@plantcare.ai</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🌐</span>
              <span>www.plantcare.ai</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>📱</span>
              <span>+1 (555) PLANT-AI</span>
            </div>
          </div>
          <div className="mt-6 text-xs text-emerald-500">
            © 2025 PlantCare Technologies. All rights reserved. 
            Building the future of sustainable agriculture. 🌱
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
