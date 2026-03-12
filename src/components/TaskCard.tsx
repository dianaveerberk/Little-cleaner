import { Bed, ToyBrick, Sparkles, LucideIcon } from 'lucide-react';

const iconMap: { [key: string]: LucideIcon } = {
  Bed,
  ToyBrick,
  Sparkles,
};

interface TaskCardProps {
  title: string;
  icon: string;
  onClick: () => void;
}

export function TaskCard({ title, icon, onClick }: TaskCardProps) {
  const IconComponent = iconMap[icon] || Sparkles;
  return (
    <button
      onClick={onClick}
      className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow flex flex-col items-center gap-4 cursor-pointer w-full border border-zinc-100"
    >
      <div className="bg-emerald-100 p-4 rounded-full text-emerald-600">
        <IconComponent size={32} />
      </div>
      <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
    </button>
  );
}
