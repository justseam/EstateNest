import { useQuery } from "@tanstack/react-query";
import { getApartment, InputType } from "../endpoints/apartment_GET.schema";

export const useApartmentQueryKey = (params: InputType) => ["apartment", params.id];

export const useApartment = (params: InputType, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: useApartmentQueryKey(params),
    queryFn: () => getApartment(params),
    enabled: options?.enabled,
  });
};