import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../app.module';
import { PrismaService } from '../prisma/prisma.service';

process.env.JWT_SECRET = 'segredo-de-teste';

// Uma receita da Ana. O banco é falso: aqui importa quem pode o quê.
const receita = { id: 'r1', title: 'Bolo', createdById: 'ana' };
const prisma = {
  recipe: {
    findUnique: jest.fn().mockResolvedValue(receita),
    create: jest.fn().mockResolvedValue(receita),
    update: jest.fn().mockResolvedValue(receita),
    delete: jest.fn().mockResolvedValue(receita),
  },
  user: {
    findUnique: jest.fn().mockResolvedValue({ id: 'ana' }),
    update: jest.fn().mockResolvedValue({ id: 'ana' }),
  },
};

describe('Permissões', () => {
  let app: INestApplication<App>;
  let ana: string;
  let bia: string;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .compile();
    app = module.createNestApplication();
    await app.init();
    const jwt = module.get(JwtService);
    ana = `Bearer ${jwt.sign({ sub: 'ana' })}`;
    bia = `Bearer ${jwt.sign({ sub: 'bia' })}`;
  });
  beforeEach(() => jest.clearAllMocks());
  afterAll(() => app.close());

  it('sem token ou com token vencido responde 401', async () => {
    const http = request(app.getHttpServer());
    const vencido = app
      .get(JwtService)
      .sign({ sub: 'ana' }, { expiresIn: '-1s' });
    await http.get('/recipes').expect(401);
    await http.put('/users/ana').send({ name: 'X' }).expect(401);
    await http
      .delete('/recipes/r1')
      .set('Authorization', `Bearer ${vencido}`)
      .expect(401);
    expect(prisma.recipe.delete).not.toHaveBeenCalled();
  });

  it('receita e conta de outra pessoa respondem 403', async () => {
    const http = request(app.getHttpServer());
    const como = { Authorization: bia };
    await http.put('/recipes/r1').set(como).send({ title: 'X' }).expect(403);
    await http.delete('/recipes/r1').set(como).expect(403);
    await http.put('/users/ana').set(como).send({ name: 'X' }).expect(403);
    await http.delete('/users/ana').set(como).expect(403);
    expect(prisma.recipe.update).not.toHaveBeenCalled();
    expect(prisma.recipe.delete).not.toHaveBeenCalled();
    expect(prisma.user.update).not.toHaveBeenCalled();
  });

  it('quem criou a receita consegue editar e excluir', async () => {
    const http = request(app.getHttpServer());
    const como = { Authorization: ana };
    await http.put('/recipes/r1').set(como).send({ title: 'X' }).expect(200);
    await http.delete('/recipes/r1').set(como).expect(200);
  });

  it('a receita criada é de quem está no token, não de quem vem no pedido', async () => {
    await request(app.getHttpServer())
      .post('/recipes')
      .set('Authorization', bia)
      .send({
        title: 'Bolo',
        description: '',
        instructions: '',
        category: 'CAFE',
        ingredients: [{ name: 'ovo', quantity: '1' }],
        createdById: 'ana',
      })
      .expect(201);
    const [[chamada]] = prisma.recipe.create.mock.calls as [
      [{ data: { createdById: string } }],
    ];
    expect(chamada.data.createdById).toBe('bia');
  });
});
