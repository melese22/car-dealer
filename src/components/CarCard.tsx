import { Calendar, Gauge, Fuel, Settings, Eye } from 'lucide-react';
import type { Car } from '../lib/types';

interface CarCardProps {
  car: Car;
  onViewDetails: (carId: string) => void;
}

export default function CarCard({ car, onViewDetails }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat('en-US').format(mileage) + ' km';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={car.image_url}
          alt={`${car.make} ${car.model}`}
          className="w-full h-48 object-cover"
        />
        {car.featured && (
          <span className="absolute top-2 right-2 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            Featured
          </span>
        )}
        {car.condition === 'New' && (
          <span className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            New
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {car.make} {car.model}
        </h3>
        <p className="text-2xl font-bold text-orange-600 mb-4">{formatPrice(car.price)}</p>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Gauge className="h-4 w-4 text-gray-400" />
            <span>{formatMileage(car.mileage)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Fuel className="h-4 w-4 text-gray-400" />
            <span>{car.fuel_type}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Settings className="h-4 w-4 text-gray-400" />
            <span>{car.transmission}</span>
          </div>
        </div>

        <button
          onClick={() => onViewDetails(car.id)}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 flex items-center justify-center space-x-2"
        >
          <Eye className="h-4 w-4" />
          <span>View Details</span>
        </button>
      </div>
    </div>
  );
}
