// tests/unit/api/submit.test.ts
// Tests the submit API route's validation and rate-limiting logic in isolation.
// Full integration tests (with DB) live in tests/integration/ (Phase 2).

import { POST } from '@/app/api/submit/route';
import { NextRequest } from 'next/server';

function makeRequest(body: unknown, ip = '1.2.3.4'): NextRequest {
  return new NextRequest('http://localhost/api/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

describe('POST /api/submit', () => {
  describe('validation', () => {
    it('returns 422 when name is missing', async () => {
      const req = makeRequest({ address: '44 KG 548 St', type: 'cafe' }, '10.0.0.1');
      const res = await POST(req);
      expect(res.status).toBe(422);
    });

    it('returns 422 when name is too short', async () => {
      const req = makeRequest({ name: 'A', address: '44 KG 548 St' }, '10.0.0.2');
      const res = await POST(req);
      expect(res.status).toBe(422);
    });

    it('returns 422 when address is missing', async () => {
      const req = makeRequest({ name: 'My Cafe' }, '10.0.0.3');
      const res = await POST(req);
      expect(res.status).toBe(422);
    });

    it('returns 422 when address is too short', async () => {
      const req = makeRequest({ name: 'My Cafe', address: 'AB' }, '10.0.0.4');
      const res = await POST(req);
      expect(res.status).toBe(422);
    });

    it('returns 422 for invalid email', async () => {
      const req = makeRequest({
        name: 'Valid Name',
        address: 'Valid Address Here',
        submitterEmail: 'not-an-email',
      }, '10.0.0.5');
      const res = await POST(req);
      expect(res.status).toBe(422);
    });

    it('returns 400 for invalid JSON', async () => {
      const req = new NextRequest('http://localhost/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.6' },
        body: 'not json {{{',
      });
      const res = await POST(req);
      expect(res.status).toBe(400);
    });
  });

  describe('successful submission', () => {
    it('returns 201 with valid minimal payload', async () => {
      const req = makeRequest({
        name: 'Test Cafe',
        address: '123 Test Street, Kigali',
      }, '10.1.0.1');
      const res = await POST(req);
      expect(res.status).toBe(201);
      const body = await res.json();
      expect(body.status).toBe('PENDING');
    });

    it('returns 201 with full payload including optional fields', async () => {
      const req = makeRequest({
        name: 'Full Cafe',
        address: '456 Full Street, Kacyiru, Kigali',
        type: 'cafe',
        notes: 'Great WiFi and power backup. Very quiet on weekdays.',
        submitterEmail: 'test@example.com',
      }, '10.1.0.2');
      const res = await POST(req);
      expect(res.status).toBe(201);
    });
  });

  describe('rate limiting', () => {
    it('returns 429 after 3 submissions from the same IP', async () => {
      const ip = '192.168.99.99';
      const validBody = { name: 'Rate Test Cafe', address: 'Rate Test Address Here' };

      // First 3 should succeed
      for (let i = 0; i < 3; i++) {
        const req = makeRequest(validBody, ip);
        const res = await POST(req);
        expect(res.status).toBe(201);
      }

      // 4th should be rate-limited
      const req = makeRequest(validBody, ip);
      const res = await POST(req);
      expect(res.status).toBe(429);
    });

    it('does NOT rate-limit different IPs independently', async () => {
      const validBody = { name: 'Independent Test', address: 'Valid Address Here' };

      const res1 = await POST(makeRequest(validBody, '172.16.1.1'));
      const res2 = await POST(makeRequest(validBody, '172.16.1.2'));

      expect(res1.status).toBe(201);
      expect(res2.status).toBe(201);
    });
  });
});
