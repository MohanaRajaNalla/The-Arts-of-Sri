import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Check, Mail, MapPin, Heart } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  medium: string;
  size: string;
  year: string;
  src: string;
  lines: string[];
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Ankles of Elegance",
    medium: "Pencil Sketch with Red Alta",
    size: "16\" × 20\"",
    year: "2025",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943749/Dance_dscq3k.jpg",
    lines: [
      "Silver bells whisper stories of ancient grace",
      "Dancing feet celebrate sacred and timeless steps",
      "Vibrant crimson paint accents the pure floor",
      "Quiet graphite drawings capture a dynamic movement",
      "Joyous rhythms echo through the heavy brass"
    ]
  },
  {
    id: 2,
    title: "The Five Divine Faces",
    medium: "Pencil & Graphite Study",
    size: "20\" × 24\"",
    year: "2026",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943749/Hanuman_dud6jf.jpg",
    lines: [
      "Five eternal faces guard the silent soul",
      "Intricate graphite layers define a sacred strength",
      "Golden crowns gleam with raw emotional depth",
      "Calm hands bestow peaceful blessings of hope",
      "Symmetry breathes life into the heavy chalk"
    ]
  },
  {
    id: 3,
    title: "Ink and Feather",
    medium: "Detailed Ink Line Drawing",
    size: "18\" × 24\"",
    year: "2025",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943749/Peacock_d8e7wr.jpg",
    lines: [
      "Delicate ink lines draft a wild desire",
      "Crossed shading details define the bird feather",
      "Sleek textured patterns capture a natural form",
      "Dark shades create harmony in the light",
      "Every gentle brushstroke sings of quiet grace"
    ]
  },
  {
    id: 4,
    title: "True Love",
    medium: "Pencil on Cotton Paper",
    size: "14\" × 18\"",
    year: "2025",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943749/Radha_Krishna_xn6k7g.jpg",
    lines: [
      "Soft wind blows through the ancient forest",
      "Sweet divine lovers sit in quiet peace",
      "A simple wooden flute plays sweet music",
      "Peacock feathers crown the serene young lord",
      "Gentle pencil curves trace an innocent kiss"
    ]
  },
  {
    id: 5,
    title: "The Return to Ayodhya",
    medium: "Historic Ink Drawing",
    size: "22\" × 30\"",
    year: "2026",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943749/Rama_zjzgyi.jpg",
    lines: [
      "Swirling clouds hover above the happy city",
      "Divine royalty blesses the gathered massive crowds",
      "Intricate temples rise with pure stone detail",
      "Raised eager hands express deep spiritual love",
      "Dark ink details elevate this beautiful scene"
    ]
  },
  {
    id: 6,
    title: "Global Star",
    medium: "Graphite Charcoal Portrait",
    size: "16\" × 20\"",
    year: "2025",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943749/Ramcharan_rgl0ex.jpg",
    lines: [
      "Fierce eyes gaze through the dense fog",
      "Thick textured beards define a strong mask",
      "Crisp graphite lines render his handsome face",
      "Dramatic studio lighting creates a bold depth",
      "Striped shirts highlight a modern unique style"
    ]
  },
  {
    id: 7,
    title: "Lord of the Seven Hills",
    medium: "High-Contrast Pencil Sketch",
    size: "20\" × 28\"",
    year: "2026",
    src: "https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943750/Venky_he2obv.jpg",
    lines: [
      "Sacred black stone shines in holy dark",
      "Vibrant red tilak brings the statue alive",
      "Detailed golden crowns reflect a glorious sun",
      "Heavy flower garlands drape the quiet lord",
      "Serene majestic presence details a divine heart"
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [likedSketches, setLikedSketches] = useState<Record<number, boolean>>({});

  const toggleLike = (id: number) => {
    setLikedSketches(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  
  // Commission form state
  const [name, setName] = useState("");
  const [request, setRequest] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setName("");
        setRequest("");
        setMessage("");
      }, 4000);
    }, 1500);
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-white overflow-hidden text-black font-sans selection:bg-black selection:text-white">
      
      {/* Dynamic Background Noise/Texture */}
      <div className="absolute inset-0 bg-[#fafafa] opacity-[0.03] pointer-events-none mix-blend-overlay" />
      
      {/* 1. FIXED TOP NAVIGATION BAR */}
      <header className="h-[80px] w-full flex items-center justify-between px-4 sm:px-8 md:px-16 border-b border-[#f0f0f0] bg-white z-50 shrink-0 select-none">
        <div 
          onClick={() => setActiveTab("Home")} 
          className="cursor-pointer flex items-center"
          id="navbar-logo-container"
        >
          <span className="font-sans text-[18px] sm:text-[20px] font-extrabold tracking-[-0.04em] text-black">
            The Arts of Sri
          </span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4 md:gap-[40px]" id="navbar-links">
          {["Home", "Gallery", "About", "Contact"].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                id={`nav-${tab.toLowerCase()}`}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedGalleryItem(null);
                }}
                className={`relative px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-[14px] font-medium tracking-[0.02em] transition-colors duration-200 cursor-pointer ${
                  isActive ? "text-white" : "text-[#6b7280] hover:text-[#000000]"
                }`}
              >
                {/* Active Slider Pill Backdrop */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-[#000000] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {tab}
              </button>
            );
          })}
        </nav>
      </header>

      {/* 2. MAIN WORKSPACE CONTAINER */}
      <main className="flex-1 w-full relative overflow-hidden" id="main-content-view">
        <AnimatePresence mode="wait">
          
          {/* HOME / HERO LANDING SECTION */}
          {activeTab === "Home" && (
            <motion.div
              key="Home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex flex-col md:flex-row h-full w-full overflow-y-auto md:overflow-hidden bg-white"
              id="view-home"
            >
              {/* LEFT COLUMN: Artist Bio */}
              <div className="w-full md:w-1/2 min-h-max md:h-full flex flex-col justify-center items-start px-6 sm:px-12 md:pl-24 lg:pl-32 md:pr-12 pt-16 pb-12 md:py-0 md:pb-20 z-10 bg-white">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                >
                  <span className="font-mono text-xs tracking-[0.2em] font-medium text-gray-400 block pt-2 mb-3 uppercase">
                    Artist Portfolio & Journal
                  </span>
                  <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold text-black tracking-[-0.05em] leading-[1.05] mb-6">
                    The Arts of Sri
                  </h1>
                </motion.div>
 
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                  className="pl-4 md:pl-6 border-l-2 border-neutral-200/70 mb-8"
                >
                  <p className="font-sans text-[16px] sm:text-[18px] leading-[1.7] text-[#4b5563] max-w-[440px] text-left">
                    I am a self-taught graphite artist, and my work is an exploration of the silent spaces between light, texture, and human emotion. Working with fine-grade charcoal and soft pencils on cotton paper, I treat each portrait as a slow, meditative study in depth and raw vulnerability. My pieces do not merely capture a face; they are a quiet attempt to hold onto unfiltered moments of the human soul that words often fail to reach. This gallery is my living archive—a personal space to share my hand-drawn journeys with you.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="flex items-center space-x-6 pl-4 md:pl-6"
                >
                  <button
                    onClick={() => setActiveTab("Gallery")}
                    className="group bg-black hover:bg-neutral-800 text-white px-5 sm:px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 transition-all duration-300 hover:shadow-lg active:scale-95 cursor-pointer"
                  >
                    <span>View Exhibition</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </button>
                  <button
                    onClick={() => setActiveTab("About")}
                    className="text-xs font-semibold uppercase tracking-wider text-black border-b border-black py-1 hover:text-neutral-500 hover:border-neutral-300 transition-colors duration-300"
                  >
                    Read Journal
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="w-10 h-[1.5px] bg-[#000000] mt-12 mb-0 ml-4 md:ml-6"
                />
              </div>

              {/* RIGHT COLUMN: Featured Artwork (Strictly bottom-aligned rising signature) */}
              <div className="w-full md:w-1/2 h-[45vh] md:h-full shrink-0 relative bg-white flex items-end justify-center overflow-hidden" id="home-featured-col">
                <motion.div
                  initial={{ y: 240, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 w-full h-full max-h-[40vh] md:max-h-[82vh] flex items-end justify-center px-4"
                  id="portfolio1"
                >
                  <img
                    src="https://res.cloudinary.com/dw6z3ltso/image/upload/v1780943030/Portfolio1_ofic4h.png"
                    alt="The Arts of Sri Signature Portfolio Art Piece"
                    referrerPolicy="no-referrer"
                    className="w-auto h-full max-h-[40vh] md:max-h-[82vh] object-contain object-bottom select-none pointer-events-none"
                  />
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* GALLERY VIEW */}
          {activeTab === "Gallery" && (
            <motion.div
              key="Gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full bg-white overflow-y-auto px-4 sm:px-8 md:px-16 lg:px-24 py-12 flex flex-col items-center"
              id="view-gallery"
            >
              {/* 1. HEADER */}
              <div className="w-full max-w-4xl text-center mb-16 shrink-0 select-none">
                <h2 className="font-serif text-[36px] sm:text-[44px] tracking-tight text-black font-medium">
                  My Sketches
                </h2>
                <div className="w-16 h-[1.5px] bg-black mx-auto mt-4" />
              </div>

              {/* 2. ALTERNATING GALLERY ROWS */}
              <div className="w-full max-w-4xl space-y-24 md:space-y-36 flex flex-col mb-24">
                {galleryItems.map((item, index) => {
                  const isEven = index % 2 === 0;
                  const isLiked = !!likedSketches[item.id];
                  
                  return (
                    <div 
                      key={item.id}
                      className={`flex flex-col md:flex-row ${isEven ? "" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center w-full`}
                      id={`gallery-item-row-${item.id}`}
                    >
                      {/* Left/Right Column: Image Side */}
                      <div className="w-full md:w-1/2 flex justify-center items-center">
                        <div 
                          onClick={() => setSelectedGalleryItem(item)}
                          className="border border-neutral-100 p-4 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-sm group overflow-hidden cursor-pointer w-full flex items-center justify-center transition-all duration-500 hover:border-black/50 hover:shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
                        >
                          <div className="overflow-hidden w-full h-full relative flex items-center justify-center bg-neutral-50/50">
                            {/* Grayscale to full clarity transitions and auto ratio preservations */}
                            <img
                              src={item.src}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              className="max-h-[350px] sm:max-h-[440px] md:max-h-[480px] w-auto h-auto object-contain select-none filter grayscale hover:grayscale-0 contrast-[110%] hover:contrast-[100%] transition-all duration-700 hover:scale-103 pointer-events-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right/Left Column: Description and Metadata Side */}
                      <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
                        <span className="font-mono text-[10px] text-neutral-400 tracking-widest uppercase mb-1">
                          {item.medium} • {item.size}
                        </span>
                        
                        <h3 className="font-serif text-[24px] sm:text-[28px] md:text-[32px] font-medium text-black leading-tight tracking-tight mb-4">
                          {item.title}
                        </h3>

                        {/* Critical description section: Exactly 5 lines, 7 words each */}
                        <div className="space-y-1.5 border-l-2 border-neutral-100 pl-4 py-1 mb-6">
                          {item.lines.map((line, lIdx) => (
                            <p 
                              key={lIdx} 
                              className="font-sans text-[14px] sm:text-[15px] leading-snug text-neutral-600 tracking-wide select-none"
                            >
                              {line}
                            </p>
                          ))}
                        </div>

                        {/* Interaction Buttons details */}
                        <div className="flex items-center space-x-6">
                          {/* Love / Like Button with Spark effect */}
                          <div className="flex items-center gap-1">
                            <motion.button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLike(item.id);
                              }}
                              whileTap={{ scale: 1.4 }}
                              animate={{ scale: isLiked ? [1, 1.25, 1] : 1 }}
                              transition={{ duration: 0.3, type: "spring", stiffness: 450, damping: 15 }}
                              className="p-2 -ml-2 rounded-full hover:bg-neutral-50 transition-colors flex items-center justify-center cursor-pointer"
                              id={`like-btn-${item.id}`}
                              aria-label="Like Sketch"
                            >
                              <Heart
                                className={`w-5 h-5 transition-colors duration-300 ${
                                  isLiked
                                    ? "fill-rose-500 text-rose-500"
                                    : "text-neutral-400 hover:text-black"
                                }`}
                              />
                            </motion.button>
                            {isLiked && (
                              <span className="font-mono text-[10px] text-rose-500 font-bold lowercase animate-pulse">liked</span>
                            )}
                          </div>

                          {/* View details popover */}
                          <button
                            onClick={() => setSelectedGalleryItem(item)}
                            className="group flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-black pb-0.5 border-b border-black hover:text-neutral-500 hover:border-neutral-300 transition-all duration-300 cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 5. THE CLOSING QUOTE */}
              <div className="w-full max-w-xl text-center select-none shrink-0 pt-8 border-t border-neutral-100">
                <blockquote className="font-serif text-[17px] sm:text-[20px] text-neutral-500 italic font-light leading-relaxed">
                  "Each portrait is a study in light, shadow, and human expression."
                </blockquote>
              </div>
            </motion.div>
          )}
               {/* ABOUT GALLERY & DIARY VIEW */}
          {activeTab === "About" && (
            <motion.div
              key="About"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full bg-white overflow-y-auto px-6 sm:px-12 md:px-24 py-12 md:py-20 flex flex-col items-center justify-center select-none"
              id="view-about"
            >
              <div className="max-w-[680px] w-full text-center flex flex-col items-center justify-center mx-auto my-auto">
                {/* Visual Label */}
                <span className="font-mono text-[10px] sm:text-[11px] text-neutral-400 tracking-[0.2em] uppercase mb-4 block">
                  The Story Behind the Sketches
                </span>

                {/* Main Serif Title */}
                <h2 className="font-serif text-[32px] sm:text-[42px] md:text-[48px] font-medium text-black leading-tight tracking-tight">
                  The Heart of the Artist
                </h2>

                {/* Minimal Black Separator */}
                <div className="w-16 h-[1.5px] bg-[#000000] my-8 sm:my-10" />

                {/* Soulful Narrative Paragraph */}
                <p className="font-sans text-[15px] sm:text-[17px] md:text-[18px] leading-[1.8] text-[#1f2937] tracking-normal font-light">
                  I am Srivalli, an 18-year-old engineering student at IIIT Srikakulam. I hail from Bandarulanka, Andhra Pradesh, a place known for its warmth and love. While I study technical academics, my true passion is sketching. For me, every artwork is more than a drawing; it is a special memory and a piece of my soul that I cherish deeply.
                </p>
              </div>
            </motion.div>
          )}

          {/* CONTACT & COMMISSION ENQUIRIES VIEW */}
          {activeTab === "Contact" && (
            <motion.div
              key="Contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full bg-white overflow-y-auto px-6 sm:px-12 md:px-16 lg:px-24 py-12 md:py-20 flex flex-col md:flex-row"
              id="view-contact"
            >
              {/* Left Column info: Commission Invitation */}
              <div className="w-full md:w-1/2 flex flex-col justify-between pr-0 md:pr-12 lg:pr-20 border-b md:border-b-0 md:border-r border-neutral-200 pb-12 md:pb-0">
                <div className="space-y-6">
                  <span className="font-mono text-xs tracking-[0.2em] text-neutral-400 block uppercase">
                    COMMISSION INQUIRIES
                  </span>
                  
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-medium text-black leading-tight tracking-tight">
                    Preserving a Gaze
                  </h2>
                  
                  <p className="font-sans text-[15px] sm:text-[16px] leading-[1.8] text-neutral-600 max-w-md">
                    I am deeply passionate about creating custom and personalized pencil portraits and sketches. If you want to bring a special memory to life or have a unique drawing created just for you, feel free to reach out. I would love to create a beautiful, custom sketch tailored to your story.
                  </p>
                </div>

                {/* Direct Contact details */}
                <div className="space-y-4 pt-10" id="contact-coordinates">
                  <div className="flex items-center space-x-3 text-neutral-600 hover:text-black transition-colors duration-200">
                    <Mail className="w-4 h-4 text-black shrink-0" />
                    <span className="font-sans text-sm tracking-wide">akkisettisrivalli@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-neutral-600 hover:text-black transition-colors duration-200">
                    <MapPin className="w-4 h-4 text-black shrink-0" />
                    <span className="font-sans text-sm tracking-wide">Konaseema, India</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Simple Inquiry Form */}
              <div className="w-full md:w-1/2 flex flex-col justify-center pl-0 md:pl-12 lg:pl-20 pt-12 md:pt-0">
                <form onSubmit={handleContactSubmit} className="space-y-8 w-full max-w-md" id="contact-form">
                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-mono font-semibold text-neutral-400 uppercase tracking-widest select-none">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Srivalli"
                      className="w-full px-4 py-3 bg-transparent border border-neutral-200 focus:border-black rounded-md text-sm tracking-wide font-medium placeholder-neutral-300 outline-none transition-all duration-300 hover:border-neutral-400"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-mono font-semibold text-neutral-400 uppercase tracking-widest select-none">
                      WHERE ARE YOU FROM?
                    </label>
                    <input
                      type="text"
                      id="form-subject"
                      required
                      value={request}
                      onChange={(e) => setRequest(e.target.value)}
                      placeholder="e.g., Andhra Pradesh, India"
                      className="w-full px-4 py-3 bg-transparent border border-neutral-200 focus:border-black rounded-md text-sm tracking-wide font-medium placeholder-neutral-300 outline-none transition-all duration-300 hover:border-neutral-400"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-mono font-semibold text-neutral-400 uppercase tracking-widest select-none">
                      YOUR INQUIRY / MESSAGE
                    </label>
                    <textarea
                      id="form-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the portrait or memory you want me to sketch..."
                      className="w-full px-4 py-3 bg-transparent border border-neutral-200 focus:border-black rounded-md text-sm tracking-wide font-medium placeholder-neutral-300 outline-none transition-all duration-300 hover:border-neutral-400 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting || isSuccess}
                      className="w-full group bg-black hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed text-white px-6 py-4 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-sm hover:shadow-md"
                    >
                      {isSubmitting ? (
                        <span>SENDING...</span>
                      ) : isSuccess ? (
                        <div className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-neutral-100" />
                          <span>MESSAGE SENT</span>
                        </div>
                      ) : (
                        <>
                          <span>SEND MESSAGE ↗</span>
                        </>
                      )}
                    </button>
                    {isSuccess && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs font-mono tracking-wide text-[#1f2937] font-semibold mt-3 text-center"
                      >
                        Inquiry received. I will reach back to you soon.
                      </motion.p>
                    )}
                  </div>
                </form>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 3. FULL-SCREEN GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedGalleryItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-md z-150 flex flex-col md:flex-row p-6 md:p-12 items-center justify-center overflow-hidden"
            id="gallery-lightbox"
          >
            {/* Close touch area / click outside */}
            <div 
              className="absolute inset-0 z-10" 
              onClick={() => setSelectedGalleryItem(null)} 
            />

            {/* Lightbox Content Columns */}
            <div className="relative w-full h-full max-w-6xl z-20 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 pointer-events-none">
              
              {/* Left Action Box: Big Image View */}
              <motion.div
                initial={{ scale: 0.95, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 30, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="w-full md:w-3/5 h-[50vh] md:h-[80vh] flex items-center justify-center bg-neutral-100 p-4 border border-neutral-200 rounded overflow-hidden shadow-md select-none"
              >
                <img
                  src={selectedGalleryItem.src}
                  alt={selectedGalleryItem.title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full object-contain pointer-events-none filter grayscale contrast-[120%] saturate-[-0.1]"
                />
              </motion.div>

              {/* Right Action Box: Extended Typography Specifications */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="w-full md:w-2/5 flex flex-col justify-center items-start text-black text-left pointer-events-auto"
              >
                <span className="font-mono text-xs tracking-widest text-neutral-400 block uppercase mb-1">
                  Sri Original Sketch Item #{selectedGalleryItem.id}
                </span>
                
                <h3 className="font-serif text-3xl md:text-5xl font-light text-black tracking-tight leading-tight mb-4">
                  {selectedGalleryItem.title}
                </h3>
                
                <div className="w-12 h-[1px] bg-neutral-300 my-4" />

                <div className="space-y-4 mb-8 w-full">
                  <div className="border-b border-neutral-100 pb-2">
                    <span className="font-mono text-[10px] text-gray-400 uppercase block">Medium</span>
                    <span className="font-sans text-sm font-semibold text-black mt-0.5 block">{selectedGalleryItem.medium}</span>
                  </div>
                  <div className="border-b border-neutral-100 pb-2">
                    <span className="font-mono text-[10px] text-gray-400 uppercase block">Original Sizing</span>
                    <span className="font-sans text-sm font-semibold text-black mt-0.5 block">{selectedGalleryItem.size}</span>
                  </div>
                  <div className="border-b border-neutral-100 pb-2">
                    <span className="font-mono text-[10px] text-gray-400 uppercase block">Production Chrono</span>
                    <span className="font-sans text-sm font-semibold text-black mt-0.5 block">Completed in {selectedGalleryItem.year}</span>
                  </div>
                </div>

                <div className="flex gap-4 w-full">
                  <button
                    onClick={() => {
                      setActiveTab("Contact");
                      setRequest(`Inquiry about ordering/previewing "${selectedGalleryItem.title}"`);
                      setSelectedGalleryItem(null);
                    }}
                    className="flex-1 bg-black hover:bg-neutral-800 text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300"
                  >
                    <span>Request Acquisition</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedGalleryItem(null)}
                    className="border border-neutral-300 hover:border-black px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors duration-300"
                  >
                    Close Pane
                  </button>
                </div>
              </motion.div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
