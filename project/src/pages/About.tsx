import { Target, Eye, Award, Users, TrendingUp, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower businesses with innovative technology solutions that drive growth and efficiency',
      image: 'https://images.pexels.com/photos/3862632/pexels-photo-3862632.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading technology partner trusted by businesses worldwide for digital transformation',
      image: 'https://images.pexels.com/photos/3184305/pexels-photo-3184305.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-sky-500 to-sky-600',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in every project, ensuring quality and reliability',
      image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our success. We build lasting partnerships based on trust and results',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We stay ahead of technology trends to provide cutting-edge solutions',
      image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-sky-400 to-blue-600',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do and it shows in the quality of our work',
      image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-yellow-500 to-yellow-700',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">About Makezy Tech Innovation</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Your trusted partner in digital transformation and smart technology solutions
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Makezy Tech innovation is a full-service technology company specializing in software development and smart hardware installation. Founded with a vision to bridge the gap between businesses and technology, we've grown into a trusted partner for organizations of all sizes.
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Our team of expert developers, engineers, and technicians brings years of experience in delivering innovative solutions. From custom web applications to sophisticated smart home systems, we handle every project with precision and care.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We believe in building long-term relationships with our clients by delivering exceptional results, providing ongoing support, and staying committed to their success.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Expertise</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">💻</span>
                  <div>
                    <div className="font-semibold">Software Development</div>
                    <div className="text-cyan-100">Web & mobile applications</div>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">📱</span>
                  <div>
                    <div className="font-semibold">E-commerce Solutions</div>
                    <div className="text-cyan-100">Complete online stores</div>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">📹</span>
                  <div>
                    <div className="font-semibold">Security Systems</div>
                    <div className="text-cyan-100">CCTV & surveillance</div>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🏠</span>
                  <div>
                    <div className="font-semibold">Smart Home</div>
                    <div className="text-cyan-100">Automation & control</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-yellow-600 via-blue-600 to-sky-600 bg-clip-text text-transparent mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group hover:transform hover:scale-105 cursor-pointer"
                >
                  {/* Image Section */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    
                    {/* Icon Overlay */}
                    <div className={`absolute top-4 right-4 w-14 h-14 rounded-full bg-gradient-to-br ${value.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-600 group-hover:to-sky-600 transition-all duration-300">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 via-sky-500 to-blue-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-slate-50">
            Let's discuss how we can help transform your business with technology
          </p>
          <button className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-lg">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
