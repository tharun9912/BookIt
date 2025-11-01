// models/bookingModel.js
import mongoose from "mongoose";

const timeSlotSchema = new mongoose.Schema({
  time: { type: String, required: true }, // e.g., "10:00 AM"
  availableSpots: { type: Number, default: 30 }, // initially 30 per slot
});

const dayBookingSchema = new mongoose.Schema({
  experienceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "experiencesModel",
    required: true,
  },
  date: { type: String, required: true }, // e.g., "2025-11-02"
  slots: [timeSlotSchema],
});

const BookingModel = mongoose.model("BookingModel", dayBookingSchema);

export default BookingModel;
