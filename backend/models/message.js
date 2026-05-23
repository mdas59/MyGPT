import mongoose from "mongoose";
const MessageSchema = new mongoose.Schema(
  {
    // related to which thread
    threadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Thread",
      required: true,
      index: true, // for faster lookups
    },
    // specifying the role of the owner of the message
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Message = mongoose.model("Message", MessageSchema);

export default Message;
