
import { NextResponse } from 'next/server';
import { notFound } from 'next/navigation';

const products = [
  { id: 1, name: 'Banana', category: 'fruits', price: 1.2 },
  { id: 2, name: 'Apple', category: 'fruits', price: 1.5 },
  { id: 3, name: 'Carrot', category: 'vegetables', price: 0.8 },
  { id: 4, name: 'Tomato', category: 'vegetables', price: 1.0 },
  { id: 5, name: 'Watermelon', category: 'fruits', price: 2.5 },
];


function parseCookies(cookieHeader: string | null) {
  if (!cookieHeader) return {};
  return Object.fromEntries(
    cookieHeader
      .split(';')
      .map(cookie => cookie.trim().split('='))
  );
}

export async function GET(request: Request) {
  const cookieHeader = request.headers.get('cookie');
  const cookies = parseCookies(cookieHeader);
  const authToken = cookies['auth'];

  if (authToken !== 'token123') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }


  const userAgent = request.headers.get('user-agent') || 'unknown';
  console.log('User-Agent:', userAgent);

  await new Promise((res) => setTimeout(res, 1000)); // задержка

  const url = new URL(request.url);
  const searchParams = url.searchParams;

  let filteredProducts = [...products];

  const category = searchParams.get('category');
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  const minPrice = searchParams.get('minPrice');
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }

  const maxPrice = searchParams.get('maxPrice');
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }

  const name = searchParams.get('name');
  if (name) {
    filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }

  const sortBy = searchParams.get('sortBy');
  const order = searchParams.get('order') || 'asc';

  if (sortBy) {
    filteredProducts.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'price') {
        cmp = a.price - b.price;
      } else if (sortBy === 'name') {
        cmp = a.name.localeCompare(b.name);
      }
      return order === 'desc' ? -cmp : cmp;
    });
  }

  if (filteredProducts.length === 0) {
    notFound();
  }

  return new Response(JSON.stringify(filteredProducts), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'X-Data-Source': 'mock-db',
    },
  });
}
