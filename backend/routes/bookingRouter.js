import express from "express";
import BookingModel from "../models/bookingModel.js";

const bookingRouter = express.Router();

// Default slots generator
const generateDefaultSlots = () => {
  return [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM",
    "03:00 PM", "04:00 PM", "05:00 PM",
  ].map(time => ({ time, availableSpots: 30 }));
};

// ✅ GET all slots for an experience & date
bookingRouter.get("/:experienceId/:date", async (req, res) => {
  try {
    const { experienceId, date } = req.params;

    let booking = await BookingModel.findOne({ experienceId, date });

    if (!booking) {
      booking = new BookingModel({
        experienceId,
        date,
        slots: generateDefaultSlots(),
      });
      await booking.save();
    }

    return res.status(200).json({
      status: "success",
      message: "Booking slots fetched successfully.",
      data: booking,
    });
  } catch (error) {
    console.error("Error fetching booking slots:", error);
    res.status(500).json({
      status: "error",
      message: "Server error while fetching booking slots.",
      error: error.message,
    });
  }
});

// ✅ POST to book a slot
bookingRouter.post("/book", async (req, res) => {
  try {
    const { experienceId, date, time } = req.body;

    const booking = await BookingModel.findOne({ experienceId, date });
    if (!booking)
      return res.status(404).json({
        status: "error",
        message: "No slots found for this date.",
      });

    const slot = booking.slots.find(s => s.time === time);
    if (!slot)
      return res.status(400).json({
        status: "error",
        message: "Invalid time slot.",
      });

    if (slot.availableSpots <= 0)
      return res.status(400).json({
        status: "error",
        message: "No spots available for this time.",
      });

    slot.availableSpots -= 1;
    await booking.save();

    res.status(200).json({
      status: "success",
      message: "Booking successful!",
      data: {
        experienceId,
        date,
        time,
        remainingSpots: slot.availableSpots,
      },
    });
  } catch (error) {
    console.error("Error booking slot:", error);
    res.status(500).json({
      status: "error",
      message: "Server error while booking slot.",
      error: error.message,
    });
  }
});

export default bookingRouter;
