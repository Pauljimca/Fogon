/* Recipes delivered with the app. To change a recipe, edit it and raise its rev by 1.
   To add one, append it with rev: 1 and a new unique id. To remove one, delete it here
   and add its id to SEED_REMOVE. Phones keep their own edits either way. */
/* Paul's first batch of recipes, converted to grams.
   Item fields: n name · g grams (exact estimate) · t text when there are no grams
   tsp grams per teaspoon (spoon guide under 5 g) · pc [grams per piece, one, many]
   egg counted by the egg weight setting · chk needs checking · sb default scale-by
   s = section title.  Steps: {300 g} scales, plain "120 g" does not. */
window.SEED_REMOVE = ['seed-fluffy-pancakes'];
window.SEED_RECIPES = [
  {
    id: 'seed-dark-chocolate-basque-cheesecake', rev: 1, lang: 'es', title: 'Dark chocolate Basque cheesecake', servings: null,
    items: [
      { s: 'Húmedos' },
      { n: 'chocolate oscuro (70% - 78%)', g: 150 },
      { n: 'queso crema, temperatura ambiente', g: 200, pc: [200, 'barra', 'barras'], sb: 1 },
      { n: 'queso mascarpone, temperatura ambiente', g: 350 },
      { n: 'crema ácida', g: 80, tsp: 5 },
      { n: 'azúcar de coco', g: 75, tsp: 4.2 },
      { n: 'huevos, temperatura ambiente', g: 150, egg: 1 },
      { n: 'yema', g: 18, pc: [18, 'yema', 'yemas'] },
      { n: 'extracto de vainilla', g: 10, tsp: 4.2 },
      { n: 'sal de mar', g: 3, tsp: 6 },
      { s: 'Secos' },
      { n: 'cocoa en polvo dutch processed', g: 16, tsp: 2.7 },
      { n: 'maicena o almidón de tapioca', g: 7, tsp: 2.3 },
      { n: 'polvo para hornear', g: 5, tsp: 5 },
      { s: 'Ganache' },
      { n: 'crema para batir', g: 150, tsp: 5 },
      { n: 'chocolate amargo', g: 150 },
      { s: 'Para servir' },
      { n: 'frutos rojos', t: 'al gusto' },
      { n: 'ralladura de naranja', t: 'al gusto' }
    ],
    steps: [
      '## Cheesecake',
      'Precalienta tu horno a 220 °C. Prepara un molde redondo para hornear y ponle doble papel pergamino, dándole al menos 7 cm de altura al molde.',
      'Lleva a derretir tu chocolate a baño María y reserva.',
      'En un tazón grande, combina el queso crema, mascarpone y crema ácida con el azúcar, hasta que esta se disuelva. Puedes usar batidora manual, eléctrica o batidor globo.',
      'Agrega los huevos uno a uno, mezclando entre cada adición. Agrega la yema y mezcla. Agrega la vainilla y sal de mar y mezcla.',
      'Vierte el chocolate derretido (que ya debe de estar a temperatura ambiente para no cocinar los huevos) y mezcla bien para incorporar.',
      'Agrega la cocoa, maicena y polvo para hornear, cernidos para evitar grumos. Mezcla muy bien.',
      'Transfiere la mezcla a tu molde y lleva a hornear por 35 a 40 minutos en la rejilla de en medio. Es normal que cuando esté listo tenga un aspecto como "quemadito" en la superficie, los bordes estén firmes y el centro tiemble.',
      'Saca del horno y deja enfriar por completo. Lleva a refrigerar por un mínimo de dos horas antes de servir.',
      '## Ganache',
      'Para el ganache de chocolate, lleva la crema a hervir ligeramente y viértela sobre un tazón con el chocolate picado. Deja que el calor de la crema derrita el chocolate por un par de minutos y mezcla hasta tener una consistencia brillosa.',
      '## Decorar',
      'Cuando la tarta esté completamente fría, decórala con el ganache, los frutos rojos y la ralladura de naranja, y disfruta.'
    ],
    notes: 'GF | RSF: sin gluten y sin azúcar refinada, según la publicación.\nTodos los gramos vienen de la receta original. 425 °F = 220 °C.',
    check: [
      '¿De qué diámetro es el molde? La receta solo dice "redondo", con 7 cm de altura de papel.',
      '¿Cuántas porciones salen? Ponlo en Porciones.'
    ]
  },
  {
    id: 'seed-english-muffins', rev: 1, lang: 'en', title: 'English muffins', servings: 12, servingsLabel: 'muffins',
    items: [
      { n: 'hot milk', g: 164.8, tsp: 5 },
      { n: 'hot water', g: 160, tsp: 4.9 },
      { n: 'butter, chopped small (don\'t use a chunk like I did)', g: 70, tsp: 4.7 },
      { n: 'instant yeast', g: 7, tsp: 3.1 },
      { n: 'sugar', g: 20, tsp: 4.2 },
      { n: 'flour, bread or AP (min 12% protein)', g: 500, tsp: 2.6, sb: 1 },
      { n: 'salt', g: 6, tsp: 6 },
      { n: 'semolina or cornmeal', t: 'for the tray' }
    ],
    steps: [
      '## Make the dough',
      'Add hot milk and water to a bowl (I heat these together in a saucepan), add the chunks of butter to melt.',
      'Once the mixture is lukewarm (about 38-40 °C) add the yeast and sugar and whisk.',
      'Add the flour and salt and mix it till all the flour is combined. Cover for 10 min to soften the dough.',
      'Take a spatula and fold the dough over itself, turning the bowl in between (10-20 times). Cover airtight and place in your warmest place for 1 hour.',
      '## Shape',
      'With floured hands pull away the dough from the edges, place on a lightly floured surface and use your hands to shape into a rectangle. Cut into 12 equalish size pieces.',
      'Flatten each piece, fold it inwards, pinch sealed and roll into a ball. Flatten ball on both sides and then flatten again in a tray of semolina.',
      'Repeat with all pieces and cover for 30-40 min.',
      '## Cook',
      'Preheat your frying pan on a medium heat for at least 5 min, and the lid for the last few minutes so it\'s also warm.',
      'Turn it down to low medium before you put the muffins in (I kept mine on setting 3 the whole way through cooking). Place the muffins in and close the lid.',
      'Check after 6 min but they should have about 8 min on each side. Test them by pressing in the sides: if it doesn\'t bounce back it\'s not cooked inside. You can keep flipping them every 3 min if they need longer.'
    ],
    notes: 'The post calls them "our Christmas morning breakfast".\nConverted: milk 160 ml ≈ 165 g, water 160 ml = 160 g, salt 1 tsp ≈ 6 g (an estimate: weigh it the first time). The other grams are from the recipe. Small typos and punctuation in the post were tidied.',
    check: [
      'The two screenshots meet between "Cover for 10 min to soften the dough" and "Take a spatula and fold the dough". Is any line missing there?'
    ]
  },
  {
    id: 'seed-homemade-cream-cheese', rev: 1, lang: 'en', title: 'Homemade cream cheese', servings: null,
    items: [
      { n: 'whole milk', g: 2060, tsp: 5, sb: 1 },
      { n: 'butter', g: 113.5, tsp: 4.7 },
      { n: 'white vinegar', g: 15, tsp: 5 },
      { n: 'lemon juice', g: 45, pc: [45, 'lemon', 'lemons'] },
      { n: 'salt', g: 6, tsp: 6 },
      { n: 'sugar', g: 4.2, tsp: 4.2 },
      { n: 'cornstarch', g: 8, tsp: 2.7 }
    ],
    steps: [
      'Save one small glass of the milk, cold ({182 g}). Bring the rest to a rolling boil.',
      'Drop in the butter and turn the heat off. Hot milk spits, so the heat goes off before the blender goes in.',
      'Blend until no butter floats on top.',
      'Add the vinegar and the lemon and stir gently until it splits into white lumps and yellow water. Give it up to 5 minutes. If the water still looks milky, one more spoon of vinegar.',
      'Strain it for 10 minutes. Don\'t squeeze, you want it soft.',
      'Rinse the pot. Lumps back in with the salt and the sugar, and blend until smooth.',
      'Stir the cornstarch into the cold glass of milk, pour it in, and stir on low heat until it falls off the spoon in one heavy ribbon.',
      'Blend once more, let it stop steaming, and pour it into a clean tub with a lid. 2 hours in the fridge.'
    ],
    notes: 'Makes a good pound (≈ 454 g), the same as two bricks from the store. Keeps about 5 days in the fridge. It\'s cooked, not cultured, so it comes out softer and milder than store-bought.\nConverted from liters, cups and spoons, so the grams are estimates: weigh them the first time. Milk: 2 liters ≈ 2,060 g, including the cold glass saved in step 1 (¾ cup ≈ 182 g). Butter: 1 stick ≈ 114 g. Juice of 1 lemon ≈ 45 g.',
    check: [
      'The screenshot didn\'t show the title. I called it "Homemade cream cheese" from the description. OK?',
      'The post says "1/2 gallon (2 liters)", but half a gallon is 1.9 liters (≈ 1,950 g). I used 2 liters. OK?'
    ]
  },
  {
    id: 'seed-mezcla-cafe-chocolate', rev: 1, lang: 'es', title: 'Mezcla casera de café y chocolate', servings: null,
    items: [
      { n: 'leche en polvo', g: 200, tsp: 2, sb: 1 },
      { n: 'chocolate en polvo', g: 100, tsp: 2.1 },
      { n: 'café soluble', g: 50, tsp: 1 },
      { n: 'azúcar o endulzante para cocinar', g: 50, tsp: 4.2 },
      { n: 'canela en polvo', g: 2.6, tsp: 2.6 },
      { n: 'bicarbonato de sodio', g: 4.8, tsp: 4.8 }
    ],
    steps: [
      '## Preparación',
      'Coloca todos los ingredientes en una procesadora o licuadora completamente seca.',
      'Procesa durante 30 a 60 segundos, hasta obtener un polvo fino y uniforme.',
      'Guarda la mezcla en un frasco de vidrio con tapa hermética, en un lugar fresco y seco.',
      '## ¿Cómo prepararlo?',
      'Agrega 2 cucharadas colmadas de la mezcla a 206 g de leche bien caliente.',
      'Mezcla rápidamente para conseguir una bebida cremosa y espumosa.'
    ],
    notes: 'La leche en polvo, el chocolate y el café venían en gramos. Lo demás se convirtió de cucharadas y cucharaditas, así que es un estimado: pésalo la primera vez. Azúcar: 4 cucharadas ≈ 50 g. Bicarbonato: 1 cucharadita rasa ≈ 5 g. Leche para servir: 200 ml ≈ 206 g por taza.',
    check: [
      '¿El chocolate en polvo es cacao puro o chocolate azucarado? Cambia bastante el dulzor.',
      'Si usas endulzante en vez de azúcar, los 50 g no aplican: el peso y el dulzor dependen de la marca. ¿Cuál usarías?'
    ]
  },
  {
    id: 'seed-persian-cola', rev: 1, lang: 'en', title: 'Persian cola', servings: null,
    items: [
      { n: 'ice', t: 'as needed' },
      { n: 'honey', g: 7, tsp: 7 },
      { n: 'vanilla', g: 1.05, tsp: 4.2 },
      { n: 'balsamic vinegar', g: 5.3, tsp: 5.3 },
      { n: 'cinnamon', t: '1 pinch (under 1 g)' },
      { n: 'lemon juice', g: 5, tsp: 5 },
      { n: 'orange peel', t: '1 strip' },
      { n: 'sparkling water', g: 237, tsp: 4.9, sb: 1 }
    ],
    steps: [],
    notes: 'Made in 30 seconds, according to the post.\nConverted from cups and spoons, so the grams are estimates: weigh them the first time. Honey, balsamic vinegar and lemon juice are 1 tsp each, vanilla ¼ tsp, sparkling water 1 cup ≈ 237 g.',
    check: [
      'The image only showed the ingredients. Add the steps, or send the rest of the post.',
      'It looks like 1 glass. Set Servings to 1?'
    ]
  },
  {
    id: 'seed-french-lemon-cake', rev: 1, lang: 'en', title: 'French lemon cake', servings: null,
    items: [
      { n: 'whole lemons', g: 200, pc: [100, 'lemon', 'lemons'] },
      { n: 'egg', g: 200, egg: 1 },
      { n: 'almond flour', g: 192, tsp: 2, sb: 1 },
      { n: 'honey', g: 255, tsp: 7 },
      { n: 'vanilla', g: 4.2, tsp: 4.2 },
      { n: 'baking powder', g: 4.6, tsp: 4.6 },
      { n: 'warm honey, to brush', t: 'a little' }
    ],
    steps: [
      'Boil the whole lemons for 1 hour, skin and all.',
      'Cut them open and pull out the seeds.',
      'Blend into a thick yellow paste, then mix in the eggs, almond flour, honey, vanilla and baking powder.',
      'Pour into a lined loaf pan and bake at 175 °C for 55 minutes.',
      'Brush warm honey on top.'
    ],
    notes: 'Soft, moist lemon cake with no wheat, no butter and no white sugar.\nConverted from cups and spoons (estimates): almond flour 2 cups ≈ 192 g, honey ¾ cup ≈ 255 g, vanilla 1 tsp ≈ 4 g, baking powder 1 tsp ≈ 5 g. Lemons ≈ 100 g each: go by the count.',
    check: [
      'How many slices does the loaf give? Set it as Servings.'
    ]
  },
  {
    id: 'seed-bakes', rev: 1, lang: 'es', title: 'Bakes', servings: null,
    items: [
      { n: 'harina', g: 500, tsp: 2.6, sb: 1 },
      { n: 'polvo de hornear', g: 9, tsp: 4.6 },
      { n: 'azúcar', g: 15, tsp: 4.2 },
      { n: 'sal', g: 5, tsp: 6 },
      { n: 'mantequilla', g: 25, tsp: 4.7 },
      { n: 'leche en polvo', g: 40, tsp: 2 },
      { n: 'agua', t: 'la necesaria para mezclar la masa' }
    ],
    steps: [],
    notes: 'Mantequilla: la receta dice "20 o 30 g"; puse 25 g. Ajústala a tu gusto.',
    check: [
      'Agregar los pasos (amasado, formado y cocción: ¿fritos o al horno?).',
      '¿Cuántos bakes salen? Ponlo en Porciones.'
    ]
  },
  {
    id: 'seed-fish-balls', rev: 1, lang: 'es', title: 'Fish balls', servings: null,
    items: [
      { n: 'pescado', g: 907.2, sb: 1 },
      { s: 'Licuado' },
      { n: 'pimentón', t: '¿cantidad?' },
      { n: 'cebolla', t: '¿cantidad?' },
      { n: 'ajo', t: '¿cantidad?' },
      { n: 'cúrcuma', t: '¿cantidad?' },
      { s: 'Para la mezcla' },
      { n: 'leche en polvo', t: '¿cantidad?' },
      { n: 'harina de avena o miga de pan', t: '¿cantidad?' },
      { n: 'sazonador, o sal y pimienta', t: 'al gusto' }
    ],
    steps: [
      'Haz un licuado con el pimentón, la cebolla, el ajo y la cúrcuma.',
      'Agrega la leche en polvo.',
      'Agrega la harina de avena o la miga de pan.',
      'Agrega el sazonador, o sal y pimienta.'
    ],
    notes: 'Pescado: 2 libras ≈ 907 g.',
    check: [
      'Aparte del pescado, ningún ingrediente tiene cantidad. ¿Los pones al gusto, o quieres pesarlos la próxima vez que las hagas?',
      'Faltan pasos: ¿el pescado va crudo o cocido, cómo se mezcla con el licuado, cómo se forman las bolitas y cómo se cocinan (fritas, al horno)?',
      '¿Cuántas fish balls salen? Ponlo en Porciones.'
    ]
  },
  {
    id: 'seed-bammy', rev: 1, lang: 'es', title: 'Bammy', servings: null,
    items: [
      { n: 'yuca pelada y desvenada', g: 500, sb: 1 },
      { n: 'sal', t: 'un poco' },
      { n: 'aceite de coco', t: 'para el sartén' }
    ],
    steps: [
      'Ralla la yuca en el rallador.',
      'Escúrrela en una tela.',
      'Una vez escurrida, suelta la masa y vuélvela harina.',
      'En un bowl, agrega la harina y un poco de sal.',
      'Hornea en un sartén caliente con aceite de coco, dorando por ambos lados.'
    ],
    notes: '',
    check: [
      '¿Cuántos bammies salen y de qué tamaño? Ponlo en Porciones.'
    ]
  },
  {
    id: 'seed-birria-tacos', rev: 1, lang: 'en', title: 'Birria tacos', servings: null,
    items: [
      { s: 'Birria' },
      { n: 'beef chuck', g: 907.2, sb: 1 },
      { n: 'bone-in beef shank', g: 680.4 },
      { n: 'guajillo chiles (dried)', g: 36, pc: [6, 'chile', 'chiles'] },
      { n: 'ancho chiles (dried)', g: 60, pc: [12, 'chile', 'chiles'] },
      { n: 'árbol chiles (dried)', g: 2.5, pc: [0.5, 'chile', 'chiles'] },
      { n: 'small bay leaves', g: 0.6, pc: [0.2, 'bay leaf', 'bay leaves'] },
      { n: 'black peppercorns', g: 8.7, tsp: 2.9 },
      { n: 'cloves (spice)', g: 0.36, pc: [0.09, 'clove', 'cloves'] },
      { n: 'coriander seeds', g: 5.4, tsp: 1.8 },
      { n: 'cinnamon stick', g: 2.6, pc: [2.6, 'stick', 'sticks'] },
      { n: 'garlic', g: 60, pc: [5, 'clove', 'cloves'] },
      { n: 'large tomatoes', g: 900, pc: [180, 'tomato', 'tomatoes'] },
      { n: 'white onion, halved', g: 150, pc: [150, 'onion', 'onions'] },
      { n: 'apple cider vinegar', g: 5, tsp: 5 },
      { n: 'ground cumin', g: 4, tsp: 2 },
      { n: 'dried oregano', g: 3, tsp: 1 },
      { n: 'salt', t: 'to taste' },
      { n: 'ground black pepper', t: 'to taste' },
      { n: 'water', g: 1422, tsp: 4.9 },
      { n: 'more water, as needed', t: '475–710 g (2–3 cups)' },
      { n: 'oil, for searing and greasing', t: 'a little' },
      { s: 'To assemble' },
      { n: 'corn tortillas', t: 'as needed' },
      { n: 'Oaxaca cheese', t: 'as needed' },
      { n: 'chopped white onion & cilantro', t: 'as needed' },
      { n: 'lime wedges', t: 'as needed' }
    ],
    steps: [
      '## Prep',
      'Remove the chile stems and discard the seeds.',
      'Dry-roast the bay leaves, peppercorns, cloves, coriander and cinnamon until fragrant. Set aside.',
      '## Sauce',
      'Add the water ({1422 g}) to a pot with the chiles, toasted spices, garlic, tomatoes and halved onion. Boil for 15 minutes, until softened.',
      'Blend the solids with about 3 cups of the cooking water until smooth.',
      '## Meat',
      'Season the beef generously with salt and pepper.',
      'Sear in a little oil over high heat until browned on both sides, working in batches.',
      'Return all the beef to the pressure cooker and add the sauce.',
      'Rinse the blender with 475–710 g of water and add as needed.',
      'Stir in the vinegar, cumin, oregano and salt. Keep below your cooker\'s maximum fill line.',
      'For a stovetop pressure cooker: cook over high heat for about 10 minutes, then reduce the heat to low for 40 minutes, maintaining pressure.',
      'Turn off the heat and let the pressure release naturally before opening.',
      '## Shred',
      'Remove the beef from the broth, discard the bones and shred.',
      'Mix in enough broth to keep it juicy (about 2 cups). Adjust the seasoning.',
      '## Assemble',
      'Dip each tortilla in the fat on top of the consommé and place it in a lightly greased pan.',
      'Add cheese, about 3 tbsp of beef, onion and cilantro.',
      'Fold in half and cook on both sides until crisp and the cheese melts.',
      'Serve with consommé for dipping and lime wedges.'
    ],
    notes: 'From the series "episode 1 – mexico" (Instagram).\nConverted from pounds, cups, spoons and pieces: beef 2 lb ≈ 907 g + 1.5 lb ≈ 680 g; water 6 cups ≈ 1,422 g. Chiles, tomatoes, garlic and spices are estimates per piece or spoon: go by the count (6 guajillo, 5 ancho, 5 árbol, 3 bay leaves, 4 cloves, 1 cinnamon stick, 12 garlic cloves, 5 large tomatoes).\nThe "consommé" is the broth left in the pot.',
    check: [
      'How many tacos does it make? Set it as Servings.'
    ]
  },
  {
    id: 'seed-fudgy-brownie-cookies', rev: 1, lang: 'en', title: 'Fudgy brownie cookies (crackly top)', servings: null,
    items: [
      { s: 'Chocolate base' },
      { n: 'dark chocolate', g: 200, sb: 1 },
      { n: 'unsalted butter', g: 60, tsp: 4.7 },
      { s: 'Sugar phase' },
      { n: 'caster sugar', g: 90, tsp: 4.2 },
      { n: 'brown sugar', g: 45, tsp: 4.4 },
      { s: 'Wet ingredients' },
      { n: 'condensed milk', g: 120, tsp: 6 },
      { n: 'milk', g: 35, tsp: 5 },
      { n: 'vanilla extract', g: 4.2, tsp: 4.2 },
      { s: 'Dry ingredients' },
      { n: 'flour', g: 55, tsp: 2.6 },
      { n: 'cocoa powder', g: 18, tsp: 1.8 },
      { n: 'cornstarch', g: 12, tsp: 2.7 },
      { n: 'baking powder', g: 1.15, tsp: 4.6 },
      { n: 'baking soda', t: '1 tiny pinch (under 1 g)' },
      { n: 'salt', g: 1.5, tsp: 6 },
      { s: 'Add-ins' },
      { n: 'chocolate chips', g: 100 }
    ],
    steps: [
      '## Melt chocolate & butter',
      'In a bowl, melt the dark chocolate and butter until smooth and glossy.',
      '## Aerate the sugars',
      'Add the caster sugar and brown sugar.',
      'Whisk well for 2–3 minutes until the mixture looks slightly lighter and glossy and the sugars begin dissolving slightly.',
      '## Add wet ingredients',
      'Add the condensed milk, milk and vanilla.',
      'Whisk until smooth and combined.',
      '## Add dry ingredients',
      'Sift in the flour, cocoa powder, cornstarch, baking powder, baking soda and salt.',
      'Fold gently until just combined. Do not overmix.',
      '## Add chocolate chips',
      'Fold in the chocolate chips. The batter will look thick, glossy and brownie-like.',
      '## Scoop & bake',
      'Preheat the oven to 175 °C.',
      'Scoop onto a lined tray with enough spacing between each cookie. Top with extra chocolate chips if desired.',
      'Bake for 12–15 minutes. The cookies will spread while baking.',
      'As soon as they come out of the oven, use a large round cutter, bowl or circular ring to swirl around the cookies and shape them into perfect circles while still hot.'
    ],
    notes: 'Source: #chefyuvrajdewan (Instagram).\nResult: shiny crackly tops, fudgy centers, crisp edges, rich brownie texture and gooey chocolate pockets.\nThe post gives grams for almost everything; spoon amounts converted (estimates): vanilla 1 tsp ≈ 4 g, baking powder ¼ tsp ≈ 1 g, salt ¼ tsp ≈ 2 g.',
    check: [
      'How many cookies does it make? Set it as Servings.'
    ]
  },
  {
    id: 'seed-pastel-matilda', rev: 2, lang: 'en', title: 'Matilda cake', servings: null,
    items: [
      { s: 'Chocolate cake' },
      { n: 'whole milk', g: 330, tsp: 5 },
      { n: 'white vinegar', g: 22.5, tsp: 5 },
      { n: 'wheat flour', g: 375, tsp: 2.6, sb: 1 },
      { n: 'sugar', g: 262.5, tsp: 4.2 },
      { n: 'unsweetened cocoa powder', g: 83, tsp: 1.8 },
      { n: 'baking soda', g: 14, tsp: 4.8 },
      { n: 'baking powder', g: 6.9, tsp: 4.6 },
      { n: 'salt', g: 6, tsp: 6 },
      { n: 'egg', g: 150, egg: 1 },
      { n: 'vegetable oil', g: 320, tsp: 4.5 },
      { n: 'instant coffee', g: 1.5, tsp: 1 },
      { n: 'boiling water', g: 360, tsp: 4.9 },
      { s: 'Fudge frosting' },
      { n: 'chocolate chips', g: 100 },
      { n: 'sugar', g: 300, tsp: 4.2 },
      { n: 'cornstarch (maicena)', g: 170, tsp: 2.7, chk: 1 },
      { n: 'unsweetened cocoa powder', g: 65, tsp: 1.8 },
      { n: 'instant coffee', g: 0.75, tsp: 1 },
      { n: 'salt', g: 3, tsp: 6 },
      { n: 'cold water', g: 675, tsp: 4.9 },
      { n: 'unsalted butter, cold', g: 75, tsp: 4.7 }
    ],
    steps: [
      '## Chocolate cake',
      'Preheat the oven to 160 °C.',
      'Mix the milk with the vinegar and let it rest for a few minutes.',
      'In a bowl, combine the flour, sugar, cocoa, baking soda, baking powder and salt.',
      'Add the eggs, the oil and the milk mixture. Stir until combined.',
      'Dissolve the instant coffee in the boiling water and add it to the batter little by little.',
      'Pour the batter into a prepared mold and bake at 160 °C for about 70 minutes.',
      'Check doneness with a toothpick and let it cool.',
      '## Fudge frosting',
      'In a pot, mix the sugar, cornstarch, cocoa, instant coffee and salt.',
      'Add the cold water little by little while whisking to avoid lumps.',
      'Cook over medium heat, stirring constantly, until it thickens.',
      'Remove from the heat, add the chocolate chips and mix until they melt.',
      'Add the cold butter and stir until the frosting is smooth.',
      'Let the frosting cool down a little and use it to fil…'
    ],
    notes: 'Source: dulceadiccion.7 (Instagram). Translated from Spanish.\nSpoon amounts converted to grams (estimates): vinegar 1½ tbsp ≈ 23 g, baking powder 1½ tsp ≈ 7 g, salt 1 tsp ≈ 6 g and ½ tsp ≈ 3 g, instant coffee 1½ tsp ≈ 2 g and ¾ tsp (under 1 g). 360 ml water = 360 g.',
    check: [
      'The last step is cut off ("use it to fil…", in Spanish "utilízala para rel…"). Fill and cover the cake?',
      '170 g of cornstarch looks like a lot for 675 g of water: it would set very thick. Is it right, or less (e.g. 70 g)? Check before making it.',
      'What mold size, and how many servings?'
    ]
  },
  {
    id: 'seed-sweet-potato-rolls', rev: 1, lang: 'en', title: 'Homemade sweet potato rolls', servings: 8, servingsLabel: 'rolls',
    items: [
      { n: 'sweet potato (large)', g: 300, pc: [300, 'sweet potato', 'sweet potatoes'], sb: 1 },
      { n: 'egg', g: 100, egg: 1 },
      { n: 'powdered milk (plus a little extra if needed)', g: 50, tsp: 2 },
      { n: 'baking powder', g: 4.6, tsp: 4.6 },
      { n: 'salt', t: '1 pinch (under 1 g)' },
      { n: 'cinnamon', t: '1 pinch (under 1 g)' },
      { n: 'oil, for greasing your hands', t: 'a little' },
      { n: 'egg yolk, for brushing', g: 18, pc: [18, 'yolk', 'yolks'] },
      { n: 'sesame seeds', t: 'to taste' }
    ],
    steps: [
      'Cook the sweet potato whole, with the skin on, in boiling water until fork-tender (about 30 minutes).',
      'Peel while still warm and mash thoroughly until smooth and free of lumps.',
      'Add the eggs and mix well.',
      'Add the powdered milk, baking powder, salt and cinnamon. Mix until the dough starts pulling away from the bowl.',
      'If it\'s too soft, add a little more powdered milk, about 6 g at a time.',
      'Lightly grease your hands with oil, shape the dough into small rolls, and place them on a parchment-lined baking tray.',
      'Brush with egg yolk and sprinkle sesame seeds on top.',
      'Bake at 180 °C for 25–30 minutes, or until golden brown. Avoid opening the oven before they\'re ready.'
    ],
    notes: 'Source: recipes_emily (Instagram). The post is labeled "AI content", so the recipe may not have been tested. Check the dough as you go.\nThe post gives the grams for the sweet potato (300 g) and powdered milk (50 g). "One tablespoon at a time" of powdered milk ≈ 6 g.',
    check: [
      'The video shows yogurt going into the bowl, but yogurt isn\'t in the ingredient list. Does it need yogurt, and how much?'
    ]
  },
  {
    id: 'seed-crispy-fried-olives', rev: 1, lang: 'en', title: 'Crispy fried olives with paprika sauce', servings: null,
    items: [
      { s: 'Olives' },
      { n: 'large green olives', g: 250, sb: 1 },
      { n: 'flour', g: 16, tsp: 2.6 },
      { n: 'egg', g: 50, egg: 1 },
      { n: 'breadcrumbs', g: 13.5, tsp: 2.25 },
      { s: 'Sauce' },
      { n: 'mayonnaise', g: 200 },
      { n: 'shallot, chopped', g: 40, pc: [40, 'shallot', 'shallots'] },
      { n: 'pickles, chopped', g: 60, pc: [30, 'pickle', 'pickles'] },
      { n: 'semi-whipped cream', g: 50, tsp: 4.9, chk: 1 },
      { n: 'paprika', g: 2.3, tsp: 2.3 }
    ],
    steps: [],
    notes: 'Source: #khalidelmahi.\nConverted from spoons and pieces, so these are estimates: flour 2 tbsp ≈ 16 g, breadcrumbs 2 tbsp ≈ 14 g, paprika 1 tsp ≈ 2 g, 1 shallot ≈ 40 g, 2 pickles ≈ 60 g (pickles vary a lot in size; go by the count).',
    check: [
      'Cream: the recipe says 50 ml of semi-whipped cream. I put 50 g, which is right if you measure the liquid cream before whipping. Measured after whipping, it would be less cream (about 30 g). Which do you mean?',
      'Add the steps (coating, frying, mixing the sauce).',
      'How many servings? Set it as Servings.'
    ]
  },
  {
    id: 'seed-chocolate-chip-cookies', rev: 1, lang: 'en', title: 'Chocolate chip cookies', servings: null,
    items: [
      { n: 'unsalted butter', g: 125, tsp: 4.7 },
      { n: 'light brown sugar', g: 100, tsp: 4.4 },
      { n: 'white granulated sugar', g: 75, tsp: 4.2 },
      { n: 'egg (medium)', g: 45, egg: 1 },
      { n: 'vanilla (optional)', g: 4.2, tsp: 4.2 },
      { n: 'plain flour', g: 300, tsp: 2.6, sb: 1 },
      { n: 'baking powder', g: 6.9, tsp: 4.6 },
      { n: 'baking soda (bicarbonate of soda)', g: 2.4, tsp: 4.8 },
      { n: 'sea salt', g: 3, tsp: 6 },
      { n: 'dark chocolate chips', g: 150 },
      { n: 'milk chocolate chips', g: 150 }
    ],
    steps: [],
    notes: 'Spoon amounts converted to grams (estimates): vanilla 1 tsp, baking powder 1½ tsp, baking soda ½ tsp, sea salt ½ tsp (fine sea salt; flaky salt weighs less).\nA medium egg is about 45 g without the shell.\nThe original lists 300 g chocolate chips: 150 g dark and 150 g milk.',
    check: [
      'Add the steps (mixing, oven temperature and time).',
      'How many cookies does it make? Set it as Servings.'
    ]
  },
  {
    id: 'seed-double-chocolate-cookies', rev: 1, lang: 'en', title: 'Double chocolate cookies', servings: null,
    items: [
      { n: 'butter', g: 90, tsp: 4.7 },
      { n: 'light brown sugar', g: 90, tsp: 4.4 },
      { n: 'white sugar', g: 50, tsp: 4.2 },
      { n: 'egg', g: 50, egg: 1 },
      { n: 'vanilla', t: 'amount?', chk: 1 },
      { n: 'flour (0000)', g: 165, tsp: 2.6, sb: 1 },
      { n: 'unsweetened cocoa', g: 20, tsp: 1.8 },
      { n: 'salt', t: 'amount?', chk: 1 },
      { n: 'baking soda', g: 5, tsp: 4.8 },
      { n: 'chopped chocolate or chocolate chips', g: 120 }
    ],
    steps: [],
    notes: 'Translated from Spanish (Argentine terms): "manteca" = butter, "azúcar rubia" = light brown sugar, "cacao amargo" = unsweetened cocoa.\nFlour 0000 is a fine Argentine flour; all-purpose flour works.',
    check: [
      'How much vanilla?',
      'How much salt? (a pinch?)',
      'Add the steps (mixing, oven temperature and time).',
      'How many cookies does it make? Set it as Servings.'
    ]
  },
  {
    id: 'seed-pickled-red-onions', rev: 1, lang: 'en', title: 'Pickled red onions', servings: null,
    items: [
      { n: 'red onion', g: 200, sb: 1 },
      { n: 'water', g: 150, tsp: 4.9 },
      { n: 'white wine vinegar', g: 100, tsp: 5 },
      { n: 'sugar', g: 20, tsp: 4.2 },
      { n: 'salt', g: 5, tsp: 6 },
      { n: 'mustard seeds', g: 2, tsp: 3.3 },
      { n: 'black peppercorns', g: 2, tsp: 2.9 },
      { n: 'bay leaf', g: 0.2, pc: [0.2, 'bay leaf', 'bay leaves'] }
    ],
    steps: [
      'Thinly slice the red onion.',
      'In a saucepan, bring the water, vinegar, sugar, salt and spices to a boil.',
      'Pour the hot pickling liquid over the onions and let cool.',
      'Refrigerate for at least 2 hours (better overnight).'
    ],
    notes: 'Makes about 300 g (as the card says).\nBest with: tacos, sandwiches, grilled meats, salads, bowls and fattier fish.',
    check: []
  },
  {
    id: 'seed-pickled-cucumbers', rev: 1, lang: 'en', title: 'Pickled cucumbers with dill & garlic', servings: null,
    items: [
      { n: 'baby cucumbers', g: 400, sb: 1 },
      { n: 'water', g: 250, tsp: 4.9 },
      { n: 'white wine vinegar', g: 150, tsp: 5 },
      { n: 'sugar', g: 20, tsp: 4.2 },
      { n: 'salt', g: 10, tsp: 6 },
      { n: 'garlic', g: 15, pc: [5, 'clove', 'cloves'] },
      { n: 'dill (stems + fronds)', g: 10 },
      { n: 'coriander seeds', g: 2, tsp: 1.8 },
      { n: 'black peppercorns', g: 2, tsp: 2.9 }
    ],
    steps: [
      'Slice the cucumbers into even rounds (3–5 mm).',
      'Bring the water, vinegar, sugar, salt and spices to a boil.',
      'Add the garlic and half of the dill.',
      'Pour the hot liquid over the cucumbers, add the rest of the dill and cool.',
      'Refrigerate for at least 4 hours (best overnight).'
    ],
    notes: 'Makes about 500 g (as the card says). Garlic: 3 cloves ≈ 15 g.\nBest with: burgers, grilled fish, fried chicken, roasted vegetables and sandwiches.',
    check: []
  },
  {
    id: 'seed-pickled-cauliflower', rev: 1, lang: 'en', title: 'Pickled cauliflower with turmeric & coriander', servings: null,
    items: [
      { n: 'cauliflower (florets)', g: 400, sb: 1 },
      { n: 'water', g: 300, tsp: 4.9 },
      { n: 'white wine vinegar', g: 150, tsp: 5 },
      { n: 'sugar', g: 20, tsp: 4.2 },
      { n: 'salt', g: 10, tsp: 6 },
      { n: 'turmeric (powder)', g: 3, tsp: 3 },
      { n: 'coriander seeds', g: 4, tsp: 1.8 },
      { n: 'mustard seeds', g: 3, tsp: 3.3 },
      { n: 'bay leaf', g: 0.2, pc: [0.2, 'bay leaf', 'bay leaves'] },
      { n: 'chili (optional)', g: 5 }
    ],
    steps: [
      'Cut the cauliflower into small florets (3–4 cm).',
      'Bring the water, vinegar, sugar, salt and spices to a boil.',
      'Add the cauliflower and simmer for 2–3 minutes (keep it slightly crisp).',
      'Transfer to a jar and pour over the hot liquid.',
      'Cool and refrigerate for at least 6 hours (best overnight).'
    ],
    notes: 'Makes about 500 g (as the card says).\nBest with: grilled meats, curries, cold plates, sandwiches and mezze boards.',
    check: []
  },
  {
    id: 'seed-pickled-beetroot', rev: 1, lang: 'en', title: 'Pickled beetroot with ginger & orange', servings: null,
    items: [
      { n: 'beetroot (cooked)', g: 400, sb: 1 },
      { n: 'water', g: 250, tsp: 4.9 },
      { n: 'red wine vinegar', g: 150, tsp: 5 },
      { n: 'sugar', g: 30, tsp: 4.2 },
      { n: 'salt', g: 8, tsp: 6 },
      { n: 'fresh ginger', g: 20 },
      { n: 'orange zest', g: 6, tsp: 2, pc: [6, 'orange', 'oranges'] },
      { n: 'mustard seeds', g: 3, tsp: 3.3 },
      { n: 'black peppercorns', g: 3, tsp: 2.9 },
      { n: 'bay leaf', g: 0.2, pc: [0.2, 'bay leaf', 'bay leaves'] }
    ],
    steps: [
      'Cook the beetroot until tender, cool, peel and slice (3–5 mm) or cut into wedges.',
      'Bring the water, vinegar, sugar and salt to a boil.',
      'Add the ginger, orange zest and spices, and simmer for 1 minute.',
      'Pour the hot liquid over the beetroot.',
      'Cool and refrigerate for at least 6 hours (best overnight).'
    ],
    notes: 'Makes about 500 g (as the card says). Orange zest: the card says "from 1 orange", about 6 g (estimate).\nBest with: goat cheese, grilled meats, roasted vegetables, salads and open sandwiches.',
    check: []
  },
  {
    id: 'seed-pickled-red-cabbage', rev: 1, lang: 'en', title: 'Pickled red cabbage with apple & cinnamon', servings: null,
    items: [
      { n: 'red cabbage', g: 400, sb: 1 },
      { n: 'water', g: 250, tsp: 4.9 },
      { n: 'apple cider vinegar', g: 150, tsp: 5 },
      { n: 'sugar', g: 30, tsp: 4.2 },
      { n: 'salt', g: 8, tsp: 6 },
      { n: 'apple (firm)', g: 100 },
      { n: 'cinnamon stick', g: 2.6, pc: [2.6, 'stick', 'sticks'] },
      { n: 'cloves (spice)', g: 0.27, pc: [0.09, 'clove', 'cloves'] },
      { n: 'black peppercorns', g: 4, tsp: 2.9 },
      { n: 'mustard seeds', g: 4, tsp: 3.3 },
      { n: 'bay leaf', g: 0.2, pc: [0.2, 'bay leaf', 'bay leaves'] }
    ],
    steps: [
      'Thinly slice the red cabbage.',
      'Bring the water, vinegar, sugar, salt and spices to a boil.',
      'Add the sliced apple and simmer for 1 minute.',
      'Pour the hot liquid over the cabbage and mix.',
      'Cool and refrigerate for at least 6 hours (best overnight).'
    ],
    notes: 'Makes about 500 g (as the card says). Cinnamon stick ≈ 3 g and 3 cloves ≈ under 1 g are estimates; count them rather than weigh.\nBest with: roasted meats, burgers, grain bowls, cheese boards and sandwiches.',
    check: []
  },
  {
    id: 'seed-becky-cinnamon-rolls', rev: 1, lang: 'en', title: "Becky's cinnamon rolls", servings: null,
    items: [
      { s: 'Dough' },
      { n: 'warm milk', g: 250, tsp: 5 },
      { n: 'melted butter', g: 90, tsp: 4.7 },
      { n: 'all-purpose flour', g: 600, tsp: 2.6, sb: 1 },
      { n: 'salt', g: 4, tsp: 6 },
      { n: 'white sugar', g: 125, tsp: 4.2 },
      { n: 'yeast', g: 10, tsp: 3.1 },
      { n: 'vanilla extract', g: 10, tsp: 4.2 },
      { s: 'Filling' },
      { n: 'brown sugar', g: 213, tsp: 4.4 },
      { n: 'cinnamon', g: 10.4, tsp: 2.6 },
      { n: 'nutmeg', g: 2.2, tsp: 2.2 },
      { n: 'melted butter', g: 75.7, tsp: 4.7, chk: 1 },
      { s: 'Frosting' },
      { n: 'cream cheese (Philadelphia)', t: 'amount?', chk: 1 },
      { n: 'butter, soft (room temperature)', g: 56.8, tsp: 4.7, chk: 1 },
      { n: 'icing sugar', g: 60, tsp: 2.5 },
      { n: 'vanilla extract', g: 2.1, tsp: 4.2 },
      { n: 'salt', t: 'amount?', chk: 1 }
    ],
    steps: [],
    notes: "Becky's handwritten recipe.\nDough: Becky's own grams are used. The cup amounts on her note were only a guide and don't match exactly (e.g. ½ cup sugar ≈ 100 g, she wrote 125 g).\nFilling and frosting were converted from cups and spoons, so the grams are estimates. Weigh them the first time.",
    check: [
      'Add the steps (mixing, rising, rolling, baking temperature and time).',
      'No eggs in the dough. Is that right?',
      'Filling and frosting butter say only "1/3" and "1/4": I assumed cups (≈ 76 g and ≈ 57 g).',
      'How much cream cheese for the frosting?',
      'Frosting: is the ½ teaspoon for the vanilla only, or for the salt too?',
      'How many rolls does it make? Set it as Servings.'
    ]
  },
  {
    id: 'seed-fluffy-pancakes-2', rev: 1, lang: 'en', title: 'Fluffy pancakes', servings: null,
    items: [
      { n: 'all-purpose flour', g: 187.5, tsp: 2.6, sb: 1 },
      { n: 'baking powder, aluminum-free', g: 11.5, tsp: 4.6 },
      { n: 'salt', g: 3, tsp: 6 },
      { n: 'sugar', g: 25, tsp: 4.2 },
      { n: 'milk, any', g: 302.5, tsp: 5 },
      { n: 'egg', g: 50, egg: 1 },
      { n: 'butter, melted', g: 42, tsp: 4.7 },
      { n: 'vanilla extract', g: 8.4, tsp: 4.2 }
    ],
    steps: [
      '## Make the batter',
      'In a large bowl, combine the flour, baking powder, salt and sugar.',
      'Make a well (like a volcano) in the middle and pour in the milk, egg, melted butter and vanilla extract.',
      'Break up the egg first with a fork, then mix it with the liquid ingredients, and then combine it with the flour, working from the outside of the bowl in, until just combined and mostly smooth. Stop mixing when you no longer see flour, to avoid chewy pancakes.',
      '## Cook the pancakes',
      'Heat a non-stick griddle or large pan over medium heat. Once hot, grease, spray or melt butter on the hot surface. On an electric griddle, heat it to 150–175 °C. If you grease it with butter and it browns, the surface is too hot.',
      'Immediately pour ¼ cup of batter onto the greased surface. The batter doesn\'t spread, so shape it with the back of a spoon or the scoop. Cook the first side for about 2 minutes, until the edges look defined and bubbles form. Flip and cook the second side a little less. Avoid pressing down with the spatula after flipping; this makes the pancakes dense by removing the air pockets and/or causes the batter to ooze…'
    ],
    notes: 'Converted from cups and spoons, so the grams are estimates. Weigh them the first time, especially the flour.',
    check: [
      'How many pancakes does it make? Set it as Servings.',
      'The last step is cut off at "ooze". Is there more, and are there more steps after it?'
    ]
  },
  {
    id: 'seed-pizza-ninja', rev: 2, lang: 'en', title: 'Pizza ninja', servings: null,
    items: [
      { n: 'flour', g: 240, tsp: 2.6, sb: 1 },
      { n: 'warm water', g: 158, tsp: 4.9 },
      { n: 'olive oil', g: 53, tsp: 4.5 },
      { n: 'salt', g: 8, tsp: 6 },
      { n: 'yeast', g: 7, tsp: 3.1 },
      { n: 'sugar', g: 4, tsp: 4.2 }
    ],
    steps: [
      'Put the salt, sugar, yeast, warm water and olive oil in the Ninja. Run on 1 for 10 seconds.',
      'Add the flour about 120 g at a time, running on 1 until the dough is smooth.'
    ],
    notes: 'The number of pizzas depends on the dish or pan you use.\n"About 120 g at a time" is a batch size for the machine, so it stays the same when you scale.',
    check: [
      'What is "1" on the Ninja (speed or program)?',
      'Add the rise, shaping and baking steps.'
    ]
  },
  {
    id: 'seed-orange-cake', rev: 1, lang: 'es', title: 'Orange cake', servings: null,
    items: [
      { n: 'azúcar', g: 300, tsp: 4.2 },
      { n: 'ralladura de naranja', g: 12, tsp: 2, pc: [6, 'naranja', 'naranjas'] },
      { n: 'mantequilla', g: 170, tsp: 4.7 },
      { n: 'aceite', g: 45, tsp: 4.5 },
      { n: 'huevo', g: 150, egg: 1 },
      { n: 'jugo de naranja', g: 62, tsp: 5, pc: [65, 'naranja', 'naranjas'] },
      { n: 'harina', g: 280, tsp: 2.6, sb: 1 },
      { n: 'polvo de hornear', g: 15, tsp: 4.6 },
      { n: 'sal', t: '1 pizca (menos de 1 g)' },
      { n: 'leche', g: 90, tsp: 5 },
      { n: 'whiskey', g: 35, tsp: 4.6 }
    ],
    steps: [
      'Mezcla el azúcar ({300 g}) con la ralladura de naranja ({12 g}) hasta integrar bien.',
      'Agrega la mantequilla ({170 g}) y mezcla bien.',
      'Agrega el aceite ({45 g}) y mezcla bien.',
      'Agrega los huevos ({150 g}) y mezcla bien.',
      'Agrega el jugo de naranja ({62 g}) y mezcla bien.',
      'Aparte, combina la harina ({280 g}), el polvo de hornear ({15 g}) y la sal.',
      'Agrega los secos en dos tandas.',
      'Agrega la leche ({90 g}) y el whiskey ({35 g}) y mezcla todo.',
      'Hornea a 160 °C de 50 a 60 minutos.'
    ],
    notes: '"15 de polvo de hornear" y "whiskey 35" no tenían unidad: los leí como gramos.\nRalladura: 2 cdas ≈ 12 g. Pésala la primera vez y corrige el número.\nSi escalas, usa un molde del tamaño de la mezcla; el tiempo cambia.',
    check: [
      'Mide tu molde y anótalo en Notas (y las porciones, si quieres).',
      '¿Mantequilla blanda o derretida?',
      '¿Engrasas o forras el molde?'
    ]
  },
  {
    id: 'seed-chicken-salt', rev: 1, lang: 'en', title: 'Chicken salt', servings: null,
    items: [
      { n: 'salt', g: 40, tsp: 6, sb: 1 },
      { n: 'garlic powder', g: 12, tsp: 3.1 },
      { n: 'smoked paprika (ideally)', g: 7, tsp: 2.3 },
      { n: 'sumac', g: 2, tsp: 2.7 },
      { n: 'ground coriander', g: 1.5, tsp: 2 },
      { n: 'white pepper', g: 1.8, tsp: 2.4 },
      { n: 'onion powder', g: 1.8, tsp: 2.4 }
    ],
    steps: [],
    notes: 'At this batch size the ¾ tsp spoon guide is more accurate than a 1 g scale. For a bigger jar, scale by total weight (e.g. 250 g) and the small spices become easy to weigh.',
    check: []
  },
  {
    id: 'seed-cheesecake-basque', rev: 2, lang: 'en', title: 'Cheesecake basque', servings: null,
    items: [
      { n: 'cream cheese', g: 600, sb: 1 },
      { n: 'heavy cream', g: 300, tsp: 4.9 },
      { n: 'white sugar', g: 200, tsp: 4.2 },
      { n: 'egg', g: 200, egg: 1 },
      { n: 'cornstarch (maicena)', g: 25, tsp: 2.7 }
    ],
    steps: [
      'Mix the cream cheese until smooth.',
      'Add the cream and mix.',
      'Add the sugar and mix.',
      'Add the eggs one at a time, mixing after each.',
      'Add the cornstarch and mix.',
      'Preheat the oven to 225 °C, top and bottom heat, for 10 minutes.',
      'Bake 35–40 minutes. Watch the color, and cover the top if it darkens too fast.',
      'Turn off the oven and leave the cake inside with the door open for 15 minutes.',
      'Let it cool completely, then refrigerate for at least 6 hours.'
    ],
    notes: 'Time and temperature are for your usual mold. If you scale, use a mold sized to the batter.',
    check: [
      'Measure your mold and add the size to Notes. Do you line it with parchment?'
    ]
  },
  {
    id: 'seed-sourdough', rev: 1, lang: 'en', title: 'Sourdough bread', servings: 3, servingsLabel: 'loaves',
    items: [
      { n: 'strong bread flour', g: 425, tsp: 2.6, sb: 1 },
      { n: 'lukewarm water', g: 325, tsp: 4.9 },
      { n: 'olive oil', g: 46, tsp: 4.5 },
      { n: 'salt', g: 10, tsp: 6 },
      { n: 'fast-action yeast', g: 3, tsp: 3.1 }
    ],
    steps: [],
    notes: 'Made with yeast only, no starter.\n325 ml water = 325 g. 50 ml olive oil ≈ 46 g.',
    check: [
      'Makes about 3 loaves (from memory). Confirm next time you bake it.',
      'Add the steps (rise times, oven temperature).'
    ]
  },
  {
    id: 'seed-empanada', rev: 1, lang: 'es', title: 'La masa de empanada perfecta', servings: null,
    items: [
      { n: 'harina común', g: 300, tsp: 2.6, sb: 1 },
      { n: 'agua caliente (sin que queme)', g: 130, tsp: 4.9 },
      { n: 'manteca o mantequilla', g: 45, tsp: 4.7 },
      { n: 'sal', g: 5, tsp: 6 }
    ],
    steps: [],
    notes: 'La cantidad de empanadas depende del tamaño.',
    check: [
      'Pesa la masa de una empanada de las que hacen en casa y anótalo en Notas.',
      '¿Usas manteca (de cerdo) o mantequilla?',
      'Agregar los pasos.'
    ]
  },
  {
    id: 'seed-brownies', rev: 1, lang: 'en', title: 'Brownies', servings: null,
    items: [
      { n: 'butter', g: 250, tsp: 4.7, sb: 1 },
      { n: 'powdered milk', g: 32, tsp: 2.5 },
      { n: 'dark chocolate (milk chocolate works too)', g: 170 },
      { n: 'cocoa powder', g: 43, tsp: 2.6 },
      { n: 'oil', g: 41, tsp: 4.5 },
      { n: 'brown sugar', g: 105, tsp: 4.4 },
      { n: 'egg', g: 150, egg: 1 },
      { n: 'powdered sugar', g: 120, tsp: 2.5 },
      { n: 'vanilla', t: 'amount?', chk: 1 },
      { n: 'flour', g: 63, tsp: 2.6 },
      { n: 'salt', t: '1 pinch (under 1 g)' },
      { n: 'chips', t: 'amount?', chk: 1 }
    ],
    steps: [
      'Melt the butter ({250 g}), add the powdered milk ({32 g}) and cook until lightly browned.',
      'Add the chocolate ({170 g}) and stir until melted.',
      'Add the cocoa powder ({43 g}).',
      'Add the oil ({41 g}).',
      'In a separate bowl, mix the brown sugar ({105 g}) and eggs ({150 g}) until the sugar dissolves.',
      'Add the powdered sugar ({120 g}), mix, then add the vanilla.',
      'Add the butter and chocolate mixture.',
      'Add the flour ({63 g}) and the salt.',
      'Add the chips.',
      'Pour into a square pan and bake at 175 °C (350 °F) for about 30 minutes.'
    ],
    notes: 'Cocoa, sugars and flour were converted from cups, so they are estimates. Cocoa varies most (½ cup = 40–50 g).',
    check: [
      'Are the 170 g of chocolate and the "chips" the same? If not, how many grams of chips?',
      'How much vanilla?',
      'Pan size, and how many pieces?'
    ]
  },
  {
    id: 'seed-cinnamon-focaccia', rev: 2, lang: 'es', title: 'Cinnamon focaccia', servings: null,
    items: [
      { s: 'Masa' },
      { n: 'harina', g: 500, tsp: 2.6, sb: 1 },
      { n: 'agua fría', g: 400, tsp: 4.9 },
      { n: 'aceite', g: 14, tsp: 4.5 },
      { n: 'sal', g: 12, tsp: 6 },
      { n: 'levadura fresca', g: 3 },
      { s: 'Cobertura' },
      { n: 'mantequilla derretida', t: 'al gusto' },
      { n: 'canela', t: 'al gusto' },
      { n: 'azúcar morena', t: 'al gusto' },
      { n: 'glaseado', t: '¿receta?', chk: 1 }
    ],
    steps: [
      'Mezcla la harina, la levadura, la sal, el agua y el aceite.',
      'Deja reposar 1 hora.',
      'Haz 4 o 5 pliegues y refrigera 24 horas.',
      'Engrasa la bandeja con mantequilla derretida y pon la masa. Agrega más mantequilla derretida encima.',
      'Espolvorea canela y azúcar morena.',
      'Mezcla.',
      'Estira la masa y agrega más canela y azúcar.',
      'Hornea. ⚠️',
      'Cubre con el glaseado.'
    ],
    notes: 'Levadura fresca: si usas levadura seca instantánea, el equivalente es ≈ 1 g (⅓ cdta).',
    check: [
      'Horno: ¿temperatura y tiempo?',
      '¿Receta del glaseado?',
      '¿Tamaño de la bandeja y cuántos pedazos?'
    ]
  },
  {
    id: 'seed-donuts', rev: 2, lang: 'es', title: 'Donuts', servings: null,
    items: [
      { n: 'harina', g: 600, tsp: 2.6, sb: 1 },
      { n: 'leche tibia', g: 300, tsp: 5 },
      { n: 'huevo', g: 100, egg: 1 },
      { n: 'mantequilla derretida', g: 89, tsp: 4.7 },
      { n: 'azúcar', g: 55, tsp: 4.2 },
      { n: 'levadura', g: 7, tsp: 3.1 },
      { n: 'sal', g: 1, tsp: 6, chk: 1 }
    ],
    steps: [
      'Mezcla la leche y la levadura y espera 5 minutos.',
      'Agrega el azúcar y los demás líquidos: la mantequilla derretida y los huevos.',
      'Incorpora la harina y la sal y mezcla.'
    ],
    notes: 'Leche: 1¼ tazas ≈ 300 g.',
    check: [
      '¿1 g de sal es correcto? Para 600 g de harina lo normal es 6–12 g. ¿Será 10 g?',
      'Faltan pasos: amasado, levado, formado, fritura y cobertura.',
      '¿Cuántos donuts salen?'
    ]
  },
  {
    id: 'seed-ciabatta', rev: 1, lang: 'es', title: 'Ciabatta', servings: null,
    items: [
      { n: 'harina', g: 450, tsp: 2.6, sb: 1 },
      { n: 'agua', g: 300, tsp: 4.9 },
      { n: 'aceite de oliva', g: 46, tsp: 4.5 },
      { n: 'sal', g: 10, tsp: 6 },
      { n: 'levadura', g: 5, tsp: 3.1 }
    ],
    steps: [
      'Mezcla todo.',
      'Deja reposar 30 minutos y haz un pliegue. Repite hasta completar 4 o 5 pliegues.'
    ],
    notes: '300 ml de agua = 300 g. 50 ml de aceite ≈ 46 g.',
    check: [
      'Horno: ¿temperatura y tiempo? ¿Cuántos panes?'
    ]
  },
  {
    id: 'seed-chocolate-cake', rev: 2, lang: 'en', title: 'Chocolate cake', servings: null,
    items: [
      { s: 'Batter' },
      { n: 'flour', g: 219, tsp: 2.6, sb: 1 },
      { n: 'cocoa', g: 70, tsp: 2.6 },
      { n: 'sugar', g: 320, tsp: 4.2 },
      { n: 'baking soda', g: 15, tsp: 4.8 },
      { n: 'baking powder', g: 20, tsp: 4.6 },
      { n: 'salt', g: 10, tsp: 6 },
      { n: 'Nescafé', g: 2, tsp: 1 },
      { n: 'oil', g: 120, tsp: 4.5 },
      { n: 'egg (large)', g: 100, egg: 1 },
      { n: 'vanilla', g: 8.4, tsp: 4.2 },
      { n: 'buttermilk', g: 240, tsp: 5 },
      { n: 'hot coffee', g: 240, tsp: 4.9 },
      { s: 'Buttercream' },
      { n: 'butter, softened', g: 282, tsp: 4.7 },
      { n: 'powdered sugar', g: 420, tsp: 2.5 },
      { n: 'cocoa', g: 64, tsp: 2.6 },
      { n: 'vanilla', g: 4.2, tsp: 4.2 },
      { n: 'salt', g: 1.5, tsp: 6 },
      { n: 'heavy cream', g: 75, tsp: 4.9 }
    ],
    steps: [
      '## Batter',
      'Preheat the oven to 170 °C and bake about 45 minutes, checking by eye.',
      '## Buttercream',
      'Cream the butter.',
      'Add the powdered sugar little by little.',
      'Add the cocoa, vanilla and salt.',
      'Add the cream little by little, mixing.'
    ],
    notes: '',
    check: [
      'Pan size and servings?',
      'Add the batter steps.'
    ]
  },
  {
    id: 'seed-sweet-chilli-sauce', rev: 1, lang: 'en', title: 'Sweet chilli sauce', servings: null,
    items: [
      { s: 'Sauce' },
      { n: 'dried red chilli flakes (adjust to taste)', g: 13, tsp: 1.8 },
      { n: 'white sugar', g: 100, tsp: 4.2, sb: 1 },
      { n: 'water', g: 120, tsp: 4.9 },
      { n: 'white vinegar', g: 121, tsp: 5 },
      { n: 'minced garlic', g: 30, pc: [5, 'clove', 'cloves'] },
      { n: 'salt (or to taste)', g: 6, tsp: 6 },
      { s: 'Slurry' },
      { n: 'cornstarch, potato starch or tapioca starch', g: 8, tsp: 2.7 },
      { n: 'water', g: 30, tsp: 4.9 }
    ],
    steps: [
      'In a saucepan, combine sugar, vinegar, garlic, salt, and chilli flakes.',
      'Bring to a simmer over medium heat and stir until the sugar dissolves.',
      'Simmer gently for 3-4 minutes to let the flavours infuse.',
      'Mix the starch with the water. Stir in the cornstarch slurry and cook for another minute or two until the sauce thickens slightly.',
      'Let it cool completely, then store it in a clean jar.'
    ],
    notes: 'From Khin\'s Kitchen. Sugar (100 g) and water and vinegar (120 ml each) were given by the recipe; vinegar 120 ml ≈ 121 g. The rest is converted from spoons, so it is an estimate: weigh it the first time. Chilli flakes: 2–3 tbsp ≈ 11–16 g (13 g is the middle). Minced garlic: 2 tbsp ≈ 30 g (≈ 6 cloves). Makes about 1 jar (300–350 ml). With fresh chillies instead: 80 g red chillies, blended with the garlic and water first.',
    check: [
      'The post was cut off at "Let it cool complet…". I finished the last step from Khin\'s website (cool completely, store in a clean jar). OK?',
      'The water (120 g) isn\'t named in the first step. On her website it goes into the saucepan with the sugar and vinegar. Add it there?'
    ]
  },
  {
    id: 'seed-florentine-lace-sandwich-cookies', rev: 1, lang: 'en', title: 'Florentine lace sandwich cookies', servings: null,
    items: [
      { s: 'Cookies' },
      { n: 'almonds (blanched, skinless, slivers give best texture)', g: 162, tsp: 2.6, sb: 1 },
      { n: 'unsalted butter', g: 113.5, tsp: 4.7 },
      { n: 'light brown sugar, packed', g: 160, tsp: 4.4 },
      { n: 'honey', g: 85, tsp: 7 },
      { n: 'vanilla extract', g: 2.1, tsp: 4.2 },
      { n: 'all-purpose flour', g: 24, tsp: 2.6 },
      { s: 'Filling and topping' },
      { n: 'semisweet chocolate (I use Ghirardelli Dark Chocolate Melting Wafers)', g: 170 },
      { n: 'kosher salt', t: 'for sprinkling' }
    ],
    steps: [
      '## Cookies',
      'Preheat your oven to 175 °C.',
      'Pulse the almonds in a food processor until they\'re very fine crumbs. This helps them spread into that gorgeous lacy texture.',
      'Add the honey, brown sugar, and butter to a medium saucepan over medium-high heat. Whisk constantly until it comes to a boil, then pull it off the heat immediately.',
      'Stir in the vanilla, then the flour, mixing well after each addition. Then fold in the almonds with a rubber spatula until it all comes together.',
      'Scoop ½ tablespoon portions onto a baking sheet lined with a silicone mat, at least 3 inches (≈ 7.5 cm) apart. These spread A LOT, so give them room! A silicone mat bakes more evenly and reduces steam, but parchment works in a pinch.',
      'Bake one sheet at a time on the center rack. This is important!',
      'Bake 8 to 13 minutes. Mine took about 11, with a rotation halfway through, but it depends on your cookie size and your oven, so watch them closely.',
      'You want golden brown, with edges slightly darker than the centers, and the bubbling should stop. Pull them too early, and they won\'t be crisp.',
      '## Assemble',
      'While the cookies cool, melt your chocolate. Once it\'s fully melted, let it sit 3 to 4 minutes to thicken a bit. You want it spreadable but not so thin that it runs through the holes in the cookies.',
      'Gently lift the cookies off the mat. Spread chocolate on the flat side of one cookie, then top with a similar-sized cookie.',
      'Sprinkle tops with a pinch of kosher salt.',
      'Let the chocolate set 1 to 2 hours before serving. For an even better crunch, wait until the next day.'
    ],
    notes: 'Converted from cups and spoons, so the grams are estimates: weigh them the first time. Almonds: 1½ cups of slivered almonds ≈ 162 g (if you measure them already ground, 1½ cups ≈ 144 g). Chocolate: 1 cup of wafers or chips ≈ 170 g, weighed before melting. 350 °F → 175 °C. 3 inches ≈ 7.5 cm (added for reference). Portions of the mixture (½ tablespoon) stay as written.',
    check: [
      'The list says "ground almonds" but step 2 grinds them in a food processor. I used the weight of 1½ cups of slivered almonds (162 g). Is that how you\'ll buy them?',
      'How many sandwich cookies does it make? Put it in Servings.'
    ]
  }
];
