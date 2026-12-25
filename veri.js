/* =====================================================================
   VERİ DOSYASI — İsimler ve yerler BURADAN değişir. Harita kurgusaldır.
   Koordinatlar: x = 0 (sol) … 390 (sağ),  y = 0 (en üst) … 2600 (en alt)

   İsimler İnsan Faktörü 1. ve 2. bölüm senaryosundan alındı. Senaryoda
   mahalle / sokak / cadde adı geçmediği için onlar BOŞ bırakıldı ("").
   Boş bırakılan isim haritada hiç yazılmaz.
   ===================================================================== */

const HARITA = {
  tohum: 7,              // Sokak dizilimini değiştirmek için başka bir sayı yazın (ör. 12)
  baslangic: "konum",    // Açılınca nerede dursun: "konum" (mavi nokta ortada) ya da "ust"

  // Mavi "buradasınız" noktası
  konum: { goster: true, x: 205, y: 1250 },

  // Yukarıdan aşağıya üç bölge (senaryoda isim yok → boş)
  mahalleler: [
    { ad: "", sokaklar: [] },
    { ad: "", sokaklar: [] },
    { ad: "", sokaklar: [] },
  ],

  // Ana yollar (senaryoda adı geçen tek yol: Viyadük)
  bulvar: "",
  caddeler: ["", ""],
  cevreYolu: "Viyadük",
  sahilYolu: "",
  denizAdi: "",

  parklar: [
    { ad: "", x: 40,  y: 300,  w: 110, h: 150 },
    { ad: "", x: 285, y: 1350, w: 90,  h: 190 },
    { ad: "", x: 150, y: 2080, w: 80,  h: 110 },
  ],

  // Yer işaretleri — senaryoda geçen mekanlar.
  // tur: yemek / spor / kurye / isyeri / tamirci / kuyumcu / hurda / kafe / eczane / okul / cami / market / hastane / benzin
  noktalar: [
    { ad: "Çabuk Gelir",   tur: "kurye",   x: 300, y: 1000 },  // 2. bölüm: Çabuk Gelir ofis / bekleme alanı
    { ad: "İşhanı",        tur: "isyeri",  x: 110, y: 950  },  // 1-2. bölüm: işhanı / ofis
    { ad: "Tamirci",       tur: "tamirci", x: 320, y: 1250 },  // 2. bölüm
    { ad: "Beytici",       tur: "yemek",   x: 150, y: 1420 },  // 2. bölüm
    { ad: "Kuyumcu",       tur: "kuyumcu", x: 110, y: 1580 },  // 1. bölüm: kuyumcu dükkanı
    { ad: "Fly Body Fit",  tur: "spor",    x: 300, y: 1660 },  // 2. bölüm: spor salonu
    { ad: "Hurdacı",       tur: "hurda",   x: 165, y: 1880 },  // 1. bölüm
  ],
};
