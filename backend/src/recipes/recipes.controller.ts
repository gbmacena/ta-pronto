import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  BadRequestException,
  NotFoundException,
  ConflictException,
  ForbiddenException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard, UserId } from '../auth/auth.guard';
import { RecipesService } from './recipes.service';
import {
  CreateRecipeSchema,
  UpdateRecipeSchema,
  CreateRecipeSwaggerDto,
  UpdateRecipeSwaggerDto,
} from './recipes.dto';
import { Recipe, Favorite } from '@prisma/client';
import { ZodError } from 'zod';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('recipes')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Get()
  @ApiOperation({
    summary: 'Listar receitas (todas ou só as suas favoritas)',
  })
  @ApiQuery({
    name: 'onlyFavorites',
    required: false,
    type: String,
    example: 'true',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de receitas retornada com sucesso.',
  })
  async getAll(
    @UserId() userId: string,
    @Query('onlyFavorites') onlyFavorites?: string,
  ): Promise<any[]> {
    if (onlyFavorites === 'true') {
      return this.recipesService.getFavoritesByUser(userId);
    }
    return this.recipesService.getAllWithFavorites(userId);
  }

  // Antes de ':id', senão "mine" seria lido como um id.
  @Get('mine')
  @ApiOperation({ summary: 'Listar receitas criadas por quem está logado' })
  @ApiResponse({ status: 200, description: 'Lista de receitas do usuário.' })
  async getMine(@UserId() userId: string) {
    return this.recipesService.getByUser(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar receita por ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Receita encontrada.' })
  @ApiResponse({ status: 404, description: 'Receita não encontrada.' })
  async getById(
    @Param('id') id: string,
    @UserId() userId: string,
  ): Promise<any> {
    return this.recipesService.getByIdWithFavorite(id, userId);
  }

  @Post()
  @ApiOperation({ summary: 'Criar nova receita' })
  @ApiBody({ type: CreateRecipeSwaggerDto })
  @ApiResponse({ status: 201, description: 'Receita criada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  async create(
    @UserId() userId: string,
    @Body() body: unknown,
  ): Promise<Recipe> {
    try {
      const recipeData = CreateRecipeSchema.parse(body);
      return await this.recipesService.create(userId, recipeData);
    } catch (e) {
      if (e instanceof ZodError) {
        throw new BadRequestException(
          e.errors.map((err) => err.message).join(', '),
        );
      }
      if (e instanceof NotFoundException) throw e;
      if (e instanceof BadRequestException) throw e;
      throw new BadRequestException('Erro ao criar receita');
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar receita' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ type: UpdateRecipeSwaggerDto })
  @ApiResponse({ status: 200, description: 'Receita atualizada com sucesso.' })
  @ApiResponse({ status: 403, description: 'A receita é de outra pessoa.' })
  @ApiResponse({ status: 404, description: 'Receita não encontrada.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  async update(
    @Param('id') id: string,
    @UserId() userId: string,
    @Body() body: unknown,
  ): Promise<Recipe> {
    try {
      const recipeData = UpdateRecipeSchema.parse(body);
      return await this.recipesService.update(id, userId, recipeData);
    } catch (e) {
      if (e instanceof ZodError) {
        throw new BadRequestException(
          e.errors.map((err) => err.message).join(', '),
        );
      }
      if (e instanceof NotFoundException) throw e;
      if (e instanceof ForbiddenException) throw e;
      if (e instanceof BadRequestException) throw e;
      throw new BadRequestException('Erro ao atualizar receita');
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar receita' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Receita deletada com sucesso.' })
  @ApiResponse({ status: 403, description: 'A receita é de outra pessoa.' })
  @ApiResponse({ status: 404, description: 'Receita não encontrada.' })
  async delete(
    @Param('id') id: string,
    @UserId() userId: string,
  ): Promise<Recipe> {
    try {
      return await this.recipesService.delete(id, userId);
    } catch (e) {
      if (e instanceof NotFoundException) throw e;
      if (e instanceof ForbiddenException) throw e;
      throw new BadRequestException('Erro ao deletar receita');
    }
  }

  @Post(':id/favorite')
  @ApiOperation({ summary: 'Adicionar receita aos favoritos' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 201, description: 'Receita favoritada com sucesso.' })
  @ApiResponse({
    status: 404,
    description: 'Receita ou usuário não encontrado.',
  })
  @ApiResponse({ status: 409, description: 'Já está nos favoritos.' })
  async addFavorite(
    @Param('id') recipeId: string,
    @UserId() userId: string,
  ): Promise<Favorite> {
    try {
      return await this.recipesService.addFavorite(recipeId, userId);
    } catch (e) {
      if (e instanceof NotFoundException) throw e;
      if (e instanceof ConflictException) throw e;
      throw new BadRequestException('Erro ao favoritar receita');
    }
  }

  @Delete(':id/favorite')
  @ApiOperation({ summary: 'Remover receita dos favoritos' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Receita removida dos favoritos.' })
  async removeFavorite(@Param('id') id: string, @UserId() userId: string) {
    return this.recipesService.removeFavorite(id, userId);
  }
}
