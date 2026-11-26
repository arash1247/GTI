import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ir.gti.mobile',
  appName: 'GTI MOBILE',
  webDir: 'dist',
  backgroundColor: '#070b14',
  android: { allowMixedContent: false },
  ios: { contentInset: 'never', backgroundColor: '#070b14' },
};

export default config;
