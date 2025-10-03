import { User, UserPreferences, TestSlot, TestCentre, Notification, SystemStats } from '../types';

export const mockTestCentres: TestCentre[] = [
  // London
  { id: 'wood-green', name: 'Wood Green', address: '15-23 Lordship Lane', postcode: 'N22 5JE', region: 'London', isActive: true },
  { id: 'barking', name: 'Barking', address: 'Hertford Road', postcode: 'IG11 8BL', region: 'London', isActive: true },
  { id: 'enfield', name: 'Enfield', address: 'Southbury Road', postcode: 'EN1 1YQ', region: 'London', isActive: true },
  { id: 'hendon', name: 'Hendon', address: 'Aerodrome Road', postcode: 'NW9 5QJ', region: 'London', isActive: true },
  { id: 'mill-hill', name: 'Mill Hill', address: 'Bunns Lane', postcode: 'NW7 2DX', region: 'London', isActive: true },
  { id: 'south-norwood', name: 'South Norwood', address: 'Whitehorse Lane', postcode: 'SE25 6RB', region: 'London', isActive: true },
  
  // Birmingham
  { id: 'birmingham-south', name: 'Birmingham (South Yardley)', address: 'Coventry Road', postcode: 'B26 1PF', region: 'Birmingham', isActive: true },
  { id: 'birmingham-kingstanding', name: 'Birmingham (Kingstanding)', address: 'Hawthorn Road', postcode: 'B44 8PP', region: 'Birmingham', isActive: true },
  { id: 'sutton-coldfield', name: 'Sutton Coldfield', address: 'Walmley Road', postcode: 'B76 1QN', region: 'Birmingham', isActive: true },
  
  // Manchester
  { id: 'manchester-cheetham-hill', name: 'Manchester (Cheetham Hill)', address: 'Waterloo Road', postcode: 'M8 8UF', region: 'Manchester', isActive: true },
  { id: 'manchester-failsworth', name: 'Manchester (Failsworth)', address: 'Ashton Road West', postcode: 'M35 0AD', region: 'Manchester', isActive: true },
  { id: 'bury', name: 'Bury', address: 'Crostons Road', postcode: 'BL8 1AL', region: 'Manchester', isActive: true },
  
  // Leeds
  { id: 'leeds', name: 'Leeds', address: 'Beza Street', postcode: 'LS9 6JF', region: 'Leeds', isActive: true },
  { id: 'bradford', name: 'Bradford', address: 'Thornbury Roundabout', postcode: 'BD3 8DB', region: 'Leeds', isActive: true },
  
  // Bristol
  { id: 'bristol-brislington', name: 'Bristol (Brislington)', address: 'Wick Road', postcode: 'BS4 4HD', region: 'Bristol', isActive: true },
  { id: 'bristol-avonmouth', name: 'Bristol (Avonmouth)', address: 'Gloucester Road', postcode: 'BS11 9AX', region: 'Bristol', isActive: true },
  
  // Liverpool
  { id: 'liverpool-norris-green', name: 'Liverpool (Norris Green)', address: 'Utting Avenue', postcode: 'L11 1EZ', region: 'Liverpool', isActive: true },
  { id: 'liverpool-garston', name: 'Liverpool (Garston)', address: 'Speke Road', postcode: 'L19 6PE', region: 'Liverpool', isActive: true }
];

