/*
 * DATA MENU 8 Brew and Else Surabaya
 * Harga dalam ribuan Rupiah, belum termasuk pajak & service.
 * p   = harga (string, mis. "35 / 38" untuk Hot / Ice)
 * v   = varian / keterangan ukuran
 * d   = deskripsi
 * t   = tag: fav, pedas, seafood, babi, ayam, sapi
 * img = (opsional) nama file foto di images/menu/
 * tone pada kategori: "navy" (kopi), "teal" (teh & signature)
 */
const MENU = [
  /* ================= MAKANAN ================= */
  {
    tab: "makanan", cat: "Breakfast & Toast",
    items: [
      { n: "Sancai Bowl", p: "65", t: ["fav"] },
      { n: "BAE Caesar Salad", p: "65", t: ["ayam", "sapi"] },
      { n: "BAE Toast", p: "35", t: [] }
    ]
  },
  {
    tab: "makanan", cat: "Appetizer",
    items: [
      { n: "Ticktaco Belly", p: "55", t: ["fav", "babi"] },
      { n: "Mac Pillow Cheese", p: "40", t: ["fav"] },
      { n: "Squid Squid Baby", p: "55", t: ["seafood"] },
      { n: "Ham With Bestie", p: "65", t: ["babi"] },
      { n: "Fairy Fries", p: "45", t: [] },
      { n: "Cheese With Me", p: "58", t: [] },
      { n: "Yamz Frenzy", p: "38", t: [] },
      { n: "Glowing Skin", p: "35", t: ["ayam"] },
      { n: "Spicy & Salty Tofu", p: "38", t: ["fav", "pedas"] }
    ]
  },
  {
    tab: "makanan", cat: "Rice",
    items: [
      { n: "Salmonando Rice", p: "125", t: ["fav", "seafood"],
        d: "Salmon dan udang tuturuga, nasi wangi, urap, cabai merah" },
      { n: "Bakari Rice", p: "55", t: ["sapi"],
        d: "Babat slow cook, saus tuturuga, nasi wangi, sayur, sambal terasi, furikake" },
      { n: "BAE Fried Rice", p: "65", t: ["babi", "seafood"],
        d: "Nasi goreng cabe ijo, lapchiong, pork luncheon, telur ceplok, kerupuk udang, acar nanas" },
      { n: "Basmati Fried Rice", p: "75", t: ["fav", "babi", "pedas"],
        d: "Basmati, bumbu tuturuga, pork belly, sambal matah, sayur, acar nanas" },
      { n: "Shirataki XO Salmon", p: "110", t: ["seafood", "pedas"],
        d: "Shirataki, pasta XO, salmon panggang, bawang goreng" },
      { n: "Shirataki Cabe Ijo", p: "65", t: ["ayam", "pedas"],
        d: "Shirataki, pasta cabe ijo, ayam panggang, bawang goreng" },
      { n: "Nasi Paru Madura", p: "60", t: ["sapi"],
        d: "Nasi wangi, paru dan babat goreng, sayur" }
    ]
  },
  {
    tab: "makanan", cat: "Noodle",
    items: [
      { n: "Go Green Noodle", p: "65", t: ["fav", "sapi", "pedas"],
        d: "Mi, lidah sapi, sambal ijo, sayur, telur, acar nanas" },
      { n: "BAE Bakmie", p: "58", t: ["ayam"],
        d: "Mi, ayam cincang, ayam crispy, pok choy, sambal, kerupuk mini" }
    ]
  },
  {
    tab: "makanan", cat: "Pasta",
    items: [
      { n: "Carbonetti", p: "70", t: ["fav", "babi"],
        d: "Saus creamy keju dan kuning telur, pork belly, garlic bread" },
      { n: "Fettucino", v: "Pork", p: "70", t: ["babi", "pedas"], img: "fettucino-pork",
        d: "Olive oil, bawang putih, cabai, bayam, parmesan, garlic bread" },
      { n: "Fettucino", v: "Salmon", p: "70", t: ["seafood", "pedas"], img: "fettucino-salmon",
        d: "Olive oil, bawang putih, cabai, bayam, parmesan, garlic bread" }
    ]
  },
  {
    tab: "makanan", cat: "Bun & Meat",
    items: [
      { n: "Prawn Roll", p: "70", t: ["fav", "seafood"] },
      { n: "Cheezy Bunn", p: "89", t: ["sapi"] },
      { n: "48 Hours Pork Ribs", p: "190", t: ["fav", "babi"] }
    ]
  },
  {
    tab: "makanan", cat: "Add-on",
    items: [
      { n: "Sambal Matah", p: "10", t: [] },
      { n: "Truffle Mayo", p: "10", t: [] },
      { n: "Sriracha", p: "10", t: [] },
      { n: "Spicy Truffle Mayo", p: "10", t: [] },
      { n: "Nasi Putih", p: "10", t: [] },
      { n: "Fragrant Rice", p: "15", t: [] },
      { n: "Braised Lidah Sapi", p: "20", t: ["sapi"] },
      { n: "Braised Pork Belly", p: "30", t: ["babi"] },
      { n: "Sunny Side Up", p: "10", t: [] },
      { n: "French Fries", p: "15", t: [] },
      { n: "Garlic Bread", p: "8", t: [] },
      { n: "Potato Wedges", v: "150 g", p: "20", t: [] },
      { n: "Potato Chips", v: "100 g", p: "15", t: [] }
    ]
  },

  /* ================= DESSERT ================= */
  {
    tab: "dessert", cat: "Dessert",
    items: [
      { n: "Humble Brulle", p: "55", t: [] },
      { n: "Berrynana", p: "55", t: ["fav"] },
      { n: "Sweet Rome", p: "55", t: [] }
    ]
  },
  {
    tab: "dessert", cat: "Mini Dessert",
    note: "Pilihan es krim: vanilla, chocolate, strawberry, atau green tea",
    items: [
      { n: "BAE Affogato", p: "55", t: [] },
      { n: "Baevocado", p: "55", t: [] }
    ]
  },

  /* ================= MINUMAN ================= */
  {
    tab: "minuman", cat: "Coffee", tone: "navy",
    note: "BAE Blend / Single Origin",
    items: [
      { n: "Espresso", v: "Single / Double", p: "30", t: [] },
      { n: "Americano", v: "Hot / Ice", p: "35 / 38", t: [] },
      { n: "Latte", p: "40 / 45", t: [] },
      { n: "Cappuccino", p: "40 / 45", t: [] },
      { n: "Piccolo", p: "40 / 45", t: [] },
      { n: "Flat White", p: "40 / 45", t: [] },
      { n: "Drip Brew", v: "V60 / Kalita Wave", p: "60", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Flavour Latte", tone: "navy",
    note: "Hot / Ice",
    items: [
      { n: "Spanish", p: "42 / 45", t: [] },
      { n: "Mocha", p: "42 / 45", t: [] },
      { n: "Himawari", p: "42 / 45", t: [] },
      { n: "BAE Latte", p: "42 / 45", t: [] },
      { n: "Klepon Latte", v: "Hanya ice", p: "42", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "BAE Brew", tone: "navy",
    note: "300 ml",
    items: [
      { n: "Roasted Hazelnut", p: "58", t: [] },
      { n: "Salted Caramel", p: "58", t: [] },
      { n: "Cold White Brew", p: "55", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Tea by TWG", tone: "teal",
    items: [
      { n: "English Breakfast", p: "38", t: [] },
      { n: "Vanilla Bourbon", p: "38", t: [] },
      { n: "Silver Moon", p: "38", t: [] },
      { n: "Chamomile", p: "38", t: [] },
      { n: "Grand Wedding", p: "38", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Flavour Tea", tone: "teal",
    items: [
      { n: "Lychee", p: "35", t: [] },
      { n: "Lemon", p: "30", t: [] },
      { n: "Lychee Berry", p: "35", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Soda",
    items: [
      { n: "Red Blossom Mojito", p: "45", t: [] },
      { n: "Green Lake Mojito", p: "45", t: [] },
      { n: "Lychee Lemonade", p: "40", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Powder Based",
    note: "Hot / Ice",
    items: [
      { n: "Matcha", p: "35 / 40", t: [] },
      { n: "Chocolate", p: "35 / 40", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Yakult Based",
    items: [
      { n: "Snowbaerry", p: "40", t: [] },
      { n: "Yakult Fizz", p: "35", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Healthy Based",
    items: [
      { n: "Honey Lemon Tea", p: "35", t: [] },
      { n: "Honey Lemon Jelly", p: "35", t: [] },
      { n: "Healthy Ginger", p: "30", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "Cold Press Juice",
    items: [
      { n: "Sweet Green", p: "48", t: [] },
      { n: "Core Memory", p: "68", t: [] },
      { n: "Endless Dream", p: "68", t: [] }
    ]
  },
  {
    tab: "minuman", cat: "BAE Signature", tone: "teal",
    items: [
      { n: "Cherry Blossom", p: "45", t: [] },
      { n: "Sensation Fizz", p: "45", t: [] },
      { n: "Rosella Punch", p: "45", t: [] },
      { n: "Margaretha", p: "45", t: [] },
      { n: "Malibu Sunset", p: "50", t: [] },
      { n: "Pine Killer", p: "45", t: [] }
    ]
  }
];

const TAG_LABELS = {
  fav: "Favorit",
  pedas: "Pedas",
  seafood: "Seafood",
  babi: "Babi",
  ayam: "Ayam",
  sapi: "Sapi"
};
