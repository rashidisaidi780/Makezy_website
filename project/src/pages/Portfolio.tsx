import { ExternalLink, Code, Smartphone, ShoppingCart, Building2 } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Software Development',
      description: 'Full-featured online marketplace with payment integration and inventory management',
      image: 'https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: ShoppingCart,
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    },
    {
      title: 'Corporate Website Redesign',
      category: 'Software Development',
      description: 'Modern, responsive website for a Fortune 500 company with CMS integration',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Building2,
      tags: ['Next.js', 'TypeScript', 'Tailwind'],
    },
    {
      title: 'Mobile Banking App',
      category: 'Software Development',
      description: 'Secure banking application with biometric authentication and real-time transactions',
      image: 'https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Smartphone,
      tags: ['React Native', 'Firebase', 'Banking API'],
    },
    {
      title: 'Smart Office Security',
      category: 'Hardware Installation',
      description: '24-camera CCTV system with facial recognition and remote monitoring',
      image: 'https://images.pexels.com/photos/2240771/pexels-photo-2240771.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Code,
      tags: ['CCTV', 'AI Recognition', 'Cloud Storage'],
    },
    {
      title: 'Residential Smart Home',
      category: 'Hardware Installation',
      description: 'Complete home automation including doors, gates, lighting, and climate control',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Code,
      tags: ['Smart Locks', 'Automation', 'IoT'],
    },
    {
      title: 'Healthcare Management System',
      category: 'Software Development',
      description: 'Patient management platform with appointment scheduling and medical records',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Code,
      tags: ['Vue.js', 'Python', 'HIPAA Compliant'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-600 via-blue-600 to-sky-600 bg-clip-text text-transparent mb-4">Our Portfolio</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Explore our successful projects across software development and hardware installation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isSoftware = project.category === 'Software Development';
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className={`inline-block px-3 py-1 text-white text-xs font-semibold rounded-full ${
                      isSoftware
                        ? 'bg-gradient-to-r from-sky-500 to-sky-600'
                        : 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                    }`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                    <ExternalLink className={`h-5 w-5 transition-colors ${
                      isSoftware ? 'text-sky-400 group-hover:text-sky-600' : 'text-yellow-400 group-hover:text-yellow-600'
                    }`} />
                  </div>
                  <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          isSoftware
                            ? 'bg-sky-100 text-sky-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-yellow-500 via-sky-500 to-blue-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Want to See Your Project Here?</h2>
          <p className="text-xl mb-8 text-slate-50">
            Let's work together to bring your vision to life
          </p>
          <button className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-lg">
            Start Your Project
          </button>
        </div>
      </div>
    </div>
  );
}
