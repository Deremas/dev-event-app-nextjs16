import { Schema, model, Document } from "mongoose";
import { normalize } from "path";

// Define the Event interface
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
}

// Create the Event schema
const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    slug: { type: String, unique: true, lowercase: true, trim: true },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    overview: {
      type: String,
      required: [true, "Overview is required"],
      trim: true,
      maxlength: [500, "Overview cannot exceed 500 characters"],
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
      match: [
        /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i,
        "Image must be a valid URL pointing to a supported image format (jpg, jpeg, png, webp, gif, svg)",
      ],
    },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true }, // keep string if you rely on pre-save normalization
    time: { type: String, required: [true, "Time is required"], trim: true },
    mode: {
      type: String,
      required: [true, "Mode is required"],
      enum: {
        values: ["Online", "Offline", "Hybrid"],
        message: "Mode must be Online, Offline, or Hybrid",
      },
    },
    audience: {
      type: String,
      required: [true, "Audience is required"],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, "Agenda is required"],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: "At least one agenda item is required",
      },
    },
    organizer: {
      type: String,
      required: [true, "Organizer is required"],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, "Taga are required"],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: "At least one tag is required",
      },
    },
  },
  { timestamps: true }
);

// Pre-save hook to generate slug and validate date
EventSchema.pre<IEvent>("save", function (next) {
  if (this.isModified("title")) {
    this.slug = this.generateSlug(this.title);
  }

  // Normalize date to ISO format
//   this.date = new Date(this.date).toISOString();
if(this.isModified("date")) {
    this.date = normalizeDate(this.date);
}
//   Normalize time to HH:MM format (24-hour)
if (this.isModified("time")) {
    this.time = normalizeTime(this.time);
}
  next();
});

// Helper method to generate slug from title
function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .replace(/--+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// Helper function to normalize date to ISO format (YYYY-MM-DD)
function normalizeDate(dateStr: string): string {
    const date = new Date(dateStr);
if(isNaN(date.getTime())) {
    throw new Error("Invalid date format");
}
return date.toISOString().split("T")[0];
}

// Helper function to normalize time format
function normalizeTime(timeStr: string): string {
    const timeRegrex = /^(\d{1,2}):(\d{2})\s?(AM|PM)?$/i;
    const match = timeStr.match(timeRegrex);
    if (!match) {
        throw new Error("Invalid time format. Ue HH:MM AM/PM or HH:MM");
    }
    let hours = parseInt(match[1], 10);
    const minutes = match[2];
    const period = match[4].toUpperCase();

    if(period ) {
        if (period === "PM" && hours !== 12) {
            hours += 12;
        }
        if (period === "AM" && hours === 12) {
            hours = 0;
        }
    }
    if (hours < 0 || hours > 23 || parseInt(minutes, 10) < 0 || parseInt(minutes, 10) > 59) {
        throw new Error("Invalid time value");
    }
}

// Create unique index on slug
EventSchema.index({ slug: 1 }, { unique: true });

// Create compound index on date and location for efficient querying
EventSchema.index({ date: 1, location: 1 });

// Create the Event model
const EventModel = model<IEvent>("Event", EventSchema);
export default EventModel;
