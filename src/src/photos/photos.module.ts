import { Module } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { PhotosController } from './photos.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { uploadPhotoSchema, UploadPhotoSchema } from './schema/uploadPhotoSchema';

@Module({
  imports: [MongooseModule.forFeature([
    {
      name: UploadPhotoSchema.name,
      schema: uploadPhotoSchema
    }])],
  controllers: [PhotosController],
  providers: [PhotosService],
})
export class PhotosModule { }
