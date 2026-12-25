import type { ChapterId } from '../types/catalog';

export interface ChapterEditorialContent {
  id: ChapterId;
  chapterNumber: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  italicLead: string;
  summary: string;
  coverProductId: number;
  featuredShowcaseIds: number[];
  hotspotLayout: { productId: number; x: number; y: number }[];
  interlude: {
    kicker: string;
    heading: string;
    pullQuote: string;
    body: string[];
    guideTitle: string;
    guides: { label: string; title: string; detail: string }[];
  };
}

export const CHAPTER_EDITORIAL: Record<ChapterId, ChapterEditorialContent> = {
  earthenware: {
    id: 'earthenware',
    chapterNumber: '01',
    eyebrow: 'Chapter 01 · Eight Curated Series',
    titleLine1: 'Earth Forms,',
    titleLine2: 'Lasting Presence',
    italicLead: 'Handcrafted vessels rooted in raw clay, time, and the quiet beauty of imperfection.',
    summary:
      'One hundred forty-two sculptural silhouettes across eight distinct collections — from the monumental stillness of SILENCE and EON to real coffee-painted Old Mocha heirlooms.',
    coverProductId: 6524, // NOA (SILENCE Series)
    featuredShowcaseIds: [6524, 8097, 5619, 7798, 6504, 7203], // NOA, NOCTE, DUNE, DHARA, MURA, SABI
    hotspotLayout: [
      { productId: 6524, x: 52, y: 38 },
      { productId: 8097, x: 74, y: 60 },
      { productId: 5619, x: 31, y: 64 },
      { productId: 7798, x: 64, y: 24 },
    ],
    interlude: {
      kicker: 'Editorial Interlude · Material Philosophy',
      heading: 'The Quiet Honesty of Unglazed Clay',
      pullQuote: 'Nothing in nature is polished into sameness. The slight ripple of a potter’s palm is what makes clay feel alive.',
      body: [
        'Wabi-sabi asks us to leave room for the mark of fire, smoke, and weather. Across BOHO’s eight earthenware series, terracotta is treated as a living skin rather than a factory shell — left matte, raw, lime-washed, or kissed with ash and real coffee pigment so daylight softens across every curve.',
        'Over months and seasons, unglazed surfaces deepen subtly in patina. Group vessels in odd numbers of varying heights (such as a tall SILENCE urn beside a low DHARA bowl) and let negative space finish the silhouette.',
      ],
      guideTitle: 'Living With Raw Terracotta',
      guides: [
        {
          label: '01 · Dusting & Surface Care',
          title: 'Dry Cloth Only',
          detail: 'Wipe gently with a soft, dry cotton brush or microfibre cloth. Avoid chemical sprays or abrasive pads that lift natural mineral washes.',
        },
        {
          label: '02 · Water & Botanicals',
          title: 'Dried Stems & Liners',
          detail: 'Unglazed matte terracotta is breathable and porous. Style directly with dried branches and grasses, or place a concealed glass liner inside for fresh stems.',
        },
        {
          label: '03 · Spatial Balance',
          title: 'Embrace Asymmetry',
          detail: 'Pair rough stone textures (Stone Series, MUD & MUSE) with smooth linen, dark walnut, or brushed stone plinths so shadow and grain register immediately.',
        },
      ],
    },
  },
  orah: {
    id: 'orah',
    chapterNumber: '02',
    eyebrow: 'Chapter 02 · ORAH Series',
    titleLine1: 'Clay, Shaped',
    titleLine2: 'Into Warm Light',
    italicLead: 'Fourteen fire-softened terracotta table and floor lamps crowned with handwoven natural fibre.',
    summary:
      'ORAH translates the weight of ancient amphora vessels into intimate evening illumination — dense clay below, breathable woven shadow play above.',
    coverProductId: 6877, // CLAYED
    featuredShowcaseIds: [6877, 6997, 6863, 6880, 6879, 7013], // CLAYED, DRIFT, HAZE, SOLACE, CHAR, WITHER
    hotspotLayout: [
      { productId: 6877, x: 48, y: 44 },
      { productId: 6997, x: 70, y: 30 },
      { productId: 6863, x: 29, y: 58 },
      { productId: 6880, x: 64, y: 68 },
    ],
    interlude: {
      kicker: 'Editorial Interlude · Evening Sanctuary Guide',
      heading: 'Why 2700K Light Restores the Room',
      pullQuote: 'A lamp should not flood a wall like noon; it should gather the room into a slower hour.',
      body: [
        'Harsh overhead white light (4000K–6500K) flattens raw clay and natural wood into sterile silhouettes. When paired with a 2700K warm filament or LED bulb, ORAH’s terracotta bases and handwoven fibre shades release an ember-toned halo that honors the circadian rhythm of dusk.',
        'Because natural jute and cascading fringe filter light unevenly, every ORAH lamp paints soft vertical striations across plaster walls — turning ordinary corners into calm reading alcoves and meditative bedside sanctuaries.',
      ],
      guideTitle: 'Bulb, Shadow & Placement Notes',
      guides: [
        {
          label: '01 · Color Temperature',
          title: 'Pair With 2700K Warm LED',
          detail: 'Choose 2400K–2700K warm bulbs (400–600 lumens). Lower lumen ratings keep natural fibre fringe glowing softly from within without glare.',
        },
        {
          label: '02 · Wall Distance',
          title: '8–14 Inches From Plaster',
          detail: 'Setting a woven lamp slightly off a matte wall allows vertical bands and fringe shadows to fan gracefully across the architecture.',
        },
        {
          label: '03 · Height Pairing',
          title: 'Anchor by Furniture Scale',
          detail: 'Compact pieces like CHAR (18–20 in) and STILL (20–22 in) suit low consoles and bedsides; sculptural columns like DRIFT and WITHER (36–40 in) anchor sofa corners.',
        },
      ],
    },
  },
  rayaa: {
    id: 'rayaa',
    chapterNumber: '03',
    eyebrow: 'Chapter 03 · RAYAA Series',
    titleLine1: 'Earthborn',
    titleLine2: 'Suspension',
    italicLead: 'Sixteen ceiling pendant lights woven from macramé, raw jute, clay beads, and soft linen.',
    summary:
      'RAYAA suspends craft between ceiling and table — bringing tactile shadow rhythm, gentle illumination, and natural acoustic warmth to living rooms, dining tables, and calm cafés.',
    coverProductId: 7287, // IVARA
    featuredShowcaseIds: [7287, 7293, 7471, 7283, 7291, 7273], // IVARA, AURALIS, SOUL, ORIEL, NOOR, CAELI
    hotspotLayout: [
      { productId: 7287, x: 50, y: 36 },
      { productId: 7293, x: 72, y: 54 },
      { productId: 7471, x: 28, y: 48 },
      { productId: 7283, x: 60, y: 72 },
    ],
    interlude: {
      kicker: 'Editorial Interlude · Architectural Suspension Guide',
      heading: 'Drop Heights, Clusters & Acoustic Warmth',
      pullQuote: 'A ceiling pendant succeeds twice: once in the shape of its shadow, and again in the silence it brings to a conversation.',
      body: [
        'Unlike glass or metal fixtures that reflect sound waves back across dining tables, layered macramé, raw burlap, cotton-linen, and clay-bead shades absorb mid-frequency chatter — lending an unmistakable acoustic softness to high-ceilinged dining rooms, studios, and boutique cafés.',
        'All RAYAA pendants include adjustable suspension lengths so proportions can be dialed precisely to table width, eye line, and ceiling height during installation.',
      ],
      guideTitle: 'Specification & Spacing Reference',
      guides: [
        {
          label: '01 · Dining & Island Drop',
          title: '30–36 Inches Above Surface',
          detail: 'Hang the bottom rim 30–36 inches above dining tabletops or kitchen islands so diners retain unobstructed sightlines beneath warm downward pools.',
        },
        {
          label: '02 · Cluster Rhythm',
          title: 'Stagger Multi-Piece Sets',
          detail: 'For sculptural trios like AVEN and ISOLA, stagger drop lengths by 4–6 inches and leave 10–14 inches of breathing air between neighbouring rims.',
        },
        {
          label: '03 · Acoustic Softness',
          title: 'Natural Fibre Dampening',
          detail: 'Tiered cotton macramé (CAELI, MIRAGE) and raw jute weaves (KORA, HALO, SOUL) visibly soften echo across concrete, terrazzo, and timber interiors.',
        },
      ],
    },
  },
};

