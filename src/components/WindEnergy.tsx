import { Wind, MapPin, Volume2, Eye, CheckCircle, XCircle } from 'lucide-react';

export default function WindEnergy() {
  const advantages = [
    'Yüksek enerji üretim kapasitesi',
    'Gece-gündüz üretim yapabilir',
    'Geniş arazilerde çok verimli',
    'Teknoloji olgunlaşmış durumda',
    'Sıfır emisyon ile enerji üretimi',
  ];

  const disadvantages = [
    'Rüzgar hızına bağımlı üretim',
    'Yüksek kurulum ve bakım maliyeti',
    'Türbin gürültüsü oluşturabilir',
    'Görsel etki (manzara değişikliği)',
    'Kuş göçü rotaları için risk',
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Wind className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Rüzgar Enerjisi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rüzgar türbinleri ile kinetik enerjiyi elektriğe dönüştürme teknolojisi
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                <span className="text-3xl font-bold text-blue-600">1</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Rüzgar Hareketi</h4>
              <p className="text-sm text-gray-600">
                Rüzgar, türbin kanatlarına çarparak rotasyonel hareket başlatır
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                <span className="text-3xl font-bold text-blue-600">2</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Mekanik Enerji</h4>
              <p className="text-sm text-gray-600">
                Kanat dönüşü, merkezdeki şaftı ve dişli kutusunu döndürür
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                <span className="text-3xl font-bold text-blue-600">3</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Elektrik Üretimi</h4>
              <p className="text-sm text-gray-600">
                Jeneratör, mekanik enerjiyi elektrik enerjisine dönüştürür
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-8">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Verimlilik ve Konum</h3>
              <p className="text-gray-700 mb-4">
                Rüzgar enerjisinin verimliliği tamamen konum seçimine bağlıdır.
                Bazı bölgelerde çok yüksek verimlilik sağlarken, rüzgar hızının düşük olduğu
                alanlarda ekonomik olmayabilir.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">İdeal Lokasyonlar</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Kıyı bölgeleri ve açık denizler</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Dağ geçitleri ve yüksek platolar</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Düz ve engelsiz araziler</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Optimum Rüzgar Hızı</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  <span>Başlangıç: 3-4 m/s (cut-in)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  <span>Optimum: 12-15 m/s (rated)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  <span>Durdurma: 25+ m/s (cut-out)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 rounded-2xl p-8 mb-8">
          <div className="flex items-start space-x-4">
            <div className="flex space-x-3">
              <Volume2 className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <Eye className="w-6 h-6 text-amber-600 flex-shrink-0" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gürültü ve Görsel Etki</h3>
              <p className="text-gray-700 mb-4">
                Rüzgar türbinleri bazı çevresel etkilere sahiptir, ancak bu etkiler modern
                teknoloji ile minimize edilmektedir:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-gray-900 mb-2">🔊 Gürültü Seviyesi</p>
                  <p className="text-sm text-gray-700">
                    Modern türbinler 300m mesafede 35-45 dB gürültü üretir (kütüphane sessizliği seviyesi).
                    Yerleşim yerlerinden minimum 500m uzaklığa kurulması önerilir.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-gray-900 mb-2">👁️ Görsel Etki</p>
                  <p className="text-sm text-gray-700">
                    80-150m yüksekliğindeki türbinler manzarayı değiştirir. Bazı topluluklar
                    için estetik kaygı oluştururken, diğerleri için temiz enerji sembolü olarak görülür.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-green-50 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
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
