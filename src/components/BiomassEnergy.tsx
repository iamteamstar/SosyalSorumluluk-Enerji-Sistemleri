import { Leaf, Recycle, Flame, Droplets, CheckCircle, XCircle } from 'lucide-react';

export default function BiomassEnergy() {
  const advantages = [
    'Sürekli enerji üretimi mümkün',
    'Atık geri dönüşümüne katkı',
    'Yerel kaynaklardan üretilebilir',
    'Karbon nötr enerji döngüsü',
    'Tarımsal atıkları değerlendirir',
  ];

  const disadvantages = [
    'Yüksek kurulum ve işletme maliyeti',
    'Hammadde temini ve lojistik',
    'Yanma sonucu emisyonlar',
    'Geniş alan gereksinimleri',
    'Teknoloji bilgisi gerektirmesi',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Biyokütle Enerjisi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Organik atıklardan enerji üretimi ve sürdürülebilir atık yönetimi
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 mb-12">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Recycle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Nasıl Çalışır?</h3>
              <p className="text-gray-700">
                Biyokütle enerjisi, bitki ve hayvan atıkları gibi organik maddelerin
                kimyasal veya biyolojik işlemlerle enerji formuna dönüştürülmesidir.
                Bu işlem, fosil yakıtların aksine karbon nötr bir döngü oluşturur.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">🌾</div>
              <p className="text-sm font-semibold text-gray-900">Organik Hammadde</p>
              <p className="text-xs text-gray-600 mt-1">Tarımsal atıklar, odun, gübre</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">⚗️</div>
              <p className="text-sm font-semibold text-gray-900">İşleme</p>
              <p className="text-xs text-gray-600 mt-1">Yanma, fermentasyon, piroliz</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">⚡</div>
              <p className="text-sm font-semibold text-gray-900">Enerji</p>
              <p className="text-xs text-gray-600 mt-1">Elektrik, ısı, biyoyakıt</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">♻️</div>
              <p className="text-sm font-semibold text-gray-900">Döngü</p>
              <p className="text-xs text-gray-600 mt-1">CO₂ bitkilere geri döner</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900">Biyogaz</h4>
            </div>
            <p className="text-gray-700 mb-4">
              Organik atıkların oksijensiz ortamda mikrobiyolojik parçalanması ile
              metan gazı üretimi
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                <span>Hayvan gübresi → Biyogaz</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                <span>Tarımsal atıklar → Metan</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                <span>Elektrik ve ısı üretimi</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-amber-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900">Biyodizel</h4>
            </div>
            <p className="text-gray-700 mb-4">
              Bitkisel yağlar ve hayvansal yağların kimyasal işlemlerle
              dizel yakıta dönüştürülmesi
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                <span>Kolza, ayçiçeği yağı</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                <span>Atık pişirme yağları</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                <span>Taşıt yakıtı olarak kullanım</span>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900">Piroliz</h4>
            </div>
            <p className="text-gray-700 mb-4">
              Organik maddelerin oksijensiz, yüksek sıcaklıkta termal
              parçalanması ile biyoyakıt eldesi
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
                <span>Odun ve bitki atıkları</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
                <span>Biyokömür üretimi</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
                <span>Sıvı ve gaz yakıtlar</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-green-50 rounded-2xl p-8 mb-8">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Recycle className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Atık Geri Dönüşüme Katkısı</h3>
              <p className="text-gray-700 mb-4">
                Biyokütle enerjisi, çevre kirliliğine neden olan organik atıkların
                değerlendirilmesini sağlar. Bu sayede hem enerji üretilir, hem de atık sorunu çözülür.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-2xl font-bold text-teal-600 mb-1">%100</p>
                  <p className="text-sm text-gray-700">Organik atıkların geri kazanımı</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-2xl font-bold text-teal-600 mb-1">-CO₂</p>
                  <p className="text-sm text-gray-700">Metan salınımının önlenmesi</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-2xl font-bold text-teal-600 mb-1">24/7</p>
                  <p className="text-sm text-gray-700">Sürekli enerji üretim potansiyeli</p>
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
