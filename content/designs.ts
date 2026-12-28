/**
 * The 28 Florim Stone designs (34 product codes), parsed from the fabricator
 * deck "Design Origins" slides. Pricing is deliberately not included: it is
 * trade-confidential and not for the public site.
 */
export type Look = "Marble" | "Stone" | "Color";
export type Finish = "Glossy" | "Matte" | "Silk" | "Leather";
export type BasisTag = "FLORIM-STATED" | "NAMED COUNTERPART" | "VISUAL COMPARISON" | "DESIGN COLOR";

export type Design = {
  slug: string;
  name: string;
  /** 1-5, see `parts` */
  part: 1 | 2 | 3 | 4 | 5;
  paletteText: string;
  basisTag: BasisTag;
  /** e.g. "INSPIRED BY", "FLORIM'S INTERPRETATION OF", "NATURAL COMPARISON" */
  basisLabel: string;
  stone: string;
  region: string;
  story: string;
  codes: { sku: string; finish: Finish }[];
  pattern: string;
  /** [ground, tone, vein, accent], drives the placeholder swatch */
  palette: [string, string, string, string];
  look: Look;
  href: string;
  /** Optional real photo, e.g. "/slabs/verde-alpi.jpg" */
  image?: string;
};

export const parts = [
  { part: 1, title: "Italy's Legendary Marbles", line: "From the Alps to Tuscany's Apuan quarries and the hills of Verona: nine designs drawn from Italy's most celebrated marbles." },
  { part: 2, title: "Italy's Stone Heritage", line: "Travertine, sandstone, tuff and slate: the stones that built Rome, Matera and the villages of the Italian coast." },
  { part: 3, title: "Brazil's Quartzites", line: "Seven designs inspired by the dramatic quartzites of Brazil, led by the Yamuna family and Taj Mahal quartzite." },
  { part: 4, title: "Spain, France & Turkey", line: "Spanish cream and chocolate, a marble of the French Pyrenees, and walnut travertine from Anatolia." },
  { part: 5, title: "Graphic Contrast & Solid Colors", line: "Black-and-white drama, plus solid colors that let patterned slabs shine." },
] as const;

