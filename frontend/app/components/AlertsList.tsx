import React from 'react';
import { useAlertStore } from '../context/store';
import { Card } from './UI';

export const AlertsList: React.FC = () => {
  const { alerts } = useAlertStore();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 border-red-500 text-red-700';
      case 'high':
        return 'bg-orange-100 border-orange-500 text-orange-700';
      case 'medium':
        return 'bg-yellow-100 border-yellow-500 text-yellow-700';
      case 'low':
        return 'bg-green-100 border-green-500 text-green-700';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-700';
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Recent Alerts</h2>
      {alerts.length === 0 ? (
        <p className="text-gray-500">No alerts at the moment</p>
      ) : (
        alerts.map((alert) => (
          <Card key={alert.id}>
            <div className={`border-l-4 p-4 ${getSeverityColor(alert.severity)}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg uppercase">{alert.type}</h3>
                  <p className="mt-2">{alert.description}</p>
                  <div className="mt-2 flex gap-2">
                    <span className="text-xs bg-white bg-opacity-30 px-2 py-1 rounded">
                      Status: {alert.status}
                    </span>
                    <span className="text-xs bg-white bg-opacity-30 px-2 py-1 rounded">
                      {new Date(alert.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
                <span className="text-2xl">{alert.severity === 'critical' ? '🚨' : '⚠️'}</span>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
};
