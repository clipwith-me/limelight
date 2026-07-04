import { z } from "zod";

export const vehicleRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
  brand: z.string().trim().min(1, "Vehicle brand is required."),
  model: z.string().trim().min(1, "Vehicle model is required."),
  year: z.string().trim().min(4, "Please enter a valid year."),
  budget: z.string().trim().min(1, "Please provide a budget range."),
  location: z.string().trim().min(2, "Please enter your delivery location."),
  condition: z.enum(["new", "used"], {
    message: "Please select a vehicle condition.",
  }),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type VehicleRequestFormValues = z.infer<typeof vehicleRequestSchema>;
