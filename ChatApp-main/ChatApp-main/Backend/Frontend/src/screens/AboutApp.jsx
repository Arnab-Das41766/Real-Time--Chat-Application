import {useNavigate} from 'react-router-dom'

import messaging from "../assets/messaging.mp4";
const AboutApp = () => {
    const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 text-white p-6 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="grid grid-cols-3 gap-10 absolute w-full h-full p-10">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="w-24 h-24 bg-gray-500 bg-opacity-10 rounded-xl shadow-lg transform rotate-6"></div>
          ))}
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold mb-2 shadow-black">Welcome to ChatRoom</h1>
      <p className="text-lg text-center max-w-lg mb-6 text-gray-300">
        ChatRoom offers messaging, voice & video calling, and end-to-end encrypted chats.
      </p>

      {/* Features Section */}
      <div className="grid grid-cols-1  md:grid-cols-2 gap-4 w-full max-w-3xl z-10">
        {[
          { title: "Messaging", desc: "Send and receive messages instantly." },
          { title: "Voice Calling", desc: "Make high-quality voice calls." },
          { title: "Video Calling", desc: "Enjoy seamless video calls." },
          { title: "End-to-End Encryption", desc: "Your messages are secure and private." }
        ].map((feature, index) => (
            <div
  key={index}
  className="relative p-4 bg-gradient-to-br from-purple-500 via-pink-400 to-blue-500 bg-opacity-80 backdrop-blur-xl flex flex-col items-center rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl w-full max-w-sm"
>
  {/* Grid Pattern Background */}
  <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"></div>

  <h2 className="text-2xl font-bold mb-3 text-white flex justify-center relative">
    {feature.title}
  </h2>
  <div className="rounded-lg overflow-hidden w-48 h-full relative border-2 border-white shadow-md">
    <video autoPlay loop muted className="w-full h-48 object-cover" src={messaging}></video>
  </div>
  <p className="mt-3 font-medium text-white flex justify-center relative">
    {feature.desc}
  </p>
</div>

          
        ))}
      </div>

      <button 
      onClick={() => navigate('/auth')}
      className="mt-6 bg-blue-500 text-white px-6 py-2 rounded-full shadow-lg hover:cursor-pointer hover:bg-blue-600 transition-all">
        Get Started With The App
      </button>
    </div>
  );
};

export default AboutApp;
