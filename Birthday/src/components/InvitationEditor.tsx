import { Palette } from 'lucide-react';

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
  onChange: (data: InvitationData) => void;
}

export function InvitationEditor({ data, onChange }: Props) {
  const handleChange = (field: keyof InvitationData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const templates = [
    { id: "elegant" as const, name: "Рожево-фіолетовий", color: "bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500" },
    { id: "modern" as const, name: "Блакитно-бірюзовий", color: "bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-500" },
    { id: "warm" as const, name: "Оранжево-жовтий", color: "bg-gradient-to-r from-orange-400 via-yellow-400 to-red-500" }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Palette className="w-6 h-6 text-purple-600" />
        <h2 className="text-purple-900">Редагувати запрошення</h2>
      </div>

      <div className="space-y-5">
        {/* Template Selection */}
        <div>
          <label className="block text-gray-700 mb-2">Шаблон</label>
          <div className="grid grid-cols-3 gap-2">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => handleChange("template", template.id)}
                className={`relative p-3 rounded-lg border-2 transition-all ${
                  data.template === template.id
                    ? "border-purple-500 scale-105"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className={`${template.color} h-8 rounded mb-2`} />
                <p className="text-sm text-gray-700">{template.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-gray-700 mb-2">
            Ім'я
          </label>
          <input
            id="name"
            type="text"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Age */}
        <div>
          <label htmlFor="age" className="block text-gray-700 mb-2">
            Вік
          </label>
          <input
            id="age"
            type="text"
            value={data.age}
            onChange={(e) => handleChange("age", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Date */}
        <div>
          <label htmlFor="date" className="block text-gray-700 mb-2">
            Дата
          </label>
          <input
            id="date"
            type="text"
            value={data.date}
            onChange={(e) => handleChange("date", e.target.value)}
            placeholder="наприклад: 10 Січня"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Time */}
        <div>
          <label htmlFor="time" className="block text-gray-700 mb-2">
            Час
          </label>
          <input
            id="time"
            type="text"
            value={data.time}
            onChange={(e) => handleChange("time", e.target.value)}
            placeholder="наприклад: 18:00"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Venue */}
        <div>
          <label htmlFor="venue" className="block text-gray-700 mb-2">
            Назва місця
          </label>
          <input
            id="venue"
            type="text"
            value={data.venue}
            onChange={(e) => handleChange("venue", e.target.value)}
            placeholder="наприклад: Ресторан 'Панорама'"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-gray-700 mb-2">
            Адреса
          </label>
          <input
            id="location"
            type="text"
            value={data.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="наприклад: м. Київ, вул. Хрещатик 1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* RSVP Date */}
        <div>
          <label htmlFor="rsvpDate" className="block text-gray-700 mb-2">
            Підтвердити до
          </label>
          <input
            id="rsvpDate"
            type="text"
            value={data.rsvpDate}
            onChange={(e) => handleChange("rsvpDate", e.target.value)}
            placeholder="наприклад: 5 Січня"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <p className="text-sm text-purple-800">
          💡 Порада: Змінюйте текст праворуч, щоб побачити оновлення в реальному часі
        </p>
      </div>
    </div>
  );
}