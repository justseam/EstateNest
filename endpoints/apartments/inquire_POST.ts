import { db } from "../../helpers/db";
import { schema, OutputType } from "./inquire_POST.schema";
import superjson from 'superjson';
import { type Insertable } from "kysely";
import { type ApartmentInquiries } from "../../helpers/schema";

export async function handle(request: Request) {
  try {
    const json = superjson.parse(await request.text());
    const input = schema.parse(json);

    // Verify apartment exists
    const apartment = await db
      .selectFrom('apartments')
      .select('id')
      .where('id', '=', input.apartmentId)
      .executeTakeFirst();

    if (!apartment) {
      return new Response(superjson.stringify({ error: "Apartment not found" }), { status: 404 });
    }

    const newInquiry: Insertable<ApartmentInquiries> = {
      ...input,
      status: 'new',
    };

    const createdInquiry = await db
      .insertInto('apartmentInquiries')
      .values(newInquiry)
      .returningAll()
      .executeTakeFirstOrThrow();

    return new Response(superjson.stringify({ inquiry: createdInquiry } satisfies OutputType), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Error creating inquiry:", error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
    return new Response(superjson.stringify({ error: errorMessage }), { status: 400 });
  }
}