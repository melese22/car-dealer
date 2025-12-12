import { Car, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Car className="h-8 w-8 text-orange-500" />
              <span className="font-bold text-xl">AutoHub Addis</span>
            </div>
            <p className="text-gray-400 mb-4">
              Ethiopia's premier car dealership, offering quality vehicles and exceptional service in Addis Ababa.
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <MessageCircle className="h-5 w-5 text-green-500" />
              <span>WhatsApp: +251 911 234 567</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact Information</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-orange-500 mt-1" />
                <div>
                  <p>Bole Road, Near Edna Mall</p>
                  <p>Addis Ababa, Ethiopia</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-orange-500" />
                <a href="tel:+251911234567" className="hover:text-orange-500">
                  +251 911 234 567
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-orange-500" />
                <a href="mailto:info@autohubaddis.com" className="hover:text-orange-500">
                  info@autohubaddis.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Opening Hours</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex justify-between">
                <span>Monday - Friday:</span>
                <span>8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span>9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span>10:00 AM - 3:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} AutoHub Addis. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
