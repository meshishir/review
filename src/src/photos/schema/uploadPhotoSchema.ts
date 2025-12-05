import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type Photos = UploadPhotoSchema & Document;

@Schema()
export class UploadPhotoSchema {
    @Prop()
    title: string;

    @Prop({ required: true, unique: true })
    photoId: number;

    @Prop({ required: true })
    url: string;

    @Prop({ minlength: 3 })
    name: string;

    @Prop({ maxlength: 30 })
    description: string;
}

export const uploadPhotoSchema = SchemaFactory.createForClass(UploadPhotoSchema);
