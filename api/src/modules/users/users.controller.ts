import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryDto } from '../../common/dto/query.dto';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() body: CreateUserDto) {
    return await this.usersService.createUser(body);
  }

  @Get()
  async list(@Query() query: QueryDto) {
    return await this.usersService.findUsers(query);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return await this.usersService.findById(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return await this.usersService.updateUser(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.usersService.softDelete(id);
    return { success: true } as const;
  }

  @Post(':id/restore')
  async restore(@Param('id') id: string) {
    await this.usersService.restore(id);
    return { success: true } as const;
  }
}
