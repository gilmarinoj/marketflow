import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { OmitPassword } from './../../common/types/users/omit-password.user';
import { UsersService } from '../../users/users.service';
import { ManagerError } from './../../common/errors/manager.error';
import { UserEntity } from './../../users/entities/user.entity';

const UNAUTHORIZED_ERROR = new ManagerError({
  type: 'UNAUTHORIZED',
  message: 'Unauthorized!',
});

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly logger = new Logger(AuthGuard.name);

  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeader(request);
    
    if (!token) {
      throw UNAUTHORIZED_ERROR;
    }
    
    try {
      const payload = await this.verifyToken(token);
      await this.getUser(payload.id);
      request['user'] = payload;
    } catch (error) {
      this.logger.error(`Auth failure: ${error.message}. Token part: ${token?.substring(0, 20)}...`);
      if (error instanceof ManagerError || error instanceof UnauthorizedException) {
        throw error;
      }
      
      ManagerError.createSignatureError('UNAUTHORIZED :: Invalid or malformed token');
    }

    return true;
  }

  private async verifyToken(token: string): Promise<OmitPassword> {
    try {
      const payload = await this.jwtService.verifyAsync<OmitPassword>(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });
      if (!payload.id) {
        throw new UnauthorizedException('Invalid token payload!');
      }
      return payload;
    } catch (error) {
      throw error; // Rethrow to be caught in canActivate
    }
  }

  private async getUser(userId: string): Promise<UserEntity> {
    const user = await this.usersService.findOne(userId);
    if (!user) {
      throw UNAUTHORIZED_ERROR;
    }
    return user;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
