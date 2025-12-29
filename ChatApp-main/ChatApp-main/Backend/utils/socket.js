import { Server } from 'socket.io';
import { Chat } from "../models/chat.model.js"

let io;

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: 'https://chatapp-ed5k.onrender.com', // Allow all origins (adjust as needed for security)
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        // User joins a chat room
        socket.on('joinChat', (chatId) => {
            socket.join(chatId);
            console.log(`User joined chat room: ${chatId}`);
        });

        socket.on("message:send", async ({ chatId, sender, content }) => {
            const chat = await Chat.findByIdAndUpdate(
              chatId,
              {
                $push: { messages: { sender, content } },
                lastMessage: content,
                lastMessageAt: Date.now(),
              },
              { new: true }
            ).populate("messages.sender", "firstName email");
      
            if (!chat) return;
      
            const newMessage = chat.messages[chat.messages.length - 1];
      
            io.to(chatId).emit("message:received", newMessage);
          });

        // Handle user disconnection
        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized!');
    }
    return io;
};

export { 
    initSocket,
     getIO };
