import React, { useState } from 'react';
import { Search, MapPin, Shield, Star, TrendingUp, Users, CheckCircle, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockProperties } from '../App';

interface HomePageProps {
  onPropertySelect: (property: any) => void;
  onNavigate: (page: string) => void;
}

export function HomePage({ onPropertySelect, onNavigate }: HomePageProps) {
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');

  // WhatsApp contact function
  const handleQuickContact = (contactName: string, phone: string, propertyTitle: string) => {
    const message = `Hi ${contactName}, I saw your property "${propertyTitle}" on DormDash and I'm interested. Can we discuss?`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSearch = () => {
    onNavigate('search');
  };

  const stats = [
    { label: 'Verified Properties', value: '2,500+', icon: Shield },
    { label: 'Happy Students', value: '15,000+', icon: Users },
    { label: 'Partner Universities', value: '150+', icon: CheckCircle },
    { label: 'Cities Covered', value: '36', icon: MapPin }
  ];

  const featuredProperties = mockProperties.slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="text-center space-y-6 sm:space-y-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
              Find Your Perfect
              <span className="block text-yellow-300">Student Accommodation</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto px-4">
              Connect with verified landlords and agents across Nigeria. Safe, affordable, and convenient housing for students.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-lg p-4 sm:p-6 max-w-4xl mx-auto shadow-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="sm:col-span-2 lg:col-span-2">
                  <label className="block text-sm text-gray-700 mb-2">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Enter city, state, or university"
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-sm text-gray-700 mb-2">Property Type</label>
                  <Select value={searchType} onValueChange={setSearchType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="hostel">Hostel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-1 flex items-end">
                  <Button onClick={handleSearch} className="w-full bg-blue-600 hover:bg-blue-700">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-3">
                <div className="p-2 sm:p-3 bg-blue-100 rounded-full">
                  <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                </div>
              </div>
              <div className="text-lg sm:text-2xl text-gray-900 mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-gray-900 mb-4">Featured Properties</h2>
          <p className="text-lg text-gray-600">
            Discover top-rated accommodations from verified landlords
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProperties.map((property) => (
            <Card key={property.id} className="group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-48 sm:h-52 object-cover rounded-t-lg"
                />
                {property.isBoostingActive && (
                  <Badge className="absolute top-2 right-2 bg-yellow-500 text-white">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {property.boostType === 'elite' ? 'Elite' : 
                     property.boostType === 'premium' ? 'Premium' : 'Basic'} Boost
                  </Badge>
                )}
                <div className="absolute bottom-2 left-2">
                  <Badge variant="secondary" className="bg-white/90 text-gray-800">
                    {property.type}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-4">
                <h3 className="text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {property.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl text-gray-900">₦{property.price.toLocaleString()}/year</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="text-sm text-gray-600">{property.safetyRating} ({property.reviews})</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    {property.landlord.verified && (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <Button 
                      size="sm" 
                      onClick={() => onPropertySelect(property)}
                      variant="outline"
                      className="w-full sm:flex-1"
                    >
                      View Details
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => handleQuickContact(
                        property.landlord.name, 
                        property.landlord.phone, 
                        property.title
                      )}
                      className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20B358] text-white px-3"
                      title="Quick WhatsApp contact"
                    >
                      <MessageCircle className="h-4 w-4 sm:mr-0 mr-2" />
                      <span className="sm:hidden">WhatsApp</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            onClick={() => onNavigate('search')}
            variant="outline" 
            size="lg"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            View All Properties
          </Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">
              Simple steps to find your ideal student accommodation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl">
                  1
                </div>
              </div>
              <h3 className="text-xl text-gray-900 mb-2">Search & Filter</h3>
              <p className="text-gray-600">
                Use our advanced filters to find properties that match your needs, budget, and preferred location.
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl">
                  2
                </div>
              </div>
              <h3 className="text-xl text-gray-900 mb-2">Contact & Visit</h3>
              <p className="text-gray-600">
                Connect directly with verified landlords and agents to arrange viewings and ask questions.
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl">
                  3
                </div>
              </div>
              <h3 className="text-xl text-gray-900 mb-2">Secure & Move In</h3>
              <p className="text-gray-600">
                Complete secure payments through our platform and enjoy your safe, verified accommodation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Ready to Find Your Student Home?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students who have found safe, affordable accommodation through StudentPad Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:space-x-4 justify-center">
            <Button 
              onClick={() => onNavigate('search')}
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 w-full sm:w-auto"
            >
              Start Searching
            </Button>
            <Button 
              onClick={() => onNavigate('boosting')}
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
            >
              List Your Property
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}