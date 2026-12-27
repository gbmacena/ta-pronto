import { ApiProperty, PartialType } from '@nestjs/swagger';
import { z } from 'zod';

export class IngredientSwaggerDto {
  @ApiProperty({ example: 'Arroz' })
  name!: string;

  @ApiProperty({ example: '2 xícaras' })
  quantity!: string;
}

export class CreateRecipeSwaggerDto {
  @ApiProperty({ example: 'Arroz de forno' })
  title!: string;

  @ApiProperty({ example: 'Receita deliciosa de arroz de forno.' })
  description!: string;

  @ApiProperty({ example: 'Misture tudo e leve ao forno.' })
  instructions!: string;

  @ApiProperty({
    example: 'ALMOCO',
    enum: ['CAFE', 'ALMOCO', 'JANTA', 'SOBREMESA', 'BEBIDA', 'LANCHE'],
  })
  category!: string;

  @ApiProperty({ type: [IngredientSwaggerDto] })
  ingredients!: IngredientSwaggerDto[];
}

export class UpdateRecipeSwaggerDto extends PartialType(
  CreateRecipeSwaggerDto,
) {}

const required = (message: string) =>
  z
    .string({ required_error: message, invalid_type_error: message })
    .trim()
    .min(1, message);

const CategorySchema = z.enum(
  ['CAFE', 'ALMOCO', 'JANTA', 'SOBREMESA', 'BEBIDA', 'LANCHE'],
  { errorMap: () => ({ message: 'Categoria inválida' }) },
);

export const CreateIngredientSchema = z.object({
  name: required('Nome do ingrediente é obrigatório'),
  quantity: required('Quantidade do ingrediente é obrigatória'),
});

export const CreateRecipeSchema = z.object({
  title: required('Nome da receita é obrigatório'),
  description: z.string().optional(),
  instructions: z.string().optional(),
  category: CategorySchema,
  ingredients: z.array(CreateIngredientSchema, {
    required_error: 'A receita deve ter pelo menos um ingrediente',
  }),
});
export type CreateRecipeDto = z.infer<typeof CreateRecipeSchema>;

export const UpdateRecipeSchema = CreateRecipeSchema.partial();
export type UpdateRecipeDto = z.infer<typeof UpdateRecipeSchema>;
