import AsyncStorage from "@react-native-async-storage/async-storage";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { create } from "zustand";
import { auth } from "../service/firebase";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  init: () => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      set({ user, loading: false });

      if (user) {
        await AsyncStorage.setItem("userUid", user.uid);
      } else {
        await AsyncStorage.removeItem("userUid");
      }
    });

    return unsubscribe;
  },

  logout: async (navigate) => {
    try {
      await signOut(auth);
      set({ user: null });

      await AsyncStorage.removeItem("userUid");
      await AsyncStorage.removeItem("rememberedEmail");
      await AsyncStorage.removeItem("rememberedPassword");

      if (navigate) {
        navigate("/");
      }
    } catch (error) {
      console.error("Error signing out:", error);
    }
  },
}));
