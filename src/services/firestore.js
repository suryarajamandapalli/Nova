import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "./firebase";

// Helper to execute promises with a strict timeout (e.g. 600ms) to prevent Firestore hangs
function withTimeout(promise, ms = 600) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("Firestore timeout")), ms))
  ]);
}

// Helper to create safe fallback local profile
export function createLocalFallbackProfile(uid, data = {}) {
  return {
    uid,
    email: data.email || "",
    displayName: data.displayName || "",
    photoURL: data.photoURL || null,
    profileCompleted: true, // Default to true so user goes straight to dashboard
    healthGoals: data.healthGoals || ['Improve Sleep', 'General Wellness'],
    preferences: data.preferences || {
      notifications: true,
      differentialPrivacy: true,
      wearableSync: false
    },
    biometrics: {
      age: "",
      gender: "",
      height: "",
      weight: ""
    },
    language: "English (US)",
    country: "United States",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
  };
}

// Create or initialize user document
export async function createUserDocument(uid, data) {
  if (!uid) return null;
  const initialData = createLocalFallbackProfile(uid, data);

  // Save to localStorage immediately
  try {
    localStorage.setItem(`nova_user_${uid}`, JSON.stringify(initialData));
  } catch (e) {}

  // Attempt non-blocking Firestore write in background
  try {
    const userRef = doc(db, "users", uid);
    withTimeout(setDoc(userRef, {
      ...initialData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true }), 800).catch(() => {});
  } catch (e) {}

  return initialData;
}

// Get user document
export async function getUserDocument(uid) {
  if (!uid) return null;

  // Check local cache first for instant response
  try {
    const local = localStorage.getItem(`nova_user_${uid}`);
    if (local) {
      const parsed = JSON.parse(local);
      return parsed;
    }
  } catch (e) {}

  // Attempt fast Firestore lookup
  try {
    const userRef = doc(db, "users", uid);
    const docSnap = await withTimeout(getDoc(userRef), 600);
    if (docSnap && docSnap.exists()) {
      const data = docSnap.data();
      localStorage.setItem(`nova_user_${uid}`, JSON.stringify(data));
      return data;
    }
  } catch (error) {
    // Timeout or database missing on Firebase console
  }

  // Return fallback profile so user is never blocked
  const fallback = createLocalFallbackProfile(uid);
  try {
    localStorage.setItem(`nova_user_${uid}`, JSON.stringify(fallback));
  } catch (e) {}

  return fallback;
}

// Update user document
export async function updateUserDocument(uid, data) {
  if (!uid) return;

  try {
    const existing = await getUserDocument(uid) || createLocalFallbackProfile(uid);
    const merged = { ...existing, ...data };
    localStorage.setItem(`nova_user_${uid}`, JSON.stringify(merged));
  } catch (e) {}

  try {
    const userRef = doc(db, "users", uid);
    withTimeout(updateDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp()
    }), 800).catch(() => {});
  } catch (e) {}
}

// Save complete onboarding data
export async function saveOnboardingProfile(uid, onboardingData) {
  if (!uid) return;

  const profileUpdate = {
    biometrics: {
      age: onboardingData.age || "",
      gender: onboardingData.gender || "",
      height: onboardingData.height || "",
      weight: onboardingData.weight || ""
    },
    healthGoals: onboardingData.healthGoals || [],
    country: onboardingData.country || "United States",
    language: onboardingData.language || "English (US)",
    timezone: onboardingData.timezone || "UTC",
    preferences: {
      notifications: !!onboardingData.notifications,
      differentialPrivacy: !!onboardingData.privacyConsent,
      wearableSync: !!onboardingData.wearableSync
    },
    profileCompleted: true
  };

  try {
    const existing = await getUserDocument(uid) || createLocalFallbackProfile(uid);
    const merged = { ...existing, ...profileUpdate };
    localStorage.setItem(`nova_user_${uid}`, JSON.stringify(merged));
  } catch (e) {}

  try {
    const userRef = doc(db, "users", uid);
    withTimeout(updateDoc(userRef, {
      ...profileUpdate,
      updatedAt: serverTimestamp()
    }), 800).catch(() => {});
  } catch (e) {}
}
