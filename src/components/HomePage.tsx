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
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-700 text-white hero-section">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container-responsive py-8 sm:py-12 lg:py-20">
          <div className="text-center space-y-4 sm:space-y-6 lg:space-y-8">
            <h1 className="heading-responsive-lg leading-tight font-bold">
              Find Your Perfect
              <span className="block text-yellow-300 mt-2">Student Accommodation</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-blue-100 max-w-2xl mx-auto px-2 sm:px-4">
              Connect with verified landlords and agents across Nigeria. Safe, affordable, and convenient housing for students.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-lg p-3 sm:p-4 lg:p-6 max-w-4xl mx-auto shadow-2xl card-responsive">
              <div className="form-responsive">
                <div className="full-width">
                  <label className="block text-xs sm:text-sm text-gray-700 mb-2 font-medium">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    <Input
                      placeholder="Enter city, state, or university"
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="pl-9 sm:pl-10 h-11 sm:h-12 text-sm sm:text-base"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm text-gray-700 mb-2 font-medium">Property Type</label>
                  <Select value={searchType} onValueChange={setSearchType}>
                    <SelectTrigger className="h-11 sm:h-12 text-sm sm:text-base">
                      <SelectValue placeholder="Any type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="hostel">Hostel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} className="w-full bg-blue-600 hover:bg-blue-700 h-11 sm:h-12 touch-target text-sm sm:text-base font-medium">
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
      <section className="container-responsive">
        <div className="responsive-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))'}}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center card-responsive bg-white rounded-lg shadow-sm">
              <div className="flex justify-center mb-2 sm:mb-3">
                <div className="p-2 sm:p-3 bg-blue-100 rounded-full">
                  <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container-responsive">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="heading-responsive-md text-gray-900 mb-3 sm:mb-4 font-bold">Featured Properties</h2>
          <p className="text-base sm:text-lg text-gray-600">
            Discover top-rated accommodations from verified landlords
          </p>
        </div>

        <div className="responsive-grid">
          {featuredProperties.map((property) => (
            <Card key={property.id} className="group cursor-pointer hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-ratio-box" style={{paddingBottom: '60%'}}>
                <ImageWithFallback
                  src={property.images[0]}
                  alt={property.title}
                  className="rounded-t-lg"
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

              <CardContent className="p-3 sm:p-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {property.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
                  <span className="text-xs sm:text-sm line-clamp-1">{property.location}</span>
                </div>
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <span className="text-lg sm:text-xl font-bold text-gray-900">₦{property.price.toLocaleString()}/year</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400 mr-1" />
                    <span className="text-xs sm:text-sm text-gray-600">{property.safetyRating} ({property.reviews})</span>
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
                  <div className="mobile-stack sm:flex sm:flex-row sm:items-center sm:space-x-2">
                    <Button
                      size="sm"
                      onClick={() => onPropertySelect(property)}
                      variant="outline"
                      className="mobile-full-width sm:flex-1 touch-target text-xs sm:text-sm"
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
                      className="mobile-full-width sm:w-auto bg-[#25D366] hover:bg-[#20B358] text-white px-3 touch-target text-xs sm:text-sm"
                      title="Quick WhatsApp contact"
                    >
                      <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                      <span>WhatsApp</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Button
            onClick={() => onNavigate('search')}
            variant="outline"
            size="lg"
            className="border-blue-600 text-blue-600 hover:bg-blue-50 w-full sm:w-auto touch-target text-sm sm:text-base"
          >
            View All Properties
          </Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-12 sm:py-16">
        <div className="container-responsive">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="heading-responsive-md text-gray-900 mb-3 sm:mb-4 font-bold">How It Works</h2>
            <p className="text-base sm:text-lg text-gray-600">
              Simple steps to find your ideal student accommodation
            </p>
          </div>

          <div className="responsive-grid">
            <div className="text-center card-responsive bg-white rounded-lg shadow-sm">
              <div className="flex justify-center mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl font-bold">
                  1
                </div>
              </div>
              <h3 className="heading-responsive-sm text-gray-900 mb-2 font-semibold">Search & Filter</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Use our advanced filters to find properties that match your needs, budget, and preferred location.
              </p>
            </div>

            <div className="text-center card-responsive bg-white rounded-lg shadow-sm">
              <div className="flex justify-center mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl font-bold">
                  2
                </div>
              </div>
              <h3 className="heading-responsive-sm text-gray-900 mb-2 font-semibold">Contact & Visit</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Connect directly with verified landlords and agents to arrange viewings and ask questions.
              </p>
            </div>

            <div className="text-center card-responsive bg-white rounded-lg shadow-sm">
              <div className="flex justify-center mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl font-bold">
                  3
                </div>
              </div>
              <h3 className="heading-responsive-sm text-gray-900 mb-2 font-semibold">Secure & Move In</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Complete secure payments through our platform and enjoy your safe, verified accommodation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-12 sm:py-16">
        <div className="container-responsive max-w-4xl text-center">
          <h2 className="heading-responsive-md mb-3 sm:mb-4 font-bold">Ready to Find Your Student Home?</h2>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-6 sm:mb-8 px-2">
            Join thousands of students who have found safe, affordable accommodation through DormDash.
          </p>
          <div className="mobile-stack sm:flex sm:flex-row sm:gap-4 sm:justify-center">
            <Button
              onClick={() => onNavigate('search')}
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 mobile-full-width sm:w-auto touch-target text-sm sm:text-base font-medium"
            >
              Start Searching
            </Button>
            <Button
              onClick={() => onNavigate('boosting')}
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 mobile-full-width sm:w-auto touch-target text-sm sm:text-base font-medium"
            >
              List Your Property
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}