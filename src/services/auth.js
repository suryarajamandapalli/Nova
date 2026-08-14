import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  sendEmailVerification, 
  sendPasswordResetEmail, 
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence
} from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import { createUserDocument, getUserDocument } from "./firestore";

// Ensure local persistence across page refreshes
setPersistence(auth, browserLocalPersistence).catch((err) => {
  console.warn("Auth persistence error:", err);
});

// Human-friendly error translation (never technical)
export function formatAuthError(error) {
  if (!error) return "An unexpected error occurred. Please try again.";
  const code = error.code || error.message || "";

  if (code.includes("auth/email-already-in-use")) {
    return "An account with this email address already exists. Try signing in.";
  }
  if (code.includes("auth/invalid-email")) {
    return "Please enter a valid email address.";
  }
  if (code.includes("auth/weak-password")) {
    return "Password should be at least 6 characters long.";
  }
  if (code.includes("auth/user-not-found") || code.includes("auth/wrong-password") || code.includes("auth/invalid-credential")) {
    return "Incorrect email or password. Please verify your details.";
  }
  if (code.includes("auth/too-many-requests")) {
    return "Too many attempts. For your security, please wait a moment before trying again.";
  }
  if (code.includes("auth/popup-closed-by-user")) {
    return "Google sign-in was cancelled before completion.";
  }
  if (code.includes("auth/network-request-failed")) {
    return "Unable to connect. Please check your internet connection.";
  }
  return error.message || "Unable to complete request. Please try again.";
}

// Register with Email and Password
export async function registerWithEmail(email, password, displayName) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  if (displayName) {
    await updateProfile(user, { displayName });
  }

  // Create Firestore User Document before returning
  const userDoc = await createUserDocument(user.uid, {
    email: user.email,
    displayName: displayName || "",
    photoURL: user.photoURL || null,
    profileCompleted: false
  });

  try {
    await sendEmailVerification(user);
  } catch (e) {
    console.warn("Could not send verification email:", e);
  }

  return { user, userDoc };
}

// Sign In with Email and Password
export async function loginWithEmail(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  let userDoc = await getUserDocument(user.uid);
  if (!userDoc) {
    userDoc = await createUserDocument(user.uid, {
      email: user.email,
      displayName: user.displayName || "",
      photoURL: user.photoURL || null,
      profileCompleted: false
    });
  }

  return { user, userDoc };
}

// Sign In with Google
export async function loginWithGoogle() {
  const userCredential = await signInWithPopup(auth, googleProvider);
  const user = userCredential.user;

  let userDoc = await getUserDocument(user.uid);
  if (!userDoc) {
    userDoc = await createUserDocument(user.uid, {
      email: user.email,
      displayName: user.displayName || "",
      photoURL: user.photoURL || null,
      profileCompleted: false
    });
  }

  return { user, userDoc };
}

// Resend Email Verification
export async function resendVerificationEmail(user) {
  const targetUser = user || auth.currentUser;
  if (!targetUser) throw new Error("No authenticated user found.");
  await sendEmailVerification(targetUser);
}

// Send Password Reset
export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

// Sign Out
export async function logoutUser() {
  await signOut(auth);
}
