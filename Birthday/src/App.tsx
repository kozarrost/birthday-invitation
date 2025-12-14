import { VideoInvitation } from './components/VideoInvitation';

export default function App() {
  const invitationData = {
    name: "Анастасія",
    age: "25",
    date: "3 Січня",
    time: "15:30",
    venue: "Rest Public",
    location: "вул. Коломийська, 2, Львів",
    videoUrl: "https://res.cloudinary.com/dzm62kkdc/video/upload/v1765751245/grok-video-3f230008-327b-467a-b800-cee28f28145c_e1hkrz.mp4", 
    posterImage: "figma:asset/8a0c1208505aa4344bdc3acca329b94b9f0008d2.png"
  };

  return (
    <div className="min-h-screen">
      <VideoInvitation data={invitationData} />
    </div>
  );
}
