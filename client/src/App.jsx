import './App.css';
import { Link } from 'react-router-dom';
import { Search, Briefcase, Users, TrendingUp, ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-600">Freelancer</div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Browse</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">How it Works</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Sign In</a>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium">
              Post a Job
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section className="relative h-screen bg-gradient-to-r from-blue-600 to-blue-800 overflow-hidden pt-16">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover opacity-40"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-blue-800/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 max-w-3xl">
            Find the Perfect Freelancer or Project
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl text-blue-100">
            Connect with top freelancers and post your projects today
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-2xl">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search jobs, skills, or freelancers..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
                />
              </div>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition">
                Search
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition flex items-center justify-center gap-2">
              Post a Job <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/home"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition"
            >
              Browse Freelancers
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Popular Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Briefcase className="w-8 h-8" />, title: 'Web Design', count: '2.5K Jobs' },
              { icon: <TrendingUp className="w-8 h-8" />, title: 'Development', count: '4.2K Jobs' },
              { icon: <Users className="w-8 h-8" />, title: 'Writing', count: '1.8K Jobs' },
              { icon: <Search className="w-8 h-8" />, title: 'Marketing', count: '3.1K Jobs' },
            ].map((cat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer">
                <div className="text-blue-600 mb-4">{cat.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-gray-600">{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Freelancers Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Top Rated Freelancers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Web Developer', rating: 4.9, projects: 120 },
              { name: 'Mike Chen', role: 'Graphic Designer', rating: 4.8, projects: 95 },
              { name: 'Emma Davis', role: 'Content Writer', rating: 5.0, projects: 180 },
            ].map((freelancer, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{freelancer.name}</h3>
                <p className="text-gray-600 mb-3">{freelancer.role}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500">★</span>
                    <span className="font-bold text-gray-900">{freelancer.rating}</span>
                  </div>
                  <span className="text-gray-600">{freelancer.projects} projects</span>
                </div>
                <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Post a Job', desc: 'Tell us what you need and your budget' },
              { step: '2', title: 'Get Bids', desc: 'Freelancers bid on your projects' },
              { step: '3', title: 'Hire & Pay', desc: 'Safely hire and pay freelancers' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">Freelancer</h3>
              <p className="text-sm">Connect with top freelancers worldwide</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">For Clients</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Post a Job</a></li>
                <li><a href="#" className="hover:text-white">Browse Freelancers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">For Freelancers</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Find Jobs</a></li>
                <li><a href="#" className="hover:text-white">My Profile</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2024 Freelancer. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
