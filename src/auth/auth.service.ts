import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Role, User } from '../users/user.entity';
import { LoginDto, RegisterDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto, token?: string) {
    // Seul un admin peut créer un admin
    if (dto.role === Role.ADMIN) {
      const payload = await this.jwt.verifyAsync(token ?? '').catch(() => null);
      if (payload?.role !== Role.ADMIN) throw new ForbiddenException('Réservé aux admins');
    }
    if (await this.users.findOneBy({ email: dto.email })) {
      throw new ConflictException('Email déjà utilisé');
    }
    const password = await bcrypt.hash(dto.password, 10);
    const user = await this.users.save({ ...dto, password, role: dto.role ?? Role.TECH });
    return { id: user.id, email: user.email, username: user.username, role: user.role };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findOne({
      where: { email: dto.email },
      select: { id: true, password: true, role: true },
    });
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }
    return { access_token: await this.jwt.signAsync({ sub: user.id, role: user.role }) };
  }
}