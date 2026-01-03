import { Sun, Zap, TrendingUp, Home, CheckCircle, XCircle } from 'lucide-react';

export default function SolarEnergy() {
  const advantages = [
    'Temiz ve sessiz enerji üretimi',
    'Düşük işletme maliyeti',
    'Uzun ömürlü sistemler (25+ yıl)',
    'Çatı ve arazilerde kurulabilir',
    'Bakım gereksinimleri minimal',
  ];

  const disadvantages = [
    'Güneş ışığına bağımlı üretim',
    'Gece saatlerinde üretim yok',
    'İlk kurulum maliyeti',
    'Hava koşullarından etkilenir',
    'Enerji depolama ihtiyacı',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
            <Sun className="w-8 h-8 text-yellow-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Güneş Enerjisi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fotovoltaik (PV) teknolojisi ile güneş ışığını doğrudan elektrik enerjisine dönüştürme
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Çalışma Prensibi</h3>
                <p className="text-gray-700">
                  Güneş panelleri, silikon tabanlı fotovoltaik hücrelerden oluşur.
                  Güneş ışınları bu hücrelere çarptığında, fotonlar elektron hareketini tetikler
                  ve bu hareket elektrik akımına dönüşür.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-700">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                <span>Güneş ışığı → Fotovoltaik hücre</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-700">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                <span>Foton enerjisi → Elektron hareketi</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-700">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                <span>DC elektrik → İnverter → AC elektrik</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">PV Sistem Bileşenleri</h3>
                <p className="text-gray-700">
                  Modern güneş enerjisi sistemleri birkaç temel bileşenden oluşur ve
                  verimli enerji üretimi sağlar.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3">
                <p className="font-semibold text-gray-900">Güneş Panelleri</p>
                <p className="text-sm text-gray-600">Işığı elektriğe dönüştüren modüller</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="font-semibold text-gray-900">İnverter</p>
                <p className="text-sm text-gray-600">DC'yi AC'ye çeviren dönüştürücü</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="font-semibold text-gray-900">Montaj Sistemi</p>
                <p className="text-sm text-gray-600">Panelleri sabit tutan yapı</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-green-50 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Avantajlar</h3>
            </div>
            <div className="space-y-3">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{advantage}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-red-50 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <XCircle className="w-8 h-8 text-red-600" />
              <h3 className="text-2xl font-bold text-gray-900">Dezavantajlar</h3>
            </div>
            <div className="space-y-3">
              {disadvantages.map((disadvantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{disadvantage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