export interface JournalEssay {
  id: string;
  issueNumber: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  coverProductId: number;
  pullQuote: string;
  sections: { heading: string; paragraphs: string[] }[];
  specTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  linkedChapter: ChapterId;
}

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    id: 'wabi-sabi-patina',
    issueNumber: 'Essay 01',
    category: 'Material Philosophy',
    readTime: '4 min read',
    title: 'Raw Clay, Asymmetry & the Beauty of Slow Aging',
    subtitle: 'Notes from the kiln on unglazed terracotta, fire-kissed patina, and why quiet imperfections anchor contemporary rooms.',
    coverProductId: 7203, // SABI
    pullQuote: 'A vessel made strictly by machine ends its story the day it leaves the mould. Hand-built clay keeps answering the light for decades.',
    sections: [
      {
        heading: 'Why Matte Surfaces Calm the Eye',
        paragraphs: [
          'Modern interiors are crowded with high-gloss laminates, polished steel, and back-lit glass. Raw terracotta counters that visual noise by absorbing harsh glare rather than bouncing it back. Across the SILENCE Series and Stone Series, mineral washes and ash-fired finishes break light into soft, chalky gradients that shift from morning blue to late-afternoon ochre.',
          'Each hand-shaped form carries tiny asymmetries — a slightly undulating rim, a kiln scorch along one shoulder, a faint rope impression where the base settled. Rather than defects, those marks serve as provenance: proof that fire and human touch collaborated on a single object.',
        ],
      },
      {
        heading: 'Composing Vessels Across a Room',
        paragraphs: [
          'Start with one anchor silhouette between 20 and 32 inches tall — such as NOA, MURA, or SABI — placed slightly off-center on a low plinth or beside natural timber. Balance vertical weight with a low, wide-bodied companion like DHARA, NOCTE, or MOON so the eye moves comfortably in a soft triangle.',
          'For botanical styling, favor skeletal dried branches, olive stems, or bleached palm fans. If fresh stems are desired, slip a slim glass cylinder inside so porous unglazed walls remain dry and preserve their mineral patina.',
        ],
      },
    ],
    specTable: {
      caption: 'Earthenware Finish & Care Reference',
      headers: ['Finish Family', 'Collections', 'Recommended Care'],
      rows: [
        ['Raw & Smoke-Washed Clay', 'SILENCE, EON, Minimalist', 'Soft dry brush or cloth; keep away from standing water'],
        ['Real Coffee Pigment', 'Old Mocha Collection', 'Dry indoor display; dust gently along twine bands'],
        ['Mineral Stonewash & Patina', 'Stone Series, MUD & MUSE', 'Indoor or covered balcony; avoid harsh detergents'],
        ['Miniature Unglazed', 'Miniature X Wabi-Sabi', 'Cluster on shelves; line interior before using water'],
      ],
    },
    linkedChapter: 'earthenware',
  },
  {
    id: 'warm-light-2700k',
    issueNumber: 'Essay 02',
    category: 'Lighting Science',
    readTime: '3 min read',
    title: 'After Dusk: Designing Sanctuary With 2700K Warm Light',
    subtitle: 'How natural fibre shades and kiln-darkened terracotta bases reshape evening atmosphere without overhead glare.',
    coverProductId: 6997, // DRIFT
    pullQuote: 'Replace one ceiling downlight with two low pools of 2700K light and watch the entire architecture drop its shoulders.',
    sections: [
      {
        heading: 'Color Temperature as Emotional Climate',
        paragraphs: [
          'Light temperature is measured in Kelvin (K). Above 4000K, interiors tilt cool and alert — appropriate for surgical kitchens or drafting studios, exhausting for living rooms after sunset. Stepping down to 2700K warms the red and ochre pigments naturally present inside terracotta clay, timber, jute, and linen.',
          'ORAH lamps are engineered around layered light diffusion. Rather than projecting an exposed bulb downward, woven shades and cascading natural fibre fringe trap harsh hotspots and release a soft, breathable cocoon of glow.',
        ],
      },
      {
        heading: 'Layering Low, Mid & High Illumination',
        paragraphs: [
          'A balanced room rarely relies on a single central fixture. Combine a low-profile table lamp like CHAR or STILL at sofa arm height with a taller floor-scale or console silhouette such as CLAYED, HAZE, or WITHER. Place them diagonally opposite one another to draw gentle shadows across the floor and let textured clay contours breathe.',
        ],
      },
    ],
    specTable: {
      caption: 'Kelvin & Placement Pairing Guide',
      headers: ['Kelvin Range', 'Visual Mood', 'Ideal BOHO Pairing'],
      rows: [
        ['2200K – 2400K', 'Candlelit amber sanctuary', 'NOCTE candle set, bedside STILL or CHAR'],
        ['2700K (Recommended)', 'Warm, grounded, true-to-earth', 'Full ORAH terracotta lamp & RAYAA pendant line'],
        ['3000K', 'Soft crisp gallery neutral', 'Reading corners, dining tables with pale stone walls'],
      ],
    },
    linkedChapter: 'orah',
  },
  {
    id: 'pendant-architecture',
    issueNumber: 'Essay 03',
    category: 'Spatial Architecture',
    readTime: '4 min read',
    title: 'Hanging Proportions: Ceiling Drop Heights & Acoustic Warmth',
    subtitle: 'Practical architectural measurements for dining tables, islands, stairwells, and serene café seating.',
    coverProductId: 7293, // AURALIS
    pullQuote: 'Good suspension puts light where hands and food meet — never straight into a guest’s eyes.',
    sections: [
      {
        heading: 'Finding the Exact Drop Height',
        paragraphs: [
          'When hanging a sculptural pendant too high, its intimate shadow pattern disappears into the ceiling slab; hang it too low, and conversation fragments behind the shade. Above dining tables and kitchen islands, maintain 30 to 36 inches between the tabletop and the lowest edge of the shade (adding roughly 2 inches of extra clearance for every foot of ceiling height above 9 feet).',
          'For open walking paths, entry foyers, and café lounges, keep at least 7 feet (84 inches) of clear headroom beneath cascading macramé or clay-bead drops like AURALIS, CAELI, and SOUL.',
        ],
      },
      {
        heading: 'Why Woven Fibre Improves Room Acoustics',
        paragraphs: [
          'Contemporary apartments rich in tile, concrete, and glass often suffer from brittle echo during dinner gatherings. Handwoven jute, burlap, cotton-linen, and layered macramé introduce porous micro-surfaces overhead — absorbing mid- and high-frequency sound reflections gently where hard pendants amplify them.',
        ],
      },
    ],
    specTable: {
      caption: 'Architectural Pendant Hanging Reference',
      headers: ['Room Zone', 'Clearance / Drop Height', 'Suggested RAYAA Silhouettes'],
      rows: [
        ['Dining Table (6–8 seater)', '30–36 in above tabletop', 'ORIEL, NOOR, AURALIS, SOL'],
        ['Breakfast Bar / Island', '32–36 in above counter', 'AVEN (3-piece set), ISOLA (3-piece set)'],
        ['Open Lounge / Walkway', '84 in minimum from floor', 'MYSA, TARA, HALO'],
        ['Double-Height Stair / Corner', 'Staggered drop (60–72 in from floor)', 'SOUL, CAELI, MIRAGE, KORA'],
      ],
    },
    linkedChapter: 'rayaa',
  },
];

export const CRAFT_BADGES = [
  { label: 'Handcrafted', sub: 'Shaped by Bangladeshi artisans' },
  { label: 'Natural Materials', sub: 'Clay, jute, linen & real pigments' },
  { label: 'Eco-Packaged', sub: 'Thoughtful protective crating' },
  { label: 'Lifetime Service', sub: 'Care & restoration guidance' },
];