export const designs = [
  {
    "slug": "verde-alpi",
    "image": "/slabs/verde-alpi.jpg",
    "name": "Verde Alpi",
    "part": 1,
    "paletteText": "Forest green, emerald, white",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Verde Alpi (serpentinite / ophicalcite)",
    "region": "Aosta Valley, Western Alps, Italy",
    "story": "High in Italy's Aosta Valley, where glaciers carved the western Alps, a stone the color of mountain forests has long been drawn from the rock. Verde Alpi was born from serpentine-rich stone, its deep greens laced with pale mineral veins like frost spreading across a dark pine wood. Florim's Verde Alpi brings that alpine drama indoors. Forest green and emerald pool across the slab, cut by bright white lines that leap forward in the Glossy Mirror finish. Bold, regal and unmistakably Italian, it turns a kitchen island or feature wall into a landmark.",
    "codes": [
      {
        "sku": "777586",
        "finish": "Glossy"
      }
    ],
    "pattern": "Clouded green fields split by fine white veins",
    "palette": [
      "#16382a",
      "#0e2a1f",
      "#e8efe6",
      "#2f6a4d"
    ],
    "look": "Marble",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/verde-alpi"
  },
  {
    "slug": "bianco-lasa",
    "image": "/slabs/bianco-lasa.jpg",
    "name": "Bianco Lasa",
    "part": 1,
    "paletteText": "White, soft beige, warm gray",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Lasa (Laas) white marble",
    "region": "Laas Valley, South Tyrol, Italy",
    "story": "High above the village of Laas in South Tyrol, the White Water quarry clings to the mountainside, yielding one of Europe's most luminous marbles. Lasa marble is famed for a crystalline white that seems lit from within, a stone sculptors and monument builders have sought for generations. Florim's Bianco Lasa honors that purity. Long, gentle veins of soft beige and warm gray drift across a vast white field, leaving generous open space for light to play. In Glossy Mirror or Matte, it is serene, cool and refined: the alpine whiteness of Italy's north, brought indoors.",
    "codes": [
      {
        "sku": "772951",
        "finish": "Glossy"
      },
      {
        "sku": "772948",
        "finish": "Matte"
      }
    ],
    "pattern": "Long, faint veins and open white space",
    "palette": [
      "#f6f4ee",
      "#e6e0d2",
      "#b8b0a0",
      "#cfc7b6"
    ],
    "look": "Marble",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/bianco-lasa"
  },
  {
    "slug": "marble-gray",
    "image": "/slabs/marble-gray.jpg",
    "name": "Marble Gray",
    "part": 1,
    "paletteText": "Smoke gray, charcoal, white",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Grigio Carnico marble",
    "region": "Carnic Alps, Friuli, northeastern Italy",
    "story": "In the Carnic Alps of northeastern Italy, near the Austrian border, quarries yield Grigio Carnico, a smoky gray marble laced with fine white veins like lightning across a storm sky. Marble Gray channels that brooding, atmospheric beauty. Slender white branches cross a clouded ground of smoke and charcoal, sharp enough to catch the eye yet restrained enough to stay elegant. The Glossy Mirror finish heightens the contrast, so every vein flashes as light falls across the slab. Moody, sophisticated and timeless, Marble Gray is for spaces that like a little drama.",
    "codes": [
      {
        "sku": "759777",
        "finish": "Glossy"
      }
    ],
    "pattern": "Slender white branches over cloudy gray",
    "palette": [
      "#8c8f92",
      "#5d6064",
      "#f2f2f0",
      "#c8c9c9"
    ],
    "look": "Marble",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/marble-gray"
  },
  {
    "slug": "eternal-gold-a",
    "image": "/slabs/eternal-gold-a-hd.jpg",
    "name": "Eternal Gold A",
    "part": 1,
    "paletteText": "White, warm gold, taupe, gray",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Calacatta Oro marble",
    "region": "Apuan Alps above Carrara, Tuscany, Italy",
    "story": "In the marble basins above Carrara, where the Apuan Alps blaze white against the Tuscan sky, quarrymen have long prized a rare treasure: white marble threaded with gold. That stone, Calacatta Oro, is the spirit behind Eternal Gold. Warm gold, taupe and soft gray veins branch across a luminous white field like rivers seen from a mountaintop. Eternal Gold A is the left face of Florim's open-book pair. Set it beside Eternal Gold B and the veins meet at the seam, mirroring each other in one sweeping composition worthy of a Renaissance palazzo.",
    "codes": [
      {
        "sku": "768760",
        "finish": "Glossy"
      }
    ],
    "pattern": "Branching veins that meet face B at the center seam (open book, left face)",
    "palette": [
      "#f4f1ea",
      "#e4ddcf",
      "#b58d4c",
      "#8f8a82"
    ],
    "look": "Marble",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/eternal-gold-a"
  },
  {
    "slug": "eternal-gold-b",
    "image": "/slabs/eternal-gold-b-hd.jpg",
    "name": "Eternal Gold B",
    "part": 1,
    "paletteText": "White, warm gold, taupe, gray",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Calacatta Oro marble",
    "region": "Apuan Alps above Carrara, Tuscany, Italy",
    "story": "Every masterpiece needs its reflection. Eternal Gold B is the right-hand face of Florim's open-book pair, created to answer Eternal Gold A vein for vein. Its spirit is Calacatta Oro, the gold-veined white marble of Tuscany's Apuan Alps and one of Italy's most coveted stones. Branches of warm gold, taupe and gray flow outward from the center seam across a brilliant white ground, polished to a Glossy Mirror shine. Installed together, A and B open like the pages of a book, turning a wall, island or shower into one unbroken, symmetrical statement of luxury.",
    "codes": [
      {
        "sku": "768761",
        "finish": "Glossy"
      }
    ],
    "pattern": "Mirror-image right face of the open-book pair",
    "palette": [
      "#f4f1ea",
      "#e4ddcf",
      "#b58d4c",
      "#8f8a82"
    ],
    "look": "Marble",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/eternal-gold-b"
  },
  {
    "slug": "apuano-oro",
    "image": "/slabs/apuano-oro.jpg",
    "name": "Apuano Oro",
    "part": 1,
    "paletteText": "Creamy white, pale gold, light gray",
    "basisLabel": "INSPIRED BY",
    "stone": "Calacatta Macchia Vecchia marble",
    "region": "Apuan Alps, Tuscany, Italy",
    "story": "From a distance, the marble quarries of the Apuan Alps look like snow-capped peaks, their white faces shining against the Tuscan sky even in high summer. These mountains gave the world Macchia Vecchia, a rare Calacatta marble prized for its gold and gray veining, and they gave Florim the inspiration for Apuano Oro. Fine golden and gray branches flow across a creamy white ground, spaced so each vein has room to breathe. Polished to a Glossy Mirror, the slab glows with light. Classic and contemporary at once, Apuano Oro is Tuscany's white gold.",
    "codes": [
      {
        "sku": "791690",
        "finish": "Glossy"
      }
    ],
    "pattern": "Delicate flowing branches over an open white ground",
    "palette": [
      "#f5f0e4",
      "#e6dcc6",
      "#c9a45e",
      "#9b9588"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/apuano-oro"
  },
  {
    "slug": "marble-capraia",
    "image": "/slabs/marble-capraia.jpg",
    "name": "Marble Capraia",
    "part": 1,
    "paletteText": "White, ivory, copper, caramel",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Breccia Capraia marble",
    "region": "Apuan Alps, Tuscany, Italy",
    "story": "In Tuscany's Apuan Alps, the Capraia quarry yields a marble with a tempestuous soul. Its brecciated structure looks like white stone broken apart by the earth's forces and bound together again with veins of rich mineral color. Florim's Marble Capraia captures that beautiful chaos. Warm ivory fields are framed by dark copper and caramel veins that swell, narrow and twist across the slab like rivers of molten bronze. In Matte for a soft, natural touch or Glossy Mirror for brilliant depth, it brings Tuscan grandeur to every surface it touches.",
    "codes": [
      {
        "sku": "772942",
        "finish": "Matte"
      },
      {
        "sku": "772945",
        "finish": "Glossy"
      }
    ],
    "pattern": "Irregular fragments framed by broad warm veins",
    "palette": [
      "#efe6d4",
      "#d9c8a8",
      "#9a5a2e",
      "#c28a54"
    ],
    "look": "Marble",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/marble-capraia"
  },
  {
    "slug": "dusty-rose",
    "image": "/slabs/dusty-rose.jpg",
    "name": "Dusty Rose",
    "part": 1,
    "paletteText": "Dusty rose, taupe, warm gray, ivory",
    "basisLabel": "INSPIRED BY",
    "stone": "Fior di Pesco Apuano marble",
    "region": "Apuan Alps, Tuscany, Italy",
    "story": "Fior di pesco means peach blossom in Italian, and the Apuan marble that bears the name blooms with soft pink and gray, as if spring had been frozen in stone. Dusty Rose is Florim's homage to that rare Tuscan marble. Muted rose and earthy taupe meet warm gray, while creamy fractures open into larger cloudy patches like petals scattered across stone. The color reads warm, romantic and mineral across the full slab. In Glossy Mirror for luminous depth or Matte Leather for a tactile, velvety hand, Dusty Rose is elegance with a blush.",
    "codes": [
      {
        "sku": "791728",
        "finish": "Leather"
      },
      {
        "sku": "791727",
        "finish": "Glossy"
      }
    ],
    "pattern": "Cream fractures opening into soft cloudy patches",
    "palette": [
      "#d9bfb3",
      "#c3a396",
      "#f2e6de",
      "#8f7a73"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/dusty-rose"
  },
  {
    "slug": "bronze-fantasy",
    "image": "/slabs/bronze-fantasy.jpg",
    "name": "Bronze Fantasy",
    "part": 1,
    "paletteText": "Cream, caramel, bronze, ochre, gray",
    "basisLabel": "INSPIRED BY",
    "stone": "Breccia Pernice",
    "region": "Province of Verona, Veneto, Italy",
    "story": "Outside Verona, the city of Romeo and Juliet, quarries yield Breccia Pernice. Its name means partridge in Italian, a nod to a surface as speckled as the bird's feathers: a mosaic of warm fragments left when ancient rock shattered and fused again. Bronze Fantasy reimagines this Veronese classic in a richer, warmer key. Fragments of cream and caramel tumble across bronze and ochre fields, linked by diagonal veins and touches of gray. In Matte Silk the effect is lavish yet soft, with enough movement to make an island or wall the centerpiece of the room.",
    "codes": [
      {
        "sku": "791725",
        "finish": "Silk"
      }
    ],
    "pattern": "Tumbling fragments linked by diagonal veins",
    "palette": [
      "#a8794a",
      "#7c5330",
      "#e8d3ae",
      "#c9a56c"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/bronze-fantasy"
  },
  {
    "slug": "pearl-travertine",
    "image": "/slabs/pearl-travertine.jpg",
    "name": "Pearl Travertine",
    "part": 2,
    "paletteText": "Pearl gray, cream, pale beige",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Italian travertine, vein cut (Roman travertine)",
    "region": "Tivoli, Lazio, Italy",
    "story": "For more than two thousand years, travertine has built the Eternal City. Near Tivoli, outside Rome, mineral-rich springs laid down stone layer upon layer, creating the material of the Colosseum and countless palazzi. Pearl Travertine distills that legacy into its most serene form. Cut along the vein, it reveals fine parallel bands of pearl gray, cream and pale beige moving in one quiet direction, like sediment settling in still water. The Matte Silk finish recalls hand-honed stone. Calm, timeless and endlessly elegant, it brings Roman gravitas to modern spaces.",
    "codes": [
      {
        "sku": "780437",
        "finish": "Silk"
      }
    ],
    "pattern": "Fine parallel bands with soft tonal shifts",
    "palette": [
      "#dcd8cf",
      "#efe6d2",
      "#c8bfae",
      "#f4efe2"
    ],
    "look": "Marble",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/pearl-travertine"
  },
  {
    "slug": "arena-conchiglia",
    "image": "/slabs/arena-conchiglia.jpg",
    "name": "Arena Conchiglia",
    "part": 2,
    "paletteText": "Warm sand, shell cream, beige",
    "basisLabel": "INSPIRED BY",
    "stone": "Sandstone of Roman amphitheaters (Rinascenza collection)",
    "region": "Italy's Roman architectural heritage",
    "story": "Arena is the Latin word for sand: the sand that covered the floors of Rome's great amphitheaters, where an empire gathered to watch. Adapted from Florim's Rinascenza collection, created with Milan designer Nicola Gallizia as a homage to Italy's architectural heritage, Arena Conchiglia recalls the warm sandstone of those ancient arenas. Conchiglia, meaning seashell, names its color: warm sand and shell cream, scattered with fine speckles and tiny pale inclusions. The Matte Leather finish shifts with the light. Up close it is richly detailed; across a full slab it feels soft, sunlit and timeless.",
    "codes": [
      {
        "sku": "791734",
        "finish": "Leather"
      }
    ],
    "pattern": "Fine speckles and small pale inclusions",
    "palette": [
      "#dcc7a0",
      "#efe2cb",
      "#d9c8a8",
      "#d9c8a8"
    ],
    "look": "Stone",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/arena-conchiglia"
  },
  {
    "slug": "stone-lucania",
    "image": "/slabs/stone-lucania.jpg",
    "name": "Stone Lucania",
    "part": 2,
    "paletteText": "Warm gray, beige, cream",
    "basisLabel": "INSPIRED BY",
    "stone": "Tuff of the Sassi di Matera (calcarenite)",
    "region": "Matera, Basilicata (ancient Lucania), Italy",
    "story": "Lucania is the ancient name of Basilicata, the southern Italian region that is home to Matera, among the oldest continuously inhabited cities on earth. Its famous Sassi, homes and churches carved straight into the hillside, are cut from tuff, a soft, fossil-rich stone born on an ancient sea floor. Stone Lucania reinterprets that stone. Pebble-like fragments of warm gray, beige and cream settle at different scales across a calm background, like the layered memory of the sea. The Matte Leather finish adds a tactile, weathered quality. It is the soul of southern Italy in a slab.",
    "codes": [
      {
        "sku": "784098",
        "finish": "Leather"
      }
    ],
    "pattern": "Pebble-like fragments at several scales",
    "palette": [
      "#a39c92",
      "#d9c8a8",
      "#efe4cb",
      "#efe4cb"
    ],
    "look": "Stone",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/stone-lucania"
  },
  {
    "slug": "stone-gris",
    "image": "/slabs/stone-gris.jpg",
    "name": "Stone Gris",
    "part": 2,
    "paletteText": "Warm gray, greige, taupe",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Gray slate (e.g., Ligurian slate)",
    "region": "Liguria, Italy (slate tradition)",
    "story": "Slate is stone with a memory of layers. Formed when fine sediment was buried and pressed over ages, it splits into thin sheets that have roofed and paved European towns for centuries, including the villages of Italy's Ligurian coast. Stone Gris brings that quiet, layered character to porcelain, softened into a warm greige. Horizontal shading in gray and taupe drifts across the slab, and a subtle matte relief invites the hand. Understated and architectural, Stone Gris is for those who prefer strength whispered rather than shouted, in contemporary kitchens, baths and façades.",
    "codes": [
      {
        "sku": "759760",
        "finish": "Matte"
      }
    ],
    "pattern": "Subtle horizontal striations and fine surface relief",
    "palette": [
      "#a39c92",
      "#bdb5a8",
      "#a89888",
      "#a89888"
    ],
    "look": "Stone",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/stone-gris"
  },
  {
    "slug": "yamuna",
    "image": "/slabs/yamuna.jpg",
    "name": "Yamuna",
    "part": 3,
    "paletteText": "Light beige, ivory, warm gray",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Taj Mahal quartzite",
    "region": "Brazil",
    "story": "Where the Yamuna River glides past the Taj Mahal, white marble and moving water meet in one of the most serene views on earth. Florim's Yamuna draws on Taj Mahal quartzite, the Brazilian stone that carries the monument's name for its creamy, luminous calm. Warm gray and ivory drift across a soft beige ground, with fine veins passing through cloudy mineral fields like mist on the river at dawn. The close, gentle tones unfold slowly across the slab, rewarding a long countertop or wall. Choose Glossy Mirror for radiance or Matte for a soft, natural hand.",
    "codes": [
      {
        "sku": "768762",
        "finish": "Glossy"
      },
      {
        "sku": "768755",
        "finish": "Matte"
      }
    ],
    "pattern": "Fine veining through softly clouded mineral fields",
    "palette": [
      "#e7dccb",
      "#d4c6b0",
      "#a89a86",
      "#f4eee2"
    ],
    "look": "Stone",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/yamuna"
  },
  {
    "slug": "marble-yamuna-opal",
    "image": "/slabs/marble-yamuna-opal.jpg",
    "name": "Marble Yamuna Opal",
    "part": 3,
    "paletteText": "Warm ivory, pale gray, taupe",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Taj Mahal quartzite",
    "region": "Brazil",
    "story": "The Yamuna River flows past the Taj Mahal in Agra, carrying the reflection of the world's most famous monument to love. Florim's Yamuna family shares that river's name and draws its spirit from Taj Mahal quartzite, the creamy Brazilian stone named for the monument's glowing marble. Yamuna Opal is the family's most luminous chapter. Pale gray and taupe veins drift through a warm ivory ground, crossing and merging around cloudy, crystal-like patches that seem to glow from within, like the inner fire of an opal. Glossy Mirror finish deepens every shimmer.",
    "codes": [
      {
        "sku": "784192",
        "finish": "Glossy"
      }
    ],
    "pattern": "Fine intersecting veins and glowing, cloudy mineral detail",
    "palette": [
      "#ece0c8",
      "#d9d2c4",
      "#a89888",
      "#f2ebdc"
    ],
    "look": "Marble",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/marble-yamuna-opal"
  },
  {
    "slug": "marble-yamuna-moka",
    "image": "/slabs/marble-yamuna-moka.jpg",
    "name": "Marble Yamuna Moka",
    "part": 3,
    "paletteText": "Mocha, warm gray, taupe, cream",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Taj Mahal quartzite (deep-toned interpretation)",
    "region": "Brazil",
    "story": "Every great story has a darker chapter, and in the Yamuna family it is Yamuna Moka. Inspired like its sisters by Brazil's Taj Mahal quartzite, Moka plunges the palette into deep, enveloping browns. Pale crystalline lines cut across fields of mocha, warm gray and taupe, while rust-brown traces add heat and drive the veining forward. The effect is rich and cinematic, like candlelight on dark river water after sunset at the Taj Mahal. Choose Matte Silk for a soft, velvety feel or Glossy Mirror for depth and shine. Moka is luxury with a dramatic, cozy edge.",
    "codes": [
      {
        "sku": "784102",
        "finish": "Silk"
      },
      {
        "sku": "784193",
        "finish": "Glossy"
      }
    ],
    "pattern": "Dense pale veins with darker diagonal accents",
    "palette": [
      "#4a3528",
      "#6e5646",
      "#e9dccb",
      "#a08a76"
    ],
    "look": "Marble",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/marble-yamuna-moka"
  },
  {
    "slug": "marble-mahal",
    "image": "/slabs/marble-mahal.jpg",
    "name": "Marble Mahal",
    "part": 3,
    "paletteText": "Warm ivory, beige, taupe, copper",
    "basisLabel": "INSPIRED BY",
    "stone": "Taj Mahal quartzite, with touches of Cristal White",
    "region": "Brazil",
    "story": "The marble of the Taj Mahal is said to change color through the day: blush at dawn, white at noon, gold beneath the moon. Taj Mahal quartzite, the Brazilian stone named in its honor, carries that same warm, shifting calm. Marble Mahal reinterprets the stone with delicate touches of Cristal White, another luminous quartzite. Fine taupe and copper-toned lines drift through warm ivory and beige, while a deeper diagonal vein gives the pattern direction and drama. In Matte Silk the surface is soft, light and graphic: sunrise over Agra, captured in porcelain.",
    "codes": [
      {
        "sku": "784104",
        "finish": "Silk"
      }
    ],
    "pattern": "Faint strata with a distinct diagonal vein",
    "palette": [
      "#ece0c8",
      "#d9c8a8",
      "#9a5a2e",
      "#a89888"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/marble-mahal"
  },
  {
    "slug": "marble-brun",
    "image": "/slabs/marble-brun.jpg",
    "name": "Marble Brun",
    "part": 3,
    "paletteText": "Coffee, chestnut, charcoal-brown, white",
    "basisLabel": "INSPIRED BY",
    "stone": "Breccia Imperiale quartzite",
    "region": "Brazil",
    "story": "Deep in Brazil, ancient rock was shattered, buried and fused again under immense heat and pressure. The result is Breccia Imperiale quartzite, a stone of coffee and chestnut darkness split by sudden flashes of white. Marble Brun captures that collision of upheaval and calm. Rich browns roll from espresso to roasted chestnut, while fine white accents break across the surface like lightning seen through smoke. Its Matte Silk finish takes its cue from the softly honed feel of the natural stone. Marble Brun is a surface of warmth, weight and quiet power.",
    "codes": [
      {
        "sku": "784106",
        "finish": "Silk"
      }
    ],
    "pattern": "Mottled brown ground broken by fine white accents",
    "palette": [
      "#3a2418",
      "#241309",
      "#f1e6d6",
      "#7a4a2b"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/marble-brun"
  },
  {
    "slug": "marble-beryl",
    "image": "/slabs/marble-beryl.jpg",
    "name": "Marble Beryl",
    "part": 3,
    "paletteText": "Pale sage, blue-gray, beige, charcoal",
    "basisLabel": "INSPIRED BY",
    "stone": "Green quartzite",
    "region": "Quartzite family (no specific quarry named by Florim)",
    "story": "Beryl is the gem family that gives the world emerald and aquamarine. Florim's Marble Beryl borrows its name and its mood, reinterpreting green quartzite, a favorite of today's designers, in a lighter, more delicate key. Desaturated sage and blue-gray blend with soft beige undertones, layered with charcoal seams and the occasional warm line. Cloudy, crystal-like pockets give the slab the depth of polished stone. In Matte Silk the color feels cool and calming, like sea glass on a northern shore: fresh, natural and quietly sophisticated.",
    "codes": [
      {
        "sku": "784197",
        "finish": "Silk"
      }
    ],
    "pattern": "Layered veining with cloudy, crystal-like pockets",
    "palette": [
      "#b4bfae",
      "#8f9fa8",
      "#2f3234",
      "#dccfb4"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/marble-beryl"
  },
  {
    "slug": "tundra-a",
    "image": "/slabs/tundra-a-hd.jpg",
    "name": "Tundra A",
    "part": 3,
    "paletteText": "Warm ivory, mineral gray, rust, ink",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Patagonia quartzite (visual comparison); named for the Arctic tundra",
    "region": "Brazil (Patagonia stone); tundra landscape inspiration",
    "story": "The tundra is the vast treeless land at the top of the world, where snow lies over frozen earth, lichen and stone. Tundra shares its name with these landscapes, and the slab reads like a frozen plain seen from the air. Warm ivory surrounds clouds of mineral gray, tiny dark inclusions and faint traces of rust, recalling the dramatic, crystal-filled quartzite traded as Patagonia. Glossy Mirror brings every detail forward like ice catching a low Arctic sun. Tundra A is the first face of Florim's open-book design: wild, luminous and unforgettable.",
    "codes": [
      {
        "sku": "777584",
        "finish": "Glossy"
      }
    ],
    "pattern": "Clouded crystal-like areas with dark inclusions (open book, face A)",
    "palette": [
      "#ece3d0",
      "#c9c6bf",
      "#2a2a2c",
      "#9a5a36"
    ],
    "look": "Stone",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/tundra-a"
  },
  {
    "slug": "marfil",
    "image": "/slabs/marfil.jpg",
    "name": "Marfil",
    "part": 4,
    "paletteText": "Cream, ivory, warm beige",
    "basisLabel": "FLORIM'S INTERPRETATION OF",
    "stone": "Crema Marfil",
    "region": "Monte Coto, Pinoso, Alicante, Spain",
    "story": "Marfil means ivory in Spanish, and few stones have earned the name like Crema Marfil. Quarried on Monte Coto near Pinoso in Alicante, this cream-colored stone has graced hotel lobbies, palaces and homes around the world. Florim's Marfil captures its warm, sunlit calm. Soft clouds of ivory and beige drift slowly across the surface, punctuated by faint, short veins that add life without disturbing the peace. In Glossy Mirror or Matte, Marfil brings the warmth of the Mediterranean to any room: understated, gracious and endlessly versatile.",
    "codes": [
      {
        "sku": "777615",
        "finish": "Glossy"
      },
      {
        "sku": "777613",
        "finish": "Matte"
      }
    ],
    "pattern": "Soft clouds and faint, short veins",
    "palette": [
      "#eadfc7",
      "#dccfb2",
      "#f6efdd",
      "#c2b08a"
    ],
    "look": "Stone",
    "basisTag": "NAMED COUNTERPART",
    "href": "/collection/marfil"
  },
  {
    "slug": "stone-brown",
    "image": "/slabs/stone-brown.jpg",
    "name": "Stone Brown",
    "part": 4,
    "paletteText": "Warm brown, taupe, soft gray",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Emperador Dark",
    "region": "Yecla district, Murcia, Spain",
    "story": "In the hills around Yecla in southeastern Spain, the earth gives up a dark, chocolate-brown stone traded as Emperador, threaded with fine pale seams like cracks in old leather. Stone Brown channels that same deep warmth. A mottled ground of warm brown, taupe and soft gray is crossed by thin, irregular light seams that seem to appear only as you draw near. The Matte finish keeps everything hushed and grounded. Stone Brown is a surface of quiet strength, made for spaces that feel rich, intimate and enduring, from dramatic kitchens to wine rooms and libraries.",
    "codes": [
      {
        "sku": "751236",
        "finish": "Matte"
      }
    ],
    "pattern": "Mottled fields crossed by fine pale seams",
    "palette": [
      "#5a4234",
      "#3f2c21",
      "#a89480",
      "#7a6352"
    ],
    "look": "Stone",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/stone-brown"
  },
  {
    "slug": "marble-aubisque",
    "image": "/slabs/marble-aubisque.jpg",
    "name": "Marble Aubisque",
    "part": 4,
    "paletteText": "Taupe, warm gray, cocoa, cream",
    "basisLabel": "INSPIRED BY",
    "stone": "Pyrenean marble of the Pyrénées-Atlantiques",
    "region": "Col d'Aubisque, French Pyrenees",
    "story": "The Col d'Aubisque is one of the legendary passes of the French Pyrenees, a road winding high above the valleys of the Pyrénées-Atlantiques where Tour de France riders have battled wind and gradient. From these mountains Marble Aubisque draws its delicate veining. In Florim's interpretation, pale seams trace the edges of interlocking taupe and gray fragments, with touches of cocoa warming the deeper areas. The close, earthy palette gives intricate detail without harsh contrast. Finished in Matte Silk, soft to the touch and free of glare, Aubisque feels rugged, refined and mountain-born.",
    "codes": [
      {
        "sku": "780446",
        "finish": "Silk"
      }
    ],
    "pattern": "Interlocking fragments edged by irregular pale veins",
    "palette": [
      "#9a8b7d",
      "#7a6c60",
      "#efe6d6",
      "#5e4638"
    ],
    "look": "Marble",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/marble-aubisque"
  },
  {
    "slug": "travertine-nut",
    "image": "/slabs/travertine-nut.jpg",
    "name": "Travertine Nut",
    "part": 4,
    "paletteText": "Walnut, tan, taupe",
    "basisLabel": "INSPIRED BY",
    "stone": "Turkish Walnut travertine",
    "region": "Denizli region, western Turkey",
    "story": "In western Turkey's Denizli region, home to the white travertine terraces of Pamukkale, mineral-rich waters have been laying down stone for millennia. Among its best-loved varieties is Walnut travertine, a warm brown stone streaked like old-world wood. Travertine Nut reproduces that warm, linear grain. Bands of walnut, tan and taupe run in long parallel lines, the signature of travertine cut along its vein. In Matte Silk the surface feels honed and natural. Rich, organic and grounding, Travertine Nut brings the warmth of Anatolia to kitchens, baths and living spaces.",
    "codes": [
      {
        "sku": "791733",
        "finish": "Silk"
      }
    ],
    "pattern": "Long, alternating warm linear bands (vein cut)",
    "palette": [
      "#7a5638",
      "#5a3f2a",
      "#c39a6b",
      "#a8845a"
    ],
    "look": "Stone",
    "basisTag": "FLORIM-STATED",
    "href": "/collection/travertine-nut"
  },
  {
    "slug": "marble-breach-a",
    "image": "/slabs/marble-breach-a.jpg",
    "name": "Marble Breach A",
    "part": 5,
    "paletteText": "White, charcoal, cool gray",
    "basisLabel": "NATURAL COMPARISON",
    "stone": "Black-and-white breccia marble (comparable to Panda White)",
    "region": "Breccia-style marbles; Panda White is quarried in China",
    "story": "Breccia is stone that remembers upheaval. Deep in the earth, marble was fractured into fragments and then sealed together again by minerals over countless ages, leaving its scars as veins. Marble Breach turns that story into pure graphic theater. Broad charcoal strokes slash across a brilliant white ground, threaded with finer gray branches, recalling the high-contrast drama of black-and-white marbles such as Panda White. In Glossy Mirror the contrast becomes electric. Breach A is a face of Florim's open-book design, ready to command a wall, island or fireplace with monochrome confidence.",
    "codes": [
      {
        "sku": "768749",
        "finish": "Glossy"
      }
    ],
    "pattern": "Bold dark diagonals threaded with finer gray lines (open book, face A)",
    "palette": [
      "#f6f6f4",
      "#dcdcd8",
      "#1b1b1c",
      "#6d6e70"
    ],
    "look": "Marble",
    "basisTag": "VISUAL COMPARISON",
    "href": "/collection/marble-breach-a"
  },
  {
    "slug": "color-white",
    "image": "/slabs/color-white.jpg",
    "name": "Color White",
    "part": 5,
    "paletteText": "Soft white",
    "basisLabel": "NATURAL STONE",
    "stone": "None (solid design color)",
    "region": "No natural-stone origin",
    "story": "Sometimes the most powerful statement is silence. Color White is a pure, matte white surface with an even field and no veining at all, a blank canvas in the Italian tradition of minimalist design. With no pattern to compete for attention, the eye goes to form: the crisp edge of a waterfall island, the line of a cabinet, the grain of surrounding wood. Color White lets bold veined slabs nearby take center stage and gives modern architecture a clean, gallery-like calm. It is not a stone story. It is a design decision.",
    "codes": [
      {
        "sku": "751212",
        "finish": "Matte"
      }
    ],
    "pattern": "Even field with no veining",
    "palette": [
      "#f3f1ec",
      "#efede7",
      "#f3f1ec",
      "#f3f1ec"
    ],
    "look": "Color",
    "basisTag": "DESIGN COLOR",
    "href": "/collection/color-white"
  },
  {
    "slug": "color-black",
    "image": "/slabs/color-black.jpg",
    "name": "Color Black",
    "part": 5,
    "paletteText": "Deep black",
    "basisLabel": "NATURAL STONE",
    "stone": "None (solid design color)",
    "region": "No natural-stone origin",
    "story": "Deep, even and absolute, Color Black is a matte porcelain surface with no veining to interrupt its darkness. It does not imitate a stone; it sets a stage. A countertop, wall panel or furniture piece in Color Black reads as pure silhouette, its outline drawn sharply against light woods, pale stone and brass. Paired with dramatic veined slabs like Eternal Gold or Verde Alpi, it becomes the shadow that makes the light shine brighter. For modern kitchens and bold architectural statements, Color Black is confidence in its simplest form.",
    "codes": [
      {
        "sku": "751224",
        "finish": "Matte"
      }
    ],
    "pattern": "Uniform dark field",
    "palette": [
      "#171717",
      "#101010",
      "#262626",
      "#1c1c1c"
    ],
    "look": "Color",
    "basisTag": "DESIGN COLOR",
    "href": "/collection/color-black"
  },
  {
    "slug": "solid-black",
    "image": "/slabs/solid-black.jpg",
    "name": "Solid Black",
    "part": 5,
    "paletteText": "Intense near-black",
    "basisLabel": "NATURAL STONE",
    "stone": "None (solid design color)",
    "region": "No natural-stone origin",
    "story": "Solid Black is darkness with texture. Florim created this intense, deep black with a specially formulated body so the color feels rich and consistent, then finished it in Matte Leather, a tactile surface that catches light like fine hide. Across a full slab the tone stays quiet and velvety, while raking light reveals the subtle movement of the finish and sharpens every edge. Use it as a dramatic backdrop for veined or pale materials, or let it stand alone on a sculptural island. It is the little black dress of surfaces, never out of style.",
    "codes": [
      {
        "sku": "791731",
        "finish": "Leather"
      }
    ],
    "pattern": "Quiet field with a tactile leather-finish surface",
    "palette": [
      "#0f0f0f",
      "#0a0a0a",
      "#1a1a1a",
      "#141414"
    ],
    "look": "Color",
    "basisTag": "DESIGN COLOR",
    "href": "/collection/solid-black"
  }
] as Design[];

export const finishes: Finish[] = ["Glossy", "Matte", "Silk", "Leather"];

export const finishNotes: Record<Finish, string> = {
  Glossy: "Glossy Mirror: a polished, reflective finish that brings depth and radiance to the pattern.",
  Matte: "A soft, natural hand with minimal glare.",
  Silk: "Matte Silk: softly honed and velvety, with a gentle sheen.",
  Leather: "Matte Leather: a tactile, textured surface that shifts with the light.",
};

export const getDesign = (slug: string) => designs.find((d) => d.slug === slug);
export const productCodeCount = designs.reduce((n, d) => n + d.codes.length, 0);

/** How each basis tag should be spoken about, from the deck. */
export const basisCopy: Record<BasisTag, { say: string; note: string }> = {
  "FLORIM-STATED": { say: "Inspired by", note: "Florim's own launch material names this stone or place." },
  "NAMED COUNTERPART": { say: "Florim's interpretation of", note: "The design carries the stone's name, or a related Florim collection documents it." },
  "VISUAL COMPARISON": { say: "Recalls", note: "Florim names no source. This is the closest natural look-alike, not the official source." },
  "DESIGN COLOR": { say: "Solid design color", note: "Solid porcelain color with no natural-stone origin." },
};
