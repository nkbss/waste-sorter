import {
  Controller, Post, Body, UploadedFile,
  UseInterceptors, BadRequestException,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ClassifyService } from "./classify.service";

@Controller("classify")
export class ClassifyController {
  constructor(private readonly classify: ClassifyService) {}

  @Post("image")
  @UseInterceptors(FileInterceptor("file", { limits: { fileSize: 5 * 1024 * 1024 } }))
  async image(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException("No file uploaded");
    if (!file.mimetype.startsWith("image/")) throw new BadRequestException("File must be an image");
    return this.classify.fromImage(file);
  }

  @Post("text")
  async text(@Body("item_name") itemName: string) {
    return this.classify.fromText(itemName);
  }
}
