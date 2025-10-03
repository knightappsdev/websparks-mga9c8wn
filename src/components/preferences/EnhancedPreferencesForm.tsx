import React, { useState } from 'react';
import { UserPreferences, TestCentre } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import TestCentreSelector from './TestCentreSelector';

interface EnhancedPreferencesFormProps {
  preferences: UserPreferences;
  testCentres: TestCentre[];
  onSave: (preferences: UserPreferences) => Promise<void>;
}

const EnhancedPreferencesForm: React.FC<EnhancedPreferencesFormProps> = ({
  preferences,
  testCentres,
  onSave
}) => {
  const [formData, setFormData] = useState<UserPreferences>(preferences);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      await onSave(formData);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save preferences:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleCentreSelectionChange = (centreIds: string[]) => {
    setFormData(prev => ({
      ...prev,
      testCentres: centreIds
    }));
  };

  const handleNotificationToggle = (type: keyof UserPreferences['notifications']) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: !prev.notifications[type]
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Monitoring Preferences</h1>
        <p className="text-neutral-600 mt-1">Configure your test centre monitoring and notification settings</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Test Centre Selection */}
        <TestCentreSelector
          testCentres={testCentres}
          selectedCentres={formData.testCentres}
          onSelectionChange={handleCentreSelectionChange}
        />

        {/* Date Range */}
        <Card>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Preferred Date Range</h2>
          <p className="text-neutral-600 mb-6">Set your ideal test date window</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Earliest Date"
              type="date"
              value={formData.dateRange.start}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                dateRange: { ...prev.dateRange, start: e.target.value }
              }))}
              icon="bi-calendar"
            />
            <Input
              label="Latest Date"
              type="date"
              value={formData.dateRange.end}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                dateRange: { ...prev.dateRange, end: e.target.value }
              }))}
              icon="bi-calendar"
            />
          </div>
          
          <div className="mt-4 p-4 bg-accent-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <i className="bi bi-info-circle text-accent-600 mt-0.5"></i>
              <div className="text-sm text-accent-800">
                <p className="font-medium mb-1">Pro Tip:</p>
                <p>Setting a wider date range increases your chances of finding available slots. Most users find slots within 2-8 weeks of their preferred start date.</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Notification Preferences</h2>
          <p className="text-neutral-600 mb-6">Choose how you want to be alerted about available slots</p>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <label className="flex items-start space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notifications.email}
                  onChange={() => handleNotificationToggle('email')}
                  className="mt-1 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="bi bi-envelope text-primary-600"></i>
                    <span className="font-medium text-neutral-900">Email Alerts</span>
                  </div>
                  <p className="text-sm text-neutral-600">Get detailed notifications with booking links</p>
                </div>
              </label>

              <label className="flex items-start space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notifications.sms}
                  onChange={() => handleNotificationToggle('sms')}
                  className="mt-1 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="bi bi-phone text-secondary-600"></i>
                    <span className="font-medium text-neutral-900">SMS Alerts</span>
                  </div>
                  <p className="text-sm text-neutral-600">Instant text messages for urgent slots</p>
                </div>
              </label>

              <label className="flex items-start space-x-3 p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notifications.push}
                  onChange={() => handleNotificationToggle('push')}
                  className="mt-1 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="bi bi-bell text-accent-600"></i>
                    <span className="font-medium text-neutral-900">Push Notifications</span>
                  </div>
                  <p className="text-sm text-neutral-600">Browser notifications for real-time alerts</p>
                </div>
              </label>
            </div>

            {formData.notifications.sms && (
              <div className="bg-secondary-50 p-4 rounded-lg">
                <Input
                  label="Mobile Phone Number"
                  type="tel"
                  value={formData.notifications.phoneNumber || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    notifications: { ...prev.notifications, phoneNumber: e.target.value }
                  }))}
                  icon="bi-phone"
                  placeholder="+44 7XXX XXXXXX"
                />
                <p className="text-xs text-secondary-600 mt-2">
                  Standard SMS rates apply. We'll only send notifications for available test slots.
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Alert Timing */}
        <Card>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Alert Schedule</h2>
          <p className="text-neutral-600 mb-6">Set when you want to receive notifications</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Start Time"
              type="time"
              value={formData.alertTimes.start}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                alertTimes: { ...prev.alertTimes, start: e.target.value }
              }))}
              icon="bi-sunrise"
            />
            <Input
              label="End Time"
              type="time"
              value={formData.alertTimes.end}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                alertTimes: { ...prev.alertTimes, end: e.target.value }
              }))}
              icon="bi-sunset"
            />
          </div>
          
          <div className="mt-4 p-4 bg-primary-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <i className="bi bi-clock text-primary-600 mt-0.5"></i>
              <div className="text-sm text-primary-800">
                <p className="font-medium mb-1">Quiet Hours:</p>
                <p>Notifications will be paused outside your specified time window to avoid disturbing you during sleep or work hours.</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex items-center justify-between bg-white sticky bottom-0 py-4 border-t border-neutral-200">
          <div>
            {saved && (
              <div className="flex items-center text-success-600">
                <i className="bi bi-check-circle mr-2"></i>
                <span className="text-sm font-medium">Preferences saved successfully!</span>
              </div>
            )}
          </div>
          <Button type="submit" loading={saving} size="lg" className="px-8">
            <i className="bi bi-check mr-2"></i>
            Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EnhancedPreferencesForm;
