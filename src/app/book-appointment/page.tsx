import AppointmentForm from './AppointmentForm';

export default function BookAppointmentPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Book Your Appointment</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Take the first step towards recovery. Fill out the form below to request an appointment.
          </p>
        </div>
        <AppointmentForm />
      </div>
    </div>
  );
}
