"use server";

import * as z from "zod";

const appointmentSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  service: z.string(),
  therapist: z.string(),
  date: z.date(),
  message: z.string().optional(),
});

const contactSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  subject: z.string(),
  message: z.string(),
});

export async function bookAppointment(data: z.infer<typeof appointmentSchema>) {
  const parsedData = appointmentSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, message: "Invalid data provided." };
  }

  // Simulate API call or database insertion
  console.log("New appointment request:", parsedData.data);
  await new Promise(resolve => setTimeout(resolve, 1000));

  // In a real app, you would handle potential errors from your backend here.
  // For this example, we'll always return success.
  return { success: true, message: "Appointment booked successfully." };
}

export async function sendContactMessage(data: z.infer<typeof contactSchema>) {
  const parsedData = contactSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, message: "Invalid data provided." };
  }

  // Simulate sending an email or saving to a database
  console.log("New contact message:", parsedData.data);
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: "Message sent successfully." };
}
