import { ExternalLink } from 'lucide-react';

export default function Footer() {
  const resources = [
    { name: 'IEA - Yenilenebilir Enerji 2024', url: 'https://www.iea.org/topics/renewables' },
    { name: 'IRENA - Küresel Veriler', url: 'https://www.irena.org/' },
    { name: 'EPDK - Türkiye İstatistikleri', url: 'https://www.epdk.gov.tr/' },
    { name: 'SHGM - Güneş Enerjisi', url: 'https://www.mgm.gov.tr/' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AK</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Azad Koçak</h3>
                <p className="text-xs text-gray-400">Yenilenebilir Enerji Sistemleri</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Güneş, rüzgar ve biyokütle enerjisi hakkında kapsamlı bilgi kaynağı.
              Eğitim amaçlı hazırlanmıştır.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kaynaklar</h4>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-1"
                  >
                    <span>{resource.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Bölümler</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Güneş Enerjisi</li>
              <li>Rüzgar Enerjisi</li>
              <li>Biyokütle Enerjisi</li>
              <li>Karşılaştırma Tablosu</li>
              <li>Türkiye & Dünya İstatistikleri</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © 2024 Azad Koçak - Yenilenebilir Enerji ve Dönüşüm Sistemleri | Eğitim Amaçlı Hazırlanmıştır
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Görseller: Pexels, Icons: Lucide React
          </p>
        </div>
      </div>
    </footer>
  );
}
