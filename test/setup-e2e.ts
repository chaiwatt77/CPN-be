import { randomUUID } from 'crypto';

// Polyfill for crypto.randomUUID in test environment
if (!global.crypto) {
  (global as any).crypto = {};
}

if (!(global.crypto as any).randomUUID) {
  (global.crypto as any).randomUUID = randomUUID;
}
