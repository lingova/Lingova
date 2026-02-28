"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
    User,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
} from "firebase/auth";
import { auth, db } from "@/lib/firebaseClient";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

export interface UserData {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    paymentStatus?: 'pending' | 'paid';
    createdAt?: any;
    [key: string]: any;
}

interface AuthContextType {
    user: User | null;
    userData: UserData | null;
    loading: boolean;
    logout: () => Promise<void>;
    googleLogin: () => Promise<void>;
    signup: (email: string, password: string) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    userData: null,
    loading: true,
    logout: async () => { },
    googleLogin: async () => { },
    signup: async (email: string, password: string) => { },
    login: async (email: string, password: string) => { },
    resetPassword: async (email: string) => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
            if (user) {
                // User is signed in.
                setUser(user);

                // Check if user document exists in Firestore
                const userRef = doc(db, "users", user.uid);
                const userSnap = await getDoc(userRef);

                if (!userSnap.exists()) {
                    // Create user document if it doesn't exist
                    const newUserData = {
                        uid: user.uid,
                        email: user.email,
                        displayName: user.displayName,
                        photoURL: user.photoURL,
                        paymentStatus: 'pending',
                        createdAt: serverTimestamp(),
                    };
                    try {
                        await setDoc(userRef, newUserData);
                        setUserData(newUserData as UserData);
                    } catch (error) {
                        console.error("Error creating user document: ", error);
                    }
                } else {
                    setUserData(userSnap.data() as UserData);
                }
            } else {
                // User is signed out.
                setUser(null);
                setUserData(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const logout = async (): Promise<void> => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };

    const googleLogin = async (): Promise<void> => {
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            console.log("User signed in:", result.user);
            // The onAuthStateChanged listener will handle the rest

            // Store user data in Firestore if it doesn't exist (handled in useEffect, but good to have a backup or specific logic here if needed)
            // For now, the useEffect hook handles it.
        } catch (error) {
            console.error("Google sign-in error:", error);
            throw error;
        }
    };

    const signup = async (email: string, password: string): Promise<void> => {
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            // Create user document in Firestore
            const userRef = doc(db, "users", result.user.uid);
            await setDoc(userRef, {
                uid: result.user.uid,
                email: result.user.email,
                paymentStatus: 'pending',
                createdAt: serverTimestamp(),
            });
        } catch (error) {
            console.error("Error signing up: ", error);
            throw error;
        }
    };

    const login = async (email: string, password: string): Promise<void> => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error) {
            console.error("Error logging in: ", error);
            throw error;
        }
    };

    const resetPassword = async (email: string): Promise<void> => {
        try {
            await sendPasswordResetEmail(auth, email);
        } catch (error) {
            console.error("Error sending password reset email: ", error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, userData, loading, logout, googleLogin, signup, login, resetPassword }}>
            {children}
        </AuthContext.Provider>
    );
};
