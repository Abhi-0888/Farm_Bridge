import { Link } from 'react-router-dom';
import { FaLeaf, FaUsers, FaHandshake, FaSeedling } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-farmbridge-50 via-farmbridge-100 to-farmbridge-50 dark:from-gray-900 dark:via-gray-800 dark:to-green-900 transition-colors duration-500">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 animate-fade-in">
        <div className="text-center mb-12 animate-slide-down">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-farmbridge-700 via-farmbridge-600 to-farmbridge-800 dark:from-farmbridge-400 dark:via-farmbridge-300 dark:to-farmbridge-500 bg-clip-text text-transparent mb-4 animate-gradient bg-400%">
            Welcome to FarmBridge
          </h1>
          <p className="text-2xl text-gray-700 dark:text-gray-300 mb-8 font-medium">
            Connecting Farmers Directly with Buyers 🌾
          </p>
          <div className="flex justify-center space-x-4 animate-slide-up">
            <Link 
              to="/products"
              className="bg-gradient-to-r from-farmbridge-700 to-farmbridge-600 dark:from-farmbridge-500 dark:to-farmbridge-400 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
            >
              Browse Products
            </Link>
            <Link 
              to="/add-product"
              className="border-2 border-farmbridge-700 dark:border-farmbridge-400 text-farmbridge-700 dark:text-farmbridge-400 px-8 py-4 rounded-xl font-semibold hover:bg-farmbridge-50 dark:hover:bg-gray-800 hover:scale-105 transition-all duration-300 transform"
            >
              List Your Product
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in">
            <div className="flex justify-center mb-4">
              <FaLeaf className="text-6xl text-farmbridge-700 dark:text-farmbridge-400 animate-bounce-slow" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Fresh Produce</h3>
            <p className="text-gray-600 dark:text-gray-300">Directly from farms to your doorstep</p>
          </div>

          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex justify-center mb-4">
              <FaUsers className="text-6xl text-farmbridge-700 dark:text-farmbridge-400 animate-bounce-slow" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Connect Farmers</h3>
            <p className="text-gray-600 dark:text-gray-300">Build direct relationships with producers</p>
          </div>

          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex justify-center mb-4">
              <FaHandshake className="text-6xl text-farmbridge-700 dark:text-farmbridge-400 animate-bounce-slow" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Fair Pricing</h3>
            <p className="text-gray-600 dark:text-gray-300">No middlemen, better prices for all</p>
          </div>

          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex justify-center mb-4">
              <FaSeedling className="text-6xl text-farmbridge-700 dark:text-farmbridge-400 animate-bounce-slow" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Sustainable</h3>
            <p className="text-gray-600 dark:text-gray-300">Supporting eco-friendly farming</p>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-16 bg-gradient-to-br from-white via-farmbridge-100 to-farmbridge-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 rounded-2xl shadow-2xl p-10 animate-slide-up">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-farmbridge-700 to-farmbridge-600 dark:from-farmbridge-400 dark:to-farmbridge-300 bg-clip-text text-transparent mb-6 text-center">
            About FarmBridge
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-center text-lg max-w-3xl mx-auto leading-relaxed">
            FarmBridge is a revolutionary platform that bridges the gap between farmers and buyers. 
            We empower farmers to list their agricultural products directly, ensuring they get fair 
            prices while buyers get access to fresh, quality produce. Join us in building a sustainable 
            and transparent agricultural marketplace.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
