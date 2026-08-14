import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { 
  registerWithEmail, 
  loginWithEmail, 
  loginWithGoogle, 
  logoutUser,
  resendVerificationEmail,
  resetPassword,
  formatAuthError
} from '../services/auth';
import { getUserDocument, createUserDocument, saveOnboardingProfile } from '../services/firestore';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userDoc, setUserDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Synchronize Firebase Auth with Firestore Profile
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          let docData = await getUserDocument(user.uid);
          if (!docData) {
            docData = await createUserDocument(user.uid, {
              email: user.email,
              displayName: user.displayName || "",
              photoURL: user.photoURL || null,
              profileCompleted: false
            });
          }
          setUserDoc(docData);
        } catch (err) {
          console.warn("Could not sync user document on auth state change:", err);
        }
      } else {
        setUserDoc(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const refreshUserDoc = async () => {
    if (!currentUser) return null;
    try {
      const docData = await getUserDocument(currentUser.uid);
      setUserDoc(docData);
      return docData;
    } catch (err) {
      console.warn("Could not refresh user doc:", err);
      return null;
    }
  };

  const register = async (email, password, displayName) => {
    setError(null);
    try {
      const { user, userDoc: newDoc } = await registerWithEmail(email, password, displayName);
      setCurrentUser(user);
      setUserDoc(newDoc);
      return { user, userDoc: newDoc };
    } catch (err) {
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const login = async (email, password) => {
    setError(null);
    try {
      const { user, userDoc: existingDoc } = await loginWithEmail(email, password);
      setCurrentUser(user);
      setUserDoc(existingDoc);
      return { user, userDoc: existingDoc };
    } catch (err) {
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const loginGoogle = async () => {
    setError(null);
    try {
      const { user, userDoc: gDoc } = await loginWithGoogle();
      setCurrentUser(user);
      setUserDoc(gDoc);
      return { user, userDoc: gDoc };
    } catch (err) {
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const logout = async () => {
    setError(null);
    await logoutUser();
    setCurrentUser(null);
    setUserDoc(null);
  };

  const verifyEmail = async () => {
    if (currentUser) {
      await resendVerificationEmail(currentUser);
    }
  };

  const forgotPassword = async (email) => {
    setError(null);
    try {
      await resetPassword(email);
    } catch (err) {
      const formatted = formatAuthError(err);
      setError(formatted);
      throw new Error(formatted);
    }
  };

  const completeOnboarding = async (onboardingData) => {
    if (!currentUser) throw new Error("User must be authenticated.");
    await saveOnboardingProfile(currentUser.uid, onboardingData);
    const updated = await refreshUserDoc();
    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userDoc,
        loading,
        error,
        setError,
        register,
        login,
        loginGoogle,
        logout,
        verifyEmail,
        forgotPassword,
        completeOnboarding,
        refreshUserDoc
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
