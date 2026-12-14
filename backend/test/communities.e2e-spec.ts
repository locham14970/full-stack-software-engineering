import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { CommunitiesModule } from '../src/core/communities/communities.module';

describe('CommunitiesController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [CommunitiesModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api/communities should return an empty array initially', async () => {
    await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200)
      .expect([]);
  });

  it('POST /api/communities should create a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Kakuma Youth Technology Community',
        description: 'A community for technology enthusiasts.',
        type: 'Technology',
      })
      .expect(201);

    expect(response.body).toMatchObject({
      id: 1,
      name: 'Kakuma Youth Technology Community',
      description: 'A community for technology enthusiasts.',
      type: 'Technology',
    });

    expect(response.body.createdAt).toBeDefined();
  });

  it('GET /api/communities?search=Kakuma should find a community', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Kakuma Youth Technology Community',
        description: 'A community for technology enthusiasts.',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities?search=Kakuma')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe(
      'Kakuma Youth Technology Community',
    );
  });

  it('GET /api/communities/:id should return a community', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Kakuma Youth Technology Community',
        description: 'A community for technology enthusiasts.',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities/1')
      .expect(200);

    expect(response.body.id).toBe(1);
    expect(response.body.name).toBe(
      'Kakuma Youth Technology Community',
    );
  });

  it('GET /api/communities/:id should return 404 when missing', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/999')
      .expect(404);
  });
});
