import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postApartments, type InputType as CreateApartmentInputType } from "../endpoints/apartments_POST.schema";
import { toast } from "sonner";

export const useCreateApartment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newApartment: CreateApartmentInputType) => postApartments(newApartment),
    onSuccess: () => {
      toast.success("Apartment created successfully!");
      // Invalidate the apartments list to refetch with the new data
      queryClient.invalidateQueries({ queryKey: ["apartments"] });
    },
    onError: (error) => {
      toast.error(`Failed to create apartment: ${error.message}`);
    },
  });
};