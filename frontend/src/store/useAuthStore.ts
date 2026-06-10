import { create } from "zustand";
import type { UserStore } from "../types/user";
import toast from "react-hot-toast";
import axios from "../lib/axiosInstance";
import { AxiosError } from "axios";

export const useAuthStore = create<UserStore>((set) => ({
  user: null,
  loading: false,
  checkingAuth: false,
  signup: async (userData: {
    fullName: string;
    email: string;
    password: string;
  }) => {
    set({ loading: true });
    try {
      const res = await axios.post("/auth/signup", userData);
      set({ user: res.data });
      toast.success("Signed up successfully!");
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  login: async (userData: { email: string; password: string }) => {
    set({ loading: true });
    try {
      const res = await axios.post("/auth/login", userData);
      set({ user: res.data });
      toast.success("Logged in successfully!");
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  logout: async () => {
    set({ loading: true });
    try {
      await axios.post("/auth/logout");

      set({ user: null });
      toast.success("Logged out successfully!");
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  getProfile: async () => {
    set({ checkingAuth: true });
    try {
      const res = await axios.get("/auth/me");

      set({ user: res.data });
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ checkingAuth: false });
    }
  },
}));
