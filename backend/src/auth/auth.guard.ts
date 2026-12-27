import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  createParamDecorator,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

type AuthRequest = Request & { userId: string };

/** Só passa com um token válido, e guarda na requisição de quem ele é. */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Entre na sua conta para continuar');
    }
    try {
      const { sub } = await this.jwtService.verifyAsync<{ sub: string }>(token);
      request.userId = sub;
      return true;
    } catch {
      throw new UnauthorizedException('Sua sessão acabou');
    }
  }
}

/** Id de quem está logado, tirado do token pelo AuthGuard. */
export const UserId = createParamDecorator(
  (_: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<AuthRequest>().userId,
);
