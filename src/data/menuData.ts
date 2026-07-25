import { Product } from "../types/Product";

// Base photography collection urls (dark-themed, professional food photography, warm side-lighting)
export const menuProducts: Product[] = [
  // 1. Burgers
  {
    id: "burger-classic-veg",
    name: "Classic Veg Burger",
    price: 50,
    category: "Burger",
    description: "Crispy vegetable patty served with fresh lettuce, onions, and signature house mayonnaise in warm toasted buns.",
    prepTime: "12 mins",
    image: "https://static.wixstatic.com/media/91e241_c2c5919401694f3a8962262eee6ced6f~mv2.png/v1/fill/w_980,h_735,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/91e241_c2c5919401694f3a8962262eee6ced6f~mv2.png",
    veg: true,
    bestSeller: true
  },
  {
    id: "burger-egg",
    name: "Egg Burger",
    price: 55,
    category: "Burger",
    description: "Gourmet toasted buns layering a perfectly fried egg, crisp onions, creamy mayo, and special spicy seasoning.",
    prepTime: "10 mins",
    image: "https://media-cdn.tripadvisor.com/media/photo-s/09/5b/5e/0d/fud-bottega-sicula.jpg",
    veg: false
  },
  {
    id: "burger-paneer",
    name: "Paneer Burger",
    price: 60,
    category: "Burger",
    description: "Crispy fried paneer slab seasoned with select spices, layered with fresh lettuce and dynamic tandoori sauce.",
    prepTime: "15 mins",
    image: "https://cdn.uengage.io/uploads/18085/image-775648-1753787249.jpeg",
    veg: true
  },
  {
    id: "burger-veg-nuggets",
    name: "Veg Nuggets Burger",
    price: 60,
    category: "Burger",
    description: "Golden-fried crispy veg nuggets layered inside toasted buns with crisp onions and dynamic mayonnaise.",
    prepTime: "12 mins",
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/burger_king_chicken_nugget_burger.jpg",
    veg: true
  },
  {
    id: "burger-chicken",
    name: "Chicken Burger",
    price: 60,
    category: "Burger",
    description: "Juicy chicken patty grilled to perfection, topped with fresh lettuce, onions, and custom dynamic mayo.",
    prepTime: "15 mins",
    image: "https://images.immediate.co.uk/production/volatile/sites/30/2025/04/Crispiest-buttermilk-fried-chicken-burgers-90854e5.jpg?quality=90&resize=708,643",
    veg: false,
    bestSeller: true
  },
  {
    id: "burger-veg-crunchy",
    name: "Veg Crunchy Burger",
    price: 65,
    category: "Burger",
    description: "Extra crispy vegetable patty served with signature premium dressing and layered veggies in toasted sesame buns.",
    prepTime: "14 mins",
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/FOOD_CATALOG/IMAGES/CMS/2026/5/8/2e86e688-8fdd-4ac7-94c3-a698d1b58fd8_710329ed-165a-4e63-b36f-8c78de84ee97.png",
    veg: true,
    newArrival: true
  },
  {
    id: "burger-chicken-cheese",
    name: "Chicken Cheese Burger",
    price: 75,
    category: "Burger",
    description: "Juicy chicken patty with a melting slice of premium cheddar cheese, lettuce, tomatoes, and custom house dressing.",
    prepTime: "15 mins",
    image: "https://thescranline.com/wp-content/uploads/2022/02/crispy-chicken-burger-WEB-01.jpg",
    veg: false,
    chefSpecial: true
  },
  {
    id: "burger-crunchy-chicken",
    name: "Crunchy Chicken Burger",
    price: 80,
    category: "Burger",
    description: "Succulent chicken breast strip double-breaded for a satisfying crunch, topped with cooling mayo and lettuce.",
    prepTime: "15 mins",
    image: "https://tiimg.tistatic.com/fp/1/007/789/mouth-watering-taste-and-high-vitamins-yummy-delious-flavour-for-chicken-burger-760.jpg",
    veg: false
  },
  {
    id: "burger-egg-chicken",
    name: "Egg With Chicken Burger",
    price: 80,
    category: "Burger",
    description: "Double the flavor with a rich chicken patty and a fried egg, complete with melted cheese and fresh salad greens.",
    prepTime: "16 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStij5Fu1pSGo_qu64puyCQ2DntIYeyefkMVcJ2-B3-CEteWqWcsprzRhQ&s=10",
    veg: false
  },
  {
    id: "burger-chicken-nuggets",
    name: "Chicken Nuggets Burger",
    price: 80,
    category: "Burger",
    description: "Crispy chicken nuggets layered inside soft burger buns with tangy special sauce and shredded cabbage salad.",
    prepTime: "12 mins",
    image: "https://b.zmtcdn.com/data/dish_photos/7f7/12c0fbfef344922eb5a13d64f95a77f7.jpeg",
    veg: false
  },
  {
    id: "burger-zinger-stacker",
    name: "Zinger Burger",
    price: 120,
    category: "Burger",
    description: "Ultimate burger with two crispy zinger fillets, double cheese, spicy jalapeno sauce, and fresh lettuce toppings.",
    prepTime: "18 mins",
    image: "https://i.ytimg.com/vi/kg9FD7ypSTE/maxresdefault.jpg",
    veg: false,
    chefSpecial: true
  },

  // 2. Buns
  {
    id: "buns-mayo",
    name: "Mayo Bun",
    price: 25,
    category: "Buns",
    description: "Warm, lightly toasted premium buns spread generously with sweet and savory house mayonnaise.",
    prepTime: "5 mins",
    image: "https://www.siftandsimmer.com/wp-content/uploads/2022/10/pumpkin-bacon-corn-buns1.jpg",
    veg: true
  },
  {
    id: "buns-lays",
    name: "Lays Bun",
    price: 35,
    category: "Buns",
    description: "Toasted buns with a crispy layer of crushed potato chips and premium spiced garlic mayonnaise.",
    prepTime: "6 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJfDOSIe7-MA_OqPFTuQQRUZcbAVU_k5i_gSHxlaYRm-GX3Hz7uwi1pV60&s=10",
    veg: true,
    newArrival: true
  },

  // 3. Wraps
  {
    id: "wrap-veggies",
    name: "Veggies Wrap",
    price: 80,
    category: "Wraps",
    description: "Crispy garden veggies tossed in a creamy herb dressing, wrapped in a soft grilled tortilla.",
    prepTime: "12 mins",
    image: "https://diabetesstrong.com/wp-content/uploads/2021/10/grilled-veggie-wraps-8.jpg",
    veg: true
  },
  {
    id: "wrap-crispy",
    name: "Crispy Wrap",
    price: 110,
    category: "Wraps",
    description: "Crispy corn-crusted mixed vegetable strips wrapped with fresh lettuce and dynamic spicy mayo.",
    prepTime: "12 mins",
    image: "https://theflavoursofkitchen.com/wp-content/uploads/2023/05/Veggies-wrap-3-scaled.jpg",
    veg: true,
    bestSeller: true
  },
  {
    id: "wrap-fill-fat",
    name: "Fill Fat Wrap",
    price: 120,
    category: "Wraps",
    description: "Hearty double-filled wrap loaded with mashed potato, fried veggies, paneer chunks, and signature cheese blend.",
    prepTime: "15 mins",
    image: "https://eatplant-based.com/wp-content/uploads/2024/06/veggie-wraps-2.jpg",
    veg: true,
    chefSpecial: true
  },
  {
    id: "wrap-greek-grill",
    name: "Greek Grill Wrap",
    price: 130,
    category: "Wraps",
    description: "Mediterranean-inspired grilled chicken chunks, olives, bell peppers, and feta dressing in a toasted wrap.",
    prepTime: "15 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGxEzuCs4c2suIL-0ZDhtPzkqVxMeShvU9em9WY-Xx_5jX_xSAiCMxZHsx&s=10",
    veg: false
  },
  {
    id: "wrap-tandoori",
    name: "Tandoori Wrap",
    price: 130,
    category: "Wraps",
    description: "Juicy tandoori spiced chicken cubes wrapped with onions, capsicum, and premium local tandoori mint dressing.",
    prepTime: "14 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL4pPi451wKxPkYBzo4l3-MRFMfapsBSkaNNkFrnUeEDH-JeFoHavLuxcN&s=10",
    veg: false
  },
  {
    id: "wrap-lethafi",
    name: "Lethafi Wrap",
    price: 149,
    category: "Wraps",
    description: "Our signature jumbo wrap filled with crispy chicken fillets, fried egg, cheese slices, and double-sauce glaze.",
    prepTime: "16 mins",
    image: "https://www.cookedandloved.com/wp-content/uploads/2026/03/bang-bang-chicken-wraps-hero-1.jpg",
    veg: false,
    bestSeller: true
  },

  // 4. Quick Bites
  {
    id: "qb-french-fries",
    name: "French Fries",
    price: 70,
    category: "Quick Bites",
    description: "Golden and crispy classic salted potato fries, served hot with rich tomato ketchup.",
    prepTime: "8 mins",
    image: "https://espressoandlime.com/wp-content/uploads/2025/06/Classic-French-Fries-011-500x500.jpeg",
    veg: true
  },
  {
    id: "qb-peri-peri-fries",
    name: "Peri Peri fries",
    price: 80,
    category: "Quick Bites",
    description: "Crispy golden french fries tossed in an aromatic and spicy peri-peri spice dust.",
    prepTime: "8 mins",
    image: "https://www.allrecipes.com/thmb/8_B6OD1w6h1V0zPi8KAGzD41Kzs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/50223-homemade-crispy-seasoned-french-fries-VAT-Beauty-4x3-789ecb2eaed34d6e879b9a93dd56a50a.jpg",
    veg: true,
    bestSeller: true
  },
  {
    id: "qb-veg-nuggets",
    name: "Veg Nuggets",
    price: 80,
    category: "Quick Bites",
    description: "Delicious golden nuggets made from tender mixed vegetables and spices, crispy fried.",
    prepTime: "10 mins",
    image: "https://static.toiimg.com/thumb/84291091.cms?imgsize=407073&width=800&height=800",
    veg: true
  },
  {
    id: "qb-chicken-nuggets",
    name: "Chicken Nuggets",
    price: 80,
    category: "Quick Bites",
    description: "Perfectly seasoned bite-sized boneless chicken pieces, breaded and fried to crisp golden-brown.",
    prepTime: "10 mins",
    image: "https://static.toiimg.com/thumb/83114901.cms?imgsize=1443171&width=800&height=800",
    veg: false
  },
  {
    id: "qb-pop-corn",
    name: "Pop Corn",
    price: 80,
    category: "Quick Bites",
    description: "Freshly popped light corn kernels seasoned with premium melted butter and salt.",
    prepTime: "5 mins",
    image: "https://cdn11.bigcommerce.com/s-dis4vxtxtc/images/stencil/608x608/products/2938/3585/how-to-cook-popcorn.sq_1__65761.1679026707.jpg?c=2",
    veg: true
  },
  {
    id: "qb-crinkle-fries",
    name: "Crinkle Fries",
    price: 80,
    category: "Quick Bites",
    description: "Fun, thick-cut crinkled potato fries offering a crispy exterior and fluffy interior.",
    prepTime: "9 mins",
    image: "https://5.imimg.com/data5/SELLER/Default/2024/11/466780547/NR/JL/EH/8960632/french-fries-crinkle.jpg",
    veg: true
  },
  {
    id: "qb-finger-chicken",
    name: "Finger Chicken",
    price: 80,
    category: "Quick Bites",
    description: "Crisp chicken fingers breaded in seasoned crumbs, fried to tender golden brown perfection.",
    prepTime: "12 mins",
    image: "https://vaya.in/recipes/wp-content/uploads/2018/05/Chicken-Fingers.jpg",
    veg: false,
    newArrival: true
  },
  {
    id: "qb-onion-rings",
    name: "Onion Rings",
    price: 80,
    category: "Quick Bites",
    description: "Thick-cut fresh sweet onions battered and breaded, fried to a magnificent golden crunch.",
    prepTime: "9 mins",
    image: "https://www.justataste.com/wp-content/uploads/2013/01/beer-battered-onion-rings.jpg",
    veg: true
  },

  // 5. Maggie
  {
    id: "maggie-masala",
    name: "Masala Maggie",
    price: 35,
    category: "Maggie",
    description: "Comforting classic noodles prepared in our special secret blend of local aromatic spices.",
    prepTime: "8 mins",
    image: "https://i.pinimg.com/236x/82/ec/24/82ec2484fa38d48ff46afe86fabcc4c0.jpg",
    veg: true
  },
  {
    id: "maggie-egg",
    name: "Egg Maggie",
    price: 40,
    category: "Maggie",
    description: "Savory masala maggie upgraded with scrambled egg pieces and fresh coriander garnish.",
    prepTime: "10 mins",
    image: "https://yummyindiankitchen.com/wp-content/uploads/2021/05/egg-maggi-masala-recipe.jpg",
    veg: false
  },
  {
    id: "maggie-sweet-corn",
    name: "Sweet Corn Maggie",
    price: 40,
    category: "Maggie",
    description: "A sweet and spicy twist on your favorite noodles, tossed with juicy sweet corn kernels.",
    prepTime: "10 mins",
    image: "https://sabkimaggi.wordpress.com/wp-content/uploads/2017/07/cheese-corn.jpg",
    veg: true
  },
  {
    id: "maggie-chicken",
    name: "Chicken Maggie",
    price: 50,
    category: "Maggie",
    description: "Ultimate comfort noodles cooked with tender shredded chicken breast and hot local spices.",
    prepTime: "12 mins",
    image: "https://www.whiskaffair.com/wp-content/uploads/2022/09/Chicken-Maggi-2-1.jpg",
    veg: false,
    bestSeller: true
  },

  // 6. Sandwiches
  {
    id: "sandwich-classic-veg",
    name: "Classic Veg Sandwich",
    price: 50,
    category: "Sandwiches",
    description: "Fresh sliced cucumber, tomato, and onion in toasted buttered white bread with green chutney.",
    prepTime: "10 mins",
    image: "https://pallibangla.com/wp-content/uploads/2024/07/vegsan.jpg",
    veg: true
  },
  {
    id: "sandwich-grilled-mayo",
    name: "Grilled Mayo Cheese",
    price: 50,
    category: "Sandwiches",
    description: "Double-layered sandwich loaded with savory mayonnaise and melting processed cheddar cheese, grilled hot.",
    prepTime: "10 mins",
    image: "https://media-cdn.tripadvisor.com/media/photo-s/1b/5d/3e/54/veg-cheese-grilled-sandwitch.jpg",
    veg: true,
    bestSeller: true
  },
  {
    id: "sandwich-egg",
    name: "Egg Sandwich",
    price: 55,
    category: "Sandwiches",
    description: "Toasted white bread filled with seasoned fluffy omelette, creamy mayo, and crisp lettuce greens.",
    prepTime: "10 mins",
    image: "https://storage.googleapis.com/fitia_recipe_images/GR-R-V-00016990%2Fv2%2Frect.jpeg",
    veg: false
  },
  {
    id: "sandwich-sweet-corn",
    name: "Sweet Corn Cheese Sandwich",
    price: 60,
    category: "Sandwiches",
    description: "Sweet golden corn mixed with melting mozzarella cheese and herbs, toasted till golden brown.",
    prepTime: "12 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8ox8iZb5TYzwO1Vg3eeC2OFbjzrBLzsjJ2L4uA2IWdmRlu_xmaN_tTBY&s=10",
    veg: true
  },
  {
    id: "sandwich-lays-cheese",
    name: "Lays Cheese Sandwich",
    price: 60,
    category: "Sandwiches",
    description: "A fun and crunchy sandwich stuffed with cheese slice, potato lays chips, and spiced garlic spread.",
    prepTime: "10 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1ZdGDyRCW49WFZEiMUa9m_4qLtmEKbmQkb9e26S_0mw&s=10",
    veg: true,
    newArrival: true
  },
  {
    id: "sandwich-chocolate-cheese",
    name: "Chocolate Cheese Sandwich",
    price: 60,
    category: "Sandwiches",
    description: "Decadent dark chocolate spread combined with a mild cheese melt, grilled to crispy perfection.",
    prepTime: "11 mins",
    image: "https://aartimadan.com/wp-content/uploads/2018/07/Chocolate-Sandwich-Recipe.jpg",
    veg: true
  },
  {
    id: "sandwich-chicken",
    name: "Chicken Sandwich",
    price: 65,
    category: "Sandwiches",
    description: "Creamy shredded chicken mixture with black pepper, mayonnaise, and crisp onions in toasted bread.",
    prepTime: "12 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREIorg7geeSPuayMExfoPx7YtK3gXgTwN3z8QrfRBKgoq7UoCxIev5s74&s=10",
    veg: false
  },
  {
    id: "sandwich-paneer",
    name: "Paneer Sandwich",
    price: 70,
    category: "Sandwiches",
    description: "Spiced paneer bhurji mixture packed inside thick sandwich slices, grilled to crunchy gold.",
    prepTime: "12 mins",
    image: "https://greenbowl2soul.com/wp-content/uploads/2022/06/paneer-sandwich.jpg",
    veg: true
  },
  {
    id: "sandwich-chicken-fillet",
    name: "Chicken Fillet Sandwich",
    price: 90,
    category: "Sandwiches",
    description: "Breaded crispy chicken fillet layered with cheese, fresh tomatoes, lettuce, and premium garlic sauce.",
    prepTime: "14 mins",
    image: "https://www.teaforturmeric.com/wp-content/uploads/2025/04/Chicken-Tikka-Club-Sandwich-08-1-e1746199797172.jpg",
    veg: false,
    chefSpecial: true
  },

  // 7. Egg Bites
  {
    id: "eb-bun-omlet",
    name: "Bun Omlet",
    price: 30,
    category: "Egg Bites",
    description: "Classic street-style single egg omelette served inside warm, lightly butter-toasted burger buns.",
    prepTime: "6 mins",
    image: "https://thebakeshopindia.com/cdn/shop/files/MG_1266.jpg?v=1684106246&width=1920",
    veg: false
  },
  {
    id: "eb-omlet",
    name: "Omlet",
    price: 40,
    category: "Egg Bites",
    description: "Two farm fresh eggs whisked with chopped onions, green chilies, and coriander, pan-fried.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZH-D3rhzGY5LWrht4j2-bSbb78F3zJUMhA15x_kfOBQ&s=10",
    veg: false
  },
  {
    id: "eb-bread-omlet",
    name: "Bread Omlet",
    price: 45,
    category: "Egg Bites",
    description: "Fluffy single-egg omelette wrapped around toasted white bread slices, seasoned with black pepper.",
    prepTime: "7 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaboXk4WI4zWD24hMw0YUq0Ua0TMlrk25e6jQvLKrcjFRaymSCmO13sQ4&s=10",
    veg: false,
    bestSeller: true
  },

  // 8. Loaded Fries
  {
    id: "lf-classic",
    name: "Classic Loaded Fries",
    price: 130,
    category: "Loaded Fries",
    description: "Crispy fries loaded with cheese sauce, onions, jalapenos, and a sprinkle of dynamic seasoning.",
    prepTime: "12 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpZ7a8Txybiw3DUhxNZp9QH5nHT8GNl9rb9Yuuauy8kV5eod_SlmWyrPY&s=10",
    veg: true
  },
  {
    id: "lf-cheesy",
    name: "Cheesy Loaded Fries",
    price: 140,
    category: "Loaded Fries",
    description: "Double layered french fries smothered in melted mozzarella, cheddar cheese sauce, and sweet onion relish.",
    prepTime: "12 mins",
    image: "https://www.slimmingeats.com/blog/wp-content/uploads/2025/02/buffalo-chicken-loaded-fries-9-720x720.jpg",
    veg: true,
    bestSeller: true
  },
  {
    id: "lf-lethafi",
    name: "Loaded Lethafi",
    price: 150,
    category: "Loaded Fries",
    description: "Our signature loaded fries topped with crispy chicken popcorn, melted cheese, and secret spicy sauce.",
    prepTime: "15 mins",
    image: "https://images.squarespace-cdn.com/content/v1/5ed13dd3465af021e2c1342b/4884db9f-8f8c-4854-a403-99ab3a03e3ad/IMG_9989.jpg",
    veg: false,
    chefSpecial: true
  },

  // 9. Rolls
  {
    id: "roll-veg",
    name: "Veg Roll",
    price: 50,
    category: "Rolls",
    description: "Delicious roll stuffed with seasoned mix vegetables, fresh onions, cabbage, and tangy tomato sauce.",
    prepTime: "10 mins",
    image: "https://market-resized.envatousercontent.com/photodune.net/EVA/TRX/d1/96/e3/8d/94/v1_E10/E108M7RM.jpg?auto=format&q=94&mark=https%3A%2F%2Fassets.market-storefront.envato-static.com%2Fwatermarks%2Fphoto-260724.png&opacity=0.2&cf_fit=contain&w=590&h=394&s=6d135602954c208534451443d4dce99b04365d81a6845e8a2fdcbc8ef0849dd2",
    veg: true
  },
  {
    id: "roll-egg",
    name: "Egg Roll",
    price: 55,
    category: "Rolls",
    description: "Fresh paratha layered with beaten egg, rolled with crunchy onion slices, lime juice, and green chili sauce.",
    prepTime: "9 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbZ6pIg8iANf5yn5HByEnMq7N7VFm5_uLhVzqCLCDO_1DB637urT359t4&s=10",
    veg: false
  },
  {
    id: "roll-paneer",
    name: "Paneer Roll",
    price: 70,
    category: "Rolls",
    description: "Toasted paratha loaded with marinated tandoori paneer cubes, capsicum, onions, and sweet-sour dressing.",
    prepTime: "12 mins",
    image: "https://ministryofcurry.com/wp-content/uploads/2019/10/kathi-roll_.jpg",
    veg: true
  },
  {
    id: "roll-chicken",
    name: "Chicken Roll",
    price: 70,
    category: "Rolls",
    description: "Succulent shredded chicken cooked in rich local spices, wrapped inside a flaky golden paratha.",
    prepTime: "12 mins",
    image: "https://jalojog.com/wp-content/uploads/2024/03/Chicken_Roll.jpg",
    veg: false,
    bestSeller: true
  },
  {
    id: "roll-egg-chicken",
    name: "Egg With Chicken Roll",
    price: 80,
    category: "Rolls",
    description: "A power-packed paratha roll filled with egg lining, spiced chicken filling, salad, and lime juice.",
    prepTime: "14 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTpwQ2Cxlr1G8SnNXLBs42X11m8KVIXLsMlnPDjHgtjnUQApkVzvQZW3Q&s=10",
    veg: false
  },

  // 10. Strips
  {
    id: "strips-chicken",
    name: "Chicken Strips (3pcs)",
    price: 70,
    category: "Strips",
    description: "Three tender crispy-fried chicken tenders served with a side of premium creamy garlic sauce.",
    prepTime: "12 mins",
    image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Strips.jpg",
    veg: false,
    bestSeller: true
  },
  {
    id: "strips-creamy",
    name: "Creamy Strips (3pcs)",
    price: 85,
    category: "Strips",
    description: "Crispy chicken tenders coated in a luxurious cream and garlic glaze, finished with herbs.",
    prepTime: "14 mins",
    image: "https://peaceloveandlowcarb.com/wp-content/uploads/2012/10/Creamy-Chicken-Scampi-Olive-Garden-Copycat-3.jpg",
    veg: false,
    newArrival: true
  },

  // 11. Club Sandwich
  {
    id: "club-veg",
    name: "Veg Club",
    price: 89,
    category: "Club Sandwich",
    description: "Triple-decker sandwich layered with fresh garden cucumber, tomatoes, cheese slice, lettuce, and mayo.",
    prepTime: "12 mins",
    image: "https://res.cloudinary.com/hksqkdlah/image/upload/c_fill,dpr_2.0,f_auto,fl_lossy.progressive.strip_profile,g_faces:auto,h_599,q_auto:low/4920_sfs-am06-contestcobbclub-317634",
    veg: true
  },
  {
    id: "club-egg",
    name: "Egg Club",
    price: 99,
    category: "Club Sandwich",
    description: "Triple-decker toasted sandwich packed with fried egg, cheese slices, fresh tomatoes, and green relish.",
    prepTime: "12 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSThsUypwDsd8EPZbmZmSy1zpR7NqgmlZkwuaA5BPJJZGJCSiiIAuN8YbQn&s=10",
    veg: false,
    bestSeller: true
  },
  {
    id: "club-chicken",
    name: "Chicken Club",
    price: 109,
    category: "Club Sandwich",
    description: "Traditional triple-decker sandwich stacked with spiced chicken, fried egg, cheese, and tomatoes.",
    prepTime: "15 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKRPRc83Chbwyk8tYJfi9QLge8joFY886SYuToyPDljg&s=10",
    veg: false
  },
  {
    id: "club-fillet",
    name: "Fillet Club",
    price: 129,
    category: "Club Sandwich",
    description: "Ultimate triple-layer club sandwich stacked with premium breaded chicken fillets, egg, cheese, and lettuce.",
    prepTime: "16 mins",
    image: "https://www.bhg.com/thmb/jJlVmSFUgnDFLoHrezFuEtsmDpc=/4000x0/filters:no_upscale():strip_icc()/bhg-Wishbone-Kitchen-Chicken-Cutlet-Club-9-4sgbpDazW9OtPXwy-dbT-e3c48e135c514049b8a570000e8ce17e.jpg",
    veg: false,
    chefSpecial: true
  },

  // 12. Combos
  {
    id: "combo-veg-sandwich",
    name: "Veg Sandwich + Cold Coffee + 1/2 Fries",
    price: 129,
    category: "Combos",
    description: "Classic Veg Sandwich paired with a refreshing ice-cold coffee and a half-portion of salted golden fries.",
    prepTime: "15 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqdu4IEiG_19YAy4-DvM_6p7dDLCfoB6TPjlDnGnloai7E5aQAFsW33Inh&s=10",
    veg: true,
    bestSeller: true
  },
  {
    id: "combo-chicken-burger",
    name: "Chicken Burger + Virgin Mojito + 1/2 Fries",
    price: 139,
    category: "Combos",
    description: "A filling chicken burger accompanied by a crisp virgin mint mojito and a half-portion of french fries.",
    prepTime: "16 mins",
    image: "https://b.zmtcdn.com/data/dish_photos/288/7f5d1998bd900e6ff54765651aaef288.jpeg",
    veg: false
  },
  {
    id: "combo-fillet-sandwich",
    name: "Fillet Sandwich + Lime + Onion Rings",
    price: 149,
    category: "Combos",
    description: "Gourmet Chicken Fillet Sandwich with freshly squeezed fresh lime juice and crispy fried onion rings.",
    prepTime: "16 mins",
    image: "https://food.fnr.sndimg.com/content/dam/images/food/fullset/2016/2/22/1/DG0213H_Steak-and-Eggs-Sandwich_s4x3.jpg.rend.hgtvcom.1280.1280.suffix/1456255472759.webp",
    veg: false
  },
  {
    id: "combo-zinger-burger",
    name: "Zinger Burger + Watermelon + C Nuggets",
    price: 159,
    category: "Combos",
    description: "Crispy Zinger Burger served with refreshing fresh watermelon juice and crispy chicken nuggets.",
    prepTime: "18 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/11444693807694840093_xwoprq",
    veg: false,
    chefSpecial: true
  },
  {
    id: "combo-chicken-strips",
    name: "Chicken Strips + 2 Mayo Bun + 2 Blue Soda",
    price: 169,
    category: "Combos",
    description: "Crispy chicken strips (3pcs) paired with two mayo buns and two cold glasses of refreshing blue soda.",
    prepTime: "18 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/834906010846738427_cb07yf",
    veg: false
  },
  {
    id: "combo-chicken-sandwich",
    name: "Chicken Sandwich + Oreo Shake + Lays Bun + Fries",
    price: 179,
    category: "Combos",
    description: "Savory Chicken Sandwich served with rich Oreo milkshake, a crunchy Lays Bun, and golden French fries.",
    prepTime: "20 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/13429238052124178423_d6jmcm",
    veg: false,
    newArrival: true
  },
  {
    id: "combo-fries-jumbo",
    name: "Fries 1/2 + Crinkle Fries 1/2 + Finger Chicken + Watermelon(jumbo)",
    price: 189,
    category: "Combos",
    description: "Fries platter containing normal and crinkle fries, crispy chicken fingers, and a jumbo fresh watermelon juice.",
    prepTime: "20 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/16496811887040909989_bwmgd5",
    veg: false
  },
  {
    id: "combo-zinger-ultimate",
    name: "Zinger Burger + Strips 2pcs + Fries 1/2 + Mint Soda",
    price: 199,
    category: "Combos",
    description: "A deluxe combo featuring Zinger Burger, 2 crispy strips, a half fries, and a chilled mint soda glass.",
    prepTime: "20 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/6848650640084025034_rbojm7",
    veg: false,
    bestSeller: true
  },

  // 13. Big Deals
  {
    id: "bd-chicken-club",
    name: "Chicken Club Sandwich + Fries 1/2 + Crispy Wrap + Chikoo Shake (Jumbo)",
    price: 299,
    category: "Big Deals",
    description: "Double food deal comprising Chicken Club Sandwich, half fries, a crunchy wrap, and a jumbo Chikoo milkshake.",
    prepTime: "22 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/14382965314868709541_l4wlkm",
    veg: false,
    bestSeller: true
  },
  {
    id: "bd-fillet-club",
    name: "Fillet Club + Greek Grill + Fries 1/2 + 2 Lime",
    price: 349,
    category: "Big Deals",
    description: "Gourmet bundle featuring Fillet Club Sandwich, Greek Grill wrap, a portion of french fries, and two fresh lime juices.",
    prepTime: "25 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/11374690877972173860_talsxw",
    veg: false,
    chefSpecial: true
  },
  {
    id: "bd-zinger-stacker",
    name: "Zinger Stacker + Fill Fat + Crinkle Fries + 2 Virgin Mojito",
    price: 399,
    category: "Big Deals",
    description: "The ultimate Lethafi Cafe party pack: Zinger Stacker burger, full-fat wrap, crinkle fries, and two virgin mint mojitos.",
    prepTime: "25 mins",
    image: "https://res.cloudinary.com/uri81uxi/image/upload/f_auto,q_auto/14391137384019775279_yux2ca",
    veg: false,
    newArrival: true
  },

  // 14. Fresh Juices
  {
    id: "fj-lemon",
    name: "Lemon Juice",
    price: 20,
    category: "Fresh Juices",
    description: "Freshly squeezed lemon juice, light and thirst-quenching, served chilled with sugar syrup.",
    prepTime: "4 mins",
    image: "https://5.imimg.com/data5/SELLER/Default/2025/8/533016686/NA/DY/FV/32160973/lemon-juice-concentrate.jpg",
    veg: true
  },
  {
    id: "fj-lemon-mint",
    name: "Lemon Mint",
    price: 30,
    category: "Fresh Juices",
    description: "Classic lemonade enhanced with fresh crushed garden mint leaves and black salt seasoning.",
    prepTime: "4 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLFqJjI1F9P6RlAWCLWpJBQmlokxJPEJZ2lGzCC9N3Lg&s=10",
    veg: true,
    bestSeller: true
  },
  {
    id: "fj-morocan-lime",
    name: "Morocan Lime",
    price: 30,
    category: "Fresh Juices",
    description: "Moroccan styled refreshing lime juice with a sweet aroma of mint and lime rinds.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeUwh89p7HN_5MMmLLepPADMLU2j6z62AFkeFILyxaJr5BOKRe_mmKs4g&s=10",
    veg: true
  },
  {
    id: "fj-grape-lemon",
    name: "Grape Lemon",
    price: 30,
    category: "Fresh Juices",
    description: "Freshly blended local black grapes paired with a zesty splash of fresh lime juice.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_x3SWay0q8KnNRNdGwJ4x76PxS1HBPdDvkxz5W0mMkVuOVhV9Sg2JP8uG&s=10",
    veg: true
  },
  {
    id: "fj-musambi",
    name: "Musambi Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Sweet lime juice squeezed fresh from local orchards, full of natural vitamins.",
    prepTime: "6 mins",
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/mosambi_juice.jpg",
    veg: true
  },
  {
    id: "fj-orange",
    name: "Orange Juice",
    price: 40,
    category: "Fresh Juices",
    description: "100% natural, sweet and citrusy orange juice extracted freshly upon order.",
    prepTime: "6 mins",
    image: "https://instacuppastore.com/cdn/shop/articles/orange-juice-recipe-fresh-squeezed_d4d236eb-6a96-4c5b-a803-1d1ec8cf543f.jpg?v=1775928912&width=1200",
    veg: true
  },
  {
    id: "fj-watermelon",
    name: "Watermelon Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Refreshing and hydrating juice made from freshly blended sweet watermelons.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH-npG4guRuHw03FxOcw8m7v4_2JeURg68TYHZVeOoydH3IiDTZ0MoTiU&s=10",
    veg: true,
    bestSeller: true
  },
  {
    id: "fj-muskmelon",
    name: "Muskmelon Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Thick and fragrant muskmelon juice, naturally sweet and extremely hydrating.",
    prepTime: "6 mins",
    image: "https://cdn2.clevup.in/403544/SKU-1521_0-1740644283580.jpg?format=webp",
    veg: true
  },
  {
    id: "fj-pappaya",
    name: "Pappaya Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Creamy, naturally sweet papaya juice, high in dietary fiber and essential vitamins.",
    prepTime: "6 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJo4Y9rr7heYmXdUZAG-NcIJAibK575YOl8nuQgvnu48fPBiL_eA811bM1&s=10",
    veg: true
  },
  {
    id: "fj-pineapple",
    name: "Pineapple Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Tangy and sweet fresh pineapple juice, filtered and served ice-cold.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC_fehXbmjzw7jRImSG1Afo-0pvzCss8ojWcqL7DB06Q&s=10",
    veg: true
  },
  {
    id: "fj-grape",
    name: "Grape Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Chilled fresh black grape juice blended smoothly to extract all natural sweetness.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxu9p0Bb2C4WsGdJWrL-NQusMUbmRQPOPPsos24Qiz8Q&s=10",
    veg: true
  },
  {
    id: "fj-kokum",
    name: "Kokum Juice",
    price: 40,
    category: "Fresh Juices",
    description: "Traditional local sour berry drink, kokum sherbet served cold with cumin spices.",
    prepTime: "4 mins",
    image: "https://www.whiskaffair.com/wp-content/uploads/2017/08/Kokum-Sharbat-2-3.jpg",
    veg: true
  },
  {
    id: "fj-mango",
    name: "Mango Juice",
    price: 50,
    category: "Fresh Juices",
    description: "Rich, luscious mango nectar blended from local ripe Alphonso/Kesar mangoes.",
    prepTime: "6 mins",
    image: "https://www.realsimple.com/thmb/Kldsl-2wgCKXH6eQzsOX-chnin8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/health-benefits-of-mango-juice-GettyImages-1147373774-f7ebf4e4c13f4f67a2420df3c4325a04.jpg",
    veg: true,
    newArrival: true
  },
  {
    id: "fj-pomegranate",
    name: "Pomegranate Juice",
    price: 50,
    category: "Fresh Juices",
    description: "Antioxidant-rich fresh juice made from pure red pomegranate pearls, squeezed fresh.",
    prepTime: "7 mins",
    image: "https://vaya.in/recipes/wp-content/uploads/2018/05/Pomegranate-Juice.jpg",
    veg: true,
    chefSpecial: true
  },

  // 15. Mojitos
  {
    id: "mj-virgin",
    name: "Virgin Mojito",
    price: 60,
    category: "Mojitos",
    description: "Perfect summer cooler blending fresh lime juice, crushed mint leaves, sugar syrup, and soda.",
    prepTime: "5 mins",
    image: "https://drinksworld.com/wp-content/uploads/Virgin-Mojito-scaled.jpg",
    veg: true,
    bestSeller: true
  },
  {
    id: "mj-blue-ocean",
    name: "Blue Ocean Mojito",
    price: 60,
    category: "Mojitos",
    description: "Beautiful tropical blue curacao syrup shaken with soda, mint, and fresh lime chunks.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTPVqgDmBk-fH3KfsFdVWul1vVCY-s7sUZlcmbukWlZIBkXAvR5agpadE&s=10",
    veg: true
  },
  {
    id: "mj-kiwi",
    name: "Kiwi Cooler",
    price: 70,
    category: "Mojitos",
    description: "Tangy kiwi fruit syrup layered with soda, crushed ice, and cooling garden mint.",
    prepTime: "5 mins",
    image: "https://mindfulmocktail.com/wp-content/uploads/2020/06/mocktail-recipes-kiwi.jpg",
    veg: true
  },
  {
    id: "mj-greenade",
    name: "Greenade Mojito",
    price: 70,
    category: "Mojitos",
    description: "A powerful fusion of green apple syrup, mint, lime, and chilled club soda.",
    prepTime: "5 mins",
    image: "https://images.getrecipekit.com/20231228062459-mojito_mocktail_02.png?aspect_ratio=4:3&quality=90&",
    veg: true,
    newArrival: true
  },
  {
    id: "mj-black-current",
    name: "Black Current Night",
    price: 70,
    category: "Mojitos",
    description: "Deep purple blackcurrant syrup mixed with sour lime juice, fresh mint, and soda.",
    prepTime: "5 mins",
    image: "https://mybartender.com/wp-content/uploads/2024/10/Black-Mojito-1-758x422.png",
    veg: true
  },
  {
    id: "mj-melony",
    name: "Melony Melon Mojito",
    price: 70,
    category: "Mojitos",
    description: "Sweet watermelon syrup, crushed mint, fresh lime rinds, topped up with fizzy soda.",
    prepTime: "5 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSONLA33WVSESBsn0kqoI1rmLBW3pPu3AnCpIX-K4_Y1pziwMK2ty74MCk&s=10",
    veg: true
  },
  {
    id: "mj-blueberry",
    name: "Blueberry Martini Mojito",
    price: 70,
    category: "Mojitos",
    description: "Premium blueberry fruit reduction combined with lime juice, soda, and fresh mint sprigs.",
    prepTime: "6 mins",
    image: "https://vaya.in/recipes/wp-content/uploads/2019/05/Blueberry-Mojito.jpg",
    veg: true,
    chefSpecial: true
  },

  // 16. Hot Beverages
  {
    id: "hb-coffee",
    name: "Coffee",
    price: 20,
    category: "Hot Beverages",
    description: "Warm, rich, aromatic milk coffee prepared with premium roasted beans.",
    prepTime: "4 mins",
    image: "https://images.unsplash.com/photo-1561766926-a7c863179e15?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    veg: true,
    bestSeller: true
  },
  {
    id: "hb-boost",
    name: "Boost",
    price: 20,
    category: "Hot Beverages",
    description: "Healthy and energizing hot chocolate-malt beverage mixed with hot milk.",
    prepTime: "4 mins",
    image: "https://i.pinimg.com/736x/9d/28/ea/9d28ea4537d44971b7dc76cb16bccef0.jpg",
    veg: true
  },
  {
    id: "hb-horlicks",
    name: "Horlicks",
    price: 20,
    category: "Hot Beverages",
    description: "Comforting, warm malted milk beverage rich in essential nutrients.",
    prepTime: "4 mins",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_Zm3Y4SgWznKcNNoSf42BY-0IcVK2TN84k9dCHSQ5qUQbyvk_vYLPw7f7&s=10",
    veg: true
  }
];

