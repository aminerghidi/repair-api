import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtAuthGuard, Roles, RolesGuard } from '../auth/guards';
import { Role, User } from './user.entity';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(@InjectRepository(User) private users: Repository<User>) {}

  @Get('profile')
  @Roles(Role.ADMIN)
  profile(@Req() req: any) {
    return this.users.findOneBy({ id: req.user.sub });
  }
}