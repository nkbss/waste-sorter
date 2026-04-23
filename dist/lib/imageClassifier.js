"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.classifyImageBuffer = classifyImageBuffer;
const inference_1 = require("@huggingface/inference");
const hf = new inference_1.HfInference(process.env.HF_TOKEN ?? undefined);
const RULES = [
    {
        keywords: [
            "bottle", "can", "tin", "cardboard", "paper", "newspaper", "glass",
            "plastic", "carton", "aluminum", "magazine", "container", "box", "bag",
            "cup", "jar", "jug",
        ],
        category: "Recyclable",
        reason: "This item is made of recyclable material and can be processed at a recycling facility.",
        tips: ["Rinse before recycling", "Place in the blue recycling bin", "Remove caps and lids if required"],
    },
    {
        keywords: [
            "apple", "banana", "orange", "lemon", "food", "fruit", "vegetable",
            "plant", "leaf", "bread", "egg", "meat", "fish", "pizza", "mushroom",
            "corn", "broccoli", "carrot", "potato", "coffee", "salad",
        ],
        category: "Organic",
        reason: "This is organic material that can be composted and returned to the earth as nutrients.",
        tips: ["Place in compost bin", "Can be used for home composting", "Avoid mixing with non-organic waste"],
    },
    {
        keywords: ["battery", "paint", "chemical", "medicine", "bulb", "syringe", "lamp", "fluorescent"],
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
            "phone", "mobile", "computer", "laptop", "keyboard", "mouse", "cable",
            "charger", "television", "monitor", "printer", "camera", "remote",
            "electronic", "tablet", "headphone", "speaker", "router",
        ],
        category: "E-Waste",
        reason: "Electronic devices contain valuable materials and toxic components that require specialized recycling.",
        tips: [
            "Take to an e-waste recycling center",
            "Erase personal data before disposal",
            "Check manufacturer take-back programs",
        ],
    },
];
function mapToCategory(predictions) {
    for (const pred of predictions) {
        const label = pred.label.toLowerCase().replace(/_/g, " ");
        for (const rule of RULES) {
            if (rule.keywords.some((kw) => label.includes(kw))) {
                const score = Math.round(pred.score * 100);
                const confidence = score >= 50 ? "High" : score >= 20 ? "Medium" : "Low";
                return { category: rule.category, reason: rule.reason, tips: rule.tips, confidence, score };
            }
        }
    }
    return {
        category: "General Waste",
        reason: "This item does not fit other specific categories and should be placed in the general waste bin.",
        tips: [
            "Place in the general waste bin",
            "Check if any parts can be separated for recycling",
            "Consider reducing packaging waste",
        ],
        confidence: "Low",
        score: 40,
    };
}
async function classifyImageBuffer(buffer) {
    const blob = new Blob([new Uint8Array(buffer)], { type: "image/jpeg" });
    const predictions = await hf.imageClassification({
        model: "google/vit-base-patch16-224",
        data: blob,
    });
    const topLabel = predictions[0]?.label?.replace(/_/g, " ") ?? "unknown object";
    const { category, reason, tips, confidence, score } = mapToCategory(predictions);
    return {
        item_name: topLabel.split(",")[0].trim(),
        category,
        confidence,
        score,
        reason,
        disposal_tips: tips,
    };
}
//# sourceMappingURL=imageClassifier.js.map