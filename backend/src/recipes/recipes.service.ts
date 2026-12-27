import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecipeDto, UpdateRecipeDto } from './recipes.dto';
import { Recipe, Favorite } from '@prisma/client';

// Sem ordem pedida, o Postgres joga a receita editada para o fim.
const BY_CREATION = { createdAt: 'asc' } as const;

@Injectable()
export class RecipesService {
  constructor(private prisma: PrismaService) {}

  async getAll(): Promise<Recipe[]> {
    return this.prisma.recipe.findMany({ orderBy: BY_CREATION });
  }

  async getAllWithFavorites(userId: string) {
    const recipes = await this.prisma.recipe.findMany({
      orderBy: BY_CREATION,
      include: {
        favorites: { where: { userId }, select: { id: true } },
        ingredients: true,
      },
    });

    return recipes.map((recipe) => ({
      ...recipe,
      userLiked: recipe.favorites.length > 0,
      favorites: undefined,
    }));
  }

  async getById(id: string): Promise<Recipe> {
    const recipe = await this.prisma.recipe.findUnique({ where: { id } });
    if (!recipe) throw new NotFoundException('Receita não encontrada');
    return recipe;
  }

  async getByIdWithFavorite(id: string, userId: string) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
      include: {
        ingredients: true,
        favorites: { where: { userId }, select: { id: true } },
      },
    });
    if (!recipe) throw new NotFoundException('Receita não encontrada');
    return {
      ...recipe,
      userLiked: recipe.favorites.length > 0,
      favorites: undefined,
    };
  }

  async create(userId: string, data: CreateRecipeDto): Promise<Recipe> {
    if (!data.ingredients || data.ingredients.length === 0) {
      throw new BadRequestException(
        'A receita deve ter pelo menos um ingrediente',
      );
    }
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) throw new NotFoundException('Usuário criador não encontrado');
    return this.prisma.recipe.create({
      data: {
        title: data.title,
        description: data.description,
        instructions: data.instructions,
        category: data.category,
        createdById: userId,
        ingredients: {
          create: data.ingredients,
        },
      },
    });
  }

  /** Só quem criou a receita pode editar ou excluir. */
  private async checkOwner(id: string, userId: string) {
    const recipe = await this.getById(id);
    if (recipe.createdById !== userId) {
      throw new ForbiddenException('Esta receita é de outra pessoa');
    }
  }

  async update(
    id: string,
    userId: string,
    data: UpdateRecipeDto,
  ): Promise<Recipe> {
    await this.checkOwner(id, userId);
    if (data.ingredients && data.ingredients.length === 0) {
      throw new BadRequestException(
        'A receita deve ter pelo menos um ingrediente',
      );
    }
    return this.prisma.recipe.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        instructions: data.instructions,
        category: data.category,
        ...(data.ingredients && {
          ingredients: {
            deleteMany: {},
            create: data.ingredients,
          },
        }),
      },
    });
  }

  async delete(id: string, userId: string): Promise<Recipe> {
    await this.checkOwner(id, userId);
    return this.prisma.recipe.delete({ where: { id } });
  }

  async addFavorite(recipeId: string, userId: string): Promise<Favorite> {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id: recipeId },
    });
    if (!recipe) throw new NotFoundException('Receita não encontrada');
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    const existing = await this.prisma.favorite.findUnique({
      where: { userId_recipeId: { userId, recipeId } },
    });
    if (existing) throw new ConflictException('Já está nos favoritos');
    return this.prisma.favorite.create({
      data: {
        recipe: { connect: { id: recipeId } },
        user: { connect: { id: userId } },
      },
    });
  }

  async removeFavorite(recipeId: string, userId: string) {
    const favorite = await this.prisma.favorite.findFirst({
      where: { recipeId, userId },
    });
    if (!favorite) {
      return;
    }
    await this.prisma.favorite.delete({ where: { id: favorite.id } });
  }

  async getFavoritesByUser(userId: string) {
    const favorites = await this.prisma.favorite.findMany({
      where: { userId },
      orderBy: { recipe: BY_CREATION },
      include: { recipe: { include: { ingredients: true } } },
    });
    return favorites.map((fav) => ({
      ...fav.recipe,
      userLiked: true,
    }));
  }

  async getByUser(userId: string) {
    return this.prisma.recipe.findMany({
      where: { createdById: userId },
      orderBy: BY_CREATION,
      include: { ingredients: true, favorites: true },
    });
  }
}
