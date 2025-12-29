import { Chat } from "../models/chat.model.js";
import {User} from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js"
import mongoose from "mongoose";
// import { Message } from "../models/message.model.js";
import { getIO } from "../utils/socket.js";

const searchUsers = asyncHandler(async (req, res) => {
    const { query } = req.query;

    if (!query) {
        throw new Error("Search query is required");
    }

    const users = await User.find({
        $and :[
            {
                $or: [
                    { firstName: { $regex: query, $options: 'i' } },
                    { email: { $regex: query, $options: 'i' } }
                    ]
            },
            {
                _id: { $ne: req.user._id }
            }
        ]
    }).select('_id firstName email');

    return res.status(200).json(
        new ApiResponse(200, users, "Users fetched successfully")
    );
});


const createOrGetChat = asyncHandler(async(req,res)=>{
    console.log("Query:",req.query)
    const {userId} = req.query;

    if(!userId) {
        throw new ApiError(400,"User id is required")
    }

    // const user= await User.findOne({firstName:firstName})

    // const userId = user._id;

    // Prevents to create chat with himself
    if (userId === req.user._id.toString()) {
        throw new ApiError(400, "You cannot create a chat with yourself");
    }

    let chat  = await Chat.findOne({
        participants: {$all: [req.user._id, userId]},
    })


    if(!chat){
        chat = await Chat.create({
            participants: [req.user._id, userId],
            
        })
    }


    return res
     .status(200)
     .json(
        new ApiResponse(200,chat._id,"Chat fetched successfully")
     )
})

const getUserChats = asyncHandler(async(req,res)=>{
    const chats = await Chat.find({
        participants: req.user._id,
        deletedFor:{
            $ne: req.user._id,
        }
    }).populate('participants','firstName email')

   return res
    .status(200)
    .json(
        new ApiResponse(200,chats,"Requested user chats fetched successfully")
     )

})

// const deleteChatForUser = asyncHandler(async (req, res) => {
//     const { chatId } = req.params;

//     // ✅ Validate ObjectId
//     if (!mongoose.Types.ObjectId.isValid(chatId)) {
//         throw new ApiError(400, "Invalid chat ID format");
//     }

//     const chat = await Chat.findById(chatId);

//     if (!chat) {
//         throw new ApiError(404, "Chat not found");
//     }

//     // ✅ Remove messages only for the user
//     await Message.deleteMany({ chat: chatId, sender: req.user._id });

//     // ✅ Add user to the `deletedFor` array (Prevent duplicates)
//     if (!chat.deletedFor.includes(req.user._id.toString())) {
//         chat.deletedFor.push(req.user._id);
//     }

//     await chat.save();

//     return res.status(200).json(new ApiResponse(200, chat, "Chat cleared for user"));
// });

const deleteMessagesForUser = asyncHandler(async (req, res) => {
    const { chatId } = req.params;

    // ✅ Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(chatId)) {
        throw new ApiError(400, "Invalid chat ID format");
    }

    // Fetch the chat from the database
    const chat = await Chat.findById(chatId);
    if (!chat) {
        throw new ApiError(404, "Chat not found");
    }

    // ✅ Delete messages only for the user
    await Message.deleteMany({
        chat: chatId,
        sender: req.user._id,
    });

    // Respond that the user's messages have been deleted from the chat
    return res.status(200).json(new ApiResponse(200, chat, "Messages deleted for the user"));
});

const getChatById = asyncHandler(async (req, res) => {
  const { chatId } = req.params;

  if (!chatId) {
    throw new ApiError(404, "Chat ID is required");
  }

  const chat = await Chat.findById(chatId).populate('participants', 'firstName email');
  if (!chat) {
    throw new ApiError(404, "Chat not found");
  }

  return res.status(200).json(new ApiResponse(200, chat, 'Chat fetched successfully'));
});


const sendMessage = asyncHandler(async(req,res)=>{
    const { chatId, content } = req.body;
  if (!content) throw new ApiError(400, "Message shouldn't be empty");

  const chat = await Chat.findByIdAndUpdate(
    chatId,
    {
      $push: {
        messages: { sender: req.user._id, content },
      },
      lastMessage: content,
      lastMessageAt: Date.now(),
    },
    { new: true }
  ).populate("messages.sender", "firstName email");

  if (!chat) throw new ApiError(404, "Chat not found");

  const newMessage = chat.messages[chat.messages.length - 1];

  getIO().to(chatId.toString()).emit("message:received", newMessage);

  return res.status(201).json(new ApiResponse(200, newMessage, "Message sent successfully"));

})

const getMessage = asyncHandler(async (req, res) => {
    const { chatId } = req.params;
    if (!chatId) throw new ApiError(404, "Chat ID is required");
  
    const chat = await Chat.findById(chatId).populate("messages.sender", "firstName email");
    if (!chat) throw new ApiError(404, "Chat not found");
  
    return res.status(200).json(new ApiResponse(200, chat.messages, "Messages fetched successfully"));
  });

export {
    searchUsers,
    createOrGetChat,
    getUserChats,
    deleteMessagesForUser,
    getChatById,
    sendMessage,
    getMessage,
    
    // deleteChatForUser,
 
}