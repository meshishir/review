import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { UploadPhotoDto } from './dto/uploadPhoto.dto';
import { UploadPhotoSchema } from './schema/uploadPhotoSchema';


@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) { }

  @Post()
  create(@Body() uploadPhotoDto: UploadPhotoDto) {
    return this.photosService.create(uploadPhotoDto);
  }

  @Get()
  findAll() {
    return this.photosService.findAll();
  }

  @Get(':photoId')
  findOne(@Param('photoId') photoId: string): Promise<UploadPhotoSchema> {
    return this.photosService.findOne(photoId);
  }



  @Delete(':photoId')
  remove(@Param('photoId') photoId: string): Promise<UploadPhotoSchema> {
    return this.photosService.remove(photoId);
  }
}
