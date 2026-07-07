import { GET } from '@/app/api/services/route';

describe('GET /api/services', () => {
  it('should return a JSON response with services array', async () => {
    const response = await GET();
    const data = await response.json();

    expect(data).toHaveProperty('services');
    expect(Array.isArray(data.services)).toBe(true);
  });

  it('should return at least one service', async () => {
    const response = await GET();
    const data = await response.json();

    expect(data.services.length).toBeGreaterThan(0);
  });

  it('should return services with required fields', async () => {
    const response = await GET();
    const data = await response.json();

    data.services.forEach(service => {
      expect(service).toHaveProperty('name');
      expect(service).toHaveProperty('department');
      expect(service).toHaveProperty('link');
      expect(typeof service.name).toBe('string');
      expect(typeof service.department).toBe('string');
      expect(typeof service.link).toBe('string');
    });
  });

  it('should return services with valid HTTPS links', async () => {
    const response = await GET();
    const data = await response.json();

    data.services.forEach(service => {
      expect(service.link).toMatch(/^https:\/\//);
    });
  });

  it('should include known government services', async () => {
    const response = await GET();
    const data = await response.json();
    const names = data.services.map(s => s.name);

    expect(names).toContain('Aadhaar Services');
    expect(names).toContain('DigiLocker');
  });
});
