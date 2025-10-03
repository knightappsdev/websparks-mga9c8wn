export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
  createdAt: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  testCentres: string[];
  dateRange: {
    start: string;
    end: string;
  };
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
    phoneNumber?: string;
  };
  alertTimes: {
    start: string;
    end: string;
  };
}

export interface TestSlot {
  id: string;
  centreId: string;
  centreName: string;
  date: string;
  time: string;
  available: boolean;
  bookingUrl: string;
  detectedAt: string;
}

export interface TestCentre {
  id: string;
  name: string;
  address: string;
  postcode: string;
  region: string;
  isActive: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'email' | 'sms' | 'push';
  title: string;
  message: string;
  sentAt: string;
  status: 'sent' | 'failed' | 'pending';
  testSlot?: TestSlot;
}

export interface SystemStats {
  totalUsers: number;
  activeMonitors: number;
  slotsFound: number;
  notificationsSent: number;
  lastScanTime: string;
  systemHealth: 'healthy' | 'warning' | 'error';
}
