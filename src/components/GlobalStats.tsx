import { Globe, MapPin, TrendingUp, Award } from 'lucide-react';

export default function GlobalStats() {
  const turkeyRegions = [
    { name: 'Güneydoğu Anadolu', solar: 'Çok Yüksek', wind: 'Orta', icon: '☀️' },
    { name: 'Ege Kıyıları', solar: 'Yüksek', wind: 'Yüksek', icon: '💨' },
    { name: 'Marmara', solar: 'Orta', wind: 'Yüksek', icon: '💨' },
    { name: 'İç Anadolu', solar: 'Yüksek', wind: 'Orta', icon: '☀️' },
  ];

  const worldLeaders = [
    { rank: 1, country: 'Çin', capacity: '1,020 GW', flag: '🇨🇳', color: 'from-red-500 to-yellow-500' },
    { rank: 2, country: 'ABD', capacity: '352 GW', flag: '🇺🇸', color: 'from-blue-500 to-red-500' },
    { rank: 3, country: 'Brezilya', capacity: '173 GW', flag: '🇧🇷', color: 'from-green-500 to-yellow-500' },
    { rank: 4, country: 'Hindistan', capacity: '163 GW', flag: '🇮🇳', color: 'from-orange-500 to-green-500' },
    { rank: 5, country: 'Almanya', capacity: '145 GW', flag: '🇩🇪', color: 'from-gray-700 to-yellow-500' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Globe className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Türkiye ve Dünya'da Yenilenebilir Enerji
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ülkemizin potansiyeli ve global liderler
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <MapPin className="w-8 h-8 text-red-600" />
              <h3 className="text-2xl font-bold text-gray-900">Türkiye'nin Potansiyeli</h3>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 mb-6">
              <h4 className="font-bold text-gray-900 mb-4">🌞 Güneşlenme Haritası</h4>
              <p className="text-gray-700 mb-4">
                Türkiye, yıllık ortalama 2.640 saat güneşlenme süresi ile güneş enerjisi için
                ideal konumdadır. Özellikle Güneydoğu Anadolu bölgesi dünya ortalamasının üzerinde
                güneş ışınımı almaktadır.
              </p>
              <div className="space-y-3">
                {turkeyRegions.map((region, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{region.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-900">{region.name}</p>
                        <p className="text-xs text-gray-600">
                          Güneş: {region.solar} | Rüzgar: {region.wind}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6">
              <h4 className="font-bold text-gray-900 mb-4">💨 Rüzgar Koridorları</h4>
              <p className="text-gray-700 mb-4">
                Türkiye'nin 8.000 km'lik kıyı şeridi ve stratejik coğrafyası, rüzgar enerjisi
                potansiyelini artırmaktadır. Ege ve Marmara bölgeleri özellikle verimlidir.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600 mb-1">48 GW</p>
                  <p className="text-xs text-gray-600">Rüzgar Enerjisi Potansiyeli</p>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600 mb-1">11 GW</p>
                  <p className="text-xs text-gray-600">Kurulu Rüzgar Gücü (2024)</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-3 mb-6">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Dünya Sıralaması</h3>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-6">
              <h4 className="font-bold text-gray-900 mb-4">🏆 Yenilenebilir Enerji Liderleri</h4>
              <p className="text-gray-700 mb-6">
                Toplam kurulu yenilenebilir enerji kapasitesine göre dünya sıralaması (2024)
              </p>
              <div className="space-y-4">
                {worldLeaders.map((leader) => (
                  <div key={leader.rank} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${leader.color} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
                          {leader.rank}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">{leader.flag}</span>
                            <p className="font-bold text-gray-900 text-lg">{leader.country}</p>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">Kurulu Kapasite</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{leader.capacity}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
              <div className="flex items-start space-x-4">
                <Award className="w-8 h-8 text-purple-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Türkiye'nin Global Konumu</h4>
                  <p className="text-gray-700 mb-4">
                    Türkiye, 2024 itibariyle toplam 60 GW yenilenebilir enerji kapasitesi ile
                    dünya sıralamasında <span className="font-bold text-purple-600">12. sırada</span> yer almaktadır.
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xl font-bold text-purple-600 mb-1">54%</p>
                      <p className="text-xs text-gray-600">Yenilenebilir Enerji Payı</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xl font-bold text-purple-600 mb-1">60 GW</p>
                      <p className="text-xs text-gray-600">Toplam Kapasite</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center">
                      <p className="text-xl font-bold text-purple-600 mb-1">120 GW</p>
                      <p className="text-xs text-gray-600">2030 Hedefi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
