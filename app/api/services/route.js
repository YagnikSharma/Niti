import { NextResponse } from 'next/server';
import { GOVERNMENT_SERVICES } from '@/lib/constants';

/**
 * GET /api/services
 *
 * Returns the curated list of popular government services.
 * Uses a centralized constant to ensure consistency across the application.
 * In a production environment, this would query data.gov.in or apisetu.gov.in.
 *
 * @returns {NextResponse} JSON response containing `{ services: Array }`.
 */
export async function GET() {
  return NextResponse.json({ services: GOVERNMENT_SERVICES });
}
