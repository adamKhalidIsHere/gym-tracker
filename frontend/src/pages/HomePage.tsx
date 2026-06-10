import AuthScreen from "../components/AuthScreen";
import HomeScreen from "../components/HomeScreen";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuthStore } from "../store/useAuthStore";

const HomePage = () => {
  const { user, checkingAuth } = useAuthStore();

  if (checkingAuth) return <LoadingSpinner />;
  return <>{user ? <AuthScreen /> : <HomeScreen />}</>;
};
export default HomePage;
