import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { CgMail } from "react-icons/cg";
import { CiLocationOn } from "react-icons/ci";
import { FiGlobe, FiPhone } from "react-icons/fi";

const Contact = () => {
  const WHATSAPP_NUMBER = "201022538011";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill Name, Email and Message");
      return;
    }
    if (!WHATSAPP_NUMBER || !/^[0-9]+$/.test(WHATSAPP_NUMBER)) {
      toast.error("Configure WHATSAPP_NUMBER in Contact.jsx");
      return;
    }

    const composed = `Hello, my name is ${name}. ${
      subject ? "Subject: " + subject + ". " : ""
    }${message} (Email: ${email})`;
    const encoded = encodeURIComponent(composed);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    const win = window.open(url, "_blank");

    toast.success("Opening WhatsApp...");

    setTimeout(() => {
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-900 via-amber-900 to-gray-900 animate-gradient-x py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 font-[Poppins] relative overflow-hidden">
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 4500,
          style: {
            background: "rgba(15,23,42,0.94)",
            color: "#FBBF24",
            padding: "12px 16px",
            borderRadius: "10px",
            boxShadow: "0 8px 30px rgba(2,6,23,0.6)",
          },
          success: {
            duration: 3500,
            style: {
              background: "#064e3b",
              color: "#d1fae5",
            },
          },
          error: {
            duration: 4500,
            style: {
              background: "#7f1d1d",
              color: "#fee2e2",
            },
          },
        }}
        iconTheme={{ primary: "#FBBF24", secondary: "#0b1220" }}
      />
      <div className="absolute top-20 left-10 w-24 h-24 bg-orange-500/20 rounded-full animate-float" />
      <div className="absolute bottom-40 right-20 w-16 h-16 bg-green-500/20 rounded-full animate-float-delayed" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-down">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-300">
            Connect With Us
          </span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-amber-500 hover:border-amber-400 group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 bg-gradient-to-br from-amber-500/30 to-amber-700/30 rounded-xl">
                  <CiLocationOn className="text-amber-400 text-2xl animate-pulse" />
                </div>
                <h3 className="ml-4 text-amber-100 text-xl font-semibold">
                  Our Headquarter
                </h3>
              </div>
              <div className="pl-12 relative z-10">
                <p className="text-amber-100 font-light text-lg">
                  529 Triveni Nagar Lucknow, UP 226020
                </p>
              </div>
            </div>

            <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-green-500 hover:border-green-400 group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 bg-gradient-to-br from-green-500/10 to-transparent rounded-xl">
                  <FiPhone className="text-green-400 text-2xl animate-ping" />
                </div>
                <h3 className="ml-4 text-amber-100 text-xl font-semibold">
                  Contact Numbers
                </h3>
              </div>
              <div className="pl-12 relative space-y-2 z-10">
                <p className="text-amber-100 font-light flex items-center">
                  <FiGlobe className="text-green-400 text-xl mr-2" />
                  +20 1234567890
                </p>
              </div>
            </div>

            <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-orange-500 hover:border-orange-400 group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              <div className="flex items-center mb-4 relative z-10">
                <div className="p-3 bg-gradient-to-br from-orange-500/30 to-orange-700/30 rounded-xl">
                  <CgMail className="text-orange-400 text-2xl animate-bounce" />
                </div>
                <h3 className="ml-4 text-amber-100 text-xl font-semibold">
                  Email Addresses
                </h3>
              </div>
              <div className="pl-12 relative z-10">
                <p className="text-amber-100 font-light text-lg">
                  Omarali@gmail.com
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-amber-500/30">
            <h3 className="text-2xl text-amber-100 font-semibold mb-4">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-amber-200 text-sm">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1 p-3 rounded-lg bg-white/10 text-amber-100 placeholder:amber-300 focus:outline-none"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-amber-200 text-sm">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-1 p-3 rounded-lg bg-white/10 text-amber-100 placeholder:amber-300 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-amber-200 text-sm">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full mt-1 p-3 rounded-lg bg-white/10 text-amber-100 placeholder:amber-300 focus:outline-none"
                  placeholder="Subject (optional)"
                />
              </div>

              <div>
                <label className="text-amber-200 text-sm">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full mt-1 p-3 rounded-lg bg-white/10 text-amber-100 placeholder:amber-300 focus:outline-none h-32 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="inline-flex items-center px-6 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-white font-medium"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
