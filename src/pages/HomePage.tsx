import { useEffect, useState } from 'react';
import { Car as CarType } from '../lib/types';
import { supabase } from '../lib/supabase';
import CarCard from '../components/CarCard';
import { ChevronRight, Star, Shield, Clock } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string, carId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [featuredCars, setFeaturedCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedCars();
  }, []);

  const fetchFeaturedCars = async () => {
    try {
      const { data, error } = await supabase
        .from('cars')
        .select('*')
        .eq('featured', true)
        .eq('available', true)
        .order('created_at', { ascending: false })
        .limit(6);

      if (error) throw error;
      setFeaturedCars(data || []);
    } catch (error) {
      console.error('Error fetching featured cars:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Welcome to <span className="text-orange-500">AutoHub Addis</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Ethiopia's Premier Car Dealership in Addis Ababa
            </p>
            <button
              onClick={() => onNavigate('cars')}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <span>Browse Our Cars</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <Star className="h-8 w-8 text-orange-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Vehicles</h3>
              <p className="text-gray-600">
                Carefully inspected and certified cars meeting highest standards
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <Shield className="h-8 w-8 text-orange-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Trusted Service</h3>
              <p className="text-gray-600">
                Over 10 years serving the Addis Ababa community with excellence
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <Clock className="h-8 w-8 text-orange-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Process</h3>
              <p className="text-gray-600">
                Quick and hassle-free car buying experience with full support
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Vehicles</h2>
            <p className="text-xl text-gray-600">
              Discover our handpicked selection of premium cars
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading vehicles...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {featuredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    onViewDetails={(carId) => onNavigate('car-details', carId)}
                  />
                ))}
              </div>
              <div className="text-center">
                <button
                  onClick={() => onNavigate('cars')}
                  className="inline-flex items-center space-x-2 text-orange-600 hover:text-orange-700 font-semibold text-lg"
                >
                  <span>View All Vehicles</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Find Your Dream Car?</h2>
          <p className="text-xl mb-8">
            Visit our showroom or contact us today for personalized assistance
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white text-orange-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
