import { BarChart3, DollarSign, Leaf, Clock } from 'lucide-react';

export default function Comparison() {
  const comparisonData = [
    {
      criterion: 'Verimlilik',
      icon: BarChart3,
      solar: { value: 'Orta', color: 'bg-yellow-100 text-yellow-700' },
      wind: { value: 'Uygun bölgede yüksek', color: 'bg-blue-100 text-blue-700' },
      biomass: { value: 'Orta', color: 'bg-green-100 text-green-700' },
    },
    {
      criterion: 'Kurulum Maliyeti',
      icon: DollarSign,
      solar: { value: 'Orta', color: 'bg-yellow-100 text-yellow-700' },
      wind: { value: 'Yüksek', color: 'bg-blue-100 text-blue-700' },
      biomass: { value: 'Yüksek', color: 'bg-green-100 text-green-700' },
    },
    {
      criterion: 'Çevresel Etki',
      icon: Leaf,
      solar: { value: 'Çok düşük', color: 'bg-yellow-100 text-yellow-700' },
      wind: { value: 'Düşük/Orta', color: 'bg-blue-100 text-blue-700' },
      biomass: { value: 'Düşük', color: 'bg-green-100 text-green-700' },
    },
    {
      criterion: 'Süreklilik',
      icon: Clock,
      solar: { value: 'Güneş ışığına bağlı', color: 'bg-yellow-100 text-yellow-700' },
      wind: { value: 'Rüzgara bağlı', color: 'bg-blue-100 text-blue-700' },
      biomass: { value: 'Sürekli üretim mümkün', color: 'bg-green-100 text-green-700' },
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-full mb-4">
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Karşılaştırma Tablosu</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Üç farklı yenilenebilir enerji kaynağının detaylı karşılaştırması
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-green-600">
                  <th className="px-6 py-4 text-left text-white font-bold text-lg">Kriter</th>
                  <th className="px-6 py-4 text-center text-white font-bold text-lg">
                    <div className="flex flex-col items-center">
                      <span>☀️</span>
                      <span className="mt-1">Güneş Enerjisi</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold text-lg">
                    <div className="flex flex-col items-center">
                      <span>💨</span>
                      <span className="mt-1">Rüzgar Enerjisi</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold text-lg">
                    <div className="flex flex-col items-center">
                      <span>🌱</span>
                      <span className="mt-1">Biyokütle Enerjisi</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => {
                  const Icon = row.icon;
                  return (
                    <tr
                      key={index}
                      className={`border-b border-gray-200 ${
                        index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                      } hover:bg-blue-50 transition-colors`}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="font-semibold text-gray-900 text-lg">{row.criterion}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <span className={`px-4 py-2 rounded-lg font-medium ${row.solar.color}`}>
                            {row.solar.value}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <span className={`px-4 py-2 rounded-lg font-medium ${row.wind.color}`}>
                            {row.wind.value}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <span className={`px-4 py-2 rounded-lg font-medium ${row.biomass.color}`}>
                            {row.biomass.value}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-t-4 border-yellow-500">
            <div className="text-center">
              <div className="text-4xl mb-3">☀️</div>
              <h4 className="font-bold text-gray-900 mb-2">En İyi Seçenek</h4>
              <p className="text-sm text-gray-600">Ev ve küçük işletmeler için ideal, düşük bakım</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-t-4 border-blue-500">
            <div className="text-center">
              <div className="text-4xl mb-3">💨</div>
              <h4 className="font-bold text-gray-900 mb-2">En İyi Seçenek</h4>
              <p className="text-sm text-gray-600">Kıyı ve açık alanlar için yüksek verim</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-t-4 border-green-500">
            <div className="text-center">
              <div className="text-4xl mb-3">🌱</div>
              <h4 className="font-bold text-gray-900 mb-2">En İyi Seçenek</h4>
              <p className="text-sm text-gray-600">Tarımsal bölgeler, sürekli üretim gerekli</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
