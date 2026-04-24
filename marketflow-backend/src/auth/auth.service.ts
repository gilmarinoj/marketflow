import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { UsersService } from '../users/users.service';
import { ManagerError } from './../common/errors/manager.error';
import { OmitPassword } from 'src/common/types/users/omit-password.user';
import { AuthSessionEntity } from './entities/auth-session.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
    @InjectRepository(AuthSessionEntity)
    private readonly sessionRepository: Repository<AuthSessionEntity>,
  ) {}

  async register(createAuthDto: CreateAuthDto) {
    return this.usersService.create(createAuthDto);
  }

  async login(
    loginAuthDto: LoginAuthDto,
  ): Promise<{ user: OmitPassword; accessToken: string; refreshToken: string }> {
    const { email, password } = loginAuthDto;
    try {
      const user = await this.usersService.findOneByEmail(email);

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new ManagerError({
          type: 'BAD_REQUEST',
          message: 'Credentials not valid!',
        });
      }
      const { password: destructuring, ...rest } = user;

      // Access Token
      const accessToken = this.jwtService.sign(rest, {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: '15m',
      });

      // Refresh Token
      const refreshToken = this.jwtService.sign({ id: user.id }, {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: '7d',
      });

      // Store hashed refresh token in DB
      const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7);

      await this.sessionRepository.save({
        refreshToken: hashedRefreshToken,
        expiresAt,
        user: user,
      });

      return { user: rest, accessToken, refreshToken };
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }

  async refreshToken(token: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get('JWT_SECRET'),
      });

      const session = await this.sessionRepository.findOne({
        where: { user: { id: payload.id }, isActive: true },
        relations: ['user'],
        order: { createdAt: 'DESC' }, // Get latest session
      });

      if (!session) {
        throw new ManagerError({ type: 'UNAUTHORIZED', message: 'No session found!' });
      }

      const isTokenValid = await bcrypt.compare(token, session.refreshToken);
      if (!isTokenValid) {
        throw new ManagerError({ type: 'UNAUTHORIZED', message: 'Invalid token!' });
      }

      const { password: pw, ...userRest } = session.user;

      const accessToken = this.jwtService.sign(userRest, {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: '15m',
      });

      const nextRefreshToken = this.jwtService.sign({ id: session.user.id }, {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: '7d',
      });

      const hashedRefreshToken = await bcrypt.hash(nextRefreshToken, 10);
      await this.sessionRepository.update(session.id, {
        refreshToken: hashedRefreshToken,
      });

      return { accessToken, refreshToken: nextRefreshToken };
    } catch (error) {
      throw new ManagerError({ type: 'UNAUTHORIZED', message: 'Token refresh failed!' });
    }
  }

  async logout(userId: string) {
    try {
      await this.sessionRepository.update({ user: { id: userId } }, { isActive: false });
      return { message: 'Logged out successfully' };
    } catch (error) {
      ManagerError.createSignatureError(error.message);
    }
  }
}
