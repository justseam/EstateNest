import { z } from "zod";
import superjson from 'superjson';
import { type Selectable } from "kysely";
import { type ApartmentInquiries } from "../../helpers/schema";

export const schema = z.object({
  apartmentId: z.number().int().positive("A valid apartment ID is required"),
  contactName: z.string().min(1, "Name is required"),
  contactEmail: z.string().email("A valid email is required"),
  contactPhone: z.string().optional().nullable(),
  message: z.string().optional().nullable(),
});

export type InputType = z.infer<typeof schema>;

export type OutputType = {
  inquiry: Selectable<ApartmentInquiries>;
};

export const postApartmentsInquire = async (body: InputType, init?: RequestInit): Promise<OutputType> => {
  const validatedInput = schema.parse(body);
  const result = await fetch(`/_api/apartments/inquire`, {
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