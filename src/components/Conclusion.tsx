import { Lightbulb, Home, TreePine, Target } from 'lucide-react';

export default function Conclusion() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full mb-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Sonuç ve Gelecek Perspektifi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sürdürülebilir enerji ile daha temiz bir gelecek inşa ediyoruz
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <TreePine className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Sürdürülebilir Enerji Kullanımının Önemi
                </h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Yenilenebilir enerji kaynakları, fosil yakıtlara olan bağımlılığımızı azaltarak
                    hem çevreyi koruyor hem de enerji güvenliğimizi artırıyor. İklim değişikliğiyle
                    mücadelede en etkili araçlardan biri olan temiz enerji teknolojileri,
                    gelecek nesillere yaşanabilir bir dünya bırakmak için kritik öneme sahiptir.
                  </p>
                  <p>
                    Güneş, rüzgar ve biyokütle enerjisi sistemleri, artık teknolojik olarak olgunlaşmış
                    ve ekonomik açıdan rekabetçi hale gelmiştir. Her geçen yıl daha verimli, daha ucuz
                    ve daha yaygın kullanım alanları bulunmaktadır.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">-65%</div>
                <p className="text-sm text-gray-700">CO₂ Emisyon Azaltımı</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">+300%</div>
                <p className="text-sm text-gray-700">Son 10 Yılda Kapasite Artışı</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">2050</div>
                <p className="text-sm text-gray-700">Net Sıfır Emisyon Hedefi</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl shadow-xl p-8 md:p-12 text-white">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Bireysel Enerji Üretimi</h3>
                <p className="mb-6 text-blue-50">
                  Ev çatısı güneş paneli sistemleri ile artık herkes kendi elektriğini üretebilir.
                  Bu sistemler sayesinde elektrik faturalarınızı azaltabilir, fazla ürettiğiniz
                  enerjiyi şebekeye satabilir ve çevreye katkıda bulunabilirsiniz.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3 mb-2">
                      <Lightbulb className="w-5 h-5 text-yellow-300" />
                      <h4 className="font-semibold">Kolay Kurulum</h4>
                    </div>
                    <p className="text-sm text-blue-100">
                      3-5 kW'lık bir ev sistemi, 20-30 m² çatı alanında kurulabilir
                    </p>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3 mb-2">
                      <Lightbulb className="w-5 h-5 text-yellow-300" />
                      <h4 className="font-semibold">Hızlı Geri Dönüş</h4>
                    </div>
                    <p className="text-sm text-blue-100">
                      Sistem maliyeti ortalama 5-7 yıl içinde kendini amorti eder
                    </p>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3 mb-2">
                      <Lightbulb className="w-5 h-5 text-yellow-300" />
                      <h4 className="font-semibold">Uzun Ömür</h4>
                    </div>
                    <p className="text-sm text-blue-100">
                      Paneller 25+ yıl garanti ile birlikte gelir ve minimum bakım gerektirir
                    </p>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3 mb-2">
                      <Lightbulb className="w-5 h-5 text-yellow-300" />
                      <h4 className="font-semibold">Değer Artışı</h4>
                    </div>
                    <p className="text-sm text-blue-100">
                      Güneş enerjili evler gayrimenkul değeri açısından %3-4 daha değerli
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Temiz Enerji ile Geleceğe</h3>
            <p className="text-gray-700 max-w-2xl mx-auto mb-6">
              Yenilenebilir enerji, sadece teknolojik bir tercih değil, aynı zamanda gelecek nesillere
              karşı sorumluluğumuzdur. Her bireyin ve kurumun bu dönüşüme katkısı, sürdürülebilir
              bir dünya için kritik öneme sahiptir.
            </p>
            <div className="inline-flex items-center space-x-2 text-green-600 font-semibold">
              <TreePine className="w-5 h-5" />
              <span>Daha yeşil bir gelecek için bugün harekete geçin</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
