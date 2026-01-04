import { useEffect, useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { supabase, Service } from '../lib/supabase';

interface ServicesProps {
  onBookService: (service: Service) => void;
}

export default function Services({ onBookService }: ServicesProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'software' | 'hardware'>('all');

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('category', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter(
    (service) => filter === 'all' || service.category === filter
  );

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.Wrench;
    return Icon;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-600 via-blue-600 to-sky-600 bg-clip-text text-transparent mb-4">Our Services</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your needs
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filter === 'all'
                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Services
          </button>
          <button
            onClick={() => setFilter('software')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filter === 'software'
                ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Software Development
          </button>
          <button
            onClick={() => setFilter('hardware')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filter === 'hardware'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Hardware Installation
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const Icon = getIcon(service.icon);
            const isSoftware = service.category === 'software';
            
            // Generate placeholder images based on service category
            const imageMap: { [key: string]: string } = {
              'Web Development': 'https://images.pexels.com/photos/4974922/pexels-photo-4974922.jpeg',
              'Mobile Apps': 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400',
              'E-commerce': 'https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=400',
              'API Development': 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
              'CCTV Systems': 'https://images.pexels.com/photos/2240771/pexels-photo-2240771.jpeg?auto=compress&cs=tinysrgb&w=400',
              'Smart Doors': 'https://images.pexels.com/photos/3571215/pexels-photo-3571215.jpeg?auto=compress&cs=tinysrgb&w=400',
              'Security': 'https://images.pexels.com/photos/5517829/pexels-photo-5517829.jpeg?auto=compress&cs=tinysrgb&w=400',
              'Installation': 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400',
            };
            
            const serviceImage = imageMap[service.name] || 'https://images.pexels.com/photos/3862632/pexels-photo-3862632.jpeg?auto=compress&cs=tinysrgb&w=400';
            
            return (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:transform hover:scale-105"
              >
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                  <img
                    src={serviceImage}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div className={`absolute top-4 right-4 w-14 h-14 rounded-full bg-gradient-to-br ${
                    isSoftware ? 'from-sky-500 to-sky-600' : 'from-yellow-500 to-yellow-600'
                  } flex items-center justify-center shadow-lg`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      isSoftware
                        ? 'bg-sky-100 text-sky-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {isSoftware ? 'Software' : 'Hardware'}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-600 group-hover:to-sky-600 transition-all duration-300">
                    {service.name}
                  </h3>
                  
                  <p className="text-slate-600 mb-4 leading-relaxed text-sm">{service.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <div>
                      <span className="text-xs text-slate-500">Starting from</span>
                      <div className={`text-xl font-bold bg-gradient-to-r ${
                        isSoftware ? 'from-sky-600 to-sky-700' : 'from-yellow-600 to-yellow-700'
                      } bg-clip-text text-transparent`}>
                        ${service.price.toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => onBookService(service)}
                      className={`px-6 py-3 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg text-sm ${
                        isSoftware
                          ? 'bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700'
                          : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700'
                      }`}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">No services found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
