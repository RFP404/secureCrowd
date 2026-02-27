import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/chat', label: 'Section Chat', icon: '💬' },
    { href: '/alerts', label: 'Emergency Alerts', icon: '🚨' },
  ];

  return (
    <aside
      className={`bg-gray-800 text-white transition-all ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="p-4 flex justify-between items-center">
        {isOpen && <h2 className="font-bold">Menu</h2>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl hover:bg-gray-700 p-1 rounded"
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      <nav className="space-y-2 p-4">
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            <div
              className={`flex items-center gap-3 p-3 rounded-lg transition cursor-pointer ${
                pathname === item.href
                  ? 'bg-blue-600'
                  : 'hover:bg-gray-700'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {isOpen && <span>{item.label}</span>}
            </div>
          </Link>
        ))}
      </nav>
    </aside>
  );
};
