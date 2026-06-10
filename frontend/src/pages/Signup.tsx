import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useState, type ChangeEvent } from "react";
import { useAuthStore } from "../store/useAuthStore";
import LoadingSpinner from "../components/LoadingSpinner";
import { Eye, EyeOff } from "lucide-react";

const Signup = () => {
  const [userData, setUserData] = useState<{
    fullName: string;
    email: string;
    password: string;
  }>({
    fullName: "",
    email: "",
    password: "",
  });
  const { signup, loading } = useAuthStore();
  const [showPassword, setShowPassword] = useState<boolean>(false);

  if (loading) return <LoadingSpinner />;
  return (
    <div className="w-full h-[calc(100vh-79px)] bg-zinc-950 flex justify-center items-center">
      <motion.form
        initial={{ x: -500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className=" w-110 rounded-md bg-white px-14 py-18 shadow max-md:scale-90"
        onSubmit={(e) => {
          e.preventDefault();
          signup(userData);
        }}
      >
        <p className="text-black text-4xl serif ">Sign up</p>
        <div className="mt-10">
          <div className="mt-4">
            <label htmlFor="" className="text-black flex flex-row mb-1">
              Full Name
            </label>
            <motion.input
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                userData &&
                setUserData({ ...userData, fullName: e.target.value })
              }
              value={userData?.fullName}
              initial={{ scale: 1 }}
              whileFocus={{ scale: 1.05 }}
              type="text"
              className="focus:outline-0 w-full border-2 border-black rounded-sm py-2 px-2"
            />
          </div>
          <div className="mt-4">
            <label htmlFor="" className="text-black flex flex-row mb-1">
              Email
            </label>
            <motion.input
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                userData && setUserData({ ...userData, email: e.target.value })
              }
              value={userData?.email}
              initial={{ scale: 1 }}
              whileFocus={{ scale: 1.05 }}
              type="email"
              className="focus:outline-0 w-full border-2 border-black rounded-sm py-2 px-2"
            />
          </div>
          <div className="mt-4 relative">
            <label htmlFor="" className="text-black flex flex-row mb-1">
              Password
            </label>
            <motion.input
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                userData &&
                setUserData({ ...userData, password: e.target.value })
              }
              value={userData?.password}
              initial={{ scale: 1 }}
              whileFocus={{ scale: 1.05 }}
              type={showPassword ? "text" : "password"}
              className="focus:outline-0 w-full border-2 border-black rounded-sm py-2 px-2"
            ></motion.input>
            {showPassword ? (
              <EyeOff
                onClick={() => setShowPassword(false)}
                className="absolute cursor-pointer right-2 top-10"
              />
            ) : (
              <Eye
                onClick={() => setShowPassword(true)}
                className="absolute cursor-pointer right-2 top-10"
              />
            )}
          </div>
          <div className="mt-5">
            <p className="text-black self-start">
              Already have an account?{" "}
              <Link to={"/login"} className="text-purple-700">
                Login
              </Link>
            </p>
            <motion.button
              className="cursor-pointer text-white bg-blue-700 px-12 py-3 rounded-sm font-semibold mt-6 w-full duration-300 hover:bg-black"
              type="submit"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
            >
              Sign up
            </motion.button>
          </div>
        </div>
      </motion.form>
    </div>
  );
};
export default Signup;
