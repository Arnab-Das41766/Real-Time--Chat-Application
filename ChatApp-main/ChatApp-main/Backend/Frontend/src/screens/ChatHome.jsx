import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../config/axios";
import { UserContext } from "../context/user.context";

const ChatHome = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [chats, setChats] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const { user, setUser } = useContext(UserContext);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [setUser]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      // Fetch user's existing chats
      const chatsResponse = await axios.get("/chats/chats");
      const fetchedChats = chatsResponse.data.data || [];

      if (user) {
        const userChats = fetchedChats.map((chat) => {
          const otherParticipant = chat.participants.find(
            (participant) => participant._id !== user._id
          );

          return {
            _id: chat._id,
            email: otherParticipant?.email || "No email",
            firstName: otherParticipant?.firstName || "No first name",
            avatar: otherParticipant?.avatar || null,
            lastMessage: chat.lastMessageAt,
          };
        });
        setChats(userChats);
      }

      if (user) {
        const profileResponse = await axios.get(`/users/profile/${user._id}`);
        setProfile(profileResponse.data.data.user);
      }
      setError(null);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setError("Failed to load user data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch user profile and chats on component mount and on user change
  useEffect(() => {
    fetchUserData();

    const handleFocus = () => {
      fetchUserData();
    };
    window.addEventListener("focus", handleFocus);
    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [user]);

  // Handle search for users
  const handleSearch = async () => {
    const value = searchTerm;

    try {
      if (value.trim()) {
        const response = await axios.get(`/chats/search?query=${value}`);
        if (response.data && response.data.data) {
          setSearchResults(response.data.data);
        } else {
          setSearchResults([]);
        }
      } else {
        setSearchResults([]);
      }
      setError(null);
    } catch (error) {
      console.error("Error searching users:", error);
      setError("Search failed. Please try again.");
      setSearchResults([]);
    }
  };

  // Navigate to chatbox or create new chat
  const handleChatSelect = async (user) => {
    try {
      // Check if chat already exists
      const existingChat = chats.find((chat) => chat.userId === user._id);

      if (existingChat) {
        navigate(`/chat/${existingChat._id}`);
      } else {
        // Create new chat
        const response = await axios.post(`/chats/create/?userId=${user._id}`);
        // console.log("Response while creating the chat :", response.data.data);
        if (response.data.data) {
          navigate(`/chat/${response.data.data}`);
        } else {
          throw new Error("Chat creation failed");
        }
      }
    } catch (error) {
      console.error("Error handling chat selection:", error);
      setError("Failed to open chat. Please try again.");
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/auth");
  };

  const handleChatClick = (chatId) => {
    navigate(`/chat/${chatId}`);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-purple-50 to-pink-50">
    {/* Header */}
    <header className="sticky top-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-4 flex justify-between items-center z-10 shadow-lg">
      <h1 className="text-2xl font-bold text-white">ChatRoom</h1>
      <button
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        className="p-2 hover:bg-white/20 rounded-full transition-all duration-200"
      >
        <div className="w-1.5 h-1.5 bg-white rounded-full mb-1"></div>
        <div className="w-1.5 h-1.5 bg-white rounded-full mb-1"></div>
        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
      </button>
    </header>
  
    {/* Search Bar */}
    <div className="px-6 py-4 bg-white/50 backdrop-blur-sm">
      <div className="relative">
        <input
          type="text"
          placeholder="Search by email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="w-full p-4 rounded-2xl bg-white shadow-sm outline-none focus:ring-2 focus:ring-violet-300 transition-all pl-6"
        />
      </div>
    </div>
  
    {/* Content Area */}
    <div className="flex-1 overflow-y-auto px-4">
      {/* Existing Chats Section */}
      <div className="space-y-3 py-4">
        <h2 className="px-2 text-sm font-semibold text-violet-600 uppercase tracking-wider">
          Your Chats
        </h2>
        {chats.map((chat, index) => (
          <div
            key={index}
            onClick={() => handleChatClick(chat._id)}
            className="flex items-center p-4 bg-white rounded-2xl hover:bg-violet-50 cursor-pointer transition-all shadow-sm hover:shadow-md"
          >
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex-shrink-0 flex items-center justify-center text-white font-medium">
              {chat.firstName.charAt(0)}
            </div>
            <div className="ml-4 flex-1">
              <div className="font-semibold text-gray-800">
                {chat.firstName}
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({chat.email})
                </span>
              </div>
              {chat.lastMessage && (
                <div className="text-sm text-gray-400">
                  Active: {new Date(chat.lastMessage).toLocaleString()}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
  
      {/* Search Results Section */}
      {searchResults.length > 0 && (
        <div className="py-4 space-y-3">
          <h2 className="px-2 text-sm font-semibold text-violet-600 uppercase tracking-wider">
            Search Results
          </h2>
          {searchResults.map((user, index) => (
            <div
              key={index}
              onClick={() => handleChatSelect(user)}
              className="flex items-center p-4 bg-white rounded-2xl hover:bg-violet-50 cursor-pointer transition-all shadow-sm hover:shadow-md"
            >
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex-shrink-0 flex items-center justify-center text-white font-medium">
                {user.email.charAt(0).toUpperCase()}
              </div>
              <div className="ml-4 flex-1">
                <div className="font-semibold text-gray-800">{user.email}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  
    {/* Profile Panel */}
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-20
        ${isPanelOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="p-6 h-full bg-gradient-to-b from-violet-50 to-pink-50">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-violet-800">Profile</h2>
          <button
            onClick={() => setIsPanelOpen(false)}
            className="p-2 hover:bg-violet-100 rounded-full transition-colors"
          >
            ✕
          </button>
        </div>
  
        {profile && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center text-white text-2xl font-bold">
                {profile.firstName?.charAt(0)}
              </div>
            </div>
  
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-violet-600">Email</p>
                <p className="font-medium text-gray-800 bg-white p-3 rounded-xl shadow-sm">
                  {profile.email}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-violet-600">First Name</p>
                <p className="font-medium text-gray-800 bg-white p-3 rounded-xl shadow-sm">
                  {profile.firstName}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-violet-600">Last Name</p>
                <p className="font-medium text-gray-800 bg-white p-3 rounded-xl shadow-sm">
                  {profile.lastName}
                </p>
              </div>
            </div>
          </div>
        )}
  
        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl hover:opacity-90 transition-opacity shadow-lg font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </div>
  );
};

export default ChatHome;
