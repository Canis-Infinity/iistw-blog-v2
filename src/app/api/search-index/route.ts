// src\app\api\search-index\route.ts

import { NextResponse } from 'next/server';
import { getBlogPostSearchIndex } from '@/lib/getBlogPosts';

export const revalidate = 1800; // 30 分鐘

export async function GET() {
  try {
    const index = await getBlogPostSearchIndex();

    return NextResponse.json(
      { data: index },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to build search index' },
      { status: 500 }
    );
  }
}
