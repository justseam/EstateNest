import { schema, OutputType } from "./apartment_GET.schema";
import superjson from 'superjson';
import { db } from "../helpers/db";
import { ZodError } from "zod";

export async function handle(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    const validatedInput = schema.parse({
      id: id ? Number(id) : undefined,
    });

    const apartment = await db
      .selectFrom('apartments')
      .selectAll()
      .where('id', '=', validatedInput.id)
      .executeTakeFirst();

    if (!apartment) {
      return new Response(superjson.stringify({ error: "Apartment not found" }), { status: 404 });
    }

    return new Response(superjson.stringify(apartment satisfies OutputType));
  } catch (error) {
    if (error instanceof ZodError) {
      return new Response(superjson.stringify({ error: "Invalid input", details: error.errors }), { status: 400 });
    }
    if (error instanceof Error) {
      console.error("Error fetching apartment:", error);
      return new Response(superjson.stringify({ error: error.message }), { status: 500 });
    }
    console.error("An unknown error occurred:", error);
    return new Response(superjson.stringify({ error: "An unexpected error occurred" }), { status: 500 });
  }
}