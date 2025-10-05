import React, { useState, useMemo } from 'react';
import { ShoppingCart, Search, Menu, X, Filter, Plus, Minus, Trash2, Star, Leaf, Truck, Shield, Users, Phone, Mail, MapPin, Facebook, Instagram, Twitter, MessageCircle, User, Lock, Package, BarChart3, CheckCircle2, Award, Clock, Heart, Flower2, TreePine, Sparkles, Crown, LogIn, LogOut, UserPlus } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Separator } from './components/ui/separator';
import { Textarea } from './components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// Mock product data with Indian vegetables and HD images
const products = [
  {
    id: 1,
    name: 'Premium Tomatoes',
    price: 45,
    originalPrice: 60,
    unit: 'per kg',
    category: 'Seasonal Vegetables',
    image: 'https://images.unsplash.com/photo-1592924625601-63601e1bca95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHRvbWF0b2VzJTIwaGQlMjBjbG9zZXVwfGVufDF8fHx8MTc1OTM4OTkzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Farm-fresh, juicy red tomatoes - Premium quality',
    rating: 4.5,
    inStock: true,
    stock: 50,
    isPopular: true,
    deliveryTime: '10 mins',
    origin: 'Pune Farms'
  },
  {
    id: 2,
    name: 'Organic Potatoes',
    price: 30,
    originalPrice: 40,
    unit: 'per kg',
    category: 'Root Vegetables',
    image: 'https://images.unsplash.com/photo-1655558131320-b7d6d3686e8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHBvdGF0b2VzJTIwaGQlMjBxdWFsaXR5fGVufDF8fHx8MTc1OTM4OTkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh farm potatoes perfect for Indian cooking',
    rating: 4.3,
    inStock: true,
    stock: 100,
    isPopular: false,
    deliveryTime: '10 mins',
    origin: 'Karnataka'
  },
  {
    id: 3,
    name: 'Desi Red Onions',
    price: 40,
    originalPrice: 50,
    unit: 'per kg',
    category: 'Root Vegetables',
    image: 'https://images.unsplash.com/photo-1594100585731-c41826948ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9uaW9ucyUyMGhkJTIwY2xvc2V1cHxlbnwxfHx8fDE3NTkzODk5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Premium quality desi red onions',
    rating: 4.4,
    inStock: true,
    stock: 80,
    isPopular: true,
    deliveryTime: '8 mins',
    origin: 'Maharashtra'
  },
  {
    id: 4,
    name: 'Fresh Cauliflower',
    price: 50,
    originalPrice: 65,
    unit: 'per piece',
    category: 'Seasonal Vegetables',
    image: 'https://images.unsplash.com/photo-1613743983303-b3e89f8a2b80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhdWxpZmxvd2VyJTIwaGQlMjBxdWFsaXR5fGVufDF8fHx8MTc1OTM4OTk0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh white cauliflower heads',
    rating: 4.6,
    inStock: true,
    stock: 25,
    isPopular: false,
    deliveryTime: '12 mins',
    origin: 'Punjab'
  },
  {
    id: 5,
    name: 'Patta Gobhi',
    price: 35,
    originalPrice: 45,
    unit: 'per piece',
    category: 'Leafy Greens',
    image: 'https://images.unsplash.com/photo-1662318183333-971ae1658e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhYmJhZ2UlMjB2ZWdldGFibGUlMjBoZHxlbnwxfHx8fDE3NTkzODk5NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh green cabbage - Indian variety',
    rating: 4.2,
    inStock: true,
    stock: 30,
    isPopular: false,
    deliveryTime: '10 mins',
    origin: 'Himachal Pradesh'
  },
  {
    id: 6,
    name: 'Shimla Mirch',
    price: 80,
    originalPrice: 100,
    unit: 'per kg',
    category: 'Exotic Veggies',
    image: 'https://images.unsplash.com/photo-1589719325925-24d207b420cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWxsJTIwcGVwcGVycyUyMGNvbG9yZnVsJTIwaGR8ZW58MXx8fHwxNzU5Mzg5OTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Colorful bell peppers from Shimla',
    rating: 4.7,
    inStock: true,
    stock: 20,
    isPopular: true,
    deliveryTime: '15 mins',
    origin: 'Himachal Pradesh'
  },
  {
    id: 7,
    name: 'French Beans',
    price: 60,
    originalPrice: 75,
    unit: 'per kg',
    category: 'Seasonal Vegetables',
    image: 'https://images.unsplash.com/photo-1642864106922-f79b4aea18b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdyZWVuJTIwYmVhbnMlMjBoZHxlbnwxfHx8fDE3NTkzODk5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh green French beans',
    rating: 4.4,
    inStock: true,
    stock: 15,
    isPopular: false,
    deliveryTime: '10 mins',
    origin: 'Kerala'
  },
  {
    id: 8,
    name: 'Desi Gajar',
    price: 55,
    originalPrice: 70,
    unit: 'per kg',
    category: 'Root Vegetables',
    image: 'https://images.unsplash.com/photo-1675501342142-d7337a30a038?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHMlMjBoZCUyMHF1YWxpdHl8ZW58MXx8fHwxNzU5Mzg5OTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Sweet orange carrots - Desi variety',
    rating: 4.5,
    inStock: true,
    stock: 40,
    isPopular: true,
    deliveryTime: '8 mins',
    origin: 'Rajasthan'
  },
  {
    id: 9,
    name: 'Chukandar',
    price: 65,
    originalPrice: 80,
    unit: 'per kg',
    category: 'Root Vegetables',
    image: 'https://images.unsplash.com/photo-1526473037886-be7cbc5b392c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJlZXRyb290JTIwaGQlMjBjbG9zZXVwfGVufDF8fHx8MTc1OTM4OTk1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh red beetroot - Indian variety',
    rating: 4.3,
    inStock: true,
    stock: 25,
    isPopular: false,
    deliveryTime: '12 mins',
    origin: 'Uttar Pradesh'
  },
  {
    id: 10,
    name: 'Desi Palak',
    price: 25,
    originalPrice: 35,
    unit: 'per bunch',
    category: 'Leafy Greens',
    image: 'https://images.unsplash.com/photo-1658315216383-0981970a596b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNwaW5hY2glMjBsZWF2ZXMlMjBoZHxlbnwxfHx8fDE3NTkzODk5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh green spinach leaves - Desi variety',
    rating: 4.6,
    inStock: true,
    stock: 50,
    isPopular: true,
    deliveryTime: '8 mins',
    origin: 'Punjab'
  },
  {
    id: 11,
    name: 'Hara Dhaniya',
    price: 20,
    originalPrice: 30,
    unit: 'per bunch',
    category: 'Leafy Greens',
    image: 'https://images.unsplash.com/photo-1720276363063-b2872feaed88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNvcmlhbmRlciUyMGNpbGFudHJvJTIwaGR8ZW58MXx8fHwxNzU5Mzg5OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh coriander leaves - Premium quality',
    rating: 4.4,
    inStock: true,
    stock: 40,
    isPopular: false,
    deliveryTime: '8 mins',
    origin: 'Gujarat'
  },
  {
    id: 12,
    name: 'Broccoli',
    price: 120,
    originalPrice: 150,
    unit: 'per piece',
    category: 'Exotic Veggies',
    image: 'https://images.unsplash.com/photo-1609190756694-1580c87618eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJyb2Njb2xpJTIwaGQlMjBxdWFsaXR5fGVufDF8fHx8MTc1OTM4OTk2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh green broccoli - Premium grade',
    rating: 4.8,
    inStock: true,
    stock: 15,
    isPopular: true,
    deliveryTime: '15 mins',
    origin: 'Kashmir'
  },
  {
    id: 13,
    name: 'Adrak',
    price: 200,
    originalPrice: 250,
    unit: 'per kg',
    category: 'Root Vegetables',
    image: 'https://images.unsplash.com/photo-1617361110124-dd266725bc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdpbmdlciUyMHJvb3QlMjBoZHxlbnwxfHx8fDE3NTkzODk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fresh ginger root - Aromatic and pure',
    rating: 4.7,
    inStock: true,
    stock: 10,
    isPopular: false,
    deliveryTime: '10 mins',
    origin: 'Kerala'
  }
];

