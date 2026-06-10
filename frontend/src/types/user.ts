import type { Workout } from "./workout";

export type User = {
  fullName: string;
  email: string;
  password: string;
  role: string;
  savedWorkouts: {
    workout: Workout;
    completedSets: object[];
  }[];
};

export type UserStore = {
  user: User | null;
  loading: boolean;
  checkingAuth: boolean;
  signup: (userData: {
    fullName: string;
    email: string;
    password: string;
  }) => void;
  login: (userData: {email: string, password: string}) => void;
  logout: () => void;
  getProfile: () => void;
};
