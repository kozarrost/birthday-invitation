import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, MapPin, Clock, Calendar } from 'lucide-react';
import posterImg from 'figma:asset/8a0c1208505aa4344bdc3acca329b94b9f0008d2.png';

interface InvitationData {
  name: string;
  age: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  videoUrl: string;
  posterImage: string;
}

interface Props {
  data: InvitationData;
}

export function VideoInvitation({ data }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Auto-play muted video on load
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay was prevented
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  }, []);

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

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          poster={posterImg}
          loop
          muted={isMuted}
          playsInline
        >
          {data.videoUrl && <source src={data.videoUrl} type="video/mp4" />}
        </video>
        
        {/* Dark overlay for text readability */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)'
          }}
        />
      </div>

      {/* Video Controls */}
      <div className="absolute top-6 right-6 z-20 flex gap-3">
        <button
          onClick={handlePlayPause}
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </button>
        
        <button
          onClick={toggleMute}
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-white" />
          ) : (
            <Volume2 className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12 lg:p-16">
        
        {/* Top Section */}
        <div className="space-y-2">
          <p 
            className="text-white/90 text-sm md:text-base tracking-[0.3em] uppercase"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
          >
            Вам виповнилось
          </p>
          
          <div className="flex items-baseline gap-4">
            <span 
              className="text-[120px] md:text-[160px] leading-none text-white"
              style={{ 
                textShadow: '0 4px 20px rgba(0,0,0,0.6)',
                fontWeight: '300',
                letterSpacing: '-0.02em'
              }}
            >
              {data.age}
            </span>
            <span 
              className="text-white/90 text-2xl md:text-3xl mb-8"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
            >
              років
            </span>
          </div>
        </div>

        {/* Center Section - Name */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-6">
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl italic text-center"
              style={{ 
                fontFamily: 'Georgia, serif',
                color: '#E6C9A8',
                textShadow: '0 4px 20px rgba(0,0,0,0.7)',
                letterSpacing: '0.02em'
              }}
            >
              {data.name}
            </h1>
            
            <div 
              className="h-px w-64 mx-auto"
              style={{
                background: 'linear-gradient(to right, transparent, rgba(230,201,168,0.6), transparent)'
              }}
            />
            
            <p 
              className="text-3xl md:text-4xl text-white/90 italic"
              style={{ 
                fontFamily: 'Georgia, serif',
                textShadow: '0 2px 12px rgba(0,0,0,0.6)'
              }}
            >
              День Народження
            </p>
          </div>
        </div>

        {/* Bottom Section - Event Details */}
        <div className="space-y-6">
          {/* Invitation Text */}
          <div className="text-center md:text-left mb-8">
            <p 
              className="text-xl md:text-2xl text-white mb-2"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
            >
              Запрошуємо вас відсвяткувати разом!
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Date */}
            <div 
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <Calendar className="w-6 h-6 text-white/80" />
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Дата</p>
                  <p className="text-white text-lg">{data.date}</p>
                </div>
              </div>
            </div>

            {/* Time */}
            <div 
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <Clock className="w-6 h-6 text-white/80" />
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Час</p>
                  <p className="text-white text-lg">{data.time}</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div 
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <MapPin className="w-6 h-6 text-white/80" />
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Місце</p>
                  <p className="text-white text-lg">{data.venue}</p>
                  <p className="text-white/70 text-sm mt-1">{data.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom decoration */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <div 
              className="h-px w-32"
              style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent)' }}
            />
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'rgba(230,201,168,0.8)' }}
            />
            <div 
              className="h-px w-32"
              style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent)' }}
            />
          </div>
        </div>
      </div>

      {/* Upload Instructions Overlay (when no video) */}
      {!data.videoUrl && (
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-30">
          <div className="bg-black/80 backdrop-blur-md border border-white/20 rounded-xl p-4">
            <p className="text-white text-sm mb-2">
              📹 <strong>Як додати відео:</strong>
            </p>
            <ol className="text-white/80 text-xs space-y-1 list-decimal list-inside">
              <li>Завантажте відео на хостинг (Cloudinary, Firebase, тощо)</li>
              <li>Скопіюйте URL відео</li>
              <li>Відкрийте <code className="bg-white/20 px-1 rounded">/App.tsx</code></li>
              <li>Вставте URL у поле <code className="bg-white/20 px-1 rounded">videoUrl</code></li>
            </ol>
            <p className="text-white/60 text-xs mt-2 italic">
              Поки відео не додано, відображається poster зображення
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
