'use client';

import React from 'react';
import { Chat } from '../components/Chat';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { useAuthStore } from '../context/store';

export default function ChatPage() {
  const { user } = useAuthStore();

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
          <h1 className="text-3xl font-bold mb-6">Section Chat</h1>
          {user?.sectionId ? (
            <Chat sectionId={user.sectionId} />
          ) : (
            <div className="text-center text-gray-500">
              No section assigned
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
