const request = require('supertest');
const app = require('../server');

describe('Sweet Shop Backend Server', () => {
  test('should start server successfully', async () => {
    const response = await request(app)
      .get('/')
      .expect(404); // Since we haven't defined any routes yet, 404 is expected
    
    expect(response.status).toBe(404);
  });

  test('should have CORS enabled', async () => {
    const response = await request(app)
      .options('/')
      .expect(204);
    
    expect(response.headers['access-control-allow-origin']).toBeDefined();
  });
});