import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Инициализация Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Безопасная инициализация Auth для разных платформ
export const auth =
  Platform.OS === "web"
    ? getAuth(app) // Для браузера используем стандартный getAuth (с дефолтной веб-персистентностью)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage), // Для iOS / Android с AsyncStorage
      });

// Экспорт остальных сервисов
export const db = getFirestore(app);
export const storage = getStorage(app);
export { app };
