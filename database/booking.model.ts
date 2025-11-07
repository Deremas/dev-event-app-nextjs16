import { Schema, model, Document, Types } from "mongoose";
import EventModel from "./event.model";

// Define the Booking interface
export interface IBooking extends Document {
  eventId: Types.ObjectId; // ObjectId reference to Event
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Create the Booking schema
const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,

      validate: {
        validator: function (email: string) {
          // Simple email regex for validation
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          return emailRegex.test(email);
        },
        message: "Please enter a valid email address.",
      },
    },
  },
  { timestamps: true } // Enable automatic timestamps
);

// Pre-save hook to validate eventId
bookingSchema.pre<IBooking>("save", async function (next) {
  const booking = this as IBooking;
  if (booking.isModified("eventId") || booking.isNew) {
    try {
      const eventExists = await Event.findById(booking.eventId).select("_id");
      if (!eventExists) {
        const error = new Error(
          `Event with ID ${booking.eventId} does not exist.`
        );
        error.name = "ValidationError";
        return next(error);
      }
    } catch (error) {
      const validationError = new Error(
        "Invalid event ID format or database error."
      );
      validationError.name = "ValidationError";
      return next(validationError);
    }
  }
  next();
});

// Create index on eventId for faster queries
bookingSchema.index({ eventId: 1 });

// Create compound index for common query patterns
bookingSchema.index({ eventId: 1, createdAt: -1 });

// Create index on email for faster lookups
bookingSchema.index({ email: 1 });

// Create the Booking model
const BookingModel = model<IBooking>("Booking", bookingSchema);
export default BookingModel;
