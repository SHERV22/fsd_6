const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    exerciseName: {
      type: String,
      required: [true, "Exercise name is required"],
      trim: true,
    },
    sets: {
      type: Number,
      required: [true, "Sets are required"],
      min: 1,
    },
    reps: {
      type: Number,
      required: [true, "Reps are required"],
      min: 1,
    },
    weight: {
      type: Number,
      required: [true, "Weight is required"],
      min: 0,
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
      },
    },
  }
);

module.exports = mongoose.model("Workout", workoutSchema);
