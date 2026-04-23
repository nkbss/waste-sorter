"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassifyService = void 0;
const common_1 = require("@nestjs/common");
const sharp = require("sharp");
const imageClassifier_1 = require("../lib/imageClassifier");
const textClassifier_1 = require("../lib/textClassifier");
const history_service_1 = require("../history/history.service");
let ClassifyService = class ClassifyService {
    constructor(history) {
        this.history = history;
    }
    async fromImage(file) {
        const jpeg = await sharp(file.buffer)
            .resize({ width: 1024, withoutEnlargement: true })
            .jpeg({ quality: 80 })
            .toBuffer();
        try {
            const classified = await (0, imageClassifier_1.classifyImageBuffer)(jpeg);
            const result = {
                ...classified,
                id: crypto.randomUUID(),
                created_at: new Date().toISOString(),
                image_base64: `data:image/jpeg;base64,${jpeg.toString("base64")}`,
            };
            this.history.add(result);
            return result;
        }
        catch (err) {
            console.error("[ClassifyService] fromImage error:", err);
            throw new common_1.BadGatewayException("Classification failed. Please try again.");
        }
    }
    async fromText(itemName) {
        if (!itemName?.trim())
            throw new common_1.BadRequestException("item_name is required");
        const classified = (0, textClassifier_1.classifyByText)(itemName.trim());
        const result = {
            ...classified,
            id: crypto.randomUUID(),
            created_at: new Date().toISOString(),
            search_query: itemName.trim(),
        };
        this.history.add(result);
        return result;
    }
};
exports.ClassifyService = ClassifyService;
exports.ClassifyService = ClassifyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [history_service_1.HistoryService])
], ClassifyService);
//# sourceMappingURL=classify.service.js.map