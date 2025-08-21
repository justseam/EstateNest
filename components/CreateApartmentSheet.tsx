import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "./Form";
import { useCreateApartment } from "../helpers/useCreateApartment";
import { schema as createApartmentSchema } from "../endpoints/apartments_POST.schema";
import {
  ListingStatusArrayValues,
  PropertyTypeArrayValues,
} from "../helpers/schema";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "./Sheet";
import {
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "./Form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Plus } from "lucide-react";
import { Spinner } from "./Spinner";
import styles from "./CreateApartmentSheet.module.css";

type FormValues = z.infer<typeof createApartmentSchema>;

export const CreateApartmentSheet = () => {
  const [isOpen, setIsOpen] = useState(false);
  const createApartmentMutation = useCreateApartment();

  const form = useForm({
    schema: createApartmentSchema,
    defaultValues: {
      title: "",
      description: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      price: 0,
      bedrooms: 0,
      bathrooms: 0,
      squareFeet: 0,
      propertyType: "apartment",
      status: "available",
      images: [],
    },
  });

  const onSubmit = (values: FormValues) => {
    createApartmentMutation.mutate(values, {
      onSuccess: () => {
        setIsOpen(false);
        form.setValues({
          title: "",
          description: "",
          address: "",
          city: "",
          state: "",
          zipCode: "",
          price: 0,
          bedrooms: 0,
          bathrooms: 0,
          squareFeet: 0,
          propertyType: "apartment",
          status: "available",
          images: [],
        });
      },
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button>
          <Plus size={16} /> Add New Listing
        </Button>
      </SheetTrigger>
      <SheetContent className={styles.sheetContent}>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            style={{ display: "flex", flexDirection: "column", height: "100%" }}
          >
            <SheetHeader>
              <SheetTitle>Create New Apartment Listing</SheetTitle>
              <SheetDescription>
                Fill in the details below to add a new property to the system.
              </SheetDescription>
            </SheetHeader>
            <div style={{ overflowY: "auto", flexGrow: 1, padding: "var(--spacing-6)" }}>
              <FormItem name="title">
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Sunny Downtown Loft"
                    value={form.values.title}
                    onChange={(e) => form.setValues((p) => ({ ...p, title: e.target.value }))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
              <FormItem name="address">
                <FormLabel>Address</FormLabel>
                <FormControl>
                  <Input
                    placeholder="123 Main St"
                    value={form.values.address}
                    onChange={(e) => form.setValues((p) => ({ ...p, address: e.target.value }))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "var(--spacing-4)" }}>
                <FormItem name="city">
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input value={form.values.city} onChange={(e) => form.setValues((p) => ({ ...p, city: e.target.value }))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <FormItem name="state">
                  <FormLabel>State</FormLabel>
                  <FormControl>
                    <Input value={form.values.state} onChange={(e) => form.setValues((p) => ({ ...p, state: e.target.value }))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <FormItem name="zipCode">
                  <FormLabel>Zip Code</FormLabel>
                  <FormControl>
                    <Input value={form.values.zipCode} onChange={(e) => form.setValues((p) => ({ ...p, zipCode: e.target.value }))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </div>
              <FormItem name="price">
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    value={form.values.price}
                    onChange={(e) => form.setValues((p) => ({ ...p, price: Number(e.target.value) }))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "var(--spacing-4)" }}>
                <FormItem name="bedrooms">
                  <FormLabel>Bedrooms</FormLabel>
                  <FormControl>
                    <Input type="number" value={form.values.bedrooms} onChange={(e) => form.setValues((p) => ({ ...p, bedrooms: Number(e.target.value) }))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <FormItem name="bathrooms">
                  <FormLabel>Bathrooms</FormLabel>
                  <FormControl>
                    <Input type="number" value={form.values.bathrooms} onChange={(e) => form.setValues((p) => ({ ...p, bathrooms: Number(e.target.value) }))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <FormItem name="squareFeet">
                  <FormLabel>Square Feet</FormLabel>
                  <FormControl>
                    <Input type="number" value={form.values.squareFeet || ''} onChange={(e) => form.setValues((p) => ({ ...p, squareFeet: Number(e.target.value) }))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--spacing-4)" }}>
                <FormItem name="propertyType">
                  <FormLabel>Property Type</FormLabel>
                  <Select
                    value={form.values.propertyType}
                    onValueChange={(value) => form.setValues((p) => ({ ...p, propertyType: value as any }))}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {PropertyTypeArrayValues.map((pt) => (
                        <SelectItem key={pt} value={pt}>
                          {pt.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
                <FormItem name="status">
                  <FormLabel>Status</FormLabel>
                  <Select
                    value={form.values.status}
                    onValueChange={(value) => form.setValues((p) => ({ ...p, status: value as any }))}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ListingStatusArrayValues.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              </div>
              <FormItem name="description">
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="A detailed description of the property..."
                    value={form.values.description || ''}
                    onChange={(e) => form.setValues((p) => ({ ...p, description: e.target.value }))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </div>
            <SheetFooter>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsOpen(false)}
                disabled={createApartmentMutation.isPending}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createApartmentMutation.isPending}>
                {createApartmentMutation.isPending && <Spinner size="sm" />}
                Create Listing
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};