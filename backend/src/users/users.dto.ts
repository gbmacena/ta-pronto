import { ApiProperty, PartialType } from '@nestjs/swagger';
import { z } from 'zod';

const text = (message: string) =>
  z.string({ required_error: message, invalid_type_error: message });

export const CreateUserSchema = z.object({
  email: text('E-mail inválido').trim().email('E-mail inválido'),
  password: text('Senha muito curta').min(6, 'Senha muito curta'),
  name: text('Nome é obrigatório').trim().min(1, 'Nome é obrigatório'),
});
export type CreateUserDto = z.infer<typeof CreateUserSchema>;

export class CreateUserSwaggerDto {
  @ApiProperty({ example: 'user@email.com' })
  email!: string;

  @ApiProperty({ example: '123456' })
  password!: string;

  @ApiProperty({ example: 'João' })
  name!: string;
}

export const LoginSchema = z.object({
  email: z.string().trim().min(1),
  password: z.string().min(1),
});

export const UpdateUserSchema = CreateUserSchema.partial();
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

export class UpdateUserSwaggerDto extends PartialType(CreateUserSwaggerDto) {}
