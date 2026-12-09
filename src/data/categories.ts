import type { Category, CategoryId } from '../interfaces'

export const CATEGORIES: Category[] = [
  {
    id: 'emlak',
    name: 'Emlak',
    tagline: 'Daire, villa, arsa',
    subcategories: ['Satılık daire', 'Kiralık daire', 'Müstakil ev', 'Arsa'],
    fields: [
      { key: 'm2', label: 'Brüt alan', type: 'number', unit: 'm²', required: true, highlight: true, placeholder: '120' },
      {
        key: 'oda',
        label: 'Oda sayısı',
        type: 'select',
        options: ['Stüdyo', '1+1', '2+1', '3+1', '4+1', '5+1 ve üzeri'],
        required: true,
        highlight: true,
      },
      { key: 'binaYasi', label: 'Bina yaşı', type: 'number', raw: true, unit: 'yıl', placeholder: '5' },
      { key: 'kat', label: 'Bulunduğu kat', type: 'text', placeholder: '3' },
      {
        key: 'isitma',
        label: 'Isıtma',
        type: 'select',
        options: ['Doğalgaz (kombi)', 'Merkezi', 'Yerden ısıtma', 'Klima', 'Soba', 'Yok'],
      },
      { key: 'esyali', label: 'Eşyalı', type: 'select', options: ['Hayır', 'Evet'] },
    ],
  },
  {
    id: 'vasita',
    name: 'Vasıta',
    tagline: 'Otomobil, SUV, motosiklet',
    subcategories: ['Otomobil', 'Arazi, SUV ve pikap', 'Motosiklet', 'Ticari araç'],
    fields: [
      { key: 'marka', label: 'Marka', type: 'text', required: true, placeholder: 'Renault' },
      { key: 'model', label: 'Model', type: 'text', required: true, placeholder: 'Clio 1.0 TCe' },
      { key: 'yil', label: 'Model yılı', type: 'number', raw: true, required: true, highlight: true, placeholder: '2021' },
      { key: 'km', label: 'Kilometre', type: 'number', unit: 'km', required: true, highlight: true, placeholder: '45000' },
      {
        key: 'yakit',
        label: 'Yakıt',
        type: 'select',
        options: ['Benzin', 'Dizel', 'LPG ve benzin', 'Hibrit', 'Elektrik'],
        required: true,
      },
      { key: 'vites', label: 'Vites', type: 'select', options: ['Manuel', 'Otomatik', 'Yarı otomatik'], required: true },
      { key: 'renk', label: 'Renk', type: 'text', placeholder: 'Beyaz' },
    ],
  },
  {
    id: 'ikinci-el',
    name: 'İkinci el',
    tagline: 'Telefon, bilgisayar, ev eşyası',
    subcategories: ['Cep telefonu', 'Bilgisayar', 'Fotoğraf ve kamera', 'Ev ve yaşam', 'Spor ve outdoor'],
    fields: [
      { key: 'marka', label: 'Marka', type: 'text', required: true, placeholder: 'Apple' },
      {
        key: 'durum',
        label: 'Durumu',
        type: 'select',
        options: ['Sıfır', 'Az kullanılmış', 'İkinci el', 'Parça / arızalı'],
        required: true,
        highlight: true,
      },
      { key: 'garanti', label: 'Garanti', type: 'select', options: ['Yok', 'Var'], highlight: true },
    ],
  },
]

export const getCategory = (id: CategoryId | string): Category | undefined =>
  CATEGORIES.find((c) => c.id === id)

export const CITIES = [
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Aksaray', 'Amasya', 'Ankara', 'Antalya', 'Ardahan', 'Artvin',
  'Aydın', 'Balıkesir', 'Bartın', 'Batman', 'Bayburt', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa',
  'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum',
  'Eskişehir', 'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir',
  'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri', 'Kilis', 'Kırıkkale', 'Kırklareli',
  'Kırşehir', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Mardin', 'Mersin', 'Muğla', 'Muş', 'Nevşehir',
  'Niğde', 'Ordu', 'Osmaniye', 'Rize', 'Sakarya', 'Samsun', 'Şanlıurfa', 'Siirt', 'Sinop', 'Şırnak', 'Sivas',
  'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Uşak', 'Van', 'Yalova', 'Yozgat', 'Zonguldak',
]
