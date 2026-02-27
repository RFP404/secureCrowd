'use client';

import React from 'react';
import { useAuthStore } from '../../context/store';
import { Header } from '../../components/Header';
import { Sidebar } from '../../components/Sidebar';
import { Card } from '../../components/UI';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const stats = [
    { label: 'Section Members', value: '124', icon: '👥' },
    { label: 'Active Alerts', value: '3', icon: '🚨' },
    { label: 'Messages Today', value: '452', icon: '💬' },
    { label: 'Incidents Resolved', value: '2', icon: '✅' },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Header />

        <main className="p-6">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.firstName}!</h1>
          <p className="text-gray-600 mb-8">
            Last updated: {new Date().toLocaleString()}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <span className="text-4xl">{stat.icon}</span>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-xl font-bold mb-4">Your Section: {user?.sectionId}</h2>
              <p className="text-gray-600 mb-4">
                You are currently in section {user?.sectionId}. All messages and alerts
                will be shared with your section members.
              </p>
              <div className="space-y-2">
                <p>
                  <strong>Role:</strong> {user?.role}
                </p>
                <p>
                  <strong>Status:</strong> <span className="text-green-600">Active</span>
                </p>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-bold mb-4">Quick Tips</h2>
              <ul className="space-y-2 text-sm">
                <li>✓ Stay alert for emergency messages in your section</li>
                <li>✓ Report any suspicious activities immediately</li>
                <li>✓ Follow all stadium security guidelines</li>
                <li>✓ Use the chat for section-related communication</li>
              </ul>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