const categories = ['All', 'Leafy Greens', 'Root Vegetables', 'Exotic Veggies', 'Seasonal Vegetables'];

interface CartItem {
  id: number;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  image: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  unit: string;
  category: string;
  image: string;
  description: string;
  rating: number;
  inStock: boolean;
  stock: number;
  isPopular: boolean;
  deliveryTime: string;
  origin: string;
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'products' | 'cart' | 'checkout' | 'about' | 'contact' | 'admin' | 'login' | 'signup'>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [adminCredentials, setAdminCredentials] = useState({ username: '', password: '' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    paymentMethod: 'upi'
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = 
        priceFilter === 'all' ||
        (priceFilter === 'under-50' && product.price < 50) ||
        (priceFilter === '50-100' && product.price >= 50 && product.price <= 100) ||
        (priceFilter === 'over-100' && product.price > 100);
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchTerm, selectedCategory, priceFilter]);

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, {
          id: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          quantity: 1,
          image: product.image
        }];
      }
    });
  };

  const updateCartQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== id));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your order has been placed successfully. Our team will contact you soon.');
    setCart([]);
    setCurrentPage('home');
    setCheckoutForm({
      name: '',
      email: '',
      mobile: '',
      address: '',
      paymentMethod: 'upi'
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your message has been received. We will get back to you soon.');
    setContactForm({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCredentials.username === 'admin' && adminCredentials.password === 'admin123') {
      setIsAdminLoggedIn(true);
    } else {
      alert('Invalid credentials. Demo: admin / admin123');
    }
  };

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - in real app, this would validate against backend
    if (loginForm.email && loginForm.password) {
      setIsUserLoggedIn(true);
      setCurrentUser({ name: loginForm.email.split('@')[0], email: loginForm.email });
      setCurrentPage('home');
      setLoginForm({ email: '', password: '' });
      alert('Welcome! You have successfully logged in.');
    } else {
      alert('Please enter valid email and password.');
    }
  };

  const handleUserSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupForm.password !== signupForm.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (signupForm.name && signupForm.email && signupForm.password) {
      setIsUserLoggedIn(true);
      setCurrentUser({ name: signupForm.name, email: signupForm.email });
      setCurrentPage('home');
      setSignupForm({ name: '', email: '', password: '', confirmPassword: '' });
      alert('Welcome! Your account has been created successfully.');
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const handleUserLogout = () => {
    setIsUserLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('home');
    alert('You have been logged out successfully.');
  };

  const Header = () => (
    <header className="bg-white shadow-lg border-b-2 border-green-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex items-center mr-8">
              <div className="relative bg-gradient-to-br from-green-600 to-emerald-700 p-4 rounded-full mr-4 shadow-lg">
                <Flower2 className="h-8 w-8 text-white" />
                <div className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-400 to-orange-400 w-4 h-4 rounded-full flex items-center justify-center">
                  <Sparkles className="h-2 w-2 text-white" />
                </div>
              </div>
              <div className="cursor-pointer" onClick={() => setCurrentPage('home')}>
                <h1 className="text-3xl font-bold text-gray-900 tracking-wide" style={{ fontFamily: 'serif' }}>विकल्प सब्जीवाला</h1>
                <p className="text-sm text-green-700 font-semibold">🌿 Farm to Home • Premium Quality</p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            {[
              ['home', 'Home'],
              ['products', 'Products'], 
              ['about', 'About'],
              ['contact', 'Contact'],
              ['admin', 'Admin']
            ].map(([page, label]) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page as any)}
                className={`group relative ${currentPage === page ? 'text-green-700 font-bold' : 'text-gray-700'} hover:text-green-700 transition-all duration-300 py-3 font-semibold text-lg`}
              >
                {label}
                {currentPage === page && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"></div>
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {!isUserLoggedIn ? (
              <div className="hidden md:flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage('login')}
                  className="border-2 border-green-600 text-green-700 hover:bg-green-50 font-semibold px-4 py-2 rounded-xl"
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
                <Button
                  onClick={() => setCurrentPage('signup')}
                  className="bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-semibold px-4 py-2 rounded-xl"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Sign Up
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <div className="text-green-700 font-semibold">
                  Welcome, {currentUser?.name}!
                </div>
                <Button
                  variant="outline"
                  onClick={handleUserLogout}
                  className="border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold px-4 py-2 rounded-xl"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            )}
            <Button
              size="lg"
              onClick={() => setCurrentPage('cart')}
              className="relative bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold px-6 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <ShoppingCart className="h-6 w-6 mr-2" />
              <span className="hidden sm:inline font-semibold">Cart</span>
              {cartItemCount > 0 && (
                <Badge variant="destructive" className="absolute -top-3 -right-3 h-7 w-7 flex items-center justify-center p-0 text-sm bg-orange-600 font-bold rounded-full animate-pulse shadow-lg">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-green-100 py-4 bg-green-50">
            <nav className="flex flex-col space-y-3">
              {[
                ['home', 'Home'],
                ['products', 'Products'], 
                ['about', 'About'],
                ['contact', 'Contact'],
                ['admin', 'Admin']
              ].map(([page, label]) => (
                <button
                  key={page}
                  onClick={() => {
                    setCurrentPage(page as any);
                    setIsMenuOpen(false);
                  }}
                  className="text-left py-3 px-4 text-gray-700 hover:text-green-700 hover:bg-green-100 font-semibold rounded-lg transition-all"
                >
                  {label}
                </button>
              ))}
              {!isUserLoggedIn ? (
                <>
                  <button
                    onClick={() => {
                      setCurrentPage('login');
                      setIsMenuOpen(false);
                    }}
                    className="text-left py-3 px-4 text-green-700 hover:bg-green-100 font-semibold rounded-lg transition-all"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('signup');
                      setIsMenuOpen(false);
                    }}
                    className="text-left py-3 px-4 text-green-700 hover:bg-green-100 font-semibold rounded-lg transition-all"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    handleUserLogout();
                    setIsMenuOpen(false);
                  }}
                  className="text-left py-3 px-4 text-red-600 hover:bg-red-100 font-semibold rounded-lg transition-all"
                >
                  Logout ({currentUser?.name})
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50">
      {/* Hero Section with Indian Traditional Pattern */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1590843481800-1778dd8926d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsb3R1cyUyMG1hbmRhbGElMjBwYXR0ZXJufGVufDF8fHx8MTc1OTM5MDQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover',
            backgroundRepeat: 'repeat'
          }}
        ></div>
        <div className="relative bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <div className="mb-8">
                  <Badge className="bg-white/20 text-white border-white/30 text-lg px-6 py-3 mb-6 rounded-full backdrop-blur-sm">
                    <Crown className="h-5 w-5 mr-2" />
                    प्रीमियम गुणवत्ता • Premium Quality
                  </Badge>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                  <span className="block text-white">Fresh Vegetables</span>
                  <span className="block text-green-200 text-4xl md:text-6xl mt-2">Farm to Home</span>
                </h1>
                <h2 className="text-2xl md:text-3xl mb-10 font-medium text-green-100 max-w-3xl leading-relaxed">
                  From farm to your doorstep with Indian tradition
                  <br />
                  <span className="text-lg opacity-90">Premium quality vegetables delivered fresh</span>
                </h2>
                <div className="flex flex-col sm:flex-row gap-6">
                  <Button
                    size="lg"
                    className="bg-white text-green-700 hover:bg-green-50 text-xl px-10 py-6 font-bold shadow-2xl rounded-xl transform hover:scale-105 transition-all duration-300"
                    onClick={() => setCurrentPage('products')}
                  >
                    <TreePine className="h-6 w-6 mr-3" />
                    Shop Now
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-3 border-white text-white hover:bg-white hover:text-green-700 text-xl px-10 py-6 font-bold rounded-xl backdrop-blur-sm"
                    onClick={() => setCurrentPage('about')}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl blur-lg opacity-30"></div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1558677672-110becefb4df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB2aWxsYWdlJTIwZmFybWluZyUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1OTM5MDQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Indian Traditional Farming"
                  className="relative w-full h-96 object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indian Values Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-emerald-50 opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              <span className="text-green-700">Blend of Indian tradition and modern technology</span>
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Leaf className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Natural</h3>
              <p className="text-gray-700 leading-relaxed font-medium">
                <span className="text-green-600">Chemical-free vegetables grown naturally</span>
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-emerald-500 to-green-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Love</h3>
              <p className="text-gray-700 leading-relaxed font-medium">
                <span className="text-green-600">Made with mother's love and care</span>
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-600 to-emerald-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Trust</h3>
              <p className="text-gray-700 leading-relaxed font-medium">
                <span className="text-green-600">Quality guaranteed with trust</span>
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-emerald-600 to-green-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <TreePine className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Tradition</h3>
              <p className="text-gray-700 leading-relaxed font-medium">
                <span className="text-green-600">Indian agricultural heritage</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories with Indian Touch */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Shop by Category</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              <span className="text-green-700">Vegetables selected for Indian kitchen</span>
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {categories.slice(1).map((category, index) => (
              <Card key={category} className="text-center hover:shadow-2xl hover:-translate-y-4 transition-all duration-300 cursor-pointer border-2 border-green-100 shadow-lg bg-white rounded-2xl overflow-hidden group" onClick={() => {
                setSelectedCategory(category);
                setCurrentPage('products');
              }}>
                <CardHeader className="pb-4">
                  <div className={`bg-gradient-to-br ${
                    index === 0 ? 'from-green-400 to-emerald-500' :
                    index === 1 ? 'from-emerald-500 to-green-600' :
                    index === 2 ? 'from-green-600 to-emerald-700' :
                    'from-emerald-600 to-green-700'
                  } w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                    <Leaf className="h-10 w-10 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category}</h3>
                  <p className="text-green-700 font-semibold">Premium Quality</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products with Indian Names */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Popular Vegetables</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
              <span className="text-green-700">Customer favorites</span>
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {products.filter(p => p.isPopular).slice(0, 4).map((product, index) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-2xl hover:-translate-y-4 transition-all duration-300 border-2 border-green-100 shadow-lg rounded-2xl bg-white group">
                <CardHeader className="p-0 relative">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 font-bold rounded-full shadow-lg">
                      POPULAR
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 font-bold rounded-full shadow-lg">
                      {product.deliveryTime}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/90 text-green-700 px-3 py-1 font-semibold rounded-full shadow-lg backdrop-blur-sm">
                      {product.origin}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 font-medium">{product.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-700">₹{product.price}</span>
                      <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-bold text-gray-700 ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-green-600 font-semibold">{product.unit}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                    onClick={() => addToCart(product)}
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    कार्ट में डालें • Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold px-12 py-6 text-xl rounded-xl shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              View All Vegetables
            </Button>
          </div>
        </div>
      </section>

      {/* Traditional Indian Farm Heritage */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1684703126283-14429bcf1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMHBhdHRlcm5zJTIwZ3JlZW58ZW58MXx8fHwxNzU5MzkwNDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: 'cover'
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Our Heritage</h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto font-medium">
              Carrying forward the rich tradition of Indian agriculture
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1594179131702-112ff2a880e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBhZ3JpY3VsdHVyZSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1OTM5MDQ3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Indian Traditional Agriculture"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-bold mb-2">Traditional Farming</h3>
                <p className="text-sm font-medium">Vegetables grown using natural methods</p>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758390276194-3e400df2b224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGFncmljdWx0dXJlJTIwaGFydmVzdHxlbnwxfHx8fDE3NTkzOTA0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Traditional Harvest"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-bold mb-2">फ��ल की कटाई • Harvest Time</h3>
                <p className="text-sm font-medium">समय पर काटी गई ताज़ी सब्जियां</p>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1594100585731-c41826948ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9uaW9ucyUyMGhkJTIwY2xvc2V1cHxlbnwxfHx8fDE3NTkzODk5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fresh Vegetables"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-bold mb-2">गुणवत्ता • Quality</h3>
                <p className="text-sm font-medium">प्रीमियम गुणवत्ता की गारंटी</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ProductsPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">ताज़ी सब्जियां • Fresh Vegetables</h1>
          
          {/* Search and Filters with Indian Design */}
          <div className="bg-white p-8 rounded-2xl shadow-xl mb-8 border-2 border-green-100">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-green-600" />
                <Input
                  placeholder="सब्जी खोजें... Search vegetables..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-4 border-2 border-green-200 focus:border-green-500 focus:ring-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg">
                  <Filter className="h-6 w-6 mr-2 text-green-600" />
                  <SelectValue placeholder="श्रेणी • Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category} className="font-medium">
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={priceFilter} onValueChange={setPriceFilter}>
                <SelectTrigger className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg">
                  <SelectValue placeholder="मूल्य • Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">सभी मूल्य • All Prices</SelectItem>
                  <SelectItem value="under-50">₹50 से कम • Under ₹50</SelectItem>
                  <SelectItem value="50-100">₹50 - ₹100</SelectItem>
                  <SelectItem value="over-100">₹100+ • Over ₹100</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="text-lg font-bold text-gray-900 flex items-center bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-4 rounded-xl border-2 border-green-200">
                <span className="text-green-700 font-bold mr-2">{filteredProducts.length}</span> 
                सब्जियां मिलीं
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid with Indian Touch */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-2xl hover:-translate-y-4 transition-all duration-300 bg-white border-2 border-green-100 shadow-lg rounded-2xl group">
              <CardHeader className="p-0 relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  {product.isPopular && (
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 font-bold rounded-full mb-2 shadow-lg">
                      लोकप्रिय
                    </Badge>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 font-bold rounded-full shadow-lg">
                    {product.deliveryTime}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-green-700 px-3 py-1 font-semibold rounded-full shadow-lg backdrop-blur-sm">
                    {product.origin}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4">
                  <Badge variant={product.inStock ? "secondary" : "destructive"} className={product.inStock ? "bg-green-600 text-white font-bold shadow-lg" : "bg-red-600 text-white font-bold shadow-lg"}>
                    {product.inStock ? `${product.stock} बचे` : 'स्टॉक खत्म'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4 font-medium">{product.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-green-700">₹{product.price}</span>
                    <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-bold text-gray-700 ml-1">{product.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-green-600 font-semibold">{product.unit}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                  onClick={() => addToCart(product)}
                  disabled={!product.inStock}
                >
                  <Plus className="h-5 w-5 mr-2" />
                  कार्ट में डालें
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-green-50 p-12 rounded-2xl max-w-md mx-auto border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">कोई सब्जी नहीं मिली</h3>
              <p className="text-gray-600 font-medium">कृपया अपनी खोज या फिल्टर बदलें</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const CartPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">शॉपिंग कार्ट • Shopping Cart</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-2xl text-center border-2 border-green-100">
            <div className="bg-green-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingCart className="h-16 w-16 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">आपका कार्ट खाली है</h2>
            <p className="text-xl text-gray-600 mb-8 font-medium">कुछ ताज़ी सब्जियां जोड़ने के लिए शुरुआत करें!</p>
            <Button
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold px-12 py-6 text-xl rounded-xl shadow-xl"
            >
              <TreePine className="h-6 w-6 mr-3" />
              खरीदारी शुरू करें • Start Shopping
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-green-100">
            <div className="p-8">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center space-x-6 py-6 border-b border-green-100 last:border-b-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl shadow-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <p className="text-green-700 font-semibold">₹{item.price} {item.unit}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="rounded-full w-10 h-10 p-0 border-2 border-green-300 hover:bg-green-50"
                    >
                      <Minus className="h-4 w-4 text-green-700" />
                    </Button>
                    <span className="w-12 text-center text-xl font-bold text-green-700">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="rounded-full w-10 h-10 p-0 border-2 border-green-300 hover:bg-green-50"
                    >
                      <Plus className="h-4 w-4 text-green-700" />
                    </Button>
                  </div>
                  <div className="text-2xl font-bold text-green-700 w-24 text-right">
                    ₹{(item.price * item.quantity).toFixed(0)}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full w-10 h-10 p-0"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
            
            <Separator className="bg-green-200" />
            
            <div className="p-8 bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex justify-between items-center mb-8">
                <span className="text-3xl font-bold text-gray-900">कुल राशि • Total Amount: </span>
                <span className="text-4xl font-bold text-green-700">₹{cartTotal.toFixed(0)}</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage('products')}
                  className="flex-1 border-2 border-green-600 text-green-700 hover:bg-green-50 font-bold py-4 text-lg rounded-xl"
                >
                  खरीदारी जारी रखें • Continue Shopping
                </Button>
                <Button
                  onClick={() => setCurrentPage('checkout')}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-4 text-lg rounded-xl shadow-xl"
                >
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  चेकआउट • Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const CheckoutPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">चेकआउट • Quick Checkout</h1>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Checkout Form with Indian Touch */}
          <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-green-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">डिलीवरी विवरण • Delivery Details</h2>
            
            <form onSubmit={handleCheckoutSubmit} className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">पूरा नाम • Full Name *</label>
                <Input
                  type="text"
                  required
                  value={checkoutForm.name}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                  placeholder="अपना पूरा नाम दर्ज करें"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">मोबाइल नंबर • Mobile Number *</label>
                <Input
                  type="tel"
                  required
                  value={checkoutForm.mobile}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, mobile: e.target.value })}
                  placeholder="+91 9876543210"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">ईमेल • Email</label>
                <Input
                  type="email"
                  value={checkoutForm.email}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                  placeholder="your@email.com"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">डिलीवरी पता • Delivery Address *</label>
                <Textarea
                  required
                  value={checkoutForm.address}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                  placeholder="पूरा डिलीवरी पता दर्ज करें"
                  className="min-h-[120px] border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <Separator className="my-8 bg-green-200" />
              
              <h3 className="text-2xl font-bold text-gray-900">भुगतान विधि • Payment Method</h3>
              
              <Select value={checkoutForm.paymentMethod} onValueChange={(value) => setCheckoutForm({ ...checkoutForm, paymentMethod: value })}>
                <SelectTrigger className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg">
                  <SelectValue placeholder="भुगतान विधि चुनें • Select Payment Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upi">UPI भुगतान • UPI Payment</SelectItem>
                  <SelectItem value="paytm">Paytm</SelectItem>
                  <SelectItem value="razorpay">Razorpay</SelectItem>
                  <SelectItem value="cod">कैश ऑन डिलीवरी • Cash on Delivery</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-6 rounded-xl border-2 border-green-200">
                <p className="text-lg font-bold text-green-800">
                  🚀 UPI/डिजिटल भुगतान के लिए, ऑर्डर कन्फर्मेशन के बाद आपको भुगतान लिंक मिलेगा।
                  <br />
                  <span className="text-sm">For UPI/Digital payments, you will receive payment link after order confirmation.</span>
                </p>
              </div>
              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-6 text-xl rounded-xl shadow-xl mt-8"
              >
                <CheckCircle2 className="h-6 w-6 mr-3" />
                ऑर्डर करें • Place Order - ₹{cartTotal.toFixed(0)}
              </Button>
            </form>
          </div>
          
          {/* Order Summary with Indian Design */}
          <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-green-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">ऑर्डर सारांश • Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-green-50 p-4 rounded-xl border border-green-200">
                  <div>
                    <span className="font-bold text-gray-900">{item.name}</span>
                    <span className="text-sm text-green-700 block">
                      ₹{item.price} × {item.quantity}
                    </span>
                  </div>
                  <span className="font-bold text-lg text-green-700">₹{(item.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>
            
            <Separator className="my-6 bg-green-200" />
            
            <div className="space-y-4">
              <div className="flex justify-between text-lg font-bold">
                <span>उप-योग • Subtotal:</span>
                <span className="text-green-700">₹{cartTotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>डिलीवरी चार्ज • Delivery:</span>
                <span className="text-green-600">{cartTotal > 500 ? 'मुफ्त • FREE' : '₹30'}</span>
              </div>
              <Separator className="bg-green-200" />
              <div className="flex justify-between text-2xl font-bold">
                <span>कुल राशि • Total:</span>
                <span className="text-green-700">₹{(cartTotal + (cartTotal > 500 ? 0 : 30)).toFixed(0)}</span>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-green-100 to-emerald-200 rounded-xl border-2 border-green-300">
              <div className="flex items-center">
                <Truck className="h-6 w-6 text-green-700 mr-3" />
                <span className="font-bold text-green-800">
                  {cartTotal > 500 ? '🎉 आपको मुफ्त डिलीवरी मिल रही है!' : `मुफ्त डिलीवरी के लिए ₹${(500 - cartTotal).toFixed(0)} और जोड़ें`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">हमारे बारे में • About Vikalp Sabziwala</h1>
        
        <div className="bg-white p-12 rounded-2xl shadow-2xl border-2 border-green-100">
          <div className="prose max-w-none">
            <h2 className="text-3xl font-bold text-green-700 mb-6">हमारी कहानी • Our Story</h2>
            <p className="text-xl text-gray-800 mb-8 leading-relaxed font-medium">
              विकल्प सब्जीवाला आपके लिए खेत से सीधे ताज़ी सब्जियां लाता है। हम भारतीय परंपराओं को सम्मान देते हुए 
              आधुनिक तकनीक का उपयोग करके सबसे अच्छी गुणवत्ता की सब्जियां उचित दामों में उपलब्ध कराते हैं।
              <br /><br />
              <span className="text-green-700">
              Vikalp Sabziwala brings you farm-fresh vegetables directly from farmers to your doorstep. 
              We honor Indian traditions while using modern technology to provide the best quality vegetables at fair prices.
              </span>
            </p>
            
            <h2 className="text-3xl font-bold text-green-700 mb-6">हमारा मिशन • Our Mission</h2>
            <p className="text-xl text-gray-800 mb-8 leading-relaxed font-medium">
              किसानों और उपभोक्ताओं के बीच सीधा संपर्क बनाकर सब्जी खरीदने के तरीके में क्रांति लाना। हम बिचौलियों को हटाकर 
              यह सुनिश्चित करते हैं कि किसानों को उचित दाम मिले और ग्राहकों को ताज़ी सब्जियां प्रतिस्पर्धी दरों पर मिलें।
              <br /><br />
              <span className="text-green-700">
              To revolutionize the way people buy vegetables by creating a direct connection between 
              farmers and consumers. We eliminate middlemen to ensure farmers get fair prices while 
              customers get the freshest vegetables at competitive rates.
              </span>
            </p>
            
            <h2 className="text-3xl font-bold text-green-700 mb-6">हमें क्यों चुनें? • Why Choose Us?</h2>
            <ul className="list-none space-y-4 text-xl text-gray-800 mb-8 font-medium">
              <li className="flex items-center">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4"></div>
                विश्वसनीय स्थानीय किसानों से सीधी सोर्सिंग • Direct sourcing from trusted local farmers
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4"></div>
                100% ताज़ी सब्जियां गुणवत्ता की गारंटी के साथ • 100% fresh vegetables with quality guarantee
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4"></div>
                रोमांचक ऑफर के साथ प्रतिस्पर्धी दाम • Competitive pricing with exciting offers
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4"></div>
                आसान ऑनलाइन ऑर्डरिंग और सुरक्षित भुगतान • Easy online ordering and secure payments
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4"></div>
                24/7 ग्राहक सेवा और संतुष्टि की गारंटी • 24/7 customer support and satisfaction guarantee
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4"></div>
                भारतीय परंपरा और आधुनिक तकनीक का मेल • Blend of Indian tradition and modern technology
              </li>
            </ul>
            
            <h2 className="text-3xl font-bold text-green-700 mb-6">हमारा वादा • Our Promise</h2>
            <p className="text-xl text-gray-800 font-medium">
              हम वादा करते हैं कि आपके घर तक सबसे ताज़ी सब्जियां पहुंचाएंगे। गुणवत्ता, तेज़ी और ग्राहक संतुष्टि के प्रति 
              हमारी प्रतिबद्धता हमें ताज़ी सब्जी डिलीवरी के लिए नंबर 1 पसंद बनाती है। भारतीय मूल्यों के साथ आधुनिक सेवा!
              <br /><br />
              <span className="text-green-700">
              We promise to deliver the freshest vegetables to your doorstep. Our commitment to quality, 
              speed, and customer satisfaction makes us the #1 choice for fresh vegetable delivery. 
              Modern service with Indian values!
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">संपर्क करें • Contact Us</h1>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form with Indian Touch */}
          <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-green-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">संपर्क में रहें • Get in Touch</h2>
            
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">नाम • Name *</label>
                <Input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="आपका पूरा नाम • Your full name"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">ईमेल • Email *</label>
                <Input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="your@email.com"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">फोन • Phone</label>
                <Input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">संदेश • Message *</label>
                <Textarea
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="आपका संदेश... • Your message..."
                  className="min-h-[150px] border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-4 text-lg rounded-xl shadow-xl"
              >
                संदेश भेजें • Send Message
              </Button>
            </form>
            
            <div className="mt-8">
              <Button
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 text-lg rounded-xl shadow-xl"
                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
              >
                <MessageCircle className="h-6 w-6 mr-3" />
                व्हाट्सएप करें • WhatsApp Us Now
              </Button>
            </div>
          </div>
          
          {/* Contact Information with Indian Design */}
          <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-green-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">संपर्क जानकारी • Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl shadow-lg">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">फोन • Phone</h3>
                  <p className="text-lg text-green-700 font-semibold">+91 98765 43210</p>
                  <p className="text-lg text-green-700 font-semibold">+91 87654 32109</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-emerald-500 to-green-700 p-4 rounded-2xl shadow-lg">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">ईमेल • Email</h3>
                  <p className="text-lg text-green-700 font-semibold">info@vikalpsabziwala.com</p>
                  <p className="text-lg text-green-700 font-semibold">orders@vikalpsabziwala.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-green-600 to-emerald-700 p-4 rounded-2xl shadow-lg">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">पता • Address</h3>
                  <p className="text-lg text-green-700 font-semibold">
                    123, ताज़ा सब्जी मार्केट<br />
                    सेक्टर 15, तकनीक हब<br />
                    शहर - 400001<br />
                    <span className="text-sm text-gray-600">123, Fresh Vegetable Market, Sector 15, Technology Hub, City - 400001</span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">डिलीवरी समय • Delivery Hours</h3>
              <div className="space-y-2 text-lg font-bold text-green-800">
                <p>सोमवार - शनिवार: सुबह 6:00 - रात 11:00 बजे</p>
                <p>रविवार: सुबह 7:00 - रात 10:00 बजे</p>
                <p className="text-emerald-600">🚀 तेज़ डिलीवरी 24/7 उपलब्ध!</p>
                <p className="text-sm text-gray-600">Monday - Saturday: 6:00 AM - 11:00 PM | Sunday: 7:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-12 rounded-2xl shadow-2xl border-2 border-green-100">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
              <User className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back!</h1>
            <p className="text-gray-600 font-medium">Sign in to your account</p>
          </div>

          <form onSubmit={handleUserLogin} className="space-y-6">
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-2">Email</label>
              <Input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                placeholder="Enter your email"
                className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
              />
            </div>
            
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-2">Password</label>
              <Input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="Enter your password"
                className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-4 text-lg rounded-xl shadow-xl"
            >
              <LogIn className="h-6 w-6 mr-3" />
              Sign In
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600 font-medium">
              Don't have an account?{' '}
              <button
                onClick={() => setCurrentPage('signup')}
                className="text-green-600 hover:text-green-700 font-bold"
              >
                Sign up here
              </button>
            </p>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setCurrentPage('home')}
              className="text-gray-500 hover:text-gray-700 font-medium"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const SignupPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-12 rounded-2xl shadow-2xl border-2 border-green-100">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
              <UserPlus className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Us!</h1>
            <p className="text-gray-600 font-medium">Create your account to start shopping</p>
          </div>

          <form onSubmit={handleUserSignup} className="space-y-6">
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-2">Full Name</label>
              <Input
                type="text"
                required
                value={signupForm.name}
                onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                placeholder="Enter your full name"
                className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
              />
            </div>
            
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-2">Email</label>
              <Input
                type="email"
                required
                value={signupForm.email}
                onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                placeholder="Enter your email"
                className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
              />
            </div>
            
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-2">Password</label>
              <Input
                type="password"
                required
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                placeholder="Create a password"
                className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
              />
            </div>
            
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-2">Confirm Password</label>
              <Input
                type="password"
                required
                value={signupForm.confirmPassword}
                onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
                className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-4 text-lg rounded-xl shadow-xl"
            >
              <UserPlus className="h-6 w-6 mr-3" />
              Create Account
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600 font-medium">
              Already have an account?{' '}
              <button
                onClick={() => setCurrentPage('login')}
                className="text-green-600 hover:text-green-700 font-bold"
              >
                Sign in here
              </button>
            </p>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setCurrentPage('home')}
              className="text-gray-500 hover:text-gray-700 font-medium"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const AdminPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">एडमिन डैशबोर्ड • Admin Dashboard</h1>
        
        {!isAdminLoggedIn ? (
          <div className="max-w-md mx-auto bg-white p-12 rounded-2xl shadow-2xl border-2 border-green-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">एडमिन लॉगिन • Admin Login</h2>
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">उपयोगकर्ता नाम • Username</label>
                <Input
                  type="text"
                  required
                  value={adminCredentials.username}
                  onChange={(e) => setAdminCredentials({ ...adminCredentials, username: e.target.value })}
                  placeholder="Enter username"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">पासवर्ड • Password</label>
                <Input
                  type="password"
                  required
                  value={adminCredentials.password}
                  onChange={(e) => setAdminCredentials({ ...adminCredentials, password: e.target.value })}
                  placeholder="Enter password"
                  className="py-4 border-2 border-green-200 focus:border-green-500 rounded-xl font-medium text-lg"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-bold py-4 text-lg rounded-xl shadow-xl"
              >
                <Lock className="h-6 w-6 mr-3" />
                डैशबोर्ड में लॉगिन करें • Login to Dashboard
              </Button>
              <p className="text-sm text-gray-600 text-center font-medium">
                डेमो क्रेडेंशियल्स: admin / admin123
                <br />
                Demo credentials: admin / admin123
              </p>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-2xl border-2 border-green-100">
              <h2 className="text-3xl font-bold text-gray-900">स्वागत है, एडमिन! • Welcome back, Admin! 🚀</h2>
              <Button 
                variant="outline" 
                onClick={() => {
                  setIsAdminLoggedIn(false);
                  setAdminCredentials({ username: '', password: '' });
                }}
                className="border-2 border-red-500 text-red-600 hover:bg-red-50 font-bold py-2 px-6 rounded-xl"
              >
                लॉगआउट • Logout
              </Button>
            </div>
            
            <Tabs defaultValue="inventory" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white rounded-xl p-2 shadow-xl border-2 border-green-100">
                <TabsTrigger value="inventory" className="rounded-lg font-bold text-lg py-4">इन्वेंटरी • Inventory</TabsTrigger>
                <TabsTrigger value="orders" className="rounded-lg font-bold text-lg py-4">ऑर्डर • Orders</TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-lg font-bold text-lg py-4">एनालिटिक्स • Analytics</TabsTrigger>
              </TabsList>
              
              <TabsContent value="inventory" className="space-y-6 mt-8">
                <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-green-100">
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">सब्जी इन्वेंटरी • Vegetable Inventory</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-lg">
                      <thead>
                        <tr className="border-b-2 border-green-200">
                          <th className="pb-4 text-left font-bold text-green-700">सब्जी • Vegetable</th>
                          <th className="pb-4 text-left font-bold text-green-700">मूल्य • Price (₹)</th>
                          <th className="pb-4 text-left font-bold text-green-700">स्टॉक • Stock</th>
                          <th className="pb-4 text-left font-bold text-green-700">स्थिति • Status</th>
                          <th className="pb-4 text-left font-bold text-green-700">कार्य • Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.slice(0, 8).map((product) => (
                          <tr key={product.id} className="border-b border-green-100">
                            <td className="py-4 font-bold text-gray-900">{product.name}</td>
                            <td className="py-4 font-bold text-green-700">₹{product.price}</td>
                            <td className="py-4 font-bold text-gray-900">{product.stock}</td>
                            <td className="py-4">
                              <Badge variant={product.inStock ? "secondary" : "destructive"} className={product.inStock ? "bg-green-600 text-white font-bold" : "bg-red-600 text-white font-bold"}>
                                {product.inStock ? 'उपलब्ध • In Stock' : 'स्टॉक खत्म • Out of Stock'}
                              </Badge>
                            </td>
                            <td className="py-4">
                              <Button size="sm" variant="outline" className="border-2 border-green-500 text-green-700 hover:bg-green-50 font-bold rounded-lg">
                                संपादित करें • Edit
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="orders" className="space-y-6 mt-8">
                <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-green-100">
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">हाल के ऑर्डर • Recent Orders</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-6 border-2 border-green-200 rounded-xl bg-green-50">
                      <div>
                        <p className="text-xl font-bold text-gray-900">ऑर्डर #001 • Order #001</p>
                        <p className="text-lg text-gray-700 font-medium">राहुल शर्मा - ₹450 - 8 मिनट पहले</p>
                      </div>
                      <Badge className="bg-green-600 text-white font-bold px-4 py-2">डिलीवर • Delivered</Badge>
                    </div>
                    <div className="flex justify-between items-center p-6 border-2 border-yellow-200 rounded-xl bg-yellow-50">
                      <div>
                        <p className="text-xl font-bold text-gray-900">ऑर्डर #002 • Order #002</p>
                        <p className="text-lg text-gray-700 font-medium">प्रिया पटेल - ₹320 - 5 मिनट पहले</p>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-500 text-white font-bold px-4 py-2">डिलीवरी के लिए • Out for Delivery</Badge>
                    </div>
                    <div className="flex justify-between items-center p-6 border-2 border-orange-200 rounded-xl bg-orange-50">
                      <div>
                        <p className="text-xl font-bold text-gray-900">ऑर्डर #003 • Order #003</p>
                        <p className="text-lg text-gray-700 font-medium">अमित कुमार - ₹680 - 2 मिनट पहले</p>
                      </div>
                      <Badge variant="destructive" className="bg-orange-500 text-white font-bold px-4 py-2">तैयार हो रहा • Preparing</Badge>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="analytics" className="space-y-6 mt-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <Card className="rounded-2xl shadow-2xl border-2 border-green-100 overflow-hidden">
                    <CardContent className="p-8 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold opacity-90">आज की बिक्री • Total Sales Today</p>
                          <p className="text-4xl font-black">₹25,680</p>
                        </div>
                        <BarChart3 className="h-12 w-12 opacity-80" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="rounded-2xl shadow-2xl border-2 border-green-100 overflow-hidden">
                    <CardContent className="p-8 bg-gradient-to-br from-emerald-500 to-green-700 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold opacity-90">आज के ऑर्डर • Orders Today</p>
                          <p className="text-4xl font-black">142</p>
                        </div>
                        <Package className="h-12 w-12 opacity-80" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="rounded-2xl shadow-2xl border-2 border-green-100 overflow-hidden">
                    <CardContent className="p-8 bg-gradient-to-br from-green-600 to-emerald-800 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold opacity-90">सक्रिय उपयोगकर्ता • Active Users</p>
                          <p className="text-4xl font-black">2,847</p>
                        </div>
                        <Users className="h-12 w-12 opacity-80" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-gradient-to-r from-green-800 via-emerald-800 to-green-900 text-white relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1590843481800-1778dd8926d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsb3R1cyUyMG1hbmRhbGElMjBwYXR0ZXJufGVufDF8fHx8MTc1OTM5MDQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundRepeat: 'repeat'
        }}
      ></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center mb-8">
              <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-4 rounded-full mr-4 shadow-2xl">
                <Flower2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-bold">विकल्प सब्जीवाला</h3>
                <p className="text-lg text-green-300 font-bold">🌿 खेत से घर तक • Premium Quality</p>
              </div>
            </div>
            <p className="text-lg text-green-100 leading-relaxed font-medium">
              <span className="text-green-300">Premium fresh vegetables with Indian tradition. Quality guaranteed, fast delivery.</span>
            </p>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 text-green-300">Quick Links</h4>
            <ul className="space-y-3 text-lg font-medium">
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-green-300 transition-colors">Home</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="hover:text-green-300 transition-colors">Products</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-green-300 transition-colors">About Us</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="hover:text-green-300 transition-colors">Contact</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 text-green-300">Categories</h4>
            <ul className="space-y-3 text-lg font-medium">
              <li><button onClick={() => { setSelectedCategory('Leafy Greens'); setCurrentPage('products'); }} className="hover:text-green-300 transition-colors">Leafy Greens</button></li>
              <li><button onClick={() => { setSelectedCategory('Root Vegetables'); setCurrentPage('products'); }} className="hover:text-green-300 transition-colors">Root Vegetables</button></li>
              <li><button onClick={() => { setSelectedCategory('Exotic Veggies'); setCurrentPage('products'); }} className="hover:text-green-300 transition-colors">Exotic Veggies</button></li>
              <li><button onClick={() => { setSelectedCategory('Seasonal Vegetables'); setCurrentPage('products'); }} className="hover:text-green-300 transition-colors">Seasonal Vegetables</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 text-green-300">Connect With Us</h4>
            <div className="flex space-x-4 mb-8">
              <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
                <Facebook className="h-6 w-6 text-white" />
              </div>
              <div className="bg-pink-600 w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
                <Instagram className="h-6 w-6 text-white" />
              </div>
              <div className="bg-blue-400 w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
                <Twitter className="h-6 w-6 text-white" />
              </div>
              <div className="bg-green-500 w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-lg text-green-200 font-medium">
              <p className="mb-2">📞 +91 98765 43210</p>
              <p>📧 orders@vikalpsabziwala.com</p>
            </div>
          </div>
        </div>
        
        <Separator className="my-12 bg-green-600" />
        
        <div className="text-center text-lg text-green-200 font-medium">
          <p>© 2025 विकल्प सब्जीवाला • Vikalp Sabziwala – भारतीय परंपरा के साथ प्रीमियम ताज़ी सब्जियां। सभी अधिकार सुरक्षित।</p>
          <p className="text-sm mt-2">Premium Fresh Vegetables with Indian Tradition. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen">
      <Header />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'cart' && <CartPage />}
      {currentPage === 'checkout' && <CheckoutPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      {currentPage === 'admin' && <AdminPage />}
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'signup' && <SignupPage />}
      
      <Footer />
    </div>
  );
};

export default App;