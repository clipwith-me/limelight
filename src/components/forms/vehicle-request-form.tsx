"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  vehicleRequestSchema,
  type VehicleRequestFormValues,
} from "@/lib/validations/vehicle-request";
import { cn } from "@/lib/utils";

interface VehicleRequestFormProps {
  className?: string;
  initialNotes?: string;
}

export function VehicleRequestForm({ className, initialNotes = "" }: VehicleRequestFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const form = useForm<VehicleRequestFormValues>({
    resolver: zodResolver(vehicleRequestSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      brand: "",
      model: "",
      year: "",
      budget: "",
      location: "",
      condition: "new",
      notes: initialNotes,
    },
  });

  async function onSubmit(values: VehicleRequestFormValues) {
    setStatus("submitting");
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined) formData.append(key, value);
      });
      if (referenceImage) formData.append("referenceImage", referenceImage);
      // Honeypot: real users never see or fill this field. Bots that
      // auto-fill every input trip it, and the API silently rejects.
      formData.append("company", honeypot);

      const res = await fetch("/api/request", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
      setReferenceImage(null);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex flex-col items-center justify-center rounded-3xl bg-white px-8 py-16 text-center shadow-premium-lg",
          className
        )}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
        >
          <CheckCircle2 className="h-16 w-16 text-success" />
        </motion.div>
        <h3 className="mt-6 font-display text-2xl font-bold text-charcoal">
          Request Received
        </h3>
        <p className="mt-2 max-w-md text-charcoal-light">
          Thank you for reaching out to Limelight Energy PS. Our sourcing team will
          contact you within 24 hours to discuss your vehicle request.
        </p>
        <Button className="mt-8" onClick={() => setStatus("idle")}>
          Submit Another Request
        </Button>
      </motion.div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn(
          "grid grid-cols-1 gap-6 rounded-3xl bg-white p-6 shadow-premium-lg sm:p-10 md:grid-cols-2",
          className
        )}
      >
        <input
          type="text"
          name="company"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="Jane Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="+234 800 000 0000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Delivery Location</FormLabel>
              <FormControl>
                <Input placeholder="City, State" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="brand"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Vehicle Brand</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Toyota, Mercedes-Benz" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="model"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Model</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Highlander, GLE" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="year"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Preferred Year</FormLabel>
              <FormControl>
                <Input placeholder="e.g. 2022" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Budget</FormLabel>
              <FormControl>
                <Input placeholder="e.g. ₦15,000,000 – ₦20,000,000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="condition"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Condition</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="used">Used</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem className="md:col-span-2">
          <FormLabel>Reference Image (optional)</FormLabel>
          <label
            htmlFor="referenceImage"
            className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-surface-muted px-4 py-8 text-sm text-charcoal-light transition-colors hover:border-royal-400 hover:text-royal-600"
          >
            <UploadCloud className="h-5 w-5" />
            {referenceImage ? referenceImage.name : "Click to upload a reference photo"}
          </label>
          <input
            id="referenceImage"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setReferenceImage(e.target.files?.[0] ?? null)}
          />
        </FormItem>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Additional Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us anything else about the vehicle you need..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="md:col-span-2">
          <AnimatePresence>
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                Something went wrong submitting your request. Please try again.
              </motion.p>
            )}
          </AnimatePresence>
          <Button
            type="submit"
            size="lg"
            disabled={status === "submitting"}
            className="w-full sm:w-auto"
          >
            {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
            Request This Vehicle
          </Button>
        </div>
      </form>
    </Form>
  );
}
