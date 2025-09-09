import { Controller, Post, Body, UseGuards, Get, Query, ParseUUIDPipe, Param, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { ModuleTag } from 'src/auth/decorators/module-tag.decorator';
import { AppModuleName } from 'src/auth/enum/modules.enum';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { ModuleAccessGuard } from 'src/auth/guard/module-access.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { ListUsersDto } from './dto/list-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@UseGuards(JwtAuthGuard, ModuleAccessGuard)
@ModuleTag(AppModuleName.USERS)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }


  @Post('register')
  async register(@Body() dto: CreateUserDto): Promise<Omit<User, 'password'>> {
    const user = await this.usersService.createUser(dto)
    const { password, ...result } = user
    return result
  }


  @Get('list')
  async list(@Query() dto: ListUsersDto) {
    return this.usersService.listUsers(dto)
  }

  @Get(':id')
  async findById(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<User> {
    return this.usersService.findById(+id);
  }

  @Patch(':id')
  async update(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() dto: UpdateUserDto,
  ): Promise<User> {
    return this.usersService.updateUser(+id, dto);
  }

  @Patch(':id/toggle-estado')
  async toggleEstado(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<User> {
    return this.usersService.toggleStatus(+id);
  }

}
