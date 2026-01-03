import { ArrowRight, Sun, Wind, Leaf } from 'lucide-react';

interface HeroProps {
  onLearnMore: () => void;
}

export default function Hero({ onLearnMore }: HeroProps) {
  return (
    <section className="relative pt-24 pb-20 bg-gradient-to-br from-blue-50 via-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center space-x-6 mb-8">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center animate-pulse">
              <Sun className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '0.2s' }}>
              <Wind className="w-8 h-8 text-blue-600" />
            </div>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '0.4s' }}>
              <Leaf className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Yenilenebilir Enerji ile{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
              Sürdürülebilir Gelecek
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Güneş, rüzgar ve biyokütle enerjisi sistemlerini karşılaştırmalı olarak inceleyin.
            Temiz enerji kaynaklarının gücünü keşfedin.
          </p>

          <button
            onClick={onLearnMore}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            Daha Fazla Bilgi
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
              <Sun className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Güneş Enerjisi</h3>
            <p className="text-sm text-gray-600">Fotovoltaik sistemler ile temiz elektrik üretimi</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Wind className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Rüzgar Enerjisi</h3>
            <p className="text-sm text-gray-600">Türbin teknolojisi ile sürekli enerji kaynağı</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Biyokütle Enerjisi</h3>
            <p className="text-sm text-gray-600">Organik atıklardan enerji dönüşümü</p>
          </div>
        </div>
      </div>
    </section>
  );
}
