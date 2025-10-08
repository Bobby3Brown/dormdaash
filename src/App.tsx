import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Users, Shield, Star, Menu, X, User, Building, Settings, ChevronDown } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { HomePage } from './components/HomePage';
import { PropertySearch } from './components/PropertySearch';
import { PropertyDetail } from './components/PropertyDetail';
import { LandlordDashboard } from './components/LandlordDashboard';
import { AgentDashboard } from './components/AgentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthPage } from './components/AuthPage';
import { BoostingServices } from './components/BoostingServices';

// Mock data
export const mockProperties = [
  {
    id: 1,
    title: "Modern 2-Bedroom Apartment Near University of Lagos",
    location: "Akoka, Lagos State",
    price: 120000,
    type: "apartment",
    images: ["https://images.unsplash.com/photo-1645107367135-7ade05376280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyME5pZ2VyaWF8ZW58MXx8fHwxNzU4ODEyNzcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    amenities: ["wifi", "electricity", "water", "parking"],
    landlord: { name: "Mr. Adebayo Johnson", verified: true, phone: "+234 801 234 5678" },
    agent: { name: "Sarah Okafor", verified: true, phone: "+234 803 456 7890" },
    safetyRating: 4.2,
    reviews: 28,
    description: "Beautiful 2-bedroom apartment with modern amenities, 10 minutes walk to UNILAG campus.",
    isBoostingActive: true,
    boostType: "premium",
    analytics: {
      totalViews: 1247,
      weeklyViews: 89,
      monthlyViews: 387,
      totalClicks: 234,
      weeklyClicks: 18,
      monthlyClicks: 76,
      phoneClicks: 45,
      emailClicks: 31,
      directionsClicks: 12,
      inquiries: 23,
      dailyViews: [12, 15, 8, 22, 18, 25, 14],
      peakHours: [9, 14, 19, 21],
      sources: {
        search: 65,
        direct: 20,
        boosted: 15
      }
    }
  },
  {
    id: 2,
    title: "Student Hostel - University of Ibadan",
    location: "UI Campus, Ibadan, Oyo State",
    price: 80000,
    type: "hostel",
    images: ["https://images.unsplash.com/photo-1667053313009-9fc56bbd9b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaG9zdGVsJTIwYWNjb21tb2RhdGlvbnxlbnwxfHx8fDE3NTg4MTI3Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    amenities: ["wifi", "electricity", "water", "security"],
    landlord: { name: "Mrs. Funmi Adeleke", verified: true, phone: "+234 805 123 4567" },
    agent: { name: "David Okoro", verified: true, phone: "+234 807 890 1234" },
    safetyRating: 4.5,
    reviews: 45,
    description: "Safe and secure hostel accommodation within UI campus with 24/7 security.",
    isBoostingActive: false,
    boostType: null,
    analytics: {
      totalViews: 856,
      weeklyViews: 42,
      monthlyViews: 198,
      totalClicks: 167,
      weeklyClicks: 8,
      monthlyClicks: 34,
      phoneClicks: 28,
      emailClicks: 19,
      directionsClicks: 8,
      inquiries: 15,
      dailyViews: [6, 8, 5, 12, 9, 14, 7],
      peakHours: [10, 15, 20],
      sources: {
        search: 78,
        direct: 22,
        boosted: 0
      }
    }
  },
  {
    id: 3,
    title: "3-Bedroom House - Near Covenant University",
    location: "Ota, Ogun State",
    price: 200000,
    type: "house",
    images: ["https://images.unsplash.com/photo-1720608594472-bc29045eef28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwTmlnZXJpYXxlbnwxfHx8fDE3NTg4MTI3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    amenities: ["wifi", "electricity", "water", "parking", "generator"],
    landlord: { name: "Dr. Emmanuel Eze", verified: true, phone: "+234 802 345 6789" },
    agent: { name: "Grace Adeolu", verified: true, phone: "+234 809 567 8901" },
    safetyRating: 4.0,
    reviews: 15,
    description: "Spacious 3-bedroom house perfect for sharing, close to Covenant University.",
    isBoostingActive: true,
    boostType: "elite",
    analytics: {
      totalViews: 2156,
      weeklyViews: 156,
      monthlyViews: 687,
      totalClicks: 445,
      weeklyClicks: 32,
      monthlyClicks: 142,
      phoneClicks: 67,
      emailClicks: 45,
      directionsClicks: 30,
      inquiries: 38,
      dailyViews: [22, 28, 19, 35, 31, 42, 26],
      peakHours: [8, 13, 18, 20],
      sources: {
        search: 45,
        direct: 25,
        boosted: 30
      }
    }
  }
];

export const mockUser = {
  id: 1,
  name: "John Doe", 
  email: "john@example.com",
  role: "landlord", // student, landlord, agent, admin
  verified: true
};

// Additional mock users for testing
export const mockUsers = {
  student: { id: 1, name: "Sarah Student", email: "sarah@student.com", role: "student", verified: true },
  landlord: { id: 2, name: "Mr. Landlord", email: "landlord@property.com", role: "landlord", verified: true },
  agent: { id: 3, name: "Jane Agent", email: "jane@agent.com", role: "agent", verified: true },
  admin: { id: 4, name: "Admin User", email: "admin@dormdash.com", role: "admin", verified: true }
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [user, setUser] = useState(mockUsers.landlord);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Properties', id: 'search' },
    { name: 'Services', id: 'boosting' },
    { name: 'About', id: 'about' },
  ];

  const handlePropertySelect = (property) => {
    setSelectedProperty(property);
    setCurrentPage('property-detail');
  };

  const handleUserRoleChange = (role) => {
    // Update user with appropriate mock user data for the role
    const newUser = mockUsers[role] || { ...user, role };
    setUser(newUser);
    
    // Automatically navigate to appropriate dashboard for landlords/agents/admin
    if (role === 'landlord') {
      setCurrentPage('landlord-dashboard');
    } else if (role === 'agent') {
      setCurrentPage('agent-dashboard');
    } else if (role === 'admin') {
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('home');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPropertySelect={handlePropertySelect} onNavigate={setCurrentPage} />;
      case 'search':
        return <PropertySearch onPropertySelect={handlePropertySelect} />;
      case 'property-detail':
        return <PropertyDetail property={selectedProperty} onBack={() => setCurrentPage('search')} />;
      case 'landlord-dashboard':
        return <LandlordDashboard user={user} />;
      case 'agent-dashboard':
        return <AgentDashboard user={user} />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'auth':
        return <AuthPage onAuth={(userData) => { setUser(userData); setCurrentPage('home'); }} />;
      case 'boosting':
        return <BoostingServices />;
      default:
        return <HomePage onPropertySelect={handlePropertySelect} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container-responsive">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo Section */}
            <div className="flex items-center">
              <button
                onClick={() => setCurrentPage('home')}
                className="flex items-center space-x-2 sm:space-x-3 group touch-target"
              >
                <div className="bg-blue-600 p-1.5 sm:p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
                  <Building className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl text-gray-900 font-semibold">DormDash</span>
              </button>
            </div>

            {/* Center Navigation */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 touch-target ${
                    currentPage === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {user ? (
                <>
                  {/* Role Switcher - For demo purposes */}
                  <div className="hidden lg:block">
                    <Select value={user.role} onValueChange={handleUserRoleChange}>
                      <SelectTrigger className="w-24 lg:w-28 text-xs border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="landlord">Landlord</SelectItem>
                        <SelectItem value="agent">Agent</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Dashboard Button */}
                  {(user.role === 'landlord' || user.role === 'agent' || user.role === 'admin') && (
                    <Button
                      onClick={() => setCurrentPage(
                        user.role === 'landlord' ? 'landlord-dashboard' :
                        user.role === 'agent' ? 'agent-dashboard' : 'admin-dashboard'
                      )}
                      className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white px-3 lg:px-4 py-2 rounded-lg font-medium text-sm touch-target"
                    >
                      Dashboard
                    </Button>
                  )}

                  {/* User Profile Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="hidden md:flex items-center space-x-2 border-gray-200 hover:bg-gray-50"
                      >
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm text-blue-600 font-medium">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-gray-700">{user.name}</span>
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => setCurrentPage('auth')}>
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={handleLogout}
                        className="text-red-600 focus:text-red-600"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <Button
                  onClick={() => setCurrentPage('auth')}
                  className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white px-4 lg:px-6 py-2 rounded-lg font-medium text-sm touch-target"
                >
                  Login
                </Button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors touch-target"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-white shadow-lg">
            <div className="px-4 pt-2 pb-3 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block px-4 py-3 text-base w-full text-left rounded-lg transition-all touch-target ${
                    currentPage === item.id
                      ? 'text-blue-600 bg-blue-50 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              
              {user && (
                <>
                  <div className="px-4 py-2 border-t mt-2 pt-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                      </div>
                    </div>
                    
                    {/* Dashboard link for mobile */}
                    {(user.role === 'landlord' || user.role === 'agent' || user.role === 'admin') && (
                      <button
                        onClick={() => {
                          setCurrentPage(
                            user.role === 'landlord' ? 'landlord-dashboard' : 
                            user.role === 'agent' ? 'agent-dashboard' : 'admin-dashboard'
                          );
                          setIsMenuOpen(false);
                        }}
                        className="block w-full px-4 py-3 text-left text-blue-600 bg-blue-50 rounded-lg mb-2 font-medium"
                      >
                        Dashboard
                      </button>
                    )}
                    
                    <button
                      onClick={() => {
                        setCurrentPage('auth');
                        setIsMenuOpen(false);
                      }}
                      className="block w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg mb-2"
                    >
                      Profile & Settings
                    </button>
                    
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="block w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-lg font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}

              {!user && (
                <div className="px-4 py-2 border-t mt-2 pt-4">
                  <button
                    onClick={() => {
                      setCurrentPage('auth');
                      setIsMenuOpen(false);
                    }}
                    className="block w-full px-4 py-3 text-center bg-blue-600 text-white rounded-lg font-medium"
                  >
                    Login
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12 sm:mt-16">
        <div className="container-responsive py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                <Building className="h-5 w-5 sm:h-6 sm:w-6 text-blue-400" />
                <span className="text-base sm:text-lg font-semibold">DormDash</span>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">
                Connecting Nigerian students with verified accommodation nationwide.
              </p>
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4">For Students</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Find Accommodation</a></li>
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Safety Ratings</a></li>
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4">For Landlords</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">List Property</a></li>
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Boosting Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4">Support</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors touch-target block py-1">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-gray-400">
            <p>&copy; 2024 DormDash. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;