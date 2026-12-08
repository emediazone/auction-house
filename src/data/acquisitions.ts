import type { Lot } from '../types';

// Numbers 9 and 13 are reserved. Keep printed lot numbers stable between sales.
const register: Array<Omit<Lot, 'id' | 'ctaLabel' | 'orientation' | 'featured' | 'image' | 'imageAlt' | 'provenance'> & Partial<Pick<Lot, 'image' | 'imageAlt' | 'provenance'>>> = [
  {
    "lotNumber": 10,
    "slug": "caesar-vest",
    "title": "Proof of Delivery, One Parcel",
    "subtitle": "Rome, 16 March, 44 BC. Ink on paper.",
    "collectionLine": "Consigned by the Estate of Gaius Julius Caesar",
    "image": "/images/caesar-delivery-slip.jpg",
    "imageAlt": "A folded courier slip addressed to Caesar. The handwritten Latin note reads “Relictum apud vicinum (Brutum).” The recipient signature line is empty.",
    "teaser": "Delivery slip for a stab-resistant vest ordered by Gaius Julius Caesar on 1 March. The courier records one unsuccessful attempt at the recipient’s address. Under “Disposition,” in a different hand: “Left with neighbor (Brutus).”",
    "estimate": "Estimate: 23 instalments of 10,000 sesterces",
    "category": "Documentary Ephemera",
    "era": "Late Republic",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Quietly Contested",
    "estimateValue": 230000,
    "scandal": 94,
    "condition": [
      "One fold. Recipient signature field blank."
    ],
    "features": [
      "One sheet, written on the recto only."
    ],
    "notes": [
      "Filed by the courier under completed deliveries."
    ],
    "storage": [
      "Store flat in a paper sleeve."
    ],
    "shipping": [
      "Dispatched between two sheets of board. Collection in person also available."
    ],
    "idealFor": [
      "Collectors of late Republican correspondence"
    ]
  },
  {
    "lotNumber": 11,
    "slug": "columbus-gps",
    "title": "Portable Satellite Navigation Unit, Windscreen Mount",
    "subtitle": "Still Insisting the Destination Is India",
    "collectionLine": "From the Flagship Santa María, Expedition of Cristoforo Colombo, 1492",
    "teaser": "A navigation device of unwavering conviction and catastrophic accuracy, last heard announcing \"You have arrived\" to an entire hemisphere that begged to differ.",
    "estimate": "Estimate: 140,000 to 180,000 maravedís, subject to recalculation",
    "category": "Mechanical Relic",
    "era": "Age of Discovery",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Open for Inquiry",
    "estimateValue": 180000,
    "scandal": 81,
    "condition": [
      "Suction cup holds. The voice remains certain."
    ],
    "features": [
      "Original windscreen mount; windscreen not supplied"
    ],
    "notes": [
      "Recalculation may require a second hemisphere."
    ],
    "storage": [
      "Store with the map facing west."
    ],
    "shipping": [
      "Dispatched with written directions."
    ],
    "idealFor": [
      "Drivers who dislike being contradicted"
    ]
  },
  {
    "lotNumber": 12,
    "slug": "socrates-exercise-regimen",
    "title": "The Secret Exercise Regimen of Socrates",
    "subtitle": "The complete, unabridged regimen in one sealed envelope",
    "collectionLine": "Hidden by Aristotle; buried by his heirs in a cellar at Scepsis",
    "teaser": "Ladies and gentlemen, this is the big one. How did a barefoot stonemason’s son stay in fighting shape into his seventies? He survived three military campaigns. He outlasted every drinking partner in Athens. He kept going until the state itself had to step in.",
    "estimate": "Estimate: 250,000 to 400,000 drachmas",
    "category": "Legendary Ephemera",
    "era": "Classical Antiquity",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Open for Inquiry",
    "estimateValue": 400000,
    "scandal": 83,
    "image": "/images/socrates-scroll.jpg",
    "imageAlt": "A wax-sealed papyrus scroll in a stock illustration. The bidder receives an envelope.",
    "condition": [
      "Envelope sealed. Our experts have verified every word."
    ],
    "provenance": [
      "Aristotle, his intellectual grandson, stole the regimen, sealed it in a jar, and told no one. He named his own school the Peripatetics, the walkers, and then mostly sat on the porch.",
      "Today, for the first time in recorded history, Ptolemy & Partners breaks the seal."
    ],
    "features": [
      "Contents of the envelope: “Walk around. Ask questions.”",
      "That is the whole regimen. That is what Aristotle buried."
    ],
    "notes": [
      "No refunds. You could have worked this out yourself, which, frankly, was always the point.",
      "The regimen may be shared freely after purchase, though Ptolemy & Partners recommends you charge for it. We did.",
      "The jar is not included. The jar is Lot 13."
    ],
    "storage": [
      "File under Physical Education. Cross-reference Philosophy."
    ],
    "shipping": [
      "One sealed envelope. Stock image for illustration purposes only. Actual item may vary."
    ],
    "idealFor": [
      "Anyone with a quarter of a million drachmas and an afternoon free"
    ]
  },
  {
    "lotNumber": 14,
    "slug": "diogenes-lantern",
    "title": "Rechargeable LED Lantern, 1,200 Lumens",
    "subtitle": "Search Mode Engaged Since the 4th Century BC",
    "collectionLine": "From the Private Barrel of Diogenes of Sinope",
    "teaser": "Daylight-grade light carried through the Athenian agora at noon. The battery outlasted the search, and the search outlasted the owner. The house will not pretend that the saleroom improves the odds.",
    "estimate": "Estimate: one honest man, or 60,000 drachmae failing that",
    "category": "Personal Effects",
    "era": "Classical Antiquity",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Open for Inquiry",
    "estimateValue": 60000,
    "scandal": 73,
    "condition": [
      "Lens clear. No successful identifications recorded."
    ],
    "features": [
      "Noon setting and original barrel hook"
    ],
    "notes": [
      "Inspection in the presence of the auctioneer is inconclusive."
    ],
    "storage": [
      "Hang above an empty chair."
    ],
    "shipping": [
      "Packed before daylight."
    ],
    "idealFor": [
      "Ethics departments with an equipment budget"
    ]
  },
  {
    "lotNumber": 15,
    "slug": "sisyphus-tracker",
    "title": "Wrist-Worn Fitness Tracker",
    "subtitle": "Lifetime Ascent: Infinite. Net Elevation Gain: Zero.",
    "collectionLine": "From the Underworld Training Programme of Sisyphus, King of Ephyra",
    "teaser": "A wearable of heroic endurance and tragic data. The screen is permanently frozen on the message \"Almost there!\"",
    "estimate": "Estimate: 85,000 to 110,000 obols, payable to Charon",
    "category": "Legendary Ephemera",
    "era": "Mythic",
    "riskLevel": "Concerning",
    "storageDifficulty": "Specialist",
    "status": "Highly Advised Against",
    "estimateValue": 110000,
    "scandal": 90,
    "condition": [
      "Strap worn smooth. The congratulatory animation has never played."
    ],
    "features": [
      "One hill; unlimited laps"
    ],
    "notes": [
      "The lifetime guarantee is currently being tested."
    ],
    "storage": [
      "Keep charger at the foot of the hill."
    ],
    "shipping": [
      "Courier will attempt redelivery indefinitely."
    ],
    "idealFor": [
      "Runners whose personal best is yesterday"
    ]
  },
  {
    "lotNumber": 16,
    "slug": "icarus-sunscreen",
    "title": "Bottle of SPF 50 Sunscreen, Factory Sealed",
    "subtitle": "Water-Resistant; Wax-Resistance Not Claimed",
    "collectionLine": "From the Flight Kit of Icarus, Son of Daedalus",
    "teaser": "Packed by a father who planned for everything except his son. The house concedes that it would not have helped with the wax. It would have helped with the face.",
    "estimate": "Estimate: 45,000 to 60,000 drachmae, payable before takeoff",
    "category": "Personal Effects",
    "era": "Mythic",
    "riskLevel": "Concerning",
    "storageDifficulty": "Modest",
    "status": "Open for Inquiry",
    "estimateValue": 60000,
    "scandal": 79,
    "condition": [
      "Foil under cap unbroken. Directions legible at sea level."
    ],
    "features": [
      "Original seal and optimistic application schedule"
    ],
    "notes": [
      "The flight kit did not contain a second bottle."
    ],
    "storage": [
      "Keep out of direct sunlight."
    ],
    "shipping": [
      "Surface freight, at the insistence of the estate."
    ],
    "idealFor": [
      "Parents who keep the receipt"
    ]
  },
  {
    "lotNumber": 17,
    "slug": "moses-screen-protector",
    "title": "Tempered Glass Screen Protector, Shattered",
    "subtitle": "Fitted to the First Edition Tablets, Mount Sinai",
    "collectionLine": "From the Personal Effects of Moses, Lawgiver",
    "teaser": "A protective accessory of excellent clarity and total failure, recovered at the foot of the mountain shortly after the owner saw the calf. Warranty claim denied: damage caused by the user in a fit of righteous anger.",
    "estimate": "Estimate: 10 shekels per commandment, reserve enforced",
    "category": "Sacred Infrastructure",
    "era": "Biblical",
    "riskLevel": "Concerning",
    "storageDifficulty": "Ecclesiastical",
    "status": "Pending Ecclesiastical Review",
    "estimateValue": 100,
    "scandal": 93,
    "condition": [
      "Glass in several pieces. Application tab still attached."
    ],
    "features": [
      "Ten ruled spaces; no surviving return label"
    ],
    "notes": [
      "The replacement tablets had to be obtained in person."
    ],
    "storage": [
      "Keep both halves in the same archive sleeve."
    ],
    "shipping": [
      "No delivery to mountain summits."
    ],
    "idealFor": [
      "Warranty arbitrators"
    ]
  },
  {
    "lotNumber": 18,
    "slug": "mrs-lot-salt-shaker",
    "title": "Ceramic Salt Shaker, Filled from Original Source",
    "subtitle": "Contents: Mrs. Lot (Partial)",
    "collectionLine": "From the Household of Lot, Formerly of Sodom",
    "teaser": "A tabletop condiment of startling provenance and regrettable seasoning. Bidders are asked not to look back at it during viewing, for reasons set out in Genesis 19:26.",
    "estimate": "Estimate: 40,000 to 55,000 shekels and a strong stomach",
    "category": "Miracle Hospitality",
    "era": "Biblical",
    "riskLevel": "Concerning",
    "storageDifficulty": "Ecclesiastical",
    "status": "Quietly Contested",
    "estimateValue": 55000,
    "scandal": 91,
    "condition": [
      "Ceramic glaze intact. The catalogue department declined to weigh the contents twice."
    ],
    "features": [
      "Perforated lid and a single place setting"
    ],
    "notes": [
      "The estate expressly forbids refills."
    ],
    "storage": [
      "Keep dry and facing forward."
    ],
    "shipping": [
      "Upright transit only."
    ],
    "idealFor": [
      "Collectors of incomplete family services"
    ]
  },
  {
    "lotNumber": 19,
    "slug": "nero-smoke-detector",
    "title": "Ionization Smoke Detector, Battery Removed",
    "subtitle": "Has Never Once Chirped",
    "collectionLine": "From the Domus Aurea Fittings of Nero Claudius Caesar, Rome",
    "teaser": "A safety device of immaculate silence. It has had an empty battery compartment since 18 July AD 64 and comes with a note in imperial purple: \"Kept going off while I was practising.\"",
    "estimate": "Estimate: 300,000 to 400,000 sesterces; lyre not included",
    "category": "Scientific Domesticity",
    "era": "Early Imperial",
    "riskLevel": "Apocalyptic",
    "storageDifficulty": "Specialist",
    "status": "Highly Advised Against",
    "estimateValue": 400000,
    "scandal": 97,
    "condition": [
      "Housing clean. Battery contacts entirely undisturbed."
    ],
    "features": [
      "Original ceiling bracket and handwritten rehearsal note"
    ],
    "notes": [
      "Offered as theatre memorabilia, not as a working alarm."
    ],
    "storage": [
      "Display apart from working safety equipment."
    ],
    "shipping": [
      "Battery not included, by imperial request."
    ],
    "idealFor": [
      "Conservatories with an independent fire marshal"
    ]
  },
  {
    "lotNumber": 20,
    "slug": "van-gogh-earbud",
    "title": "Wireless Earbud, Right Unit Only",
    "subtitle": "The Left Deemed Surplus to Requirements, December 1888",
    "collectionLine": "From the Arles Studio of Vincent van Gogh",
    "teaser": "An audio component of vivid sound and lopsided history, sold without its partner. The owner gave the left one away under circumstances the house would rather discuss in person.",
    "estimate": "Estimate: 50,000 to 70,000 guilders, sold as single",
    "category": "Personal Effects",
    "era": "Post-Impressionist",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Open for Inquiry",
    "estimateValue": 70000,
    "scandal": 77,
    "condition": [
      "Right channel clear. Charging case shows a trace of yellow paint."
    ],
    "features": [
      "Single earpiece and a studio inventory number"
    ],
    "notes": [
      "Stereo demonstration unavailable."
    ],
    "storage": [
      "Store in the right-hand recess."
    ],
    "shipping": [
      "Sent as one piece, at the pair rate."
    ],
    "idealFor": [
      "Collectors of the Arles period"
    ]
  },
  {
    "lotNumber": 21,
    "slug": "newton-helmet",
    "title": "Cycling Helmet, Size Large",
    "subtitle": "Acquired One Apple Too Late",
    "collectionLine": "From the Woolsthorpe Orchard of Sir Isaac Newton",
    "teaser": "Protective headwear left unworn on the most productive afternoon in the history of physics. The house notes that, had it been worn, we would all still be floating.",
    "estimate": "Estimate: 60,000 to 80,000 guineas, accelerating",
    "category": "Scientific Domesticity",
    "era": "Early Modern Science",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Open for Inquiry",
    "estimateValue": 80000,
    "scandal": 75,
    "condition": [
      "No impact marks. Chin strap still at its factory setting."
    ],
    "features": [
      "Unblemished crown and an orchard inventory tag"
    ],
    "notes": [
      "Apples shown in earlier catalogues were props."
    ],
    "storage": [
      "Do not hang from a fruit-bearing branch."
    ],
    "shipping": [
      "Standard terrestrial delivery."
    ],
    "idealFor": [
      "Physicists with unusually tidy orchards"
    ]
  },
  {
    "lotNumber": 22,
    "slug": "achilles-heel-insert",
    "title": "Gel Heel Insert, Still in Its Blister Pack",
    "subtitle": "One supplied. One required.",
    "collectionLine": "From the personal effects of Achilles, son of Thetis",
    "teaser": "A single heel cushion, precisely sized and never fitted. A note from his mother is folded under the plastic.",
    "estimate": "Estimate: 30,000 to 45,000 drachmae, receipt enclosed",
    "category": "Personal Effects",
    "era": "Mythic",
    "riskLevel": "Manageable",
    "storageDifficulty": "Modest",
    "status": "Quietly Contested",
    "estimateValue": 45000,
    "scandal": 89,
    "condition": [
      "Unopened. No impression of a heel on the gel."
    ],
    "features": [
      "Original blister pack, one insert, one handwritten note."
    ],
    "notes": [
      "The note reads, in full: “Just wear it.”"
    ],
    "storage": [
      "Keep the note with the insert. It has already been separated from the intended reader."
    ],
    "shipping": [
      "Address supplied twice by his mother."
    ],
    "idealFor": [
      "Anyone who has ever packed something for a grown child"
    ]
  }
];

export const acquisitions: Lot[] = register.map(entry => ({
  id: `lot-${entry.lotNumber}`,
  orientation: 'portrait',
  ctaLabel: 'Request Condition Report',
  featured: [10, 15, 17].includes(entry.lotNumber),
  image: `/images/${entry.slug}.jpg`,
  imageAlt: `Auction poster: ${entry.title}. ${entry.subtitle}`,
  provenance: [entry.collectionLine],
  ...entry,
}));
