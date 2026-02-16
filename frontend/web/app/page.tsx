export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-olive-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-4xl">🪣</span>
            <span className="text-2xl font-bold text-olive-800">Bucket Box</span>
          </div>
          <div className="hidden md:flex gap-6 text-olive-700 font-medium">
            <a href="#features" className="hover:text-olive-900 transition">Features</a>
            <a href="#how-it-works" className="hover:text-olive-900 transition">How It Works</a>
            <a href="#pricing" className="hover:text-olive-900 transition">Pricing</a>
          </div>
          <div className="flex gap-3">
            <button className="text-olive-700 hover:text-olive-900 font-semibold px-4 py-2 transition">
              Login
            </button>
            <button className="bg-olive-600 hover:bg-olive-700 text-white font-semibold px-6 py-2 rounded-lg transition">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="bg-olive-100 text-olive-700 px-6 py-2 rounded-full text-sm font-semibold">
              🌍 Make Every City Playable
            </span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-bold mb-8 text-olive-900 leading-tight">
            Turn Dreams Into
            <span className="block bg-gradient-to-r from-olive-600 to-sage-600 bg-clip-text text-transparent">
              Doable Plans
            </span>
          </h1>
          
          <p className="text-2xl text-olive-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Location-aware life-experience engine that matches your bucket list 
            with nearby places, events, and experiences you can actually do.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="btn-primary text-lg">
              🚀 Get Started Free
            </button>
            <button className="btn-secondary text-lg">
              📱 See How It Works
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-olive-600">10K+</div>
              <div className="text-olive-600 mt-2">Dreams Planned</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-olive-600">5K+</div>
              <div className="text-olive-600 mt-2">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-olive-600">50+</div>
              <div className="text-olive-600 mt-2">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-olive-600">3K+</div>
              <div className="text-olive-600 mt-2">Completed Goals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-olive-900 mb-4">
              Everything You Need to Explore
            </h2>
            <p className="text-xl text-olive-600">
              Powerful features to turn your bucket list into reality
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-olive-800 mb-3">Smart Bucket List</h3>
              <p className="text-olive-600">
                AI-powered matching finds nearby places and events that match your dreams
              </p>
            </div>

            <div className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">🗺️</div>
              <h3 className="text-2xl font-bold text-olive-800 mb-3">Location-Aware</h3>
              <p className="text-olive-600">
                See what you can do right now in your area with interactive maps
              </p>
            </div>

            <div className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-olive-800 mb-3">Social Discovery</h3>
              <p className="text-olive-600">
                Add others' experiences to your bucket with one tap
              </p>
            </div>

            <div className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">🔔</div>
              <h3 className="text-2xl font-bold text-olive-800 mb-3">Smart Notifications</h3>
              <p className="text-olive-600">
                Get alerts when bucket items become available nearby
              </p>
            </div>

            <div className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-olive-800 mb-3">Community Events</h3>
              <p className="text-olive-600">
                Join batches, attend events, and complete experiences together
              </p>
            </div>

            <div className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold text-olive-800 mb-3">Gamification</h3>
              <p className="text-olive-600">
                Earn badges, build streaks, and track your city completion
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-olive-900 mb-4">
              Simple. Powerful. Action-Oriented.
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-olive-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-olive-800 mb-2">Add Your Dreams</h3>
              <p className="text-olive-600">
                Create your bucket list: scuba diving, concerts, treks, food experiences
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-olive-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-olive-800 mb-2">We Find Matches</h3>
              <p className="text-olive-600">
                AI matches your goals with nearby places and events
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-olive-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-olive-800 mb-2">Join & Complete</h3>
              <p className="text-olive-600">
                Attend events, join batches, and complete your bucket items
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-olive-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold text-olive-800 mb-2">Share & Inspire</h3>
              <p className="text-olive-600">
                Post completion stories and inspire others to add to their bucket
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-olive-gradient">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Make Your City Playable?
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Join thousands turning dreams into doable plans
          </p>
          <button className="bg-white text-olive-700 hover:bg-olive-50 font-bold text-lg px-12 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Start Your Journey Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-olive-900 text-olive-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🪣</span>
                <span className="text-xl font-bold">Bucket Box</span>
              </div>
              <p className="text-olive-300 text-sm">
                Making every city feel playable, one bucket list at a time.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-olive-300 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">How It Works</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-olive-300 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-olive-300 text-sm">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-olive-800 pt-8 text-center text-olive-400 text-sm">
            <p>© 2026 Bucket Box. All rights reserved. Built with 💚 by the Bucket Box team.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
