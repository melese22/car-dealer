export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  image_url: string;
  description: string;
  condition: string;
  featured: boolean;
  available: boolean;
  created_at: string;
}

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  phone: string;
  car_id?: string;
  message: string;
  created_at?: string;
}

export interface Database {
  public: {
    Tables: {
      cars: {
        Row: Car;
        Insert: Omit<Car, 'id' | 'created_at'>;
        Update: Partial<Omit<Car, 'id' | 'created_at'>>;
      };
      inquiries: {
        Row: Inquiry;
        Insert: Omit<Inquiry, 'id' | 'created_at'>;
        Update: Partial<Omit<Inquiry, 'id' | 'created_at'>>;
      };
    };
  };
}
