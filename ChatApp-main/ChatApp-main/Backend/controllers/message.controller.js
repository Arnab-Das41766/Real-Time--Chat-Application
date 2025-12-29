import { Message } from "../models/message.model.js";
import { Chat } from "../models/chat.model.js";
import { getIO } from "../utils/socket.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";

const sendMessage = asyncHandler(async (req, res) => {
  const { chatId, content } = req.body;

  if (!content) {
    throw new ApiError(404, "Message shouldn't be empty");
  }

  await Chat.findByIdAndUpdate(chatId, {
    $pull: { deletedFor: req.user._id },
    lastMessage: content,
    lastMessageAt: Date.now(),
  });

  const message = await Message.create({
    chat: chatId,
    content,
    sender: req.user._id,
  });

  if (!message) {
    throw new ApiError(500, 'Failed to send message');
  }

  getIO().to(chatId.toString()).emit('message:received', message);

  return res.status(201).json(new ApiResponse(200, message, 'Message sent successfully'));
});

const getMessage = asyncHandler(async (req, res) => {
  const { chatId } = req.params;

  if (!chatId) {
    throw new ApiError(404, "Chat ID is required");
  }

  const chat = await Chat.findById(chatId);
  if (!chat) {
    throw new ApiError(404, "Chat not found");
  }

  const messages = await Message.find({
    chat: chatId,
  })
  .sort({ createdAt: 1 })
  .populate('sender', 'firstName email');

  return res.status(200).json(new ApiResponse(200, messages, 'Messages fetched successfully'));
});

export { sendMessage, getMessage };