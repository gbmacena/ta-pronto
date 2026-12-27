import {
  Controller,
  Post,
  Body,
  Param,
  Put,
  Delete,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard, UserId } from '../auth/auth.guard';
import { PublicUser, UsersService } from './users.service';
import {
  CreateUserSchema,
  LoginSchema,
  UpdateUserSchema,
  CreateUserSwaggerDto,
  UpdateUserSwaggerDto,
} from './users.dto';
import { ZodError } from 'zod';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo usuário' })
  @ApiBody({ type: CreateUserSwaggerDto })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso.' })
  @ApiResponse({ status: 409, description: 'E-mail já cadastrado.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  async create(@Body() body: unknown): Promise<PublicUser> {
    try {
      const userData = CreateUserSchema.parse(body);
      return await this.usersService.create(userData);
    } catch (e) {
      if (e instanceof ZodError) {
        throw new BadRequestException(
          e.errors.map((err) => err.message).join(', '),
        );
      }
      if (e instanceof ConflictException) throw e;
      if (e instanceof BadRequestException) throw e;
      throw new BadRequestException('Erro ao criar usuário');
    }
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar usuário' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ type: UpdateUserSwaggerDto })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso.' })
  @ApiResponse({ status: 403, description: 'A conta é de outra pessoa.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  @ApiResponse({ status: 409, description: 'E-mail já cadastrado.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  async update(
    @Param('id') id: string,
    @UserId() userId: string,
    @Body() body: unknown,
  ): Promise<PublicUser> {
    if (id !== userId) {
      throw new ForbiddenException('Esta conta é de outra pessoa');
    }
    try {
      const userData = UpdateUserSchema.parse(body);
      return await this.usersService.update(id, userData);
    } catch (e) {
      if (e instanceof ZodError) {
        throw new BadRequestException(
          e.errors.map((err) => err.message).join(', '),
        );
      }
      if (e instanceof ConflictException) throw e;
      if (e instanceof NotFoundException) throw e;
      if (e instanceof BadRequestException) throw e;
      throw new BadRequestException('Erro ao atualizar usuário');
    }
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletar usuário' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Usuário deletado com sucesso.' })
  @ApiResponse({ status: 403, description: 'A conta é de outra pessoa.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  async delete(
    @Param('id') id: string,
    @UserId() userId: string,
  ): Promise<PublicUser> {
    if (id !== userId) {
      throw new ForbiddenException('Esta conta é de outra pessoa');
    }
    try {
      return await this.usersService.delete(id);
    } catch (e) {
      if (e instanceof NotFoundException) throw e;
      throw new BadRequestException('Erro ao deletar usuário');
    }
  }

  @Post('login')
  @ApiOperation({ summary: 'Login do usuário' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@email.com' },
        password: { type: 'string', example: '123456' },
      },
      required: ['email', 'password'],
    },
  })
  @ApiResponse({ status: 201, description: 'Login realizado com sucesso.' })
  @ApiResponse({ status: 400, description: 'E-mail ou senha inválidos.' })
  async login(@Body() body: unknown) {
    const login = LoginSchema.safeParse(body);
    if (!login.success) {
      throw new BadRequestException('E-mail e senha são obrigatórios');
    }
    const { email, password } = login.data;
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('E-mail ou senha inválidos');
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      throw new BadRequestException('E-mail ou senha inválidos');
    }
    const payload = { sub: user.id, email: user.email };
    const access_token = this.jwtService.sign(payload);
    return {
      access_token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}
