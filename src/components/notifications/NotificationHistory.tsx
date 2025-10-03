import React, { useState } from 'react';
import { Notification } from '../../types';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface NotificationHistoryProps {
  notifications: Notification[];
  onClearAll: () => void;
}

const NotificationHistory: React.FC<NotificationHistoryProps> = ({
  notifications,
  onClearAll
}) => {
  const [filter, setFilter] = useState<'all' | 'sent' | 'failed' | 'pending'>('all');

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    return notification.status === filter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sent':
        return <Badge variant="success">Sent</Badge>;
      case 'failed':
        return <Badge variant="danger">Failed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return 'bi-envelope';
      case 'sms':
        return 'bi-phone';
      case 'push':
        return 'bi-bell';
      default:
        return 'bi-info-circle';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Notifications</h1>
          <p className="text-secondary-600 mt-1">View your notification history and status</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClearAll}
          disabled={notifications.length === 0}
        >
          <i className="bi bi-trash mr-2"></i>
          Clear All
        </Button>
      </div>

      {/* Filter Tabs */}
      <Card padding="sm">
        <div className="flex space-x-1">
          {[
            { key: 'all', label: 'All', count: notifications.length },
            { key: 'sent', label: 'Sent', count: notifications.filter(n => n.status === 'sent').length },
            { key: 'failed', label: 'Failed', count: notifications.filter(n => n.status === 'failed').length },
            { key: 'pending', label: 'Pending', count: notifications.filter(n => n.status === 'pending').length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === tab.key
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </Card>

      {/* Notifications List */}
      <Card>
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="bi bi-bell-slash text-secondary-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-medium text-secondary-900 mb-2">No Notifications</h3>
            <p className="text-secondary-600">
              {filter === 'all' 
                ? "You haven't received any notifications yet."
                : `No ${filter} notifications found.`
              }
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className="border border-secondary-200 rounded-lg p-4 hover:bg-secondary-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className={`${getTypeIcon(notification.type)} text-primary-600`}></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-secondary-900 truncate">
                          {notification.title}
                        </h3>
                        {getStatusBadge(notification.status)}
                      </div>
                      <p className="text-secondary-600 text-sm mb-2">{notification.message}</p>
                      {notification.testSlot && (
                        <div className="bg-secondary-50 rounded-lg p-3 mb-2">
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="flex items-center text-secondary-700">
                              <i className="bi bi-geo-alt mr-1"></i>
                              {notification.testSlot.centreName}
                            </span>
                            <span className="flex items-center text-secondary-700">
                              <i className="bi bi-calendar mr-1"></i>
                              {new Date(notification.testSlot.date).toLocaleDateString('en-GB')}
                            </span>
                            <span className="flex items-center text-secondary-700">
                              <i className="bi bi-clock mr-1"></i>
                              {notification.testSlot.time}
                            </span>
                          </div>
                        </div>
                      )}
                      <p className="text-xs text-secondary-500">
                        {formatDate(notification.sentAt)} • {notification.type.toUpperCase()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default NotificationHistory;
