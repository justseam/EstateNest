import { useQuery } from "@tanstack/react-query";
import { getApartments, type InputType as GetApartmentsInputType } from "../endpoints/apartments_GET.schema";

export const useApartments = (filters?: GetApartmentsInputType) => {
  return useQuery({
    queryKey: ["apartments", filters],
    queryFn: () => getApartments(filters),
  });
};