export const menuCategories = [
  { id: "all", name: "All", iconName: "Utensils" },
  { id: "burger", name: "Burger", iconName: "Beef" },
  { id: "wraps", name: "Wraps", iconName: "Sandwich" },
  { id: "sandwiches", name: "Sandwiches", iconName: "Bread" },
  { id: "egg-bites", name: "Egg Bites", iconName: "Egg" },
  { id: "loaded-fries", name: "Loaded Fries", iconName: "Flame" },
  { id: "rolls", name: "Rolls", iconName: "Activity" },
  { id: "strips", name: "Strips", iconName: "Layers" },
  { id: "club-sandwich", name: "Club Sandwich", iconName: "Menu" },
  { id: "quick-bites", name: "Quick Bites", iconName: "Cookie" },
  { id: "maggie", name: "Maggie", iconName: "Wind" },
  { id: "fresh-juices", name: "Fresh Juices", iconName: "CupSoda" },
  { id: "mojitos", name: "Mojitos", iconName: "Wine" },
  { id: "hot-beverages", name: "Hot Beverages", iconName: "Coffee" },
  { id: "combos", name: "Combos", iconName: "Boxes" },
  { id: "big-deals", name: "Big Deals", iconName: "Sparkles" },
  { id: "buns", name: "Buns", iconName: "Circle" }
];
