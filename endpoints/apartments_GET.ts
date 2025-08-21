import { db } from "../helpers/db";
import { schema, OutputType } from "./apartments_GET.schema";
import superjson from 'superjson';
import { sql } from 'kysely';

export async function handle(request: Request) {
  try {
    const url = new URL(request.url);
    const queryParams = Object.fromEntries(url.searchParams.entries());
    
    // Manually handle numeric types from query params
    const parsedInput = {
      ...queryParams,
      minPrice: queryParams.minPrice ? Number(queryParams.minPrice) : undefined,
      maxPrice: queryParams.maxPrice ? Number(queryParams.maxPrice) : undefined,
    };

    const input = schema.parse(parsedInput);

    let query = db.selectFrom('apartments').selectAll();

    if (input.status) {
      query = query.where('status', '=', input.status);
    }
    if (input.propertyType) {
      query = query.where('propertyType', '=', input.propertyType);
    }
    if (input.minPrice) {
      query = query.where('price', '>=', input.minPrice.toString());
    }
    if (input.maxPrice) {
      query = query.where('price', '<=', input.maxPrice.toString());
    }
    if (input.search) {
      const searchTerm = `%${input.search}%`;
      query = query.where(sql`
        title ILIKE ${searchTerm} OR
        address ILIKE ${searchTerm} OR
        city ILIKE ${searchTerm} OR
        state ILIKE ${searchTerm} OR
        zip_code ILIKE ${searchTerm}
      `);
    }

    const apartments = await query.execute();

    return new Response(superjson.stringify({ apartments } satisfies OutputType), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Error fetching apartments:", error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
    return new Response(superjson.stringify({ error: errorMessage }), { status: 400 });
  }
}