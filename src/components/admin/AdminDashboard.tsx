import React, { useState } from 'react';
import { SystemStats } from '../../types';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface AdminDashboardProps {
  systemStats: SystemStats;
  onTriggerScan: () => void;
  onUpdateInterval: (interval: number) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({
  systemStats,
  onTriggerScan,
  onUpdateInterval
}) => {
  const [scanning, setScanning] = useState(false);
  const [scanInterval, setScanInterval] = useState(5);

  const handleTriggerScan = async () => {
    setScanning(true);
    await onTriggerScan();
    window.setTimeout(() => setScanning(false), 3000);
  };

  const handleUpdateInterval = () => {
    onUpdateInterval(scanInterval);
  };

  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'healthy':
        return <Badge variant="success">Healthy</Badge>;
      case 'warning':
        return <Badge variant="warning">Warning</Badge>;
      case 'error':
        return <Badge variant="danger">Error</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Admin Dashboard</h1>
        <p className="text-secondary-600 mt-1">Monitor system health and manage scanning operations</p>
      </div>

      {/* System Health */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-secondary-900">System Health</h2>
          {getHealthBadge(systemStats.systemHealth)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="bi bi-people text-primary-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-secondary-900">{systemStats.totalUsers}</h3>
            <p className="text-secondary-600">Total Users</p>
          </div>

          <div className="text-center">
            <div className="bg-success-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="bi bi-activity text-success-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-secondary-900">{systemStats.activeMonitors}</h3>
            <p className="text-secondary-600">Active Monitors</p>
          </div>

          <div className="text-center">
            <div className="bg-accent-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="bi bi-calendar-check text-accent-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-secondary-900">{systemStats.slotsFound}</h3>
            <p className="text-secondary-600">Slots Found</p>
          </div>

          <div className="text-center">
            <div className="bg-secondary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="bi bi-bell text-secondary-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-secondary-900">{systemStats.notificationsSent}</h3>
            <p className="text-secondary-600">Notifications Sent</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-secondary-200">
          <p className="text-sm text-secondary-600">
            Last scan: {new Date(systemStats.lastScanTime).toLocaleString()}
          </p>
        </div>
      </Card>

      {/* Scanner Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">Scanner Controls</h2>
          
          <div className="space-y-4">
            <Button
              onClick={handleTriggerScan}
              loading={scanning}
              className="w-full"
              size="lg"
            >
              <i className="bi bi-play-circle mr-2"></i>
              {scanning ? 'Scanning...' : 'Trigger Manual Scan'}
            </Button>

            <div className="bg-secondary-50 rounded-lg p-4">
              <h3 className="font-medium text-secondary-900 mb-2">Scan Status</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-secondary-600">Scanner is running normally</span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">Configuration</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Scan Interval (minutes)
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={scanInterval}
                  onChange={(e) => setScanInterval(parseInt(e.target.value))}
                  className="block w-full rounded-lg border-secondary-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
                <Button onClick={handleUpdateInterval} size="sm">
                  Update
                </Button>
              </div>
            </div>

            <div className="bg-accent-50 rounded-lg p-4">
              <h3 className="font-medium text-accent-800 mb-2">Rate Limiting</h3>
              <p className="text-sm text-accent-700">
                Current rate: 1 request per {scanInterval} minutes per centre
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Logs */}
      <Card>
        <h2 className="text-xl font-semibold text-secondary-900 mb-4">Recent Activity Logs</h2>
        
        <div className="space-y-3">
          {[
            { time: '14:32', type: 'success', message: 'Scan completed for Wood Green centre - 2 slots found' },
            { time: '14:27', type: 'info', message: 'Started scheduled scan for all active centres' },
            { time: '14:15', type: 'warning', message: 'Rate limit reached for Barking centre - backing off' },
            { time: '14:10', type: 'success', message: 'Notification sent to user@example.com' },
            { time: '14:05', type: 'info', message: 'User preferences updated for user ID 123' }
          ].map((log, index) => (
            <div key={index} className="flex items-start space-x-3 py-2">
              <span className="text-xs text-secondary-500 w-12 flex-shrink-0">{log.time}</span>
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                log.type === 'success' ? 'bg-success-500' :
                log.type === 'warning' ? 'bg-accent-500' :
                log.type === 'error' ? 'bg-danger-500' : 'bg-primary-500'
              }`}></div>
              <p className="text-sm text-secondary-700 flex-1">{log.message}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;
