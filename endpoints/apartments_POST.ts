import { db } from "../helpers/db";
import { schema, OutputType } from "./apartments_POST.schema";
import superjson from 'superjson';
import { type Insertable } from "kysely";
import { type Apartments } from "../helpers/schema";

export async function handle(request: Request) {
  try {
    const json = superjson.parse(await request.text());
    const input = schema.parse(json);

    const newApartment: Insertable<Apartments> = {
      ...input,
      price: input.price.toString(),
      bathrooms: input.bathrooms.toString(),
      status: input.status ?? 'available',
    };

    const createdApartment = await db
      .insertInto('apartments')
      .values(newApartment)
      .returningAll()
      .executeTakeFirstOrThrow();

    return new Response(superjson.stringify({ apartment: createdApartment } satisfies OutputType), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Error creating apartment:", error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
    return new Response(superjson.stringify({ error: errorMessage }), { status: 400 });
  }
}