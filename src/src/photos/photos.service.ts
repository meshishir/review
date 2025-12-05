import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UploadPhotoDto } from './dto/uploadPhoto.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Photos, UploadPhotoSchema } from './schema/uploadPhotoSchema';
import { Model } from 'mongoose';


@Injectable()
export class PhotosService {
  constructor(@InjectModel(UploadPhotoSchema.name) private photoModel: Model<Photos>) { }

  async create(uploadPhotoDto: UploadPhotoDto): Promise<UploadPhotoSchema> {
    const { photoId } = uploadPhotoDto;
    const existingId = await this.photoModel.findOne({ photoId });
    if (existingId) throw new ConflictException("PhotoId already exist.")
    const newPhoto = new this.photoModel(uploadPhotoDto);
    console.log(newPhoto);
    return newPhoto.save();
  }

  findAll() {
    return `This action returns all photos`;
  }

  async findOne(PhotoId: string): Promise<Photos> {
    const photoId = Number(PhotoId);
    if (isNaN(photoId)) {
      throw new NotFoundException(`Invalid Photo ID: ${PhotoId}`);
    }

    const photo = await this.photoModel.findOne({ photoId });
    if (!photo) {
      throw new NotFoundException(`Photo with ID ${photoId} not found`);
    }

    return photo;
  }


  async remove(PhotoId: string): Promise<Photos> {
    const photoId = Number(PhotoId)
    if (isNaN(photoId)) {
      throw new NotFoundException(`Invalid Photo ID: ${PhotoId}`);
    }
    const photo = await this.photoModel.findOneAndDelete({ photoId })
    if (!photo) {
      throw new NotFoundException(`Photo with ID ${photoId} not found`);
    }
    return photo;
  }
}
