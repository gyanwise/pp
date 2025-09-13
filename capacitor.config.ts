import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.d6e7a25ffa2e4405affa152e6afcd2e1',
  appName: 'power-to-people-hub-93',
  webDir: 'dist',
  server: {
    url: 'https://d6e7a25f-fa2e-4405-affa-152e6afcd2e1.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#ffffff',
      showSpinner: false
    }
  }
};

export default config;