"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.classifyByText = classifyByText;
const RULES = [
    {
        keywords: [
            "bottle", "plastic bottle", "glass bottle", "water bottle", "soda can", "tin can",
            "aluminum can", "cardboard", "paper", "newspaper", "magazine", "carton", "milk carton",
            "juice box", "plastic bag", "glass jar", "tin foil", "aluminum foil", "metal lid",
        ],
        category: "Recyclable",
        reason: "This item is made of recyclable material and can be processed at a recycling facility.",
        tips: ["Rinse before recycling", "Place in the blue recycling bin", "Remove caps and lids if required"],
    },
    {
        keywords: [
            "food", "fruit", "vegetable", "meat", "fish", "bread", "rice", "leftover",
            "egg shell", "coffee grounds", "tea bag", "banana peel", "apple core",
            "orange peel", "grass", "leaves", "garden waste", "plant",
        ],
        category: "Organic",
        reason: "This is organic material that can be composted and returned to the earth as nutrients.",
        tips: ["Place in compost bin", "Can be used for home composting", "Avoid mixing with non-organic waste"],
    },
    {
        keywords: [
            "battery", "batteries", "paint", "paint can", "chemical", "pesticide",
            "medicine", "pills", "syringe", "needle", "fluorescent bulb", "light bulb",
            "cfl", "motor oil", "bleach", "cleaning product", "solvent",
        ],
        category: "Hazardous",
        reason: "This item contains hazardous materials that require special disposal to prevent environmental contamination.",
        tips: [
            "Do not put in regular trash",
            "Take to a hazardous waste collection point",
            "Keep in original container if possible",
        ],
    },
    {
        keywords: [
            "phone", "smartphone", "mobile", "laptop", "computer", "desktop", "tablet",
            "keyboard", "mouse", "monitor", "tv", "television", "printer", "scanner",
            "camera", "cable", "charger", "headphone", "speaker", "router", "modem",
            "hard drive", "usb", "electronic", "circuit board", "remote control",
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
            "styrofoam", "foam", "dirty tissue", "tissue", "napkin", "diaper",
            "ceramic", "broken glass", "mirror", "rubber", "leather", "cigarette",
            "crisp bag", "chip bag", "candy wrapper", "straw",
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
function classifyByText(itemName) {
    const normalized = itemName.toLowerCase().trim();
    for (const rule of RULES) {
        if (rule.keywords.some((kw) => normalized.includes(kw) || kw.includes(normalized))) {
            return {
                item_name: itemName,
                category: rule.category,
                confidence: "High",
                reason: rule.reason,
                disposal_tips: rule.tips,
            };
        }
    }
    return {
        item_name: itemName,
        category: "General Waste",
        confidence: "Low",
        reason: "Could not determine a specific category for this item. When in doubt, place it in the general waste bin.",
        disposal_tips: [
            "Place in the general waste bin",
            "Check local waste guidelines for this item",
            "Consider contacting your local waste authority for advice",
        ],
    };
}
//# sourceMappingURL=textClassifier.js.map