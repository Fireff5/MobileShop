const products = [
  //iphones
  { id: 1, name: "IPhone 14 Pro", brand: "Apple", price: 149900, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSzlwHeYOEWNw5Mq4EUL-O5_NC403vp6e_2hjCEwFQv3pryZ2n3bpXJyLV4RjGlC3dSqFuwewNFHUI4HEIKaxVfsWb7O7rSSMmCEbMzpj2xtVDXtB7lk4R-2g" },
  { id: 2, name: "IPhone 14 Pro Max", brand: "Apple", price: 133500, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTJRohGHKxVRCHWbP2OgKlNX8kbumyOfpEvVjUhjX-05ICdLiCLGoOAo842GqSRXSMo1fMfI7IFOqwG6bJVUOpeNwTz3Zfql9BZ4JDEjaKtTyl3Z47YBGAPgWAB3gzuBy-vwzomoJRbPg&usqp=CAc" },
  { id: 3, name: "IPhone 14", brand: "Apple", price: 61500, image: "https://m.media-amazon.com/images/I/61cwywLZR-L._UF1000,1000_QL80_.jpg" },
  { id: 4, name: "IPhone 15 Plus", brand: "Apple", price: 69900, image: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/xpWy__XciP-apple-iphone-15-plus-128-gb-blue-493839327-i-1-1200wx1200h.jpeg" },
  { id: 5, name:"Iphone 15", brand:"Apple", price:59900, image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCqwXLU2oeaLGUevIuS0D76lWTDcCqJmxsCg&s"},
  { id: 6, name:"Iphone 15 Pro", brand:"Apple", price:90999, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS8ZjdBUCfcyBHIfBZZs9e_mC-5f90wFpEVQDgvPgXSFQYuJ2xRsOkjjQRiRQGiKq-5JaKBLmaCSajQKzZ0zCXrzzHiqGZInzQcDAuGHnV7d7w5nRqrB5nfFAaM86qZE4g7pJNa3w&usqp=CAc"},
  { id: 7, name:"Iphone 16 Pro", brand:"Apple", price:108384, image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQMLZ0ShSqfPLQuOLBUeoAaS6NYJBcycREQV54oPmdWGItxL2qat8eJDl3qIuZcyjT2zEWD5DkH1crQh0WXb-rPvqzjbf70RFgSj4-637nDtvfeqzD0CembFyQ_PFjaatWYMmuX5dA&usqp=CAc"},
  { id: 8, name: "IPhone 16 Pro Max", brand: "Apple", price: 144900, image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRYvWGFRYhlhQ9uJtikc_CF74H_-5QLw1p4VbyGdvroT_N2LYoQ7qH5yeOe4thybyono5Nfl1HDopaX0ZS0jYHlT0Rg6tYjAbWhL6-VbDfZ5A4njD3zSMMx_8mfD-W02nMOAYg2Kw&usqp=CAc" },
  { id: 9, name:"Iphone 13 Pro Max", brand:"Apple", price:49999, image:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRVsPeAiln0kf6jvsDQP64miSBQRz7fEL8nMeiUd7ReUhiba7aN0Ec3IA64Jfi8XGl8dXrYnM_c3fHQMWrGE6ERMSIeSy9vnK8wbCudeqDz8jKhG621WuiSlxcvTs53-HC3101hw5jf1Q&usqp=CAc"},
  { id: 10, name:"Iphone 13 Plus", brand:"Apple", price:45999, image:"https://m.media-amazon.com/images/I/71xb2xkN5qL.jpg"},
  
  //samsungs
  { id: 11, name: "Samsung Galaxy S23", brand: "Samsung", price: 40999, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ4NskyyapeGidCALywZUnCFaG9taS1NPhLs659SQjT2m52bx1LGjRrZ7Co9NR-kSwj_ezC1qzmZBTbUA58K912D0V_P21BB3sl4g1jtgruMDwkf-zM6tB8" },
  { id: 12, name:"Samsung Galaxy S24", brand:"Samsung", price:43999, image:"https://www.91-img.com/gallery_images_uploads/1/0/10790b57706144f101046f1cc2e7140f53db1861.jpg?tr=h-271,c-at_max,q-70,pr-true"},
  { id: 13, name: "Samsung Galaxy S24 Ultra", brand: "Samsung", price: 130999, image: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/t1L1p8is_t-samsung-s-series-ultra-mobile-phone-494352154-i-1-1200wx1200h.jpeg" },
  { id: 14, name: "Samsung Galaxy Z Fold5", brand: "Samsung", price: 164999, image: "https://www.gizmochina.com/wp-content/uploads/2023/04/Samsung-Galaxy-Z-Fold-5-1.jpg" },
  { id: 15, name: "Samsung Galaxy A56", brand: "Samsung", price: 38900, image: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/aWXCLAXnfz-samsunggalaxya56-5g-494494245-i-1-1200wx1200h.jpeg" },
  { id: 16, name: "Samsung Galaxy F15", brand:"Samsung", price:12999, image:"https://m.media-amazon.com/images/I/71nL1KD58gL.jpg"},
  { id: 17, name: "Samsung Galaxy A35", brand:"Samsung", price:21499, image:"https://m.media-amazon.com/images/I/51VfGGh7quL.jpg"},
  { id: 18, name: "Samsung Galaxy A16", brand:"Samsung", price:17499, image:"https://mahajanelectronics.com/cdn/shop/files/71jzh9da4TL._SL1500.jpg?v=1729493963"},

  //oneplus
  { id: 21, name: "OnePlus 11", brand: "OnePlus", price: 28999, image: "https://m.media-amazon.com/images/I/61amb0CfMGL._UF1000,1000_QL80_.jpg" },
  { id: 22, name: "OnePlus 11R", brand: "OnePlus", price: 29499, image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQIuB47Ax_c-DwrXRekTeJUfuyycy3FXVQdgEuz5dVl4bO3VimK8VLXN39sPrIdHPETiHutlYWCZQD_ki2ZdPNjdIf5wA-AnTcAOYdULY0X" },
  { id: 23, name:"OnePlus Nord 5", brand:"OnePlus", price:34999, image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQKrKiU1hTAWoLCCCpZ140JWvdTPIT2LiRYdjFo83Mng72ec6WFaceYgcnqrvLjFRamnp4WBU4OZA9oBoTNeUhJoAiG4Np8xfr_fbf9LopgtjXtBjPkjhHW"},
  { id: 24, name:"OnePlus Nord 2T", brand:"OnePlus", price:11519, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT1J5AkeWPoch983p3F4K1U08NHsRd4fsYV7mmKlTax7Dz700XwdESaHUhXrfr-yTRnpX8xuO5ZPTbago0kyacs_XQz9_GHuHgrF33P7uBtCuAjONtQfRAm"},
  { id: 25, name:"OnePlus Nord CE 3 Lite", brand:"OnePlus", price:15999, image:"https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/270656_0_p6disg.png"},
  { id: 26, name:"OnePlus Nord CE 4 Lite", brand:"OnePlus", price:16999, image:"https://m.media-amazon.com/images/I/5155PFA2N+L._UF1000,1000_QL80_.jpg"},
  { id: 27, name:"OnePlus 10T", brand:"OnePlus", price:37999, image:"https://bsmedia.business-standard.com/_media/bs/img/article/2022-08/07/full/1659846508-8448.jpg?im=FeatureCrop,size=(826,465)"},
  { id: 28, name:"OnePlus 10 Pro", brand:"OnePlus", price:49999, image:"https://m.media-amazon.com/images/I/61mIUCd-37L.jpg"},

  //xiaomi
  { id: 31, name: "Xiaomi Mi 12", brand: "Xiaomi", price: 39999, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSgPKnyiHJ2gEFo-UC83nPC7MURbVaSstkqXRkbAS40Gw0vx8sZ1xSlEFtG7qbE_JyJydX1R6PVSlXkYrT2kDlf3GYN2zvBL2X4Rfvlfm7wLau-Umrbiuizkw" },
  { id: 32, name:"Xiaomi 15", brand:"Xiaomi", price:14999, image:"https://cdn1.smartprix.com/rx-irtiRSgs0-w280-h280/xiaomi-redmi-15-5g.webp"},
  { id: 33, name:"Xiaomi Rurbo 4 Pro", brand:"Xiaomi", price:23990, image:"https://cdn1.smartprix.com/rx-ixV8Z9NfY-w280-h280/xiaomi-redmi-turbo-4.webp"},
  { id: 34, name:"Xiaomi Redmi Note 12", brand:"Xiaomi", price:13999, image:"https://images-cdn.ubuy.co.in/6490e19e795b9a77f4106e09-xiaomi-redmi-note-12-120hz-amoled.jpg"},
  { id: 35, name:"Xiaomi Redmi Note 12 Pro", brand:"Xiaomi", price:23999, image:"https://www.jiomart.com/images/product/original/493664811/xiaomi-redmi-note-12-pro-5g-256-gb-8-gb-ram-stardust-purple-mobile-phone-digital-o493664811-p597454272-0-202301092110.jpeg?im=Resize=(420,420)"},
  { id: 36, name:"Xiaomi Redmi Note 12 Pro Plus", brand:"Xiaomi", price:29999, image:"https://m.media-amazon.com/images/I/61X3WrDm6VL._UF894,1000_QL80_.jpg"},
  { id: 37, name:"Xiaomi 14", brand:"Xiaomi", price:59999, image:"https://i.gadgets360cdn.com/products/large/Xiaomi-14-DB-709x800-1698330040.jpg?downsize=*:360"},

  //G.Pixel
  { id: 41, name: "Google Pixel 7", brand: "Google", price: 59999, image: "https://m.media-amazon.com/images/I/615rI0PoyOL._AC_SX679_.jpg" },
  { id: 42, name: "Google Pixel 10", brand: "Google", price: 79999, image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT_0ITNV7dC6intFpQS5I3tbG1yWwWV9j5F-5kiL9WIdP2yJBuKBrqp0nff8_2zTVz4TDvwIWsXWTtBEfHGfA_hWokNxiCDG0FmYqK9NVqc6Yq3fzPNc6BQBNM"},
  { id: 43, name: "Google Pixel 8a", brand: "Google", price: 35599, image:"https://www.bbassets.com/media/uploads/p/xxl/40332406_6-google-pixel-8a-5g-8gb-ram-128gb-obsidian.jpg"},
  { id: 44, name: "Google Pixel 8 Pro", brand: "Google", price: 59999, image:"https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/309134_0_cv9vxa.png"},
  { id: 45, name: "Google Pixel 7a", brand: "Google", price: 27999, image:"https://buy.budli.in/cdn/shop/files/1A.jpg?v=1752743212"},
  { id: 46, name: "Google Pixel 6a", brand: "Google", price: 18500, image:"https://m.media-amazon.com/images/I/514pgzf2c2L._UF894,1000_QL80_.jpg"},
  { id: 47, name: "Google Pixel 6", brand: "Google", price: 29999, image:"https://www.designinfo.in/wp-content/uploads/2023/06/Google-Pixel-6a-Charcoal-2.png"},
  { id: 48, name: "Google Pixel 5a", brand: "Google", price: 24999, image:"https://m.media-amazon.com/images/I/51FvXqpaD5L._UF1000,1000_QL80_.jpg"},

  //realme
  { id: 51, name: "Realme GT 2", brand: "Realme", price: 57999, image: "https://bnewmobiles.com/cdn/shop/products/REALMEGT2PRO5GPAPERGREEN4T_2048x.jpg?v=1660804405" },
  { id: 52, name:"Realme Narzo 70 Pro", brand:"Realme", price:19599, image:"https://mobitez.in/wp-content/uploads/2024/05/realme-Narzo-70-Pro-5G-Glass-Gold-ps1.webp"},
  { id: 53, name:"Realme 11x", brand:"Realme", price:16999, image:"https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/300090_0_f6ajrl.png"},
  { id: 54, name:"Realme Narzo 80 Pro", brand:"Realme", price:19999, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ4INTV4O2IWHbuQNjEpa7eJIqVx_n15b8qnlL2OxGkxs7UmS12D5fM4a6QVxzwwWiQ593Q4kKdCXz6hpvxyo05CgQ-O20rdyT2neTmgX1KWV1gMO-KeZcfbtZZZsE1L7DgmatoTA&usqp=CAc"},
  { id: 55, name:"Realme 15", brand:"Realme", price:25999, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRAPVoITvtHNo753JwHBh4fmKC0_n0KgkK3ad-JWuoZUQdIuv9XOi3zEq1YZkcHFQ0FMyOiAqrz9lKiGr0kqg4U51g9TCPqTrQPWXKcSbw&usqp=CAc"},
  { id: 56, name:"Realme GT 7 Pro", brand:"Realme", price:47999, image:"https://m.media-amazon.com/images/I/71w1fbZG-jL._UF1000,1000_QL80_.jpg"},
  { id: 57, name:"Realme 13 Pro", brand:"Realme", price:18955, image:"https://m.media-amazon.com/images/I/71uOLAUpnZL._UF894,1000_QL80_.jpg"},
  { id: 58, name:"Realme 15 Pro", brand:"Realme", price:29999, image:"https://m.media-amazon.com/images/I/71sOhe3DVzL._UF894,1000_QL80_.jpg"},

  //vivo
  { id: 61, name: "Vivo V27", brand: "Vivo", price: 14999, image: "https://sell.gameloot.in/wp-content/uploads/sites/4/2023/04/Vivo-V27-Pro.jpg" },
  { id: 62, name:"Vivo T2 Pro 5G", brand:"Vivo", price:24999, image:"https://m.media-amazon.com/images/I/61+v59tCY6L._UF1000,1000_QL80_.jpg"},
  { id: 63, name:"Vivo Y100", brand:"Vivo", price:23999, image:"https://m.media-amazon.com/images/I/61adulQolcL.jpg"},

  // motorola
  { id: 71, name: "Motorola Edge 50", brand: "Motorola", price: 34999, image: "https://m.media-amazon.com/images/I/51jEUCE7e0L._AC_.jpg" },
  { id: 72, name:"Motorola G73", brand:"Motorola", price:12999, image:"https://www.jiomart.com/images/product/original/493665132/moto-g73-5g-128-gb-8-gb-ram-midnight-blue-mobile-phone-digital-o493665132-p599280644-0-202303131805.jpeg?im=Resize=(420,420)"},
  { id: 73, name:"Motorola G32", brand:"Motorola", price:10999, image:"https://m.media-amazon.com/images/I/61LMuVL-Q6L.jpg"},
  
  // nokia
  { id: 81, name: "Nokia XR20", brand: "Nokia", price: 29999, image: "https://m.media-amazon.com/images/I/71XsQJoq0XL._AC_SX679_.jpg" },
  { id: 82, name:"Nokia G21", brand:"Nokia", price:12999, image:"https://m.media-amazon.com/images/I/41GNt2ZxtxL._AC_SY350_QL15_.jpg"},
  { id: 83, name:"Nokia C21 Plus", brand:"Nokia", price:9999, image:"https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/k/e/i/c21-plus-ta-1431-ds-nokia-original-imah53futgtk3m6z.jpeg?q=90&crop=false"},
];

export default products;
