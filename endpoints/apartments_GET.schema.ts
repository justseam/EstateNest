import { z } from "zod";
import superjson from 'superjson';
import { type Selectable } from "kysely";
import { type Apartments, ListingStatusArrayValues, PropertyTypeArrayValues } from "../helpers/schema";

export const schema = z.object({
  status: z.enum(ListingStatusArrayValues).optional(),
  propertyType: z.enum(PropertyTypeArrayValues).optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  search: z.string().optional(),
});

export type InputType = z.infer<typeof schema>;

export type OutputType = {
  apartments: Selectable<Apartments>[];
};

export const getApartments = async (params?: InputType, init?: RequestInit): Promise<OutputType> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }

  const result = await fetch(`/_api/apartments?${queryParams.toString()}`, {
    method: "GET",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!result.ok) {
    const errorObject = superjson.parse(await result.text());
        throw new Error((errorObject as any).error || 'Validation error');
  }
  return superjson.parse<OutputType>(await result.text());
};