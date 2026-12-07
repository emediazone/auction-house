import type { Lot, SiteSection } from '../types';
import { acquisitions } from './acquisitions';

export const houseDisclaimer =
  'This collection is a satirical creative project. No sacred relics, cryogenic liabilities, dynastic grooming implements, or catastrophic museum tickets are actually for sale.';

export const homeSections: SiteSection[] = [
  {
    id: 'reputation',
    eyebrow: 'House Reputation',
    title: 'A Name Whispered In Legal Corridors',
    body:
      'Ptolemy & Partners Fine Antiquities serves collectors who demand museum-grade atmosphere, private-treaty tone, and just enough documentary ambiguity to keep dinner conversation alive.',
  },
  {
    id: 'sale-overview',
    eyebrow: 'Sale Overview',
    title: 'New Acquisitions, Zero Plausibility Concerns',
    body:
      'The Spring Evening Sale gathers sacred transport, imperial machinery, miracle residue, and one cryogenically weaponised anecdote into a single catalogue of serene professional misconduct.',
  },
  {
    id: 'client-services',
    eyebrow: 'Client Services',
    title: 'Condition Reports With Excellent Manners',
    body:
      'Private previews, freight consultations, reliquary storage guidance, and noncommittal answers regarding provenance are available upon written inquiry and adequate composure.',
  },
];

export const saleHighlights = [
  {
    eyebrow: 'Viewing Calendar',
    title: 'Preview Week Opens Under Controlled Candlelight',
    body:
      'Private viewings begin Monday at 10:00 with timed entry, hushed voices, and a strict no-touching policy except where touching would obviously worsen the joke.',
  },
  {
    eyebrow: 'House Advisory',
    title: 'Handling Guidance Issued Per Lot',
    body:
      'Lead aprons, velvet gloves, archival folios, polar containment, and spiritual counsel remain available depending on the object and the buyer’s level of optimism.',
  },
  {
    eyebrow: 'Collector Relations',
    title: 'Institutional Confidence, Human Consequences',
    body:
      'Our specialists will discuss storage, condition, freight, and reputational fallout in one polished conversation, which frankly feels like value.',
  },
];

