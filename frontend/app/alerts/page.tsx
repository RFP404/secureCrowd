'use client';

import React from 'react';
import { AlertsList } from '../components/AlertsList';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';

export default function AlertsPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
          <AlertsList />
        </main>
      </div>
    </div>
  );
}
