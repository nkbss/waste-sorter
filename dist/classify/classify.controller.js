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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassifyController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const classify_service_1 = require("./classify.service");
let ClassifyController = class ClassifyController {
    constructor(classify) {
        this.classify = classify;
    }
    async image(file) {
        if (!file)
            throw new common_1.BadRequestException("No file uploaded");
        if (!file.mimetype.startsWith("image/"))
            throw new common_1.BadRequestException("File must be an image");
        return this.classify.fromImage(file);
    }
    async text(itemName) {
        return this.classify.fromText(itemName);
    }
};
exports.ClassifyController = ClassifyController;
__decorate([
    (0, common_1.Post)("image"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file", { limits: { fileSize: 5 * 1024 * 1024 } })),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClassifyController.prototype, "image", null);
__decorate([
    (0, common_1.Post)("text"),
    __param(0, (0, common_1.Body)("item_name")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClassifyController.prototype, "text", null);
exports.ClassifyController = ClassifyController = __decorate([
    (0, common_1.Controller)("classify"),
    __metadata("design:paramtypes", [classify_service_1.ClassifyService])
], ClassifyController);
//# sourceMappingURL=classify.controller.js.map