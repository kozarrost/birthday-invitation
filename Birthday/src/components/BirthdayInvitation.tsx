import { useState, useRef } from 'react';
import childPhoto from 'figma:asset/25397b105139f9f47d05a152a2e7e46892fb174c.png';
import { Sparkles, MapPin, Clock, Calendar, Play, Pause } from 'lucide-react';

interface InvitationData {
  name: string;
  age: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  rsvpDate: string;
  template: "elegant" | "modern" | "warm";
}

interface Props {
  data: InvitationData;
}

export function BirthdayInvitation({ data }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Gold color palette based on provided image
  const colors = {
    gold1: "#D4A418",
    gold2: "#B8860B", 
    gold3: "#DAA520",
    cream1: "#F5E6D3",
    cream2: "#FFF8DC",
    beige: "#F5DEB3",
    brown: "#654321",
    ivory: "#FFFFF0",
    darkBrown: "#3E2723"
  };

  // Confetti particles - subtle and elegant
  const confetti = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    color: [colors.gold1, colors.gold2, colors.gold3, colors.cream1][Math.floor(Math.random() * 4)],
    size: Math.random() * 3 + 2,
    opacity: Math.random() * 0.3 + 0.2,
    rotation: Math.random() * 360
  }));

  // 3D Balloon component with realistic shading
  const Balloon3D = ({ color, x, y, delay }: { color: string; x: number; y: number; delay: number }) => {
    // Calculate lighter and darker shades for 3D effect
    const highlightColor = `${color}40`;
    const shadowColor = `${color}DD`;
    
    return (
      <div 
        className="absolute animate-float"
        style={{ 
          left: `${x}%`, 
          bottom: `${y}%`,
          animationDelay: `${delay}s`,
          animationDuration: '4s'
        }}
      >
        <div className="relative">
          {/* Main balloon body */}
          <div 
            className="relative w-16 h-20 rounded-full"
            style={{ 
              background: `radial-gradient(ellipse at 30% 25%, ${color}FF 0%, ${shadowColor} 50%, ${color}AA 100%)`,
              boxShadow: `
                inset -12px -15px 20px rgba(0,0,0,0.25),
                inset 12px 12px 20px rgba(255,255,255,0.3),
                0 8px 20px rgba(0,0,0,0.3),
                0 2px 5px rgba(0,0,0,0.2)
              `,
              transform: 'perspective(100px) rotateY(-5deg)'
            }}
          >
            {/* Highlight shine */}
            <div 
              className="absolute top-3 left-4 w-6 h-8 rounded-full opacity-60"
              style={{ 
                background: `radial-gradient(ellipse at center, rgba(255,255,255,0.8) 0%, transparent 70%)`,
                filter: 'blur(1px)'
              }}
            />
            
            {/* Secondary highlight */}
            <div 
              className="absolute top-6 right-3 w-3 h-4 rounded-full opacity-40"
              style={{ 
                background: `radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, transparent 60%)`
              }}
            />
          </div>
          
          {/* Balloon knot */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-4"
            style={{
              background: `linear-gradient(to bottom, ${color}DD, ${color}99)`,
              clipPath: 'polygon(40% 0%, 60% 0%, 70% 100%, 30% 100%)'
            }}
          />
          
          {/* String */}
          <svg 
            className="absolute left-1/2 -translate-x-1/2"
            style={{ top: '80px' }}
            width="2" 
            height="60" 
            viewBox="0 0 2 60"
          >
            <path
              d="M 1 0 Q 0.5 15, 1 30 T 1 60"
              stroke={color}
              strokeWidth="0.5"
              fill="none"
              opacity="0.6"
            />
          </svg>
        </div>
      </div>
    );
  };

  // Candle component
  const Candle = ({ x, delay }: { x: number; delay: number }) => (
    <div 
      className="absolute bottom-0"
      style={{ left: `${x}%` }}
    >
      {/* Flame */}
      <div className="relative mx-auto w-3 mb-1 animate-flicker" style={{ animationDelay: `${delay}s` }}>
        {/* Outer glow */}
        <div 
          className="absolute -inset-2 rounded-full blur-md"
          style={{
            background: `radial-gradient(ellipse at center, ${colors.gold1}80 0%, transparent 70%)`
          }}
        />
        {/* Main flame */}
        <div 
          className="relative w-3 h-5 mx-auto"
          style={{
            background: `linear-gradient(to top, ${colors.gold2} 0%, ${colors.gold1} 50%, ${colors.cream1} 100%)`,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
          }}
        />
        {/* Inner flame */}
        <div 
          className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-3"
          style={{
            background: `linear-gradient(to top, ${colors.cream1}DD 0%, ${colors.ivory} 100%)`,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            borderRadius: '50%'
          }}
        />
      </div>
      
      {/* Candle body */}
      <div 
        className="w-4 h-16 mx-auto rounded-sm"
        style={{
          background: `linear-gradient(to right, ${colors.gold2} 0%, ${colors.gold1} 50%, ${colors.gold2} 100%)`,
          boxShadow: `
            inset -2px 0 4px rgba(0,0,0,0.3),
            inset 2px 0 4px rgba(255,255,255,0.3),
            0 2px 4px rgba(0,0,0,0.2)
          `
        }}
      >
        {/* Candle highlight */}
        <div 
          className="w-0.5 h-full ml-1 rounded-full opacity-40"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.8), transparent)' }}
        />
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className="relative rounded-3xl shadow-2xl overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.cream2} 0%, ${colors.ivory} 50%, ${colors.beige} 100%)`
        }}
      >
        {/* Subtle confetti */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {confetti.map((dot) => (
            <div
              key={dot.id}
              className="absolute rounded-full"
              style={{
                left: dot.left,
                top: dot.top,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                backgroundColor: dot.color,
                opacity: dot.opacity,
                transform: `rotate(${dot.rotation}deg)`
              }}
            />
          ))}
        </div>

        {/* Decorative gold gradient overlay - top */}
        <div 
          className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at top, ${colors.gold1}15 0%, transparent 70%)`
          }}
        />

        {/* Balloons - Left side */}
        <div className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none">
          <Balloon3D color={colors.gold1} x={5} y={70} delay={0} />
          <Balloon3D color={colors.gold3} x={10} y={45} delay={0.5} />
          <Balloon3D color={colors.gold2} x={0} y={20} delay={1} />
        </div>

        {/* Balloons - Right side */}
        <div className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none">
          <Balloon3D color={colors.gold2} x={85} y={65} delay={0.3} />
          <Balloon3D color={colors.gold1} x={80} y={40} delay={0.8} />
          <Balloon3D color={colors.gold3} x={90} y={15} delay={1.2} />
        </div>
        
        <div className="relative p-8 md:p-12">
          {/* Header sparkle */}
          <div className="flex justify-center mb-4">
            <Sparkles className="w-8 h-8" style={{ color: colors.gold1 }} />
          </div>

          {/* Invitation text */}
          <p className="text-center mb-6" style={{ color: colors.darkBrown }}>
            Запрошуємо вас відсвяткувати
          </p>

          {/* Name - elegant typography */}
          <div className="text-center mb-2">
            <h2 
              className="text-5xl md:text-6xl tracking-wide"
              style={{ 
                color: colors.gold2,
                textShadow: `0 2px 4px rgba(0,0,0,0.1)`
              }}
            >
              {data.name}
            </h2>
          </div>

          {/* Age with decorative elements */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div 
              className="h-px w-16" 
              style={{ background: `linear-gradient(to right, transparent, ${colors.gold1}, transparent)` }}
            />
            <span 
              className="text-4xl"
              style={{ color: colors.gold1 }}
            >
              {data.age}
            </span>
            <div 
              className="h-px w-16" 
              style={{ background: `linear-gradient(to right, transparent, ${colors.gold1}, transparent)` }}
            />
          </div>

          {/* Video frame - MAIN ACCENT */}
          <div className="relative mb-8 group">
            {/* Decorative frame corners */}
            <div className="absolute -inset-4 pointer-events-none">
              {/* Top left corner */}
              <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 rounded-tl-lg" style={{ borderColor: colors.gold1 }} />
              {/* Top right corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-r-4 border-t-4 rounded-tr-lg" style={{ borderColor: colors.gold1 }} />
              {/* Bottom left corner */}
              <div className="absolute bottom-0 left-0 w-12 h-12 border-l-4 border-b-4 rounded-bl-lg" style={{ borderColor: colors.gold1 }} />
              {/* Bottom right corner */}
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 rounded-br-lg" style={{ borderColor: colors.gold1 }} />
            </div>

            {/* Main video container */}
            <div 
              className="relative rounded-2xl overflow-hidden"
              style={{
                boxShadow: `
                  0 20px 40px rgba(0,0,0,0.15),
                  0 0 0 8px ${colors.cream1},
                  0 0 0 12px ${colors.gold1}30
                `
              }}
            >
              {/* Video element - user will replace with actual video */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  poster={childPhoto}
                  loop
                >
                  {/* User will add video source */}
                  <source src="" type="video/mp4" />
                </video>
                
                {/* Play/Pause overlay */}
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  onClick={handlePlayPause}
                >
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      background: `radial-gradient(circle, ${colors.gold1}DD 0%, ${colors.gold2}DD 100%)`,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                    }}
                  >
                    {isPlaying ? (
                      <Pause className="w-10 h-10 text-white" />
                    ) : (
                      <Play className="w-10 h-10 text-white ml-1" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative text under video */}
            <p className="text-center mt-6 italic" style={{ color: colors.brown }}>
              День народження
            </p>
          </div>

          {/* Event details in elegant layout */}
          <div className="max-w-md mx-auto space-y-4 mb-8">
            {/* Date */}
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.gold1}20 0%, ${colors.gold2}20 100%)`
                }}
              >
                <Calendar className="w-6 h-6" style={{ color: colors.gold2 }} />
              </div>
              <div className="flex-1">
                <p className="text-sm opacity-60" style={{ color: colors.darkBrown }}>Дата</p>
                <p className="text-lg" style={{ color: colors.darkBrown }}>{data.date}</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.gold1}20 0%, ${colors.gold2}20 100%)`
                }}
              >
                <Clock className="w-6 h-6" style={{ color: colors.gold2 }} />
              </div>
              <div className="flex-1">
                <p className="text-sm opacity-60" style={{ color: colors.darkBrown }}>Час</p>
                <p className="text-lg" style={{ color: colors.darkBrown }}>{data.time}</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.gold1}20 0%, ${colors.gold2}20 100%)`
                }}
              >
                <MapPin className="w-6 h-6" style={{ color: colors.gold2 }} />
              </div>
              <div className="flex-1">
                <p className="text-sm opacity-60" style={{ color: colors.darkBrown }}>Місце</p>
                <p className="text-lg" style={{ color: colors.darkBrown }}>{data.venue}</p>
                <p className="text-sm opacity-60" style={{ color: colors.darkBrown }}>{data.location}</p>
              </div>
            </div>
          </div>

          {/* Candles decoration */}
          <div className="relative h-20 mb-8">
            <Candle x={35} delay={0} />
            <Candle x={45} delay={0.2} />
            <Candle x={50} delay={0.1} />
            <Candle x={55} delay={0.3} />
            <Candle x={65} delay={0.15} />
          </div>

          {/* Divider */}
          <div 
            className="h-px w-full mb-6"
            style={{ background: `linear-gradient(to right, transparent, ${colors.gold1}40, transparent)` }}
          />

          {/* RSVP */}
          <div className="text-center">
            <p className="text-sm uppercase tracking-wider mb-2" style={{ color: colors.gold1 }}>
              Підтвердіть присутність до
            </p>
            <p className="text-xl" style={{ color: colors.darkBrown }}>
              {data.rsvpDate}
            </p>
          </div>

          {/* Bottom decoration */}
          <div className="flex justify-center mt-8 gap-2">
            <Sparkles className="w-4 h-4 opacity-40" style={{ color: colors.gold1 }} />
            <Sparkles className="w-5 h-5" style={{ color: colors.gold1 }} />
            <Sparkles className="w-4 h-4 opacity-40" style={{ color: colors.gold1 }} />
          </div>
        </div>
      </div>

      {/* Video upload hint */}
      <div className="mt-4 p-4 bg-white/80 rounded-lg text-center">
        <p className="text-sm" style={{ color: colors.brown }}>
          💡 Щоб додати відео, замініть <code className="bg-gray-100 px-2 py-1 rounded text-xs">source src=""</code> на шлях до вашого відео
        </p>
      </div>
    </div>
  );
}
