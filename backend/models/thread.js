import mongoose from "mongoose";

const ThreadSchema = new mongoose.Schema(
  {
    // belong to which user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    threadId: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      default: "New Chat",
      required: true,
    },
    // array of references to Message documents
    messages: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message",
      },
    ],
  },
  {
    // This is the options object for finding the most recently updated
    timestamps: true,
  },
);

const Thread = mongoose.model("Thread", ThreadSchema);

export default Thread;
