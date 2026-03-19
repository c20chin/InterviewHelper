import { Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3 lg:hidden">
      <button onClick={onMenuClick} className="text-slate-600 hover:text-slate-900">
        <Menu size={24} />
      </button>
      <h1 className="text-lg font-semibold text-slate-900">Booking.com Prep</h1>
    </header>
  );
}
