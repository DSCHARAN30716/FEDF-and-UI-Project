const products = [
  // ================== MOBILES ==================
  {
    id: 1,
    title: "iPhone 17 Pro",
    price: 134999,
    image: "https://m.media-amazon.com/images/I/618vU2qKXQL._SX679_.jpg",
    rating: 4.8,
    category: "Mobiles",
    description: "Apple iPhone 15 Pro with A19 Pro Bionic chip and Triple camera and 120Hz ProMotion display."
  },
  {
    id: 2,
    title: "Samsung Galaxy S25+",
    price: 74999,
    image: "https://m.media-amazon.com/images/I/61l1LF0C0CL._SL1500_.jpg",
    rating: 4.5,
    category: "Mobiles",
    description: "Samsung flagship smartphone with powerful performance."
  },
  {
    id: 3,
    title: "OnePlus 15 5G",
    price: 79999,
    image: "https://m.media-amazon.com/images/I/41Z3zn7d+JL._SY300_SX300_QL70_FMwebp_.jpg",
    rating: 4.6,
    category: "Mobiles",
    description: "Snapdragon powered OnePlus smartphone with AMOLED display."
  },
  {
    id: 4,
    title: "iQoo Neo 10R",
    price: 26999,
    image: "https://m.media-amazon.com/images/I/41dsSkED6WL._SY300_SX300_QL70_FMwebp_.jpg",
    rating: 4.2,
    category: "Mobiles",
    description: "Affordable smartphone with strong Gaming performance."
  },
  {
    id: 5,
    title: "Vivo X300",
    price: 75999,
    image: "https://m.media-amazon.com/images/I/71d9Jb0Wx4L._SL1500_.jpg",
    rating: 4.3,
    category: "Mobiles",
    description: "premium Android flagship smartphone."
  },

  // ================== LAPTOPS ==================
  {
    id: 6,
    title: "HP Pavilion 15",
    price: 55999,
    image: "https://m.media-amazon.com/images/I/71RUyskVR+L._SX569_.jpg",
    rating: 4.4,
    category: "Laptops",
    description: "HP laptop with Ryzen processor and SSD storage."
  },
  {
    id: 7,
    title: "Dell Inspiron 14",
    price: 64999,
    image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SX679_.jpg",
    rating: 4.5,
    category: "Laptops",
    description: "Dell Inspiron with 12th Gen Intel processor."
  },
  {
    id: 8,
    title: "Lenovo IdeaPad Slim 5",
    price: 52999,
    image: "https://m.media-amazon.com/images/I/61Dw5Z8LzJL._SX679_.jpg",
    rating: 4.4,
    category: "Laptops",
    description: "Lightweight Lenovo laptop with long battery life."
  },
  {
    id: 9,
    title: "Apple MacBook Air M1",
    price: 89999,
    image: "https://m.media-amazon.com/images/I/71TPda7cwUL._SX679_.jpg",
    rating: 4.9,
    category: "Laptops",
    description: "Apple MacBook Air with powerful M1 chip."
  },
  {
    id: 10,
    title: "ASUS VivoBook 15",
    price: 47999,
    image: "https://m.media-amazon.com/images/I/41rbUjmLVQL._SY300_SX300_QL70_FMwebp_.jpg",
    rating: 4.3,
    category: "Laptops",
    description: "ASUS VivoBook with Full HD display."
  },

  // ================== SMART WATCHES ==================
  {
    id: 11,
    title: "Apple Watch SE 2",
    price: 45999,
    image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/smartwatch/k/c/7/-original-imah4jmydtzdqvmz.jpeg?q=90",
    rating: 4.8,
    category: "Watches",
    description: "Apple smartwatch that fitness and health tracking and smooth performance with the S8 chip."
  },
  {
    id: 12,
    title: "Samsung Galaxy Watch 5",
    price: 28999,
    image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/smartwatch/m/g/0/-original-imagh93frzsp4arn.jpeg?q=90",
    rating: 4.6,
    category: "Watches",
    description: "Stylish smartwatch with fitness features."
  },
  {
    id: 13,
    title: "Noise ColorFit Pro 4",
    price: 3499,
    image: "https://m.media-amazon.com/images/I/61epn29QG0L._SX679_.jpg",
    rating: 4.1,
    category: "Watches",
    description: "Affordable smartwatch with AMOLED screen."
  },
  {
    id: 14,
    title: "boAt Wave Call",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/61y2VVWcGBL._SX679_.jpg",
    rating: 4.0,
    category: "Watches",
    description: "Bluetooth calling smartwatch."
  },
  {
    id: 15,
    title: "Fire-Boltt Ninja",
    price: 1499,
    image: "https://m.media-amazon.com/images/I/613kJ-AaZiL._SL1500_.jpg",
    rating: 4.2,
    category: "Watches",
    description: "Fitness tracking smartwatch."
  },

  // ================== HEADPHONES & AUDIO ==================
  {
    id: 16,
    title: "Sony WH-1000XM5",
    price: 29999,
    image: "https://m.media-amazon.com/images/I/61BGLYEN-xL._SL1500_.jpg",
    rating: 4.9,
    category: "Audio",
    description: "Industry leading noise cancellation headphones."
  },
  {
    id: 17,
    title: "boAt Rockerz 450",
    price: 1499,
    image: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX679_.jpg",
    rating: 4.2,
    category: "Audio",
    description: "Wireless Bluetooth headphones with deep bass."
  },
  {
    id: 18,
    title: "JBL Flip 5 Speaker",
    price: 8999,
    image: "https://rukminim2.flixcart.com/image/1536/1536/k4hcjgw0pkrrdj/speaker-refurbished/3/7/s/u-flip-5-jbl-original-imafjhzcyyjrfxuz.jpeg?q=90",
    rating: 4.7,
    category: "Audio",
    description: "Portable Bluetooth speaker."
  },

  // ================== ACCESSORIES ==================
  {
    id: 19,
    title: "Logitech Wireless Mouse",
    price: 999,
    image: "https://m.media-amazon.com/images/I/61mpMH5TzkL._SX679_.jpg",
    rating: 4.5,
    category: "Accessories",
    description: "Ergonomic wireless mouse."
  },
  {
    id: 20,
    title: "HP Mechanical Keyboard",
    price: 2499,
    image: "https://m.media-amazon.com/images/I/71uKU6o11zL._SL1500_.jpg",
    rating: 4.4,
    category: "Accessories",
    description: "RGB backlit mechanical keyboard."
  },

  // ================== FASHION ==================
 {
  id: 21,
  title: "Nike Running Shoes",
  price: 4999,
  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  rating: 4.3,
  category: "Fashion",
  description: "Lightweight sports running shoes."
},
  {
    id: 22,
    title: "Adidas Casual Sneakers",
    price: 3999,
    image: "https://m.media-amazon.com/images/I/61UxILurMiL._SY575_.jpg",
    rating: 4.4,
    category: "Fashion",
    description: "Stylish everyday sneakers."
  },
  // ================== ADDITIONAL PRODUCTS ==================
{
  id: 30,
  title: "Samsung Galaxy Tab S9",
  price: 54999,
  image: "https://images.samsung.com/is/image/samsung/assets/in/smartphones/galaxy-z-flip5/buy/tabS9.jpg?imbypass=true",
  rating: 4.6,
  category: "Tablets",
  description: "High-performance tablet with AMOLED display and Snapdragon processor."
},
{
  id: 31,
  title: "Apple iPad Air 6",
  price: 62999,
  image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTGw4uCA6TfzUu_SFBv23KlXiaeCKemJek-SEUkKlJs3Bq208CNzmds3mT67o8FBiUbnCCjMJ0kM5DL46y-Hk2as4eOXg2dELwpVtf7oSHsBUbkdoygYHOvWsY",
  rating: 4.7,
  category: "Tablets",
  description: "Apple iPad Air with M1 chip and Liquid Retina display."
},
{
  id: 32,
  title: "Canon EOS R10",
  price: 75999,
  image: "https://m.media-amazon.com/images/I/61TyCpcEVCL._SL1000_.jpg",
  rating: 4.8,
  category: "Cameras",
  description: "Mirrorless camera with 24.2MP and 4K video recording."
},
{
  id: 33,
  title: "Nikon Z50",
  price: 68999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/dslr-camera/1/k/w/z50-21-51-z50-nikon-original-imah2xdr2ypwjpjn.jpeg?q=90",
  rating: 4.7,
  category: "Cameras",
  description: "Compact mirrorless camera with APS-C sensor."
},
{
  id: 34,
  title: "Razer DeathAdder V3",
  price: 4999,
  image: "https://m.media-amazon.com/images/I/61f9z+Cw7aL._SL1500_.jpg",
  rating: 4.6,
  category: "Gaming",
  description: "High-precision gaming mouse with RGB lighting."
},
{
  id: 35,
  title: "Logitech G915 TKL",
  price: 14999,
  image: "https://m.media-amazon.com/images/I/611TTTsiGDL._SL1500_.jpg",
  rating: 4.7,
  category: "Gaming",
  description: "Wireless mechanical gaming keyboard with low latency."
},
{
  id: 36,
  title: "Sony PlayStation 5",
  price: 49999,
  image: "https://m.media-amazon.com/images/I/619BkvKW35L._SX679_.jpg",
  rating: 4.9,
  category: "Gaming",
  description: "Next-gen gaming console with ultra-fast SSD."
},
{
  id: 37,
  title: "Xbox Series X",
  price: 48999,
  image: "https://m.media-amazon.com/images/I/61JGKhqxHxL._SX679_.jpg",
  rating: 4.8,
  category: "Gaming",
  description: "Microsoft next-gen console with 12 Teraflops GPU."
},
{
  id: 38,
  title: "Asus ROG Strix G15",
  price: 110599,
  image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/computer/d/k/u/g513qe-hf145t-gaming-laptop-asus-original-imahfqgsydmgfyrb.jpeg?q=90",
  rating: 4.7,
  category: "Laptops",
  description: "Gaming laptop with RTX 4070 and Ryzen 9 processor."
},
{
  id: 39,
  title: "MSI GF63 Thin",
  price: 79999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/ktlu9ow0/computer/4/n/m/gf63-thin-10uc-607in-gaming-laptop-msi-original-imag6xfuxzmukmuq.jpeg?q=90",
  rating: 4.5,
  category: "Laptops",
  description: "Budget gaming laptop with GTX 1650 graphics."
},
{
  id: 40,
  title: "OnePlus Buds Z2",
  price: 3999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/kyhlfgw0/headphone/v/m/f/buds-z2-truly-wireless-earbuds-oneplus-original-imagapfcgsac93yu.jpeg?q=90",
  rating: 4.3,
  category: "Audio",
  description: "Wireless earbuds with ANC and 5.0 Bluetooth."
},
{
  id: 41,
  title: "JBL Live Pro 2",
  price: 6999,
  image: "https://m.media-amazon.com/images/I/51fmWjTwR5L._SL1500_.jpg",
  rating: 4.5,
  category: "Audio",
  description: "True wireless earbuds with deep bass and clear sound."
},
{
  id: 42,
  title: "Fitbit Versa 4",
  price: 12999,
  image: "https://m.media-amazon.com/images/I/61jUiN1bCrL._SL1500_.jpg",
  rating: 4.4,
  category: "Watches",
  description: "Fitness-focused smartwatch with heart rate monitoring."
},
{
  id: 43,
  title: "Garmin Fenix 7",
  price: 84999,
  image: "https://m.media-amazon.com/images/I/61NYFHe3uEL._SL1500_.jpg",
  rating: 4.9,
  category: "Watches",
  description: "Premium multisport GPS smartwatch."
},
{
  id: 44,
  title: "Samsung Galaxy Z Fold 6",
  price: 189999,
  image: "https://m.media-amazon.com/images/I/51hnMXc8cUL._SX679_.jpg",
  rating: 4.7,
  category: "Mobiles",
  description: "Foldable smartphone with large AMOLED display."
},
{
  id: 45,
  title: "Vivo V60 5G",
  price: 36999,
  image: "https://m.media-amazon.com/images/I/61eAwV+gq6L._SL1500_.jpg",
  rating: 4.3,
  category: "Mobiles",
  description: "A premium‑midrange 5G smartphone with sleek design, powerful performance, impressive cameras, and long‑lasting battery life."
},
{
  id: 46,
  title: "HP Envy 13",
  price: 77999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/computer/b/f/g/-original-imahg5fxbfcfjtgc.jpeg?q=90",
  rating: 4.5,
  category: "Laptops",
  description: "Thin and light ultrabook with premium build."
},
{
  id: 47,
  title: "Dell XPS 13 Plus",
  price: 124999,
  image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9320/media-gallery/xs9320t-cnb-00005ff090-sl.psd?fmt=png-alpha&pscan=auto&scl=1&wid=4000&hei=4000&qlt=100,1&resMode=sharp2&size=4000,4000&chrss=full&imwidth=5000",
  rating: 4.8,
  category: "Laptops",
  description: "High-end ultrabook with 12th Gen Intel CPU."
},
{
  id: 48,
  title: "Sony Alpha A7 IV",
  price: 179999,
  image: "https://m.media-amazon.com/images/I/71kSNa9rC+L._SL1500_.jpg",
  rating: 4.9,
  category: "Cameras",
  description: "Full-frame mirrorless camera with advanced features."
},
{
  id: 49,
  title: "GoPro Hero 11",
  price: 49999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/sports-action-camera/f/3/y/-original-imahyxtgqseqwhzr.jpeg?q=90",
  rating: 4.8,
  category: "Cameras",
  description: "Action camera with 5.3K video and HyperSmooth stabilization."
},
{
  id: 50,
  title: "Canon PowerShot G7X",
  price: 39999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/jjiw1ow0/point-shoot-camera/b/t/g/g7-x-hs-powershot-g7-x-canon-original-imaf72x7peks2vnx.jpeg?q=90",
  rating: 4.6,
  category: "Cameras",
  description: "Compact high-end point-and-shoot camera."
},
{
  id: 51,
  title: "Apple Magic Keyboard",
  price: 11999,
  image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MXCL3?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=U1JpOFlzZ3pVK21RQmN2VDQ1cTBOMmorYzFkTG5HaE9wejd5WUxYZjRML252L09kbzNiSStKOHg1RWFmMk9ZeHNPTTVzYTczc3ZWbTJwM0wxQ1JUSEE",
  rating: 4.7,
  category: "Accessories",
  description: "Wireless keyboard for Mac and iPad."
},
{
  id: 52,
  title: "Samsung T7 SSD 1TB",
  price: 12999,
  image: "https://m.media-amazon.com/images/I/A1sHjPpz6fL._SL1500_.jpg",
  rating: 4.8,
  category: "Accessories",
  description: "Portable external SSD with fast transfer speeds."
},
{
  id: 53,
  title: "Adidas Running Shoes",
  price: 5499,
  image: "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/c08d879a860f4599ad232fc899a69f36_9366/ADIZERO_EVO_SL_EXO_Shoes_White_KI4763_HM1.jpg",
  rating: 4.4,
  category: "Fashion",
  description: "Lightweight and comfortable running shoes."
},
{
  id: 54,
  title: "Puma Sneakers",
  price: 4299,
  image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSxhHB5NLWDvZ27niw3Y9zCvqhxMd4HAQDuCtSyZO2YHD3RqsKiw5mZDhoqB1QUWIKZkUlyHBP4DWliQA3qkoy2Mv8ShISpekxgdCfu1wrIT8y33zJPI9Zm",
  rating: 4.3,
  category: "Fashion",
  description: "Casual sneakers for everyday use."
},
{
  id: 55,
  title: "Fossil Smartwatch Gen 6",
  price: 17999,
  image: "https://m.media-amazon.com/images/I/71Vqggkd8hL._SL1500_.jpg",
  rating: 4.5,
  category: "Watches",
  description: "Stylish smartwatch with heart rate and sleep tracking."
},
{
  id: 56,
  title: "Oneplus nord 5 5g",
  price: 34999,
  image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/mobile/b/i/o/-original-imahgkgxdvjepups.jpeg?q=90",
  rating: 4.7,
  category: "Mobiles",
  description: "Flagship phone with Snapdragon 8 Gen 3 and 144Hz display."
},
{
  id: 57,
  title: "Realme GT 5",
  price: 34999,
  image: "https://www.gizmochina.com/wp-content/uploads/2023/09/Realme-GT5-240W-500x500.jpg?x10805",
  rating: 4.4,
  category: "Mobiles",
  description: "Affordable performance phone with AMOLED screen."
},
{
  id: 58,
  title: "HyperX Cloud II",
  price: 6999,
  image: "https://m.media-amazon.com/images/I/71ltsViEA8L._SL1500_.jpg",
  rating: 4.6,
  category: "Audio",
  description: "Gaming headset with 7.1 surround sound."
},
{
  id: 59,
  title: "Razer Kaira Pro",
  price: 9999,
  image: "https://m.media-amazon.com/images/I/51mPJpbhCbL._SL1044_.jpg",
  rating: 4.7,
  category: "Audio",
  description: "Wireless gaming headset for Xbox and PC."
}
];


export default products;
