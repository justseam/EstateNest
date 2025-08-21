import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postApartmentsInquire, type InputType as SubmitInquiryInputType } from "../endpoints/apartments/inquire_POST.schema";
import { toast } from "sonner";

export const useSubmitInquiry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (inquiry: SubmitInquiryInputType) => postApartmentsInquire(inquiry),
    onSuccess: () => {
      toast.success("Inquiry submitted successfully!");
      // Optionally, invalidate inquiries query if there's a page to view them
      // queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
    onError: (error) => {
      toast.error(`Failed to submit inquiry: ${error.message}`);
    },
  });
};