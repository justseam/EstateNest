import { z } from "zod";
import superjson from 'superjson';
import { type Selectable } from "kysely";
import { type Apartments, PropertyTypeArrayValues, ListingStatusArrayValues } from "../helpers/schema";

export const schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional().nullable(),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "Zip code is required"),
  price: z.number().positive("Price must be a positive number"),
  bedrooms: z.number().int().min(0, "Bedrooms cannot be negative"),
  bathrooms: z.number().min(0, "Bathrooms cannot be negative"),
  squareFeet: z.number().int().positive("Square feet must be a positive integer").optional().nullable(),
  propertyType: z.enum(PropertyTypeArrayValues),
  status: z.enum(ListingStatusArrayValues).optional(),
  images: z.any().optional().nullable(), // Assuming JSON can be any structure
});

export type InputType = z.infer<typeof schema>;

export type OutputType = {
  apartment: Selectable<Apartments>;
};

export const postApartments = async (body: InputType, init?: RequestInit): Promise<OutputType> => {
  const validatedInput = schema.parse(body);
  const result = await fetch(`/_api/apartments`, {
    method: "POST",
    body: superjson.stringify(validatedInput),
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