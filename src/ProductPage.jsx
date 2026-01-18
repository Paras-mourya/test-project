import { useState } from 'react';
import { ShoppingCart, Star, Truck, Shield, Heart } from 'lucide-react';

const ProductPage = () => {
  const [selectedColor, setSelectedColor] = useState('green');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = {
    name: 'Premium Sofa Cover',
    price: 2499,
    originalPrice: 3999,
    rating: 4.8,
    reviews: 1247,
    description: 'Transform your living space with our premium elastic sofa cover. Made from high-quality, stretchable fabric that fits most standard sofas perfectly. Easy to install and machine washable.',
    features: [
      'Premium stretchable fabric',
      'Easy installation - no tools required',
      'Machine washable',
      'Fits most standard sofas',
      'Stain resistant & durable',
      'Anti-slip bottom'
    ],
    colors: {
      green: {
        name: 'Forest Green',
        image: '/green-sofa.jpg',
        hex: '#2d5016'
      },
      brown: {
        name: 'Chocolate Brown',
        image: '/brown-sofa.jpg',
        hex: '#3d2817'
      }
    }
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12">
            
            {/* Left Side - Product Image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={product.colors[selectedColor].image}
                  alt={product.colors[selectedColor].name}
                  className="w-full h-auto object-cover transition-all duration-500 hover:scale-105"
                />
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
                >
                  <Heart
                    className={`w-6 h-6 transition-colors duration-300 ${
                      isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Right Side - Product Details */}
            <div className="flex flex-col justify-between space-y-6">
              
              {/* Product Title & Rating */}
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-gray-700">{product.rating}</span>
                  <span className="text-gray-500">({product.reviews.toLocaleString()} reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border-2 border-green-200">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-bold text-gray-900">₹{product.price}</span>
                  <span className="text-2xl text-gray-400 line-through">₹{product.originalPrice}</span>
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-lg font-bold">
                    {discount}% OFF
                  </span>
                </div>
                <p className="text-green-700 font-medium mt-2">Inclusive of all taxes</p>
              </div>

              {/* Color Selection */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Select Color: <span className="text-gray-600">{product.colors[selectedColor].name}</span>
                </h3>
                <div className="flex gap-4">
                  {Object.entries(product.colors).map(([key, color]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedColor(key)}
                      className={`group relative flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                        selectedColor === key
                          ? 'border-blue-500 bg-blue-50 shadow-lg'
                          : 'border-gray-300 bg-white hover:border-gray-400'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full border-4 border-white shadow-lg transition-transform duration-300 ${
                          selectedColor === key ? 'scale-110' : 'group-hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      ></div>
                      <span className={`font-medium ${selectedColor === key ? 'text-blue-700' : 'text-gray-700'}`}>
                        {color.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quantity</h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl bg-gray-200 hover:bg-gray-300 font-bold text-xl transition-all duration-300 hover:scale-110"
                  >
                    −
                  </button>
                  <span className="text-2xl font-semibold w-16 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-xl bg-gray-200 hover:bg-gray-300 font-bold text-xl transition-all duration-300 hover:scale-110"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-5 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 text-lg">
                  <ShoppingCart className="w-6 h-6" />
                  Add to Cart
                </button>
                <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-5 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 text-lg">
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="bg-gray-50 rounded-2xl p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-4">
                  <Truck className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Free Delivery</p>
                    <p className="text-sm text-gray-600">On orders above ₹999</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-green-50 rounded-xl p-4">
                  <Shield className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Secure Payment</p>
                    <p className="text-sm text-gray-600">100% Protected</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Product Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
