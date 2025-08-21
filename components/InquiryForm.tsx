import React from "react";
import { z } from "zod";
import { useForm } from "./Form";
import { useSubmitInquiry } from "../helpers/useSubmitInquiry";
import { schema as inquirySchema } from "../endpoints/apartments/inquire_POST.schema";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "./Form";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Spinner } from "./Spinner";
import styles from "./InquiryForm.module.css";

interface InquiryFormProps {
  apartmentId: number;
}

type FormValues = z.infer<typeof inquirySchema>;

export const InquiryForm = ({ apartmentId }: InquiryFormProps) => {
  const submitInquiryMutation = useSubmitInquiry();

  const form = useForm({
    schema: inquirySchema,
    defaultValues: {
      apartmentId,
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      message: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    submitInquiryMutation.mutate(values, {
      onSuccess: () => {
                                                                        form.setValues({
                          apartmentId,
                          contactName: "",
                          contactEmail: "",
                          contactPhone: "",
                          message: "",
                        });
      },
    });
  };

  return (
    <div className={styles.formContainer}>
      <h3 className={styles.title}>Interested? Make an Inquiry</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className={styles.form}>
          <FormItem name="contactName">
            <FormLabel>Full Name</FormLabel>
            <FormControl>
              <Input
                placeholder="John Doe"
                value={form.values.contactName}
                onChange={(e) => form.setValues((p) => ({ ...p, contactName: e.target.value }))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
          <FormItem name="contactEmail">
            <FormLabel>Email Address</FormLabel>
            <FormControl>
              <Input
                type="email"
                placeholder="you@example.com"
                value={form.values.contactEmail}
                onChange={(e) => form.setValues((p) => ({ ...p, contactEmail: e.target.value }))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
          <FormItem name="contactPhone">
            <FormLabel>Phone Number (Optional)</FormLabel>
            <FormControl>
              <Input
                type="tel"
                placeholder="(123) 456-7890"
                value={form.values.contactPhone || ''}
                onChange={(e) => form.setValues((p) => ({ ...p, contactPhone: e.target.value }))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
          <FormItem name="message">
            <FormLabel>Message (Optional)</FormLabel>
            <FormControl>
              <Textarea
                placeholder="I'd like to schedule a viewing..."
                value={form.values.message || ''}
                onChange={(e) => form.setValues((p) => ({ ...p, message: e.target.value }))}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
          <Button type="submit" size="lg" disabled={submitInquiryMutation.isPending} className={styles.submitButton}>
            {submitInquiryMutation.isPending && <Spinner size="sm" />}
            Submit Inquiry
          </Button>
        </form>
      </Form>
    </div>
  );
};