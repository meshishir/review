import { IsNotEmpty, IsNumber, IsString, IsUrl, MaxLength, MinLength, Validate } from "class-validator"

export class UploadPhotoDto {
    @IsString()
    title: string

    @IsNumber()
    @IsNotEmpty()
    photoId: Number

    @IsUrl()
    @IsString()
    @IsNotEmpty()
    url: string

    @IsString()
    @MinLength(3)
    name: string

    @MaxLength(30)
    description: string
}
