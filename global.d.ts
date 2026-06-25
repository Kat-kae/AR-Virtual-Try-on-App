declare module '*.png' {
  const value: number; // React Native static asset ID
  export default value;
}

// Augment Firebase Auth types for React Native persistence helper
// The runtime exports getReactNativePersistence via the React Native entrypoint,
// but the ambient types from firebase/auth don't include it. Declare it here.
declare module 'firebase/auth' {
  // Minimal typing is sufficient for our usage in React Native
  export function getReactNativePersistence(storage: any): any;
  export function getAuth(app?: any): any;
  export function setPersistence(auth: any, persistence: any): Promise<void>;
  export function initializeAuth(app: any, deps?: any): any;
  export function createUserWithEmailAndPassword(auth: any, email: string, password: string): Promise<any>;
  export function signInWithEmailAndPassword(auth: any, email: string, password: string): Promise<any>;
  export function updateProfile(user: any, profile: any): Promise<void>;
  export function sendEmailVerification(user: any): Promise<void>;
  export function reload(user: any): Promise<void>;
}
