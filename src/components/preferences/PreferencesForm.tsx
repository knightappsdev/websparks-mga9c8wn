import React, { useState } from 'react';
import { UserPreferences, TestCentre } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface PreferencesFormProps {
  preferences: UserPreferences;
  testCentres: TestCentre[];
  onSave: (preferences: UserPreferences) => Promise<void>;
}

const PreferencesForm: React.FC<PreferencesFormProps> = ({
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

  const handleCentreToggle = (centreId: string) => {
    setFormData(prev => ({
      ...prev,
      testCentres: prev.testCentres.includes(centreId)
        ? prev.testCentres.filter(id => id !== centreId)
        : [...prev.testCentres, centreId]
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
        <h1 className="text-2xl font-bold text-secondary-900">Preferences</h1>
        <p className="text-secondary-600 mt-1">Configure your monitoring and notification settings</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Test Centres */}
        <Card>
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">Test Centres</h2>
          <p className="text-secondary-600 mb-6">Select the test centres you want to monitor</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testCentres.map((centre) => (
              <label
                key={centre.id}
                className="flex items-start space-x-3 p-4 border border-secondary-200 rounded-lg hover:bg-secondary-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={formData.testCentres.includes(centre.id)}
                  onChange={() => handleCentreToggle(centre.id)}
                  className="mt-1 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-secondary-900">{centre.name}</h3>
                  <p className="text-sm text-secondary-600">{centre.address}</p>
                  <p className="text-sm text-secondary-500">{centre.postcode} • {centre.region}</p>
                </div>
              </label>
            ))}
          </div>
        </Card>

        {/* Date Range */}
        <Card>
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">Date Range</h2>
          <p className="text-secondary-600 mb-6">Set your preferred test date range</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={formData.dateRange.start}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                dateRange: { ...prev.dateRange, start: e.target.value }
              }))}
              icon="bi-calendar"
            />
            <Input
              label="End Date"
              type="date"
              value={formData.dateRange.end}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                dateRange: { ...prev.dateRange, end: e.target.value }
              }))}
              icon="bi-calendar"
            />
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">Notifications</h2>
          <p className="text-secondary-600 mb-6">Choose how you want to be notified</p>
          
          <div className="space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.notifications.email}
                onChange={() => handleNotificationToggle('email')}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <div className="flex items-center space-x-2">
                <i className="bi bi-envelope text-secondary-600"></i>
                <span className="font-medium text-secondary-900">Email Notifications</span>
              </div>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.notifications.sms}
                onChange={() => handleNotificationToggle('sms')}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <div className="flex items-center space-x-2">
                <i className="bi bi-phone text-secondary-600"></i>
                <span className="font-medium text-secondary-900">SMS Notifications</span>
              </div>
            </label>

            {formData.notifications.sms && (
              <div className="ml-6">
                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData.notifications.phoneNumber || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    notifications: { ...prev.notifications, phoneNumber: e.target.value }
                  }))}
                  icon="bi-phone"
                  placeholder="+44 7XXX XXXXXX"
                />
              </div>
            )}

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={formData.notifications.push}
                onChange={() => handleNotificationToggle('push')}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <div className="flex items-center space-x-2">
                <i className="bi bi-bell text-secondary-600"></i>
                <span className="font-medium text-secondary-900">Push Notifications</span>
              </div>
            </label>
          </div>
        </Card>

        {/* Alert Times */}
        <Card>
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">Alert Times</h2>
          <p className="text-secondary-600 mb-6">Set when you want to receive notifications</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Start Time"
              type="time"
              value={formData.alertTimes.start}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                alertTimes: { ...prev.alertTimes, start: e.target.value }
              }))}
              icon="bi-clock"
            />
            <Input
              label="End Time"
              type="time"
              value={formData.alertTimes.end}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                alertTimes: { ...prev.alertTimes, end: e.target.value }
              }))}
              icon="bi-clock"
            />
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex items-center justify-between">
          <div>
            {saved && (
              <div className="flex items-center text-success-600">
                <i className="bi bi-check-circle mr-2"></i>
                <span className="text-sm">Preferences saved successfully!</span>
              </div>
            )}
          </div>
          <Button type="submit" loading={saving} size="lg">
            <i className="bi bi-check mr-2"></i>
            Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PreferencesForm;
