import React, { useState, useEffect } from 'react';
import { TestSlot, TestCentre } from '../../types';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface DashboardProps {
  testSlots: TestSlot[];
  testCentres: TestCentre[];
  onRefresh: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ testSlots, testCentres, onRefresh }) => {
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setLastRefresh(new Date());
    setRefreshing(false);
  };

  const availableSlots = testSlots.filter(slot => slot.available);
  const recentSlots = testSlots.slice(0, 10);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-600 mt-1">Monitor DVSA driving test availability</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <p className="text-sm text-secondary-500">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </p>
          <Button onClick={handleRefresh} loading={refreshing} size="sm">
            <i className="bi bi-arrow-clockwise mr-2"></i>
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center">
          <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="bi bi-calendar-check text-primary-600 text-xl"></i>
          </div>
          <h3 className="text-2xl font-bold text-secondary-900">{availableSlots.length}</h3>
          <p className="text-secondary-600">Available Slots</p>
        </Card>

        <Card className="text-center">
          <div className="bg-success-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="bi bi-geo-alt text-success-600 text-xl"></i>
          </div>
          <h3 className="text-2xl font-bold text-secondary-900">{testCentres.length}</h3>
          <p className="text-secondary-600">Test Centres</p>
        </Card>

        <Card className="text-center">
          <div className="bg-accent-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="bi bi-bell text-accent-600 text-xl"></i>
          </div>
          <h3 className="text-2xl font-bold text-secondary-900">24</h3>
          <p className="text-secondary-600">Alerts Sent</p>
        </Card>

        <Card className="text-center">
          <div className="bg-secondary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="bi bi-clock text-secondary-600 text-xl"></i>
          </div>
          <h3 className="text-2xl font-bold text-secondary-900">5m</h3>
          <p className="text-secondary-600">Scan Interval</p>
        </Card>
      </div>

      {/* Available Slots */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-secondary-900">Available Test Slots</h2>
          <Badge variant="success">{availableSlots.length} Available</Badge>
        </div>

        {availableSlots.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="bi bi-calendar-x text-secondary-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-medium text-secondary-900 mb-2">No Available Slots</h3>
            <p className="text-secondary-600">We're monitoring for new availability. You'll be notified when slots become available.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {availableSlots.map((slot) => (
              <div key={slot.id} className="border border-secondary-200 rounded-lg p-4 hover:bg-secondary-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-secondary-900">{slot.centreName}</h3>
                      <Badge variant="success" size="sm">Available</Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-secondary-600">
                      <span className="flex items-center">
                        <i className="bi bi-calendar mr-1"></i>
                        {formatDate(slot.date)}
                      </span>
                      <span className="flex items-center">
                        <i className="bi bi-clock mr-1"></i>
                        {formatTime(slot.time)}
                      </span>
                      <span className="flex items-center">
                        <i className="bi bi-stopwatch mr-1"></i>
                        Found {new Date(slot.detectedAt).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-0">
                    <Button
                      size="sm"
                      onClick={() => window.open(slot.bookingUrl, '_blank')}
                    >
                      <i className="bi bi-box-arrow-up-right mr-2"></i>
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Recent Activity */}
      <Card>
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {recentSlots.map((slot) => (
            <div key={slot.id} className="flex items-center space-x-4 py-3 border-b border-secondary-100 last:border-b-0">
              <div className={`w-3 h-3 rounded-full ${slot.available ? 'bg-success-500' : 'bg-secondary-300'}`}></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-secondary-900">
                  {slot.available ? 'New slot available' : 'Slot no longer available'} at {slot.centreName}
                </p>
                <p className="text-xs text-secondary-500">
                  {formatDate(slot.date)} at {formatTime(slot.time)} • {new Date(slot.detectedAt).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