export const lots: Lot[] = [
  {
    id: 'lot-1',
    slug: 'alexander-carburetor',
    lotNumber: 1,
    title: 'Nearly Mint Condition Steel Carburetor',
    subtitle: "From the Classic Bucephalus SE Limited Edition of '23",
    collectionLine: 'Attributed to Alexander III "the Great" of Macedon',
    image: '/images/alexander-carburetor.png',
    imageAlt:
      'A steel carburetor displayed like an imperial relic beside a helmet, bust, and sword.',
    teaser:
      'A mechanically unverified but spiritually aggressive carburetor with conquest-adjacent patina and the confidence of a seller who absolutely should not be trusted.',
    estimate: 'Estimate: 180,000 to 240,000 drachma-equivalent',
    era: 'Classical Antiquity',
    category: 'Mechanical Relic',
    riskLevel: 'Manageable',
    condition: [
      'Excellent overall, with light wear consistent with imperial use and prolonged exposure to dust, blood, glory, and long overland campaigns.',
      'Structurally sound, visually magnificent, and linked by folklore to a one-horsepower platform of unusual ambition.',
    ],
    provenance: [
      'Preserved through elite custodians, battlefield opportunists, minor royals, speculative dealers, and one deeply confident man in Thessaloniki.',
      'The house cannot authenticate every hand involved, but can admire the consistency of their nerve.',
    ],
    features: [
      'Authentic period steel construction',
      'Shelf presence bordering on military doctrine',
      'Conversation-starting qualities in the upper reaches of recorded history',
      'Patina substantial enough to imply empire',
    ],
    notes: [
      'Offered strictly as a collector artifact, not for installation in modern transport, scooters, rail systems, or anything exceeding one horse.',
      'Mechanical verification has been replaced by confidence, which historically has taken humanity surprisingly far.',
    ],
    storage: [
      'Display under low amber light with maps, bronze objects, and at least one person nearby prepared to say "remarkable."',
    ],
    shipping: [
      'Crated by specialists trained in handling sharp metal with delusions of grandeur.',
    ],
    idealFor: [
      'Collectors of rare imperial parts',
      'Historians with discretionary money',
      'Museums operating with relaxed internal controls',
    ],
    ctaLabel: 'Request Condition Report',
    status: 'Open for Inquiry',
    storageDifficulty: 'Modest',
    orientation: 'portrait',
    estimateValue: 240000,
    scandal: 78,
    featured: false,
  },
  {
    id: 'lot-2',
    slug: 'cleopatra-razor-head',
    lotNumber: 2,
    title: 'Lightly Used Foil Razor Head Replacement',
    subtitle: 'Single Previous User',
    collectionLine: 'From the Private Grooming Collection of Cleopatra VII Philopator',
    image: '/images/cleopatra-foil-head.png',
    imageAlt:
      'An aged foil razor head replacement posed on papyrus among Egyptian artifacts.',
    teaser:
      'An intimate royal grooming component allegedly used once, then preserved through dynasty collapse, opportunism, and deeply unreasonable certainty.',
    estimate: 'Estimate: 90,000 to 120,000 denarii',
    era: 'Late Hellenistic',
    category: 'Personal Effects',
    riskLevel: 'Manageable',
    condition: [
      'Excellent overall with minor mineral buildup consistent with hard Nile water and exemplary personal standards.',
      'The foil retains a serviceable edge and the quiet dignity of an object present for the end of an empire.',
    ],
    provenance: [
      "Removed from Cleopatra's private chambers; base unit, dock, and cable were regrettably lost during the burning of the Library of Alexandria.",
      'Subsequent custodians include clergy, dealers, and one extremely composed woman in Cairo.',
    ],
    features: [
      'Single previous user of formidable historical distinction',
      'Light Nile mineral deposits consistent with royal use',
      'Exceptionally intimate shelf presence',
      'A sentence nobody should ever be able to say out loud',
    ],
    notes: [
      'Not compatible with Braun or Philips handles, and fitting attempts are discouraged by both the house and the broader engineering community.',
      'Do not submerge in asp venom.',
    ],
    storage: [
      'Keep in a glass vitrine near gold surfaces, linen, and people who enjoy scandal in a museum voice.',
    ],
    shipping: [
      'Dispatched in a humidity-controlled vanity crate with tamper seals and legal euphemisms.',
    ],
    idealFor: [
      'Collectors of intimate royal artifacts',
      'Egyptologists with flexible ethics',
      'Anyone seeking to own an object that should not, by any reasonable measure, exist',
    ],
    ctaLabel: 'Register Interest',
    status: 'Open for Inquiry',
    storageDifficulty: 'Modest',
    orientation: 'portrait',
    estimateValue: 120000,
    scandal: 84,
    featured: false,
  },
  {
    id: 'lot-3',
    slug: 'curie-microwave',
    lotNumber: 3,
    title: 'Lightly Used Countertop Microwave Oven',
    subtitle: 'Single Previous User',
    collectionLine: 'From the Private Domestic Collection of Maria Sklodowska-Curie',
    image: '/images/curie-microwave.png',
    imageAlt:
      'A vintage microwave oven displayed in a dark laboratory setting with a suspicious green glow.',
    teaser:
      'A domestic appliance of Nobel-adjacent menace, faint ambient warmth, and the kind of provenance that makes insurers become briefly religious.',
    estimate: 'Estimate: 260,000 to 340,000 francs and waivers',
    era: 'Early Modern Science',
    category: 'Scientific Domesticity',
    riskLevel: 'Apocalyptic',
    condition: [
      'Presents well at a respectful distance. Exterior finish intact. Turntable operational. Keypad responsive.',
      'A faint warmth emanates from the chassis regardless of power status; the house attributes this to thermal memory and ends the conversation there.',
    ],
    provenance: [
      "Removed from 36 Quai de Bethune, Paris, after Curie's most productive period.",
      'Custodial history includes French government archivists, a speculative Paris dealer, a brief undocumented interval in Geneva, and one gentleman in Warsaw who handled it exclusively with tongs.',
    ],
    features: [
      'Single previous user of immeasurable scientific distinction',
      'Ambient luminescence consistent with provenance',
      'Arrives pre-warmed in every possible sense',
      'Shelf presence measurable with appropriate instrumentation',
    ],
    notes: [
      'Not recommended for food preparation, reheating, defrosting, domestic application, or remaining biologically ordinary.',
      'Extended warranty options were reviewed and declined by every participating insurer.',
    ],
    storage: [
      'Lead-lined container strongly recommended. Buyer assumes all responsibilities pertaining to glow.',
    ],
    shipping: [
      'Freight arranged separately with hazardous-materials couriers and plausible deniability paperwork.',
    ],
    idealFor: [
      'Collectors of landmark scientific artifacts',
      'Physicists with flexible risk tolerances',
      'Museums without adequate radiation monitoring',
    ],
    ctaLabel: 'Request Condition Report',
    status: 'Highly Advised Against',
    storageDifficulty: 'Ecclesiastical',
    orientation: 'portrait',
    estimateValue: 340000,
    scandal: 95,
    featured: false,
  },
  {
    id: 'lot-4',
    slug: 'jacobs-ladder-rung',
    lotNumber: 4,
    title: "Single Original Rung from the Ladder of Jacob's Dream",
    subtitle: 'Third Angel From The Bottom, Directionality Contested',
    collectionLine: 'From the Private Celestial Collection of the Patriarch Jacob, Later Israel',
    image: '/images/jacobs-ladder-rung.png',
    imageAlt:
      'A wooden ladder rung displayed on a velvet plinth with candles and a faint supernatural haze.',
    teaser:
      'A devotional fragment of celestial infrastructure with near-mint patina, strong vertical authority, and deeply inconvenient theological implications.',
    estimate: 'Estimate: 30 pieces of silver, reserve enforced',
    era: 'Patriarchal',
    category: 'Sacred Infrastructure',
    riskLevel: 'Concerning',
    condition: [
      'Near-mint celestial patina with subtle luminescence under moonlight or sincere prayer.',
      'Wood grain remains strong, with faint compression consistent with repeated angelic tread.',
    ],
    provenance: [
      'Materialised at Bethel, retained in the ether, then circulated through high priests, desert hermits, Byzantine relic acquisitors, Crusader opportunists, and a serene modern custodian in Jerusalem.',
      'Polished exclusively with sanctified olive oil until the present offering.',
    ],
    features: [
      'Authentic pre-Flood timber standards',
      'Direct association with the traffic of heaven',
      'Conversation-starting potential rated infinite among the elect',
      'May induce spontaneous prayer or abrupt life reassessment',
    ],
    notes: [
      'Not recommended for ladder use, ascension rituals, or integration into any modern rung-based apparatus.',
      'Compatibility with IKEA, Werner, or the finite world in general has not been tested and is theologically inadvisable.',
    ],
    storage: [
      'Display in a reliquary box with soft altar lighting and a contingency plan for sudden theophanies.',
    ],
    shipping: [
      'Released only with signature, reverence, and a transport crate rated for metaphysical interference.',
    ],
    idealFor: [
      'Collectors of biblical ephemera',
      'Theologians with flexible sourcing ethics',
      'Museums lacking adequate metaphysical security protocols',
    ],
    ctaLabel: 'Register Interest',
    status: 'Pending Ecclesiastical Review',
    storageDifficulty: 'Ecclesiastical',
    orientation: 'portrait',
    estimateValue: 300000,
    scandal: 88,
    featured: false,
  },
  {
    id: 'lot-5',
    slug: 'marian-fiat-cinquecento',
    lotNumber: 5,
    title: 'The Fiat Cinquecento',
    subtitle: 'Lightly Used Personal Transportation',
    collectionLine: 'From the Private Devotional Fleet of the Blessed Virgin Mary',
    image: '/images/marian-fiat-cinquecento.png',
    imageAlt:
      'A pale blue Fiat Cinquecento displayed in a candlelit devotional setting like a sacred motorcar.',
    teaser:
      'A pastel-blue devotional city car with immaculate handling, relic-grade atmosphere, and a truly indefensible relationship to chronology.',
    estimate: 'Estimate: 410,000 to 560,000 lire plus reverence',
    era: 'Sacred Modernity',
    category: 'Devotional Transport',
    riskLevel: 'Concerning',
    condition: [
      'Exceptionally preserved with a subtle ambient glow that may be residual grace or a minor electrical fault.',
      'The engine reportedly starts on the first Ave Maria. Dashboard air freshener remains miraculously current.',
    ],
    provenance: [
      'Delivered via divine fiat following Luke 1:38; later held by bishops, a Vatican garage attendant, opportunistic relic hunters, speculative Turin dealers, and a composed gentleman in Fatima.',
      'Never exceeded 50 km/h out of reverence.',
    ],
    features: [
      'Single previous driver of ineffable distinction',
      'Rear-engine miracle layout',
      'Fuel efficiency aligned with Franciscan poverty standards',
      'Exceptionally good city parking with eschatological overtones',
    ],
    notes: [
      'Not recommended for road use, commuting, grocery runs, or terrestrial transport recognised by modern authorities.',
      'Do not submerge in holy water. Risk of levitation, canonisation, or abrupt assumption of the vehicle mid-drive.',
    ],
    storage: [
      'Keep in a lead-lined reliquary garage under sanctuary lighting and low Gregorian chant.',
    ],
    shipping: [
      'White-glove enclosed transport with optional blessing on departure and arrival.',
    ],
    idealFor: [
      'Collectors of Marian ephemera',
      'Italian car enthusiasts with pious instincts',
      'Museums lacking adequate metaphysical parking policy',
    ],
    ctaLabel: 'Request Condition Report',
    status: 'Open for Inquiry',
    storageDifficulty: 'Specialist',
    orientation: 'landscape',
    estimateValue: 560000,
    scandal: 91,
    featured: false,
  },
  {
    id: 'lot-6',
    slug: 'cana-jar-fragment',
    lotNumber: 6,
    title: 'Lightly Used Stone Jar Fragment',
    subtitle: 'Containing Residue of the Water-Turned-Wine',
    collectionLine: 'From the Wedding Feast at Cana; later redeployed on the Sea of Galilee',
    image: '/images/cana-jar-fragment.png',
    imageAlt:
      'A poster-like catalogue image of a stone jar fragment associated with Cana, surrounded by ornate typographic annotations.',
    teaser:
      'A first-century shard allegedly linked to both the wedding at Cana and later miracle-grade buoyancy work, because restraint has no place here.',
    estimate: 'Estimate: 220,000 to 290,000 shekels in discreet consultation',
    era: 'Biblical',
    category: 'Miracle Hospitality',
    riskLevel: 'Concerning',
    condition: [
      'Stable vessel fragment with visible interior staining of a celebratory vintage character.',
      'Displays excellent tonal confidence and a level of narrative density rarely encountered outside scripture or sales copy.',
    ],
    provenance: [
      'Held to originate at Cana, retained through liturgical custody, Levantine dealing, and an aggressively convincing line of owners.',
      'Later tradition places it in a supporting role during an episode of personal buoyancy on the Sea of Galilee.',
    ],
    features: [
      'Authentic first-century shard status',
      'Trace Cana miracle residue',
      'Rated infinite for hangover-combating anecdotal power',
      'Exceptional typographic self-importance',
    ],
    notes: [
      'Not for drinking, aquatic use, or comparative testing against ordinary tableware.',
      'The house requests that buyers refrain from referring to it as premium miracle Tupperware in mixed company.',
    ],
    storage: [
      'Store under parchment-toned light beside a discrete decanter and one tasteful warning label.',
    ],
    shipping: [
      'Shipped via Onager Express with signature required upon landing.',
    ],
    idealFor: [
      'Collectors of unattainable biblical beverages',
      'Theologians with flexible sourcing ethics',
      'Museums lacking adequate miracle containment protocols',
    ],
    ctaLabel: 'Register Interest',
    status: 'Quietly Contested',
    storageDifficulty: 'Specialist',
    orientation: 'portrait',
    estimateValue: 290000,
    scandal: 82,
    featured: false,
  },
  {
    id: 'lot-7',
    slug: 'titanic-ice-cube',
    lotNumber: 7,
    title: 'Single Preserved Ice Cube',
    subtitle: 'Recovered from the Responsible Iceberg in the Sinking of RMS Titanic',
    collectionLine: 'An Acquisition of Catastrophic Cryogenic Significance',
    image: '/images/titanic-ice-cube.png',
    imageAlt:
      'A vintage-style poster for a preserved ice cube displayed in a case, tied to the Titanic iceberg.',
    teaser:
      'Frozen blame in display-ready form: a historically consequential cube with North Atlantic dignity and zero beverage permissions.',
    estimate: 'Estimate: 130,000 to 170,000 pounds sterling, not whisky',
    era: 'Edwardian',
    category: 'Maritime Evidence',
    riskLevel: 'Concerning',
    condition: [
      'Remarkably well preserved given age, provenance, and obvious thermodynamic hostility.',
      'No visible dilution, refreezing, adulteration, or interference by common freezer technologies.',
    ],
    provenance: [
      'Secured after the disaster by a discreet maritime observer of uncertain credentials and superior insulation methods.',
      'Later passed through Scandinavian cold-storage operators, a Belfast shipping family, a Southampton dealer, and a composed gentleman in Reykjavik.',
    ],
    features: [
      'Authentic frozen-water construction',
      'Direct association with the most famous iceberg in modern memory',
      'Conversation-starting potential best described as socially unhelpful',
      'Naturally cooled without intervention for most of its life',
    ],
    notes: [
      'Not recommended for drinks, reenactments, therapeutic use, or remarks such as "the original unsinkable cooler."',
      'Ptolemy & Partners accepts no liability for thawing, dripping, or the moral experience of owning frozen maritime blame.',
    ],
    storage: [
      'Arctic-grade display chamber with controlled light exposure, low vibration, and a complete absence of idiots.',
    ],
    shipping: [
      'Shipped exclusively via Onager Express Polar Division with immediate transfer to prepared cold storage strongly advised.',
    ],
    idealFor: [
      'Collectors of Titanic ephemera',
      'Maritime historians with flexible sourcing ethics',
      'Dinner hosts determined to derail a conversation forever',
    ],
    ctaLabel: 'Request Condition Report',
    status: 'Highly Advised Against',
    storageDifficulty: 'Ecclesiastical',
    orientation: 'portrait',
    estimateValue: 170000,
    scandal: 86,
    featured: false,
  },
  {
    id: 'lot-8',
    slug: 'arthur-robin-hood-tickets',
    lotNumber: 8,
    title: 'Pair of Museum Admission Tickets',
    subtitle: 'For the Dual Skeletal Sequence of King Arthur, Age 19 and Age 54',
    collectionLine: 'Or Possibly Robin Hood, Identity Uncertain; Osteological Continuity Assured',
    image: '/images/arthur-robin-hood-tickets.png',
    imageAlt:
      'A museum display image showing two skeletons labeled age 19 and age 54, framed as either King Arthur or possibly Robin Hood.',
    teaser:
      'Admission ephemera to a museum exhibit so conceptually unstable it managed to authenticate two complete skeletons of the same man at different ages, or perhaps an entirely different outlaw.',
    estimate: 'Estimate: 75,000 to 95,000 pounds and one skeptical curator',
    era: 'Medieval Romance',
    category: 'Legendary Ephemera',
    riskLevel: 'Manageable',
    condition: [
      'Ticket stock remains crisp with only minor edge wear consistent with decades of incredulous handling.',
      'Ink remains legible, including the most important curatorial phrase in the collection: "or possibly Robin Hood."',
    ],
    provenance: [
      'Retained from a regional museum exhibition of uncertain budget and immense confidence.',
      'Subsequent custodians include one archivist, two private collectors, a travelling lecturer, and an impeccably calm dealer who insisted the ambiguity improved the lot.',
    ],
    features: [
      'Direct association with two complete skeletons of the same legendary man at different ages',
      'Identity uncertainty preserved at no additional cost',
      'Museum-grade framing potential',
      'A curatorial disaster of exceptional decorative charm',
    ],
    notes: [
      'Offered as display-only ephemera. Tickets do not guarantee re-entry, factual stability, or resolution on whether the swords belong to Arthur or a well-equipped Robin Hood.',
      'Ideal for buyers who enjoy museums most when the labels begin to lie with confidence.',
    ],
    storage: [
      'Keep flat in archival housing or frame beside a very serious brass plaque and one baffled medievalist.',
    ],
    shipping: [
      'Sent in a rigid collector folio with humidity protection and optional tissue paper of unwarranted importance.',
    ],
    idealFor: [
      'Collectors of unstable medieval lore',
      'Museum professionals with unresolved emotional business',
      'Anyone seeking documentary proof that labels can, in fact, make things worse',
    ],
    ctaLabel: 'Register Interest',
    status: 'Quietly Contested',
    storageDifficulty: 'Modest',
    orientation: 'portrait',
    estimateValue: 95000,
    scandal: 80,
    featured: false,
  },
  ...acquisitions,
];
