// app/api/submit/route.ts
// Spot submission API route.
// Phase 1: Validates input with Zod, returns success (no DB write yet).
// Phase 2: Adds Prisma write + Vercel KV rate limiting + Resend email notification.

import { NextRequest, NextResponse } from 'next/server';

// Inline Zod-equivalent validation for Phase 1 (no Zod installed yet)
// Phase 2: Replace with `import { SubmissionSchema } from '@/lib/validations/submission'`
function validateSubmission(body: unknown): { valid: boolean; error?: string } {
  if (!body || typeof body !== 'object')
    return { valid: false, error: 'Invalid request body' };

  const b = body as Record<string, unknown>;

  if (!b.name || typeof b.name !== 'string' || b.name.trim().length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }
  if (!b.address || typeof b.address !== 'string' || b.address.trim().length < 5) {
    return { valid: false, error: 'Address must be at least 5 characters' };
  }
  if (b.name.toString().length > 100) {
    return { valid: false, error: 'Name must be under 100 characters' };
  }
  if (b.address.toString().length > 200) {
    return { valid: false, error: 'Address must be under 200 characters' };
  }
  if (b.notes && typeof b.notes === 'string' && b.notes.length > 1000) {
    return { valid: false, error: 'Notes must be under 1000 characters' };
  }
  if (b.submitterEmail && typeof b.submitterEmail === 'string') {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(b.submitterEmail)) {
      return { valid: false, error: 'Invalid email address' };
    }
  }

  return { valid: true };
}

// Simple in-memory rate limiter for Phase 1
// Phase 2: Replace with Vercel KV distributed rate limiter
const ipSubmissions = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1000; // 24 hours
  const maxPerWindow = 3;

  const record = ipSubmissions.get(ip);

  if (!record || record.resetAt < now) {
    ipSubmissions.set(ip, { count: 1, resetAt: now + windowMs });
    return true; // allowed
  }

  if (record.count >= maxPerWindow) {
    return false; // rate limited
  }

  record.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  // Get client IP
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '127.0.0.1';

  // Rate limit: 3 submissions per IP per 24h
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Submission limit reached. You can submit up to 3 spots per day.' },
      { status: 429 }
    );
  }

  // Parse body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  // Validate
  const { valid, error } = validateSubmission(body);
  if (!valid) {
    return NextResponse.json({ error }, { status: 422 });
  }

  // Phase 1: Log to console (Phase 2: write to DB)
  // console.log('[submission]', {
  //   ip,
  //   timestamp: new Date().toISOString(),
  //   ...(body as object),
  // });
  console.warn('[submission]', {
    ip,
    timestamp: new Date().toISOString(),
    ...(body as object),
  });

  // Phase 2 TODO:
  // const submission = await prisma.submission.create({ data: { ...parsed.data } });
  // await sendSubmissionNotificationEmail(submission);

  return NextResponse.json(
    { status: 'PENDING', message: 'Submission received. Thank you!' },
    { status: 201 }
  );
}