export const mockTestSlots: TestSlot[] = [
  {
    id: '1',
    centreId: 'wood-green',
    centreName: 'Wood Green',
    date: '2024-02-15',
    time: '09:30',
    available: true,
    bookingUrl: 'https://driverpracticaltest.dvsa.gov.uk/login',
    detectedAt: '2024-01-20T10:30:00Z'
  },
  {
    id: '2',
    centreId: 'barking',
    centreName: 'Barking',
    date: '2024-02-18',
    time: '14:15',
    available: true,
    bookingUrl: 'https://driverpracticaltest.dvsa.gov.uk/login',
    detectedAt: '2024-01-20T11:15:00Z'
  },
  {
    id: '3',
    centreId: 'hendon',
    centreName: 'Hendon',
    date: '2024-02-22',
    time: '11:45',
    available: true,
    bookingUrl: 'https://driverpracticaltest.dvsa.gov.uk/login',
    detectedAt: '2024-01-20T12:00:00Z'
  },
  {
    id: '4',
    centreId: 'birmingham-south',
    centreName: 'Birmingham (South Yardley)',
    date: '2024-02-25',
    time: '16:30',
    available: true,
    bookingUrl: 'https://driverpracticaltest.dvsa.gov.uk/login',
    detectedAt: '2024-01-20T13:45:00Z'
  },
  {
    id: '5',
    centreId: 'manchester-cheetham-hill',
    centreName: 'Manchester (Cheetham Hill)',
    date: '2024-02-28',
    time: '10:15',
    available: true,
    bookingUrl: 'https://driverpracticaltest.dvsa.gov.uk/login',
    detectedAt: '2024-01-20T14:20:00Z'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: 'user1',
    type: 'email',
    title: 'New Test Slot Available - Wood Green',
    message: 'A new driving test slot is available at Wood Green on 15 Feb 2024 at 09:30. Book now before it gets taken!',
    sentAt: '2024-01-20T10:30:00Z',
    status: 'sent',
    testSlot: mockTestSlots[0]
  },
  {
    id: '2',
    userId: 'user1',
    type: 'sms',
    title: 'Test Slot Alert - Barking',
    message: 'Barking centre has availability on 18 Feb 2024 at 14:15. Click to book: https://driverpracticaltest.dvsa.gov.uk/login',
    sentAt: '2024-01-20T11:15:00Z',
    status: 'sent',
    testSlot: mockTestSlots[1]
  },
  {
    id: '3',
    userId: 'user1',
    type: 'push',
    title: 'Multiple Slots Found!',
    message: '3 new test slots found in your preferred centres. Check your dashboard now!',
    sentAt: '2024-01-20T12:00:00Z',
    status: 'sent'
  },
  {
    id: '4',
    userId: 'user1',
    type: 'email',
    title: 'Weekly Summary',
    message: 'This week we found 12 available slots across your monitored centres. 5 were in your preferred date range.',
    sentAt: '2024-01-19T09:00:00Z',
    status: 'sent'
  }
];

export const mockUsers: User[] = [
  {
    id: 'user1',
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    isAdmin: false,
    createdAt: '2024-01-01T00:00:00Z',
    preferences: {
      testCentres: ['wood-green', 'barking', 'hendon'],
      dateRange: {
        start: '2024-02-01',
        end: '2024-04-30'
      },
      notifications: {
        email: true,
        sms: true,
        push: true,
        phoneNumber: '+44 7123 456789'
      },
      alertTimes: {
        start: '08:00',
        end: '20:00'
      }
    }
  },
  {
    id: 'admin1',
    email: 'admin@dvsamonitor.com',
    firstName: 'Sarah',
    lastName: 'Admin',
    isAdmin: true,
    createdAt: '2023-12-01T00:00:00Z',
    preferences: {
      testCentres: [],
      dateRange: {
        start: '2024-01-01',
        end: '2024-12-31'
      },
      notifications: {
        email: true,
        sms: false,
        push: true
      },
      alertTimes: {
        start: '00:00',
        end: '23:59'
      }
    }
  }
];

export const mockSystemStats: SystemStats = {
  totalUsers: 12847,
  activeMonitors: 8923,
  slotsFound: 2156,
  notificationsSent: 45231,
  lastScanTime: '2024-01-20T14:30:00Z',
  systemHealth: 'healthy'
};

export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: '£0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      'Monitor up to 3 test centres',
      'Email notifications',
      'Basic dashboard',
      '1 hour scan intervals',
      'Community support'
    ],
    limitations: [
      'Limited to 10 alerts per month',
      'No SMS notifications',
      'No priority support'
    ],
    cta: 'Get Started Free',
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '£9.99',
    period: 'per month',
    description: 'For serious test seekers',
    features: [
      'Monitor unlimited test centres',
      'Email + SMS notifications',
      'Advanced dashboard with analytics',
      '5 minute scan intervals',
      'Priority support',
      'Custom date ranges',
      'Notification scheduling',
      'Export data to CSV'
    ],
    limitations: [],
    cta: 'Start Pro Trial',
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '£19.99',
    period: 'per month',
    description: 'Maximum success rate',
    features: [
      'Everything in Pro',
      'Push notifications',
      'Real-time alerts (1 minute intervals)',
      'Multiple notification channels',
      'Advanced filtering',
      'API access',
      'Dedicated support',
      'Success guarantee*'
    ],
    limitations: [],
    cta: 'Go Premium',
    popular: false
  }
];
