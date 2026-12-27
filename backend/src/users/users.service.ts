import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './users.dto';
import * as bcrypt from 'bcrypt';

// O que a API devolve de um usuário: a senha, mesmo criptografada, nunca sai.
const CAMPOS_PUBLICOS = { id: true, name: true, email: true };
export type PublicUser = { id: string; name: string; email: string };

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<PublicUser> {
    const existing = await this.prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) throw new ConflictException('E-mail já cadastrado');
    if (!data.password || data.password.length < 6)
      throw new BadRequestException('Senha muito curta');
    if (!data.name) throw new BadRequestException('Nome é obrigatório');
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        name: data.name,
      },
      select: CAMPOS_PUBLICOS,
    });
  }

  async update(id: string, data: UpdateUserDto): Promise<PublicUser> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    if (data.email) {
      const existing = await this.prisma.user.findUnique({
        where: { email: data.email },
      });
      if (existing && existing.id !== id)
        throw new ConflictException('E-mail já cadastrado');
    }
    if (data.password && data.password.length < 6)
      throw new BadRequestException('Senha muito curta');
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return await this.prisma.user.update({
      where: { id },
      data,
      select: CAMPOS_PUBLICOS,
    });
  }

  async delete(id: string): Promise<PublicUser> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    return await this.prisma.user.delete({
      where: { id },
      select: CAMPOS_PUBLICOS,
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
