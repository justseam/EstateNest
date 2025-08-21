import { z } from "zod";
import superjson from 'superjson';
import type { Selectable } from "kysely";
import type { Apartments } from "../helpers/schema";

export const schema = z.object({
  id: z.coerce.number().int().positive("ID must be a positive integer"),
});

export type InputType = z.infer<typeof schema>;

export type OutputType = Selectable<Apartments>;

export const getApartment = async (params: InputType, init?: RequestInit): Promise<OutputType> => {
  const validatedParams = schema.parse(params);
  const searchParams = new URLSearchParams({
    id: validatedParams.id.toString(),
  });

  const result = await fetch(`/_api/apartment?${searchParams.toString()}`, {
    method: "GET",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!result.ok) {
    const errorObject = superjson.parse(await result.text());
        throw new Error((errorObject as any).error || `Request failed with status ${result.status}`);
  }
  
  return superjson.parse<OutputType>(await result.text());
};