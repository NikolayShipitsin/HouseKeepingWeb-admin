import type { Messages } from './ru.ts'

export const en: Messages = {
  locale: 'en-GB',
  back: 'Back',
  retry: 'Try again',
  refresh: 'Refresh',
  loading: 'Loading',
  language: 'Language',
  logout: 'Sign out',

  errorOffline: 'Can’t reach the server. Check your internet and try again.',
  errorServer: 'Something went wrong. Please try again.',

  loginTitle: 'Sign in',
  loginSub: 'Use the phone number and password you registered with',
  phone: 'Phone number',
  password: 'Password',
  loginGo: 'Sign in',
  noAccount: 'No account yet?',
  register: 'Create one',
  errorPhone: 'Check the number, for example +995 555 12 34 56',
  errorPassword: 'The password must be at least 6 characters',
  errorCredentials: 'Wrong phone number or password',

  registerTitle: 'Create account',
  registerSub: 'One account for all hotels. A hotel will invite you to work as a maid or an admin.',
  firstName: 'First name',
  lastName: 'Last name',
  phoneHint: 'The hotel admin will find you by this number',
  email: 'Email (optional)',
  registerGo: 'Create account',
  errorName: 'Enter your first and last name',
  errorEmail: 'Check the email or leave it empty',
  errorTaken: 'This phone number or email is already registered',

  waitingTitle: 'You’re not linked to a hotel yet',
  waitingText: 'Give your number to the hotel admin. Once they add you as an admin, the hotel will appear here.',
  waitingPhone: 'Your number for the admin',
  waitingAuto: 'The app checks for a hotel every minute.',

  placesTitle: 'Where are you working today?',
  placesSub: 'One account, different hotels',
  hintAdmin: 'The admin panel works best on a computer.',
  goAdmin: 'Open admin panel',
  morePlaces: (n) => `${n} more ${n === 1 ? 'workplace' : 'workplaces'}`,
  otherPlace: 'Choose another workplace',
  notInHotel: 'You no longer work at this hotel',

  emptyChecklist: 'This checklist has no items yet',

  layouts: { STUDIO: 'Studio', '1BR': '1 bedroom', '2BR': '2 bedrooms', '3BR': '3 bedrooms' },
  roomTypes: {
    BEDROOM: 'Bedroom', LIVING: 'Living room', KITCHEN: 'Kitchen', BATHROOM: 'Bathroom',
    HALLWAY: 'Hallway', BALCONY: 'Balcony', OTHER: 'Other',
  },
}
