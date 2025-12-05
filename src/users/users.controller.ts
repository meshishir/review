import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import mongoose from 'mongoose';
import { JwtGuard } from '../auth/constants/jwt.guard';
import { RolesGuard } from '../auth/constants/roles.guard';
import { Roles } from './Enum/roles.enum';
import { RolesRequired } from '../auth/constants/roles.decorater';
import { LocalAuthGuard } from '../auth/constants/local.guard';

@UseGuards(LocalAuthGuard)

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @RolesRequired(Roles.ADMIN)
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const isvalid = mongoose.isValidObjectId(id);
    if (!isvalid) throw new HttpException('Invalid Id', 400);
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  async updateUser(@Param("id") id: string, @Body() updateUser: UpdateUserDto) {
    const isvalid = mongoose.isValidObjectId(id);
    if (!isvalid) throw new HttpException('Invalid Id', 400);
    return this.usersService.update(id, updateUser);
  }

  // Handle PATCH /users (no id provided)
  @RolesRequired(Roles.ADMIN)
  @Patch()
  noIdPatch() {
    throw new HttpException('No Id found', 404);
  }

  @RolesRequired(Roles.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    const isvalid = mongoose.isValidObjectId(id);
    if (!isvalid) throw new HttpException('Invalid Id', 400);

    return this.usersService.remove(id);
  }

  // Handle DELETE /users (no id provided)
  @Delete()
  noIdDelete() {
    throw new HttpException('No Id found', 404);
  }
}
