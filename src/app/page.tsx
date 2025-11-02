import Link from 'next/link'
import { ArrowRightIcon, ShieldCheckIcon, ChartBarIcon, EyeIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Invest in
              <span className="text-green-600"> Ethical Dairy</span>
          </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join India's first transparent dairy farming investment platform. 
              Own a share in our cows' milk profits while supporting ethical farming practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/invest"
                className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
              >
                Invest Now
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Story
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Born from a vision to bridge urban investment opportunities with rural agricultural growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Revolutionizing Dairy Investment
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  GoMaatha was founded with a simple yet powerful mission: to create a transparent, 
                  ethical bridge between urban investors and rural dairy farming. We believe that 
                  sustainable agriculture should be accessible to everyone.
                </p>
                <p>
                  Our contract farming model ensures that your investment directly supports 
                  high-quality cow care, sustainable farming practices, and fair returns for 
                  both investors and farmers.
                </p>
                <p>
                  Every cow in our program receives premium nutrition, regular veterinary care, 
                  and lives in spacious, comfortable conditions that prioritize their well-being.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">🐄</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Ethical Farming</h4>
              <p className="text-gray-600">
                Our cows are treated with the utmost care and respect, ensuring both their 
                welfare and the quality of milk they produce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Content Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              See Our Farms
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the transparency and quality of our operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-white text-6xl">📹</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Live Farm Cameras</h3>
                <p className="text-gray-600">
                  Watch our cows in real-time through our secure live streaming cameras.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-6xl">📊</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Data</h3>
                <p className="text-gray-600">
                  Track milk yields, health records, and financial performance in real-time.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center">
                <span className="text-white text-6xl">🏆</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Assurance</h3>
                <p className="text-gray-600">
                  Certified organic practices and regular quality checks ensure premium milk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Plan Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our transparent 2-year contract farming model explained
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Invest</h3>
              <p className="text-gray-600">
                Choose your investment slot in our phased program. Each slot represents a share in a cow's milk profits.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Care</h3>
              <p className="text-gray-600">
                Our expert farmers provide premium care, nutrition, and veterinary attention to ensure healthy, productive cows.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl font-bold">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Monitor</h3>
              <p className="text-gray-600">
                Track your investment through live cameras, real-time data, and monthly financial reports.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl font-bold">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Earn</h3>
              <p className="text-gray-600">
                Receive monthly profit shares directly to your bank account for the full 2-year contract period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose GoMaatha?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <ShieldCheckIcon className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">100% Transparent</h3>
              <p className="text-gray-600">
                Live cameras, real-time data, and detailed financial reports ensure complete transparency in every aspect of your investment.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <ChartBarIcon className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Predictable Returns</h3>
              <p className="text-gray-600">
                Our 2-year contract model provides stable, monthly returns based on actual milk sales and transparent expense tracking.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <EyeIcon className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Live Monitoring</h3>
              <p className="text-gray-600">
                Watch your investment grow through live farm cameras and real-time health and performance data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Invest in Ethical Dairy?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Join hundreds of investors who are already earning returns while supporting sustainable agriculture.
          </p>
          <Link
            href="/invest"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Investing Today
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}