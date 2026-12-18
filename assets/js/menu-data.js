/* =========================================================
   MARISCOZ MÁRQUEZ — MENU DATA
   One place to edit the whole menu.
   - price: "18.99"  |  prices: ["12.99","18.99"] (with section "cols")
   - "Market" prices use price: "MKT"
   - featured: true  -> shows as a photo card at the top of its section
   - photo: "assets/img/menu/torre.jpg" -> replaces the placeholder
   ========================================================= */
window.MM_MENU = {
  tabs: [
    /* ---------------- SEAFOOD ---------------- */
    {
      id: "mariscos",
      en: "Seafood", es: "Mariscos",
      sections: [
        {
          id: "antojitos", en: "Appetizers", es: "Antojitos",
          items: [
            { name: "Camarones Roca", photo: "assets/img/menu/camarones-roca.webp", price: "18.99", featured: true,
              en: "Crispy tempura shrimp in a creamy chipotle sauce on a bed of guacamole",
              es: "Camarón crujiente en tempura con salsa cremosa de chipotle sobre cama de guacamole" },
            { name: "Pulpitos a la Diabla", photo: "assets/img/menu/pulpitos-a-la-diabla.webp", price: "18.99",
              en: "Seared baby octopus in a spicy chipotle sauce with bell pepper & onion",
              es: "Pulpitos sellados en salsa picante de chipotle con pimiento y cebolla" },
            { name: "Tiradito de Salmón", price: "19.99",
              en: "Thinly sliced salmon in spicy red-lime sauce, topped with red onion",
              es: "Salmón en láminas finas con salsa roja de limón picante y cebolla morada" },
            { name: "Sashimi de Atún", photo: "assets/img/menu/sashimi-de-atun.webp", price: "19.99",
              en: "Tuna sashimi in a black soy-citrus sauce",
              es: "Sashimi de atún en salsa negra de soya y cítricos" },
            { name: "Camarones Botana", photo: "assets/img/menu/shrimp-boil.webp", price: "15.99" },
            { name: "Chicharrón Tilapia", photo: "assets/img/menu/chicharron-de-pescado.webp", price: "16.99" }
          ]
        },
        {
          id: "ostiones", en: "Oysters", es: "Ostiones",
          noteEn: "Fresh Gulf oysters", noteEs: "Ostiones frescos del Golfo",
          cols: { en: ["½ dz", "1 dz"], es: ["½ doc", "1 doc"] },
          items: [
            { name: "Fresh Raw Oysters", photo: "assets/img/menu/fresh-raw-oysters.webp", prices: ["12.99", "18.99"], featured: true,
              en: "Shucked to order, with cocktail sauce & lemon",
              es: "Abiertos al momento, con salsa cóctel y limón" },
            { name: "Ostiones Petroleros", prices: ["13.99", "19.99"],
              en: "Black Sinaloa sauce", es: "Salsa negra estilo Sinaloa" },
            { name: "Ostiones Sinaloa", photo: "assets/img/menu/ostiones-sinaloa.webp", prices: ["18.99", "29.99"],
              en: "Topped with Sinaloa ceviche", es: "Cubiertos con ceviche Sinaloa" },
            { name: "Chargrilled Oysters", photo: "assets/img/menu/chargrilled-oysters.webp", prices: ["18.99", "29.99"], featured: true,
              en: "Shrimp, crab, melted Parmesan cheese & Cajun seasoning",
              es: "Camarón, jaiba, queso parmesano gratinado y sazón cajún" },
            { name: "Grilled Chorizo Oysters", prices: ["18.99", "29.99"],
              en: "Mexican chorizo & melted cheese", es: "Chorizo mexicano y queso gratinado" },
            { name: "Grilled Bacon Oysters", prices: ["18.99", "29.99"],
              en: "Crispy bacon, cheese & jalapeño", es: "Tocino crujiente, queso y jalapeño" },
            { name: "Breaded Oysters", prices: ["12.99", "19.99"],
              en: "Golden-fried, served with rice or fries", es: "Empanizados, con arroz o papas" }
          ]
        },
        {
          id: "ceviches", en: "Ceviches", es: "Ceviches",
          noteEn: "Choice of fish, shrimp, or mixed · Add octopus +2.50",
          noteEs: "Pescado, camarón o mixto · Agrega pulpo +2.50",
          items: [
            { name: "Ceviche en Piña", photo: "assets/img/menu/ceviche-en-pina.webp", price: "32.99", featured: true,
              en: "Served in a fresh pineapple, topped with three jumbo shrimp",
              es: "Servido en una piña fresca, con tres camarones jumbo encima" },
            { name: "De la Sierra", photos: ["assets/img/menu/ceviche-de-la-sierra.webp", "assets/img/menu/ceviche-de-la-sierra-2.webp"], price: "17.99",
              en: "Sinaloa-style ceviche with carrot, cucumber, tomato, onion & cilantro",
              es: "Ceviche estilo Sinaloa con zanahoria, pepino, tomate, cebolla y cilantro" },
            { name: "Sinaloa", photo: "assets/img/menu/ceviche-sinaloa.webp", price: "17.99",
              en: "Ceviche with pineapple, cucumber & pico de gallo tossed in our dark michelada-soy sauce. Choice of spicy or mild",
              es: "Ceviche con piña, pepino y pico de gallo en nuestra salsa negra de michelada y soya. Picante o suave" },
            { name: "Mango Habanero", photo: "assets/img/menu/ceviche-mango-habanero.webp", price: "17.99",
              en: "Ceviche in our sweet & spicy mango-habanero sauce",
              es: "Ceviche en nuestra salsa dulce y picante de mango habanero" },
            { name: "Verde", price: "17.99",
              en: "Ceviche in a spicy green aguachile sauce",
              es: "Ceviche en salsa verde picante de aguachile" },
            { name: "Clásico", price: "16.99",
              en: "Traditional seafood ceviche with fresh pico de gallo",
              es: "Ceviche tradicional de mariscos con pico de gallo fresco" }
          ]
        },
        {
          id: "especialidades", en: "MM Specialties", es: "Especialidades MM",
          items: [
            { name: "Torre de Mariscos", price: "29.99", photo: "assets/img/food/torre-mariscos.webp", featured: true,
              en: "Layered tower of shrimp, octopus, fish & crab with cucumber, pineapple & pico",
              es: "Torre en capas de camarón, pulpo, pescado y jaiba con pepino, piña y pico" },
            { name: "Huachinango Zarandeado", photo: "assets/img/menu/huachinango-zarandeado.webp", price: "MKT", featured: true,
              en: "Whole snapper, grilled or fried, in our orange zarandeado sauce, served with rice or fries",
              es: "Huachinango entero, a la parrilla o frito, en nuestra salsa naranja zarandeada, con arroz o papas" },
            { name: "Camarón Zarandeado", photo: "assets/img/menu/camaron-zarandeado.webp", price: "24.99",
              en: "Twelve grilled shrimp in our orange zarandeado sauce, served with rice or fries",
              es: "Doce camarones a la parrilla en nuestra salsa naranja zarandeada, con arroz o papas" },
            { name: "Patasalada", photo: "assets/img/menu/patasalada.webp", price: "23.99",
              en: "Cold molcajete of shrimp, fish & octopus ceviche, three aguachiles & a shrimp cocktail",
              es: "Molcajete frío con ceviche de camarón, pescado y pulpo, tres aguachiles y un cóctel de camarón" },
            { name: "Tostada Reyna", photo: "assets/img/menu/tostada-reyna.webp", price: "16.99",
              en: "Fish, shrimp, octopus & crab ceviche, topped with one raw oyster",
              es: "Ceviche de pescado, camarón, pulpo y jaiba, con un ostión fresco encima" },
            { name: "Tacos Gobernador", photo: "assets/img/menu/tacos-gobernador.webp", price: "18.99",
              en: "Three cheese-crusted shrimp tacos with onion, pepper & chipotle, served with rice",
              es: "Tres tacos de camarón con costra de queso, cebolla, chile y chipotle, con arroz" },
            { name: "The Boat", price: "MKT" },
            { name: "Levantamuertos", price: "25.99" }
          ]
        },
        {
          id: "aguachiles", en: "Aguachiles", es: "Aguachiles",
          noteEn: "Eight shrimp, lime-marinated", noteEs: "Ocho camarones curados en limón",
          items: [
            { name: "Verdes", photo: "assets/img/menu/aguachile-verde.webp", price: "16.99", featured: true,
              en: "Spicy green sauce of serrano and jalapeño peppers with lime",
              es: "Salsa verde picante de chile serrano y jalapeño con limón" },
            { name: "Rojos", photo: "assets/img/menu/aguachile-rojo.webp", price: "16.99" },
            { name: "Negros", price: "16.99",
              en: "Black michelada-lime", es: "Salsa negra de michelada y limón" },
            { name: "Divorciados", price: "17.99",
              en: "Split between any two sauces", es: "Mitad y mitad, con dos salsas a elegir" }
          ]
        },
        {
          id: "cocteles", en: "Seafood Cocktails", es: "Cócteles",
          noteEn: "Tomato, onion, cilantro & jalapeño in our house cocktail sauce",
          noteEs: "Tomate, cebolla, cilantro y jalapeño en nuestra salsa cóctel de la casa",
          cols: { en: ["sm", "lg"], es: ["ch", "gde"] },
          items: [
            { name: "Cóctel de Camarón", photo: "assets/img/menu/coctel-de-camaron.webp", prices: ["12.99", "16.99"], en: "Shrimp", es: "Camarón" },
            { name: "Campechana", prices: ["14.99", "18.99"], en: "Shrimp & octopus", es: "Camarón y pulpo" },
            { name: "Vuelve a la Vida", prices: ["", "22.99"], en: "Shrimp, octopus & oysters", es: "Camarón, pulpo y ostiones" }
          ]
        },
        {
          id: "tostadas", en: "Tostadas", es: "Tostadas",
          items: [
            { name: "Ceviche Clásico", photo: "assets/img/menu/tostada-ceviche-clasico.webp", price: "5.99",
              en: "Choice of fish, shrimp, or mixed traditional ceviche with pico de gallo",
              es: "Ceviche tradicional de pescado, camarón o mixto con pico de gallo" },
            { name: "Jaiba", price: "6.99", en: "Crab salad over a mayo spread", es: "Ensalada de jaiba sobre base de mayonesa" },
            { name: "Atún", photo: "assets/img/menu/tostada-de-atun.webp", price: "6.99", en: "Cubed tuna with red onion over a chipotle spread", es: "Atún en cubos con cebolla morada sobre base de chipotle" },
            { name: "Sinaloa", photo: "assets/img/menu/tostada-sinaloa.webp", price: "6.99",
              en: "Fish, shrimp, or mixed ceviche with pineapple, cucumber & pico de gallo tossed in our dark michelada-soy sauce. Choice of spicy or mild",
              es: "Ceviche de pescado, camarón o mixto con piña, pepino y pico de gallo en nuestra salsa negra de michelada y soya. Picante o suave" },
            { name: "Roca (Firecracker)", photo: "assets/img/menu/tostada-roca.webp", price: "10.99",
              en: "Crispy breaded shrimp over a guacamole spread", es: "Camarón empanizado crujiente sobre guacamole" }
          ]
        },
        {
          id: "platillos", en: "Platters", es: "Platillos",
          noteEn: "All plates served with white rice, fries, salad & bread",
          noteEs: "Todos los platillos incluyen arroz blanco, papas, ensalada y pan",
          items: [
            { name: "Seafood Platter", photo: "assets/img/menu/seafood-platter.webp", price: "23.99", en: "Fish, shrimp, and oysters", es: "Pescado, camarón y ostiones" },
            { group: { en: "Shrimp · eight per plate", es: "Camarones · ocho por plato" } },
            { name: "Pineapple Shrimp", photo: "assets/img/menu/pineapple-shrimp.webp", price: "28.99",
              en: "Sautéed shrimp & pico in a pineapple, topped with melted white cheese",
              es: "Camarón salteado con pico, servido en piña con queso blanco gratinado" },
            { name: "Shrimp Brochette", photo: "assets/img/menu/shrimp-brochette.webp", price: "23.99",
              en: "Six bacon-wrapped stuffed shrimp on a hot plate",
              es: "Seis camarones rellenos envueltos en tocino, en plato caliente" },
            { name: "Al Mojo de Ajo (Garlic)", price: "19.99" },
            { name: "A la Diabla", photo: "assets/img/menu/camarones-a-la-diabla.webp", price: "19.99" },
            { name: "Coconut (Breaded)", price: "19.99" },
            { name: "Grilled", photo: "assets/img/menu/grilled-shrimp.webp", price: "18.99" },
            { name: "Breaded", photo: "assets/img/menu/breaded-shrimp.webp", price: "18.99" },
            { name: "Shrimp Tacos", photo: "assets/img/menu/shrimp-tacos.webp", price: "18.99" },
            { group: { en: "Fish", es: "Pescado" } },
            { name: "Mojarra Frita", photo: "assets/img/menu/mojarra-frita.webp", price: "18.99", en: "Whole fried tilapia", es: "Mojarra entera frita" },
            { name: "Al Mojo de Ajo (Garlic)", price: "18.99" },
            { name: "A la Diabla", price: "18.99" },
            { name: "Grilled", photo: "assets/img/menu/grilled-fish.webp", price: "17.99" },
            { name: "Breaded", photo: "assets/img/menu/breaded-fish.webp", price: "17.99" },
            { name: "Fish Tacos", price: "17.99" }
          ]
        },
        {
          id: "seafood-boil", en: "Seafood Boil", es: "Seafood Boil",
          noteEn: "Pick your sauce: House or Cajun · Pick your heat: Medium / Hot / Extra Hot",
          noteEs: "Elige tu salsa: de la Casa o Cajún · Elige el picor: Medio / Picante / Extra Picante",
          cols: { en: ["½ lb", "1 lb"], es: ["½ lb", "1 lb"] },
          items: [
            { name: "Shrimp", photo: "assets/img/menu/shrimp-boil.webp", prices: ["10.99", "15.99"], featured: true },
            { name: "Crawfish", prices: ["", "MKT"] },
            { name: "Snow Crab", photo: "assets/img/menu/seafood-boil-snow-crab.webp", prices: ["", "MKT"] },
            { name: "Mussels", prices: ["", "MKT"] },
            { name: "Clams", prices: ["", "MKT"] },
            { group: { en: "Extras", es: "Extras" } },
            { name: "Sausage", prices: ["6.99", "9.99"] },
            { name: "Mushrooms", prices: ["3.99", "5.99"] },
            { name: "Corn", prices: ["", "1.50"] },
            { name: "Potatoes (3)", prices: ["", "1.50"] },
            { name: "Boiled Egg (1)", prices: ["", "1.50"] },
            { name: "Side of Butter", prices: ["", "1.00"] },
            { name: "Side of Seasoning", prices: ["", "1.00"] }
          ]
        },
        {
          id: "caldos", en: "Seafood Soups", es: "Caldos",
          items: [
            { name: "Caldo de Mariscos", price: "17.99", photo: "assets/img/food/caldo-mariscos.webp", featured: true, en: "Shrimp, fish, or mixed", es: "Camarón, pescado o mixto" },
            { name: "Sopa Marinera", price: "26.99",
              en: "Shrimp, fish, crab, octopus & black mussels",
              es: "Camarón, pescado, jaiba, pulpo y mejillones negros" },
            { name: "Consomé", photo: "assets/img/menu/consome.webp", price: "6.99" },
            { name: "Menudo", price: "16.99" }
          ]
        }
      ]
    },

    /* ---------------- TEX-MEX ---------------- */
    {
      id: "texmex",
      en: "Tex-Mex", es: "Tex-Mex",
      sections: [
        {
          id: "mexican-appetizers", en: "Mexican Appetizers", es: "Antojitos Mexicanos",
          banner: { src: "assets/img/menu/grupo-antojitos.webp", en: "A table full of Mexican antojitos", es: "Una mesa llena de antojitos mexicanos" },
          items: [
            { name: "Chicharrón Ribeye", photo: "assets/img/menu/chicharron-ribeye.webp", price: "27.99" },
            { name: "Chicharrón con Queso", photo: "assets/img/menu/chicharron-con-queso.webp", price: "12.99" },
            { name: "Queso Flameado (con chorizo)", photo: "assets/img/menu/queso-flameado.webp", price: "12.99" },
            { name: "Deluxe Nachos", photo: "assets/img/menu/deluxe-nachos.webp", price: "12.99" },
            { name: "Guacamole", photo: "assets/img/menu/guacamole.webp", price: "11.99" },
            { name: "Aguachile Ribeye", photo: "assets/img/menu/aguachile-ribeye.webp", price: "28.99" },
            { name: "Chile con Queso", photo: "assets/img/menu/chile-con-queso.webp", price: "7.99 / 9.99", en: "Small / Large", es: "Chico / Grande" }
          ]
        },
        {
          id: "enchiladas", en: "Enchilada Town", es: "Enchiladas",
          noteEn: "Served with rice & refried beans · Protein: chicken fajita, shredded chicken, ground beef, or beef fajita",
          noteEs: "Con arroz y frijoles refritos · Proteína: fajita de pollo, pollo deshebrado, carne molida o fajita de res",
          items: [
            { name: "Cheese Tex-Mex Enchiladas (3)", photo: "assets/img/menu/cheese-tex-mex-enchiladas.webp", price: "11.99" },
            { name: "Beef Tex-Mex Enchiladas (3)", photo: "assets/img/menu/beef-tex-mex-enchiladas.webp", price: "14.99" },
            { name: "Enchiladas Verdes", photo: "assets/img/menu/enchiladas-verdes.webp", price: "11.99", en: "Add protein +3", es: "Agrega proteína +3" },
            { name: "Entomatadas", price: "11.99",
              en: "Rolled in a mild tomato sauce · Add protein +3",
              es: "Bañadas en salsa suave de tomate · Agrega proteína +3" },
            { name: "Enchiladas Mexicanas", photo: "assets/img/menu/enchiladas-mexicanas.webp", price: "16.99",
              en: "Choice of chicken or beef fajita", es: "Fajita de pollo o de res" }
          ]
        },
        {
          id: "taco-plates", en: "Taco Plates", es: "Platos de Tacos",
          banner: { src: "assets/img/menu/grupo-tacos.webp", en: "Tacos for the whole table", es: "Tacos para toda la mesa" },
          noteEn: "Served with rice, refried beans, guacamole & pico de gallo",
          noteEs: "Con arroz, frijoles refritos, guacamole y pico de gallo",
          items: [
            { name: "Tacos al Carbón", photo: "assets/img/menu/tacos-al-carbon.webp", price: "15.99",
              en: "Three tacos on corn or flour tortillas with your choice of meat",
              es: "Tres tacos en tortilla de maíz o harina con la carne de tu elección" },
            { name: "Street Tacos", photo: "assets/img/menu/street-tacos.webp", price: "15.99",
              en: "Five mini tacos served with grilled onion & charro beans",
              es: "Cinco taquitos con cebolla asada y frijoles charros" },
            { name: "Christian Tacos", photo: "assets/img/menu/christian-tacos.webp", price: "16.99",
              en: "Three tacos with your choice of meat, served on a spread of refried beans and topped with grilled onions",
              es: "Tres tacos con la carne de tu elección, sobre frijoles refritos y con cebolla asada" },
            { name: "Quesadilla Plate", photos: ["assets/img/menu/quesadilla-plate.webp", "assets/img/menu/quesadilla-plate-2.webp"], price: "17.99",
              en: "Choice of chicken or beef fajita", es: "Fajita de pollo o de res" },
            { name: "Chimichanga", photo: "assets/img/menu/chimichanga.webp", price: "16.99" }
          ]
        },
        {
          id: "combinaciones", en: "Combination Plates", es: "Combinaciones",
          banner: { src: "assets/img/menu/grupo-combinaciones.webp", en: "The family combos", es: "Las combinaciones de la casa" },
          noteEn: "No substitutions", noteEs: "Sin sustituciones",
          items: [
            { name: "El Gringo", photo: "assets/img/menu/el-gringo.webp", price: "13.99",
              en: "Two cheese enchiladas and one crispy taco, served with lettuce, tomato, rice and beans",
              es: "Dos enchiladas de queso y un taco dorado, con lechuga, tomate, arroz y frijoles" },
            { name: "El Jefe", photo: "assets/img/menu/el-jefe.webp", price: "17.99",
              en: "Three shrimp brochette, one cheese enchilada, and one taco al carbón, served with charro beans",
              es: "Tres camarones brochette, una enchilada de queso y un taco al carbón, con frijoles charros" },
            { name: "Los Compas", photo: "assets/img/menu/los-compas.webp", price: "13.99",
              en: "One chicken quesadilla on a flour tortilla, one cheese enchilada, and four ground beef nachos, served with charro beans",
              es: "Una quesadilla de pollo en tortilla de harina, una enchilada de queso y cuatro nachos de carne molida, con frijoles charros" }
          ]
        },
        {
          id: "fajitas", en: "Fajitas", es: "Fajitas",
          banner: { src: "assets/img/menu/grupo-fajitas.webp", en: "Served sizzling", es: "Servidas chisporroteando" },
          noteEn: "Served with rice, charro beans, guacamole, pico de gallo & tortillas",
          noteEs: "Con arroz, frijoles charros, guacamole, pico de gallo y tortillas",
          cols: { en: ["For 1", "For 2", "For 4"], es: ["Para 1", "Para 2", "Para 4"] },
          items: [
            { name: "Molcajete", photo: "assets/img/menu/molcajete.webp", prices: ["28.99", "52.99", ""], featured: true,
              en: "Mixed fajitas with cactus in green salsa, topped with melted white cheese, served in a hot stone bowl",
              es: "Fajitas mixtas con nopal en salsa verde y queso blanco gratinado, servidas en molcajete caliente" },
            { name: "Chicken, Beef & Shrimp", photo: "assets/img/menu/fajitas-beef-shrimp.webp", prices: ["19.99", "38.99", "81.99"] },
            { name: "Beef", photo: "assets/img/menu/fajitas-beef.webp", prices: ["20.99", "39.99", ""] },
            { name: "Chicken", prices: ["18.99", "37.99", ""] },
            { name: "Mexican Steak", prices: ["16.99", "", ""] }
          ]
        },
        {
          id: "clasicos", en: "Classics", es: "Clásicos",
          noteEn: "Choice of meat: fajita, chicken, al pastor, shredded chicken, or ground beef",
          noteEs: "Carne a elegir: fajita, pollo, al pastor, pollo deshebrado o carne molida",
          items: [
            { name: "Taco", photo: "assets/img/menu/taco.webp", price: "3.99", en: "Served with lettuce and tomato", es: "Con lechuga y tomate" },
            { name: "Gordita", photo: "assets/img/menu/gordita.webp", price: "6.99", en: "Served with lettuce and tomato", es: "Con lechuga y tomate" },
            { name: "Texas Burrito", price: "17.99",
              en: "Refried beans, rice, lettuce, tomato, yellow cheese, sour cream & guacamole",
              es: "Frijoles refritos, arroz, lechuga, tomate, queso amarillo, crema y guacamole" },
            { name: "Quesadilla", photo: "assets/img/menu/quesadilla-individual.webp", price: "5.99" },
            { name: "Texas Quesadilla", photo: "assets/img/menu/texas-quesadilla.webp", price: "13.99" }
          ]
        },
        {
          id: "kids", en: "Kids Menu", es: "Menú Infantil",
          items: [
            { name: "Cheese Enchilada", price: "6.99", en: "Served with rice and refried beans", es: "Con arroz y frijoles refritos" },
            { name: "Kids Taco", price: "6.99", en: "Served with rice and refried beans", es: "Con arroz y frijoles refritos" },
            { name: "Kids Quesadilla", price: "6.99", en: "Served with rice and refried beans", es: "Con arroz y frijoles refritos" },
            { name: "Chicken Tenders", price: "6.99", en: "Served with fries", es: "Con papas fritas" }
          ]
        }
      ]
    },

    /* ---------------- LUNCH SPECIALS ---------------- */
    {
      id: "lunch",
      en: "Lunch Specials", es: "Lunch Specials",
      sections: [
        {
          id: "lunch-specials", en: "Lunch Specials", es: "Especiales de Lunch",
          noteEn: "Monday – Friday · 11:00 AM – 3:00 PM", noteEs: "Lunes a viernes · 11:00 AM – 3:00 PM",
          items: [
            { name: "Breaded Fish & Shrimp Combo", price: "9.99",
              en: "1 breaded fish + 3 breaded shrimp served with fries",
              es: "1 filete empanizado + 3 camarones empanizados con papas" },
            { name: "Shrimp Basket", price: "9.99", en: "6 breaded shrimp served with fries", es: "6 camarones empanizados con papas" },
            { name: "Fish Basket", price: "9.99", en: "Breaded fish served with fries", es: "Pescado empanizado con papas" },
            { name: "Tex-Mex Enchilada Plate", price: "8.99",
              en: "2 ground beef or cheese enchiladas served with rice and beans (add fajita $2.00)",
              es: "2 enchiladas de carne molida o queso con arroz y frijoles (agrega fajita $2.00)" },
            { name: "Enchiladas Verdes Plate", price: "8.99",
              en: "2 ground beef or cheese enchiladas served with rice and beans (add fajita $2.00)",
              es: "2 enchiladas de carne molida o queso con arroz y frijoles (agrega fajita $2.00)" },
            { name: "Loaded Nachos", price: "8.99",
              en: "Topped with ground beef, melted cheese, sour cream, and jalapeños",
              es: "Con carne molida, queso derretido, crema y jalapeños" },
            { name: "Taco Plate", price: "8.99",
              en: "2 ground beef tacos served with rice and beans",
              es: "2 tacos de carne molida con arroz y frijoles" }
          ]
        }
      ]
    },

    /* ---------------- BAR ---------------- */
    {
      id: "bar",
      en: "Bar & Happy Hour", es: "Bar y Happy Hour",
      sections: [
        {
          id: "happy-hour", en: "Happy Hour", es: "Happy Hour", highlight: true,
          banner: { src: "assets/img/menu/drinks/bar-grupo.webp", en: "Fresh from our bar", es: "Recién salidos de la barra" },
          noteEn: "Monday – Friday · 12 – 6 PM", noteEs: "Lunes a viernes · 12 – 6 PM",
          items: [
            { name: "House Ritas", photos: ["assets/img/menu/drinks/house-margarita-rocks.webp", "assets/img/menu/drinks/house-margarita-frozen.webp"], price: "4.99" },
            { name: "Paloma", photo: "assets/img/menu/drinks/paloma.webp", price: "7.99" }
          ]
        },
        {
          id: "ritas", en: "Ritas", es: "Margaritas",
          items: [
            { name: "House Margarita", photos: ["assets/img/menu/drinks/house-margarita-rocks.webp", "assets/img/menu/drinks/house-margarita-frozen.webp"], price: "12.99",
              en: "Flavors +$1.00: mango, strawberry, peach, passion fruit",
              es: "Sabores +$1.00: mango, fresa, durazno, maracuyá" },
            { name: "Top Shelf Margarita", photo: "assets/img/menu/drinks/top-shelf-margarita.webp", price: "16.99" },
            { name: "Margarita Flight", photo: "assets/img/menu/drinks/margarita-flight.webp", price: "19.99" },
            { name: "Skinny Margarita", price: "14.99" },
            { name: "Mangonada Rita", photo: "assets/img/menu/drinks/mangonada-rita.webp", price: "14.99" },
            { name: "Sangria Swirl", price: "14.99" },
            { name: "Ocean Blue Rita", photo: "assets/img/menu/drinks/ocean-blue-rita.webp", price: "13.99" },
            { name: "Beer Rita", photo: "assets/img/menu/drinks/beer-rita.webp", price: "13.99" }
          ]
        },
        {
          id: "cocktails", en: "Cocktails", es: "Cocteles",
          items: [
            { name: "Ranch Water", price: "9.99" },
            { name: "Paloma", photo: "assets/img/menu/drinks/paloma.webp", price: "12.99" },
            { name: "Vampiro", photo: "assets/img/menu/drinks/vampiro.webp", price: "12.99" },
            { name: "Mojito", price: "10.99" },
            { name: "Spiked Pineapple", photo: "assets/img/menu/drinks/spiked-pineapple.webp", price: "10.99" },
            { name: "Piña Colada", photo: "assets/img/menu/drinks/pina-colada.webp", price: "9.99" },
            { name: "Strawberry Daiquiri", price: "9.99" },
            { name: "Cazuela", photo: "assets/img/menu/drinks/cazuela.webp", price: "15.99" },
            { name: "Oyster Shooter", price: "12.99" }
          ]
        },
        {
          id: "micheladas", en: "Micheladas", es: "Micheladas",
          items: [
            { name: "Michelada", photo: "assets/img/menu/drinks/michelada.webp", price: "6.99" },
            { name: "Marrrlada", price: "14.99" },
            { name: "Michelada Botanera", photo: "assets/img/menu/drinks/michelada-botanera.webp", price: "21.99" }
          ]
        },
        {
          id: "cerveza", en: "Beer", es: "Cerveza",
          banner: { src: "assets/img/menu/drinks/cerveza-sal.webp", en: "Ice cold, with a salted rim", es: "Bien fría y con borde de sal", tall: true },
          noteEn: "All beer 5.25", noteEs: "Todas las cervezas 5.25",
          items: [
            { name: "Modelo Especial", photo: "assets/img/menu/beer/modelo.webp", price: "5.25" },
            { name: "Corona", photo: "assets/img/menu/beer/corona.webp", price: "5.25" },
            { name: "Dos XX", photo: "assets/img/menu/beer/dos-equis.webp", price: "5.25" },
            { name: "Pacifico", photo: "assets/img/menu/beer/pacifico.webp", price: "5.25" },
            { name: "Victoria", photo: "assets/img/menu/beer/victoria.webp", price: "5.25" },
            { name: "Michelob Ultra", photo: "assets/img/menu/beer/michelob-ultra.webp", price: "5.25" },
            { name: "Bud Light", photo: "assets/img/menu/beer/bud-light.webp", price: "5.25" },
            { name: "Miller Lite", photo: "assets/img/menu/beer/miller-lite.webp", price: "5.25" },
            { name: "Coors Light", photo: "assets/img/menu/beer/coors-light.webp", price: "5.25" },
            { name: "Budweiser", photo: "assets/img/menu/beer/budweiser.webp", price: "5.25" }
          ],
          list: ["Import Bucket", "Domestic Bucket"]
        },
        {
          id: "bebidas", en: "Beverages", es: "Bebidas",
          items: [
            { name: "Fountain Sodas", price: "3.50",
              en: "Coke, Diet Coke, Dr Pepper, Orange Fanta, Sprite, Powerade",
              es: "Coca-Cola, Coca-Cola Light, Dr Pepper, Fanta Naranja, Sprite, Powerade" },
            { name: "Coffee", price: "3.50" },
            { name: "Iced Tea", price: "3.50" },
            { name: "Mexican Coke", price: "4.99" },
            { name: "Mineral Water", price: "4.99" },
            { name: "Aguas Frescas", price: "4.99", en: "No refills", es: "Sin refill" }
          ]
        }
      ]
    },

    /* ---------------- BREAKFAST ---------------- */
    {
      id: "desayuno",
      en: "Breakfast", es: "Desayuno",
      sections: [
        {
          id: "chilaquiles", en: "Chilaquiles", es: "Chilaquiles", highlight: true,
          noteEn: "Sauce: red, green or half + half · Meat: fajita, birria, chicken or barbacoa",
          noteEs: "Salsa: roja, verde o mitad y mitad · Carne: fajita, birria, pollo o barbacoa",
          items: [
            { name: "Chilaquiles", price: "15.99", featured: true,
              en: "Topped with your choice of sauce and meat, along with sour cream, cilantro, queso fresco, avocado, egg, and a choice of side",
              es: "Con la salsa y carne de tu elección, crema, cilantro, queso fresco, aguacate, huevo y un acompañamiento a elegir" }
          ]
        },
        {
          id: "tacos-platos", en: "Tacos & Plates", es: "Tacos y Platos",
          noteEn: "All plates served with beans, potatoes and tortillas",
          noteEs: "Todos los platos incluyen frijoles, papas y tortillas",
          cols: { en: ["Taco", "Plate"], es: ["Taco", "Plato"] },
          items: [
            { name: "Huevo con Jamón", prices: ["2.99", "11.99"] },
            { name: "Huevo con Chorizo", prices: ["2.99", "11.99"] },
            { name: "Huevo con Tocino", prices: ["2.99", "11.99"] },
            { name: "Huevo a la Mexicana", prices: ["2.99", "11.99"] },
            { name: "Huevo con Nopal", prices: ["2.99", "11.99"] },
            { name: "Huevo con Papa", prices: ["2.99", "11.99"] },
            { name: "Barbacoa", prices: ["2.99", "11.99"] }
          ]
        },
        {
          id: "burritos", en: "Burritos", es: "Burritos",
          items: [
            { name: "Breakfast Burrito", price: "12.99",
              en: "Egg, cheese, beans, potato · Choice of protein: fajita, chicken, BBQ, chorizo, birria",
              es: "Huevo, queso, frijoles, papa · Proteína a elegir: fajita, pollo, BBQ, chorizo, birria" },
            { name: "Burrito a la Mexicana", price: "14.99",
              en: "Egg, cheese, potatoes, grilled onion, grilled peppers, salsa ranchera, served with charro beans with your choice of meat",
              es: "Huevo, queso, papas, cebolla y chiles asados, salsa ranchera, con frijoles charros y la carne de tu elección" }
          ]
        },
        {
          id: "de-la-casa", en: "From the House", es: "De la Casa",
          items: [
            { name: "Steak N Egg", price: "28.99", featured: true,
              en: "From the skillet: ribeye steak on a hot skillet, with two eggs and potato",
              es: "En sartén: ribeye en sartén caliente, con dos huevos y papa" },
            { name: "Tejas Breakfast", price: "12.99",
              en: "Two pancakes, egg, potato, sausage/bacon",
              es: "Dos pancakes, huevo, papa, salchicha o tocino" },
            { name: "Huevos Rancheros", price: "11.99",
              en: "Beans, potato, tortilla · Add protein +3.00",
              es: "Frijoles, papa, tortilla · Agrega proteína +3.00" },
            { name: "Chicken ’N Waffles", price: "12.99" },
            { name: "French Toast", price: "11.99" }
          ]
        }
      ]
    }
  ],

  notes: {
    en: [
      "Fresh reminder: consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions. Please let your server know of any food allergies before ordering.",
      "Large parties: an automatic 16% gratuity is added for parties of 5 or more.",
      "MKT = market price. Ask your server."
    ],
    es: [
      "Aviso: consumir carnes, aves, mariscos o huevos crudos o poco cocidos puede aumentar el riesgo de enfermedades transmitidas por alimentos, sobre todo si tienes ciertas condiciones médicas. Avísale a tu mesero sobre cualquier alergia antes de ordenar.",
      "Grupos grandes: se agrega automáticamente 16% de propina a grupos de 5 o más personas.",
      "MKT = precio de mercado. Pregunta a tu mesero."
    ]
  }
};
