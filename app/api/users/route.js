// app/api/users/route.js — Next.js API Route
// Proxies JSONPlaceholder and adds server-side metadata
import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  try {
    const url = id
      ? `https://jsonplaceholder.typicode.com/users/${id}`
      : `https://jsonplaceholder.typicode.com/users`;

    const res = await fetch(url, {
      next: { revalidate: 60 }, // ISR: revalidate every 60s
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream error: ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();

    // Enrich the response with server-side metadata
    return NextResponse.json({
      source: 'userverse-api',
      cached: true,
      timestamp: new Date().toISOString(),
      count: Array.isArray(data) ? data.length : 1,
      data,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to fetch users', detail: err.message },
      { status: 500 }
    );
  }
}
