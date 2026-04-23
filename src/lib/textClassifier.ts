import { ClassificationResponse } from "./claude";

type WasteCategory = ClassificationResponse["category"];

interface Rule {
  keywords: string[];
  category: WasteCategory;
  reason: string;
  tips: string[];
}

const RULES: Rule[] = [
  {
    keywords: [
      // Bottles & cans
      "bottle", "plastic bottle", "glass bottle", "water bottle", "soda bottle",
      "beer bottle", "wine bottle", "sauce bottle", "shampoo bottle", "detergent bottle",
      "soda can", "beer can", "tin can", "aluminum can", "canned food", "spray can",
      // Paper & cardboard
      "cardboard", "cardboard box", "paper", "newspaper", "magazine", "book",
      "notebook", "envelope", "office paper", "wrapping paper", "paper bag",
      "paper cup", "paper plate", "paper towel roll", "toilet paper roll",
      "tissue box", "cereal box", "pizza box",
      // Cartons & containers
      "carton", "milk carton", "juice carton", "juice box", "tetra pak",
      "milk box", "egg carton",
      // Glass
      "glass jar", "glass bottle", "glass container", "jar", "mason jar",
      // Metal & foil
      "tin foil", "aluminum foil", "metal lid", "metal can", "steel can",
      "tin", "aluminum", "steel",
      // Plastic
      "plastic bag", "plastic container", "plastic cup", "plastic tray",
      "plastic wrap", "zip bag", "ziplock", "plastic box", "plastic lid",
      "plastic bottle cap", "yogurt container", "butter container",
      // Thai context
      "ขวดน้ำ", "กระป๋อง", "กล่องนม", "กระดาษ", "กล่องกระดาษ",
    ],
    category: "Recyclable",
    reason: "This item is made of recyclable material and can be processed at a recycling facility to make new products.",
    tips: ["Rinse before recycling", "Place in the blue recycling bin", "Remove caps and lids if required"],
  },
  {
    keywords: [
      // Direct terms
      "food waste", "food scrap", "food scraps", "organic waste", "kitchen waste",
      "compost", "compostable", "biodegradable", "organic",
      // Fruits
      "fruit", "fruit peel", "fruit core", "fruit seed",
      "apple", "apple core", "apple peel",
      "banana", "banana peel", "banana skin",
      "orange", "orange peel", "orange skin",
      "mango", "mango seed", "mango peel",
      "watermelon", "watermelon rind",
      "grape", "strawberry", "pineapple", "pineapple skin",
      "lemon", "lime", "peach", "pear", "cherry",
      "avocado", "avocado pit",
      // Vegetables
      "vegetable", "vegetable peel", "veggie", "veggies",
      "carrot", "carrot peel", "potato", "potato peel",
      "onion", "onion skin", "garlic", "garlic skin",
      "tomato", "cucumber", "lettuce", "spinach",
      "broccoli", "cauliflower", "cabbage", "celery",
      "corn", "corn cob", "corn husk",
      "mushroom", "pumpkin", "zucchini", "eggplant",
      // Cooked food
      "food", "leftover", "leftovers", "cooked food", "expired food",
      "rotten food", "spoiled food", "stale food",
      "rice", "cooked rice", "bread", "bread crust",
      "pasta", "noodle", "noodles", "soup",
      "meat", "cooked meat", "raw meat", "chicken", "pork", "beef", "fish",
      "seafood", "shrimp", "prawn",
      "egg", "egg shell", "eggshell", "boiled egg",
      // Drinks & grounds
      "coffee", "coffee grounds", "coffee filter",
      "tea", "tea bag", "tea leaves",
      // Garden
      "grass", "grass clipping", "leaves", "leaf", "dry leaves",
      "branch", "twig", "flower", "flowers", "plant", "weed",
      "garden waste", "yard waste", "soil",
      // Bones
      "bone", "chicken bone", "fish bone",
      // Thai context
      "เศษอาหาร", "เปลือกผลไม้", "ใบไม้", "ขยะอินทรีย์",
    ],
    category: "Organic",
    reason: "This is organic material that can be composted and returned to the earth as nutrients.",
    tips: ["Place in the organic/compost bin", "Can be used for home composting", "Avoid mixing with non-organic waste"],
  },
  {
    keywords: [
      // Batteries
      "battery", "batteries", "aa battery", "aaa battery", "lithium battery",
      "car battery", "rechargeable battery",
      // Chemicals & cleaning
      "chemical", "chemicals", "pesticide", "herbicide", "insecticide",
      "bleach", "cleaning product", "drain cleaner", "oven cleaner",
      "solvent", "paint thinner", "turpentine", "acetone", "nail polish remover",
      "glue", "super glue", "epoxy",
      // Paint
      "paint", "paint can", "spray paint", "primer", "varnish", "lacquer",
      // Medicine
      "medicine", "medication", "pills", "tablet", "capsule",
      "prescription", "drug", "antibiotic", "expired medicine",
      "syringe", "needle", "injection", "iv bag",
      // Bulbs
      "light bulb", "bulb", "fluorescent bulb", "fluorescent tube",
      "cfl bulb", "led bulb", "neon light",
      // Oils
      "motor oil", "engine oil", "cooking oil", "oil filter",
      "transmission fluid", "brake fluid",
      // Other hazardous
      "thermometer", "mercury", "asbestos", "ammonia",
      "fire extinguisher", "propane", "gas canister",
      "antifreeze", "coolant",
      // Thai context
      "ถ่านไฟฉาย", "ยาหมดอายุ", "สารเคมี",
    ],
    category: "Hazardous",
    reason: "This item contains hazardous materials that require special disposal to prevent environmental and health risks.",
    tips: [
      "Do not put in regular trash",
      "Take to a hazardous waste collection point",
      "Keep in original container if possible",
    ],
  },
  {
    keywords: [
      // Phones & computers
      "phone", "smartphone", "mobile phone", "iphone", "android",
      "laptop", "notebook computer", "macbook",
      "computer", "desktop", "desktop computer", "pc",
      "tablet", "ipad",
      // Peripherals
      "keyboard", "mouse", "trackpad",
      "monitor", "screen", "display",
      "printer", "scanner", "copier", "fax",
      "webcam", "microphone",
      // Entertainment
      "tv", "television", "smart tv",
      "radio", "stereo", "dvd player", "blu-ray",
      "game console", "playstation", "xbox", "nintendo",
      "speaker", "headphone", "earphone", "airpods", "earbuds",
      "amplifier",
      // Cables & accessories
      "cable", "charger", "power adapter", "power bank",
      "usb cable", "hdmi cable", "ethernet cable",
      "extension cord", "power strip",
      "usb", "usb drive", "flash drive", "memory card", "sd card",
      // Storage
      "hard drive", "ssd", "hdd", "external hard drive",
      // Networking
      "router", "modem", "network switch", "wifi router",
      // Cameras
      "camera", "digital camera", "action camera",
      "drone",
      // Small appliances
      "electric", "electronic", "circuit board", "motherboard",
      "remote control", "remote",
      "electric shaver", "hair dryer", "iron", "electric toothbrush",
      "smart watch", "smartwatch", "fitness tracker",
      "calculator",
      // Thai context
      "โทรศัพท์", "แล็ปท็อป", "คอมพิวเตอร์", "ขยะอิเล็กทรอนิกส์",
    ],
    category: "E-Waste",
    reason: "Electronic devices contain valuable materials and toxic components that require specialized recycling.",
    tips: [
      "Take to an e-waste recycling center",
      "Erase personal data before disposal",
      "Check manufacturer take-back programs",
    ],
  },
  {
    keywords: [
      // Foam & polystyrene
      "styrofoam", "foam", "polystyrene", "foam cup", "foam box", "foam tray",
      // Hygiene
      "tissue", "dirty tissue", "used tissue", "facial tissue",
      "napkin", "paper napkin",
      "diaper", "nappy", "baby diaper", "adult diaper",
      "sanitary pad", "tampon", "cotton swab", "q-tip",
      "wet wipe", "baby wipe",
      // Broken items
      "broken glass", "broken ceramic", "broken plate", "broken cup",
      "ceramic", "porcelain", "pottery",
      "mirror",
      // Rubber & leather
      "rubber", "rubber glove", "rubber band",
      "leather", "leather bag", "leather shoe",
      // Cigarettes
      "cigarette", "cigarette butt", "ashtray", "tobacco",
      // Wrappers & bags
      "crisp bag", "chip bag", "candy wrapper", "sweet wrapper",
      "snack bag", "plastic wrapper", "cling wrap",
      "straw", "plastic straw",
      "pen", "ballpoint pen", "marker",
      // Clothing & textiles (non-recyclable)
      "dirty cloth", "old cloth", "torn cloth",
      // Misc
      "toothbrush", "razor", "shaving razor",
      "broken toy",
      // Thai context
      "โฟม", "ทิชชู่", "ถุงขนม",
    ],
    category: "General Waste",
    reason: "This item cannot be recycled or composted and should be placed in the general waste bin.",
    tips: [
      "Place in the general waste bin",
      "Try to reduce usage of such items in the future",
      "Check if any parts can be separated for recycling",
    ],
  },
];

export function classifyByText(itemName: string): ClassificationResponse {
  const normalized = itemName.toLowerCase().trim();

  for (const rule of RULES) {
    const exactMatch = rule.keywords.some((kw) => normalized === kw);
    const partialMatch = !exactMatch && rule.keywords.some((kw) => normalized.includes(kw) || kw.includes(normalized));

    if (exactMatch || partialMatch) {
      return {
        item_name: itemName,
        category: rule.category,
        confidence: exactMatch ? "High" : "Medium",
        score: exactMatch ? 95 : 75,
        reason: rule.reason,
        disposal_tips: rule.tips,
      };
    }
  }

  return {
    item_name: itemName,
    category: "General Waste",
    confidence: "Low",
    score: 40,
    reason: "Could not determine a specific category for this item. When in doubt, place it in the general waste bin.",
    disposal_tips: [
      "Place in the general waste bin",
      "Check local waste guidelines for this item",
      "Consider contacting your local waste authority for advice",
    ],
  };
}
