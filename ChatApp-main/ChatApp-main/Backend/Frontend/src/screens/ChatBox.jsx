import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UserContext } from "../context/user.context";
import axios from "../config/axios";
import { initializeSocket , receiveMessage,sendMessage} from "../config/socket"
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";

const ChatBox = () => {
  const { chatId } = useParams(); // Extract chatId from URL
  const [messages, setMessages] = useState([]);
  const [recipientId, setRecipientId] = useState(null); // Store recipient ID
  const [recipientData, setRecipientData] = useState(null);
  const { user } = useContext(UserContext);
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messageEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // fetching chat details 
  useEffect(() => {
    const fetchChatDetails = async () => {
      try {
        const chatResponse = await axios.get(`/chats/chats/${chatId}`);
        const chat = chatResponse.data.data;
        const otherParticipant = chat.participants.find(
          (participant) => participant._id !== user._id
        );
        if (otherParticipant) {
          setRecipientId(otherParticipant._id);
        }
      } catch (error) {
        console.error('Error fetching chat details:', error);
      }
    };

    fetchChatDetails();
  }, [chatId, user]);

  // fetching messages 
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(`/chats/getMessage/${chatId}`);
        setMessages(response.data.data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, [chatId]);

  // fetching the recipient details
  useEffect(() => {
    const fetchRecipientData = async () => {
      if (!recipientId) return;
      try {
        const profileResponse = await axios.get(`/users/profile/${recipientId}`);
        setRecipientData(profileResponse.data.data.user);
      } catch (error) {
        console.error("Error fetching recipient data:", error);
      }
    };

    fetchRecipientData();
  }, [recipientId]);

  useEffect(() => {
    const socket = initializeSocket(chatId);

    socket.emit("joinChat", chatId);

    const handleReceivedMessage = (newMessage) => {
      setMessages((prevMessages) => {
        const isDuplicate = prevMessages.some(msg => msg._id === newMessage._id);
        return isDuplicate ? prevMessages : [...prevMessages, newMessage];
      });
      scrollToBottom();
    };
  
    socket.on("message:received", handleReceivedMessage);
        
   

    return () => {
      socket.off("message:received", handleReceivedMessage); 
      socket.disconnect();
    };
  }, [chatId]);

  const handleSend = async () => {
    if (newMessage.trim()) {
      try {
        const response = await axios.post('/chats/sendMessage', {
          chatId,
          content: newMessage,
        });

        // const sentMessage = response.data.data;
        // setMessages((prevMessages) => [...prevMessages, sentMessage]);
       
        // sendMessage("message:send", { chatId, content: sentMessage.content, sender: user });

        
       

        setNewMessage('');
        scrollToBottom();


       
      } catch (error) {
        console.error('Error sending message:', error);
        
        // Show error to user
        alert('Failed to send message. Please try again.');
      }
    }
  };
  const formatMessageDate = (date) => {
    const messageDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
  
    if (messageDate.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (messageDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return messageDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }
  };

  // Emoji handling
  const handleEmojiSelect = (emoji) => {
    setNewMessage((prev) => prev + emoji.native);
    setShowEmojiPicker(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-violet-50 to-pink-50">
      {/* Header section with brighter colors */}
      <header className="sticky top-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 px-4 py-3 flex items-center shadow-md">
        <button 
          onClick={() => navigate('/chathome')}
          className="mr-4 p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
        >
          <span className="text-white text-xl">←</span>
        </button>
        <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-white">
          {recipientData?.firstName?.charAt(0)}
        </div>
        <div className="ml-3 flex-1">
          <div className="font-medium text-white">
            {recipientData ? recipientData.firstName : "Loading..."}
          </div>
          <div className="text-sm text-white/80">
            {recipientData ? recipientData.email : ""}
          </div>
        </div>
      </header>

      {/* Messages section with dynamic sizing */}
      <div className="flex-1 overflow-y-auto p-4 bg-lime-200">
        <div className="text-center text-sm text-violet-500 my-2 font-medium">{messages.length > 0 ? formatMessageDate(messages[0].createdAt) : ''}</div>
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              (message.sender?._id || message.sender) === user._id ? 'justify-end' : 'justify-start'
            } mb-3`}
          >
            <div
              className={`inline-block max-w-[70%] ${
                (message.sender?._id || message.sender) === user._id
                  ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-2xl rounded-br-none'
                  : 'bg-white text-gray-800 rounded-2xl rounded-bl-none shadow-sm'
              } px-4 py-2 break-words`}
            >
              {message.content}
            </div>
          </div>
        ))}
        <div ref={messageEndRef} />
      </div>

      {/* Input section with matching design */}
      <div className="p-4 bg-red-200 backdrop-blur-sm border-t border-violet-100 flex gap-3">
      <button
          onClick={() => setShowEmojiPicker((prev) => !prev)}
          className="p-2 text-xl bg-white rounded-full shadow-md hover:bg-gray-200"
        >
          😀
        </button>

        {showEmojiPicker && (
          <div className="absolute bottom-16 left-4 z-10 shadow-lg">
            <Picker data={data} onEmojiSelect={handleEmojiSelect} />
          </div>
        )}

        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Write a message"
          className="flex-1 p-3 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 border border-purple-200 outline-none focus:ring-2 focus:ring-pink-300 transition-all placeholder:text-purple-400"
        />
        <button
          onClick={handleSend}
          className="px-6 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-xl hover:from-cyan-500 hover:to-blue-600 transition-all shadow-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;