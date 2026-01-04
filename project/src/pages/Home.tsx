import { ArrowRight, Code, Smartphone, Camera, DoorOpen, Shield, Zap, Lightbulb, Globe } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: Code,
      title: 'Software Development',
      description: 'Custom web and mobile applications built with cutting-edge technology',
      color: 'from-yellow-400 to-yellow-600',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      image: 'https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: Camera,
      title: 'Security Systems',
      description: 'Professional CCTV installation with 24/7 monitoring capabilities',
      color: 'from-sky-400 to-sky-600',
      bgColor: 'bg-sky-50',
      iconColor: 'text-sky-600',
      image: 'https://images.pexels.com/photos/2240771/pexels-photo-2240771.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: DoorOpen,
      title: 'Smart Access',
      description: 'Automated door and gate systems with advanced security features',
      color: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      image: 'https://images.pexels.com/photos/3571215/pexels-photo-3571215.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: Smartphone,
      title: 'Mobile Solutions',
      description: 'Native and cross-platform apps for iOS and Android devices',
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime guarantee',
      color: 'from-sky-500 to-blue-600',
      bgColor: 'bg-sky-50',
      iconColor: 'text-blue-600',
      image: 'https://images.pexels.com/photos/5517829/pexels-photo-5517829.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality',
      color: 'from-yellow-500 to-yellow-700',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-700',
      image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Transform Your Business with
              <span className="block bg-gradient-to-r from-yellow-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Technology & Innovation
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Leading provider of software development and smart hardware installation services
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('services')}
                className="group px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-slate-900 font-semibold rounded-lg shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-sky-500/20 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-sky-400/50 hover:bg-sky-500/30 transition-all duration-300"
              >
                Get in Touch
              </button>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
                >
                  {/* Image Section */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    {/* Icon Overlay */}
                    <div className={`absolute top-4 right-4 w-14 h-14 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-600 group-hover:to-sky-600 transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
                    
                    {/* Bottom Badge */}
                    <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${feature.color} text-white`}>
                        Learn More
                      </span>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color}`}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-yellow-500/10 to-sky-500/10 border-y border-yellow-500/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Makezy Tech?</h2>
            <p className="text-gray-300 text-lg">We deliver excellence in every project</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-yellow-500/30">
              <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent mb-2">40+</div>
              <div className="text-gray-300">Projects Completed</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-sky-500/30">
              <div className="text-4xl font-bold bg-gradient-to-r from-sky-400 to-sky-600 bg-clip-text text-transparent mb-2">30+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-blue-500/30">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">10+</div>
              <div className="text-gray-300">Team Members</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-yellow-500/30">
              <div className="text-4xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-700 bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-gray-300">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
