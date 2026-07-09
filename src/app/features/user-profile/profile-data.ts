export interface PersonalInfoField {
  label: string;
  value: string;
  icon: string;
}

export interface SecuritySession {
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface ActivityEntry {
  icon: string;
  description: string;
  timestamp: string;
}

/** Fictional profile details — the auth mock only carries name/email/roles, not the rest. */
export const PROFILE_DETAILS = {
  jobTitle: 'Senior Security Analyst',
  department: 'Security Operations',
  phone: '+1 809 555 0142',
  location: 'Santo Domingo, Dominican Republic',
  memberSince: 'March 2024',
  timezone: 'America/Santo_Domingo (GMT-4)',
  language: 'English (US)',
};

export const PERSONAL_INFO: PersonalInfoField[] = [
  { label: 'Phone', value: PROFILE_DETAILS.phone, icon: 'phone' },
  { label: 'Department', value: PROFILE_DETAILS.department, icon: 'apartment' },
  { label: 'Job title', value: PROFILE_DETAILS.jobTitle, icon: 'work' },
  { label: 'Location', value: PROFILE_DETAILS.location, icon: 'location_on' },
  { label: 'Time zone', value: PROFILE_DETAILS.timezone, icon: 'schedule' },
  { label: 'Language', value: PROFILE_DETAILS.language, icon: 'language' },
];

export const SECURITY_SESSIONS: SecuritySession[] = [
  {
    device: 'Chrome on Windows',
    location: 'Santo Domingo, DO',
    lastActive: 'Active now',
    current: true,
  },
  {
    device: 'Safari on iPhone',
    location: 'Santo Domingo, DO',
    lastActive: '2 days ago',
    current: false,
  },
];

export const ACTIVITY_FEED: ActivityEntry[] = [
  {
    icon: 'person_add',
    description: 'Added new client "ByteForge Technologies"',
    timestamp: '2 hours ago',
  },
  {
    icon: 'security',
    description: 'Updated two-factor authentication settings',
    timestamp: '1 day ago',
  },
  { icon: 'login', description: 'Signed in from a new device', timestamp: '3 days ago' },
  {
    icon: 'bar_chart',
    description: 'Generated the monthly revenue report',
    timestamp: '5 days ago',
  },
  {
    icon: 'person_add',
    description: 'Added new client "HealthFirst Clinics"',
    timestamp: '1 week ago',
  },
];
