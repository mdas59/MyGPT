import "dotenv/config";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Thread from "../models/thread.js";
import Message from "../models/message.js";
import User from "../models/user.js";
import getAIAPIResponse from "../utils/aiProvider.js";

///////// USER ROUTES

// register route
export const registerUser = async (req, res) => {
  const { email, username, password } = req.body;
  //   backend validation
  if (!email || !password || !username) {
    return res.status(400).json({ message: "Please enter all the fields" });
  }

  //   check for existing user
  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        error: "User already exists",
      });
    }

    // create and save new user
    const salt = await bcrypt.genSalt(16);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      email,
      username,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({
      success: "User registered",
    });
  } catch (error) {
    res.status(500).json({
      error: "Registration failed",
    });
  }
};

// login route
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  //   backend validation
  if (!email || !password) {
    return res.status(400).json({ message: "Please enter all the fields" });
  }
  //   find a user
  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        error: "User not found",
      });
    }
    //check for password
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(400).json({
        error: "Invalid password",
      });
    }
    // assign user with JWT
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production HTTPS
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: "Logged in",
      token,
    });
  } catch (error) {
    res.status(500).json({
      error: "Login failed",
    });
  }
};

// log out a user and clear out the cookie
export const logoutUser = (req, res) => {
  res.clearCookie("token").json({
    message: "Logged out successfully",
  });
};

// verify user's login
export const verifyUser = async (req, res) => {
  try {
    res.status(200).json({
      authenticated: true,
      user: req.user,
    });
  } catch (error) {
    res.status(401).json({
      authenticated: false,
    });
  }
};

//////// CHAT ROUTES

// get all threads for chat history
export const getAllThreads = async (req, res) => {
  try {
    //most recent thread on top of sidebar
    const threads = await Thread.find({ user: req.user.userId }).sort({
      updatedAt: -1,
    });

    res.json(threads);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to get threads" });
  }
};

// get one thread for chat Window
export const getOneThread = async (req, res) => {
  const { threadId } = req.params;

  try {
    // .populate to swap IDs for original message objects
    const thread = await Thread.findOne({ threadId }).populate("messages");

    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    res.json(thread.messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get chat" });
  }
};

// delete a thread and all its messages
export const deleteThread = async (req, res) => {
  const { threadId } = req.params;

  try {
    // delete the thread for the threadID
    const deletedThread = await Thread.findOneAndDelete({ threadId });
    if (!deletedThread) {
      return res.status(404).json({ error: "Thread not found" });
    }
    // delete all messages associated for that thread
    await Message.deleteMany({ threadId: deletedThread._id });

    // delete thread ID from User
    await User.findByIdAndUpdate(req.user.userId, {
      $pull: {
        threads: deletedThread._id,
      },
    });
    res.status(200).json({
      success: "Thread and associated messages deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete thread" });
  }
};

export const getReply = async (req, res) => {
  const { threadId, message } = req.body;

  // prompt validation
  if (!threadId || !message) {
    return res.status(400).json({ error: "missing required fields" });
  }

  try {
    let thread = await Thread.findOne({ threadId });

    // create a new Thread
    if (!thread) {
      thread = new Thread({
        user: req.user.userId,
        threadId,
        title: message.substring(0, 30),
        messages: [],
      });
      await thread.save();
    }
    // save user Message
    const userMessageDoc = new Message({
      threadId: thread._id,
      role: "user",
      content: message,
    });

    await userMessageDoc.save();

    // add the message ID into thread
    thread.messages.push(userMessageDoc._id);

    // get AI response for a single-turn conversation agent
    // const assistantReply = await getAIAPIResponse(message);

    // get AI response for multi-turn conversation agent

    await thread.populate("messages");

    // send the last 12 messages of the thread and trim them if the content is empty
    // format them basec on their role and content
    const conversationHistory = thread.messages
      .slice(-12)
      .filter((msg) => msg.content?.trim())
      .map((message) => ({ role: message.role, content: message.content }));

    // create a custom message for assistant
    const messages = [
      {
        role: "system",
        content: "You are a helpful AI assistant named MyGPT.",
      },
      ...conversationHistory,
    ];

    const assistantReply = await getAIAPIResponse(messages);

    // verify the assistant reply
    if (!assistantReply?.trim()) {
      return res.status(500).json({
        error: "AI returned empty response",
      });
    }

    // save assistant message
    const aiMessageDoc = new Message({
      threadId: thread._id,
      role: "assistant",
      content: assistantReply,
    });
    await aiMessageDoc.save();
    // add assistant message into the thread
    thread.messages.push(aiMessageDoc._id);

    //trigger updatedAt via timestamps: true
    await thread.save();

    res.json({ reply: assistantReply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "something went wrong" });
  }
};
