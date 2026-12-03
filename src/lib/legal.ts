/**
 * Yasal sayfaların tek kaydı. Footer bağlantıları ve sayfa başlıkları
 * buradan üretilir; yeni bir metin eklenirse tek yerden tanımlanır.
 */

export const LEGAL_UPDATED_AT = "2 Ekim 2026";
export const LEGAL_VERSION = "1.0 (taslak)";

export type LegalPage = {
  slug: string;
  /** Sayfa başlığı (büyük harf, sondaki nokta sayfada ekleniyor) */
  title: string;
  /** Footer'da görünen kısa etiket */
  footerLabel: string;
  /** <title> için okunabilir başlık (kısaltmalar korunur) */
  metaTitle: string;
  description: string;
};

export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: "/kvkk",
    title: "KVKK AYDINLATMA METNİ",
    metaTitle: "KVKK Aydınlatma Metni",
    footerLabel: "KVKK",
    description:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinin nasıl işlendiğine dair bilgilendirme.",
  },
  {
    slug: "/gizlilik-politikasi",
    title: "GİZLİLİK POLİTİKASI",
    metaTitle: "Gizlilik Politikası",
    footerLabel: "Gizlilik Politikası",
    description:
      "Hangi bilgileri topladığımız, neden topladığımız ve nasıl koruduğumuz.",
  },
  {
    slug: "/cerez-politikasi",
    title: "ÇEREZ POLİTİKASI",
    metaTitle: "Çerez Politikası",
    footerLabel: "Çerez Politikası",
    description:
      "Sitede çerez ve benzeri teknolojilerin nasıl kullanıldığı.",
  },
  {
    slug: "/cerez-tercihleri",
    title: "ÇEREZ TERCİHLERİ",
    metaTitle: "Çerez Tercihleri",
    footerLabel: "Çerez Tercihleri",
    description: "Zorunlu olmayan çerez kategorilerini buradan yönetebilirsin.",
  },
  {
    slug: "/on-bilgilendirme",
    title: "ÖN BİLGİLENDİRME FORMU",
    metaTitle: "Ön Bilgilendirme Formu",
    footerLabel: "Ön Bilgilendirme",
    description:
      "Mesafeli satış öncesinde tüketiciye sunulan bilgilendirme.",
  },
  {
    slug: "/iade-ve-cayma",
    title: "İADE VE CAYMA HAKKI",
    metaTitle: "İade ve Cayma Hakkı",
    footerLabel: "İade ve Cayma",
    description: "Cayma hakkın, iade koşulları ve ücret iadesi süreci.",
  },
  {
    slug: "/teslimat-ve-kargo",
    title: "TESLİMAT VE KARGO",
    metaTitle: "Teslimat ve Kargo",
    footerLabel: "Teslimat ve Kargo",
    description: "Siparişinin hazırlanması, kargoya verilmesi ve teslimi.",
  },
  {
    slug: "/kullanim-kosullari",
    title: "KULLANIM KOŞULLARI",
    metaTitle: "Kullanım Koşulları",
    footerLabel: "Kullanım Koşulları",
    description: "Siteyi kullanırken geçerli olan koşullar.",
  },
];

/**
 * Satıcı bilgileri (vergi levhası). Satışlar Mesut Soğuksu'nun şahıs
 * işletmesi üzerinden yapılır; yasal metinler YALNIZCA buradan okur.
 * "[...]" kalan alanlar sayfada doldurulacak alan olarak işaretli görünür.
 *
 * Şahıs işletmesinde MERSİS ve KEP yoktur (null): sayfalar bu satırları
 * göstermez. Şirkete geçilirse değerleri yazmak yeterli.
 * TC kimlik numarası satıcı bilgisi olarak gerekmez; sitede yayımlanmaz.
 */
export const COMPANY = {
  legalName: "Mesut Soğuksu",
  brand: "452WEAR",
  taxOffice: "Köprübaşı",
  taxNumber: "7720074498",
  mersis: null as string | null,
  address: "Yeni Mahallesi, İsmetpaşa Caddesi No:40/A, Altınordu / Ordu",
  email: "[DESTEK E-POSTASI]",
  phone: "0546 155 76 43",
  /**
   * Ürün sayfasındaki "WhatsApp'tan sor" numarası, ülke koduyla ve yalnızca
   * rakam (ör. 905321234567). Placeholder kaldıkça buton görünmez.
   */
  whatsapp: "905461557643",
  kep: null as string | null,
  returnAddress: "[İADE ADRESİ]",
} as const;

/**
 * Fiziksel mağaza. Şirketin yasal adresinden (COMPANY.address) ayrı tutulur;
 * resmî adres farklı olabilir. İletişim sayfası, footer, SSS ve arama
 * motorları için mağaza verisi buradan okunur.
 */
export const STORE = {
  street: "Yeni Mahallesi, İsmetpaşa Caddesi No:40/A",
  district: "Altınordu",
  city: "Ordu",
  /**
   * Açılış saatleri. `label` sitede gösterilir; `days` arama motorları için
   * (schema.org gün adları).
   */
  hours: [
    {
      label: "Pazartesi – Cumartesi",
      short: "Pzt–Cmt",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "20:00",
    },
    {
      label: "Pazar",
      short: "Paz",
      days: ["Sunday"],
      opens: "10:30",
      closes: "20:00",
    },
  ],
  /** Tek satır gösterim. */
  get address() {
    return `${this.street}, ${this.district} / ${this.city}`;
  },
  /** Yol tarifi: telefonda Google Haritalar uygulamasını açar. */
  get mapsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `452WEAR, ${this.street}, ${this.district}, ${this.city}`,
    )}`;
  },
};
