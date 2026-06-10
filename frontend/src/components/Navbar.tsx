import { Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const Navbar = () => {
  const { user, logout, loading } = useAuthStore();
  const navigate = useNavigate();
  return (
    <div className="bg-black text-white px-40 max-md:px-4 py-6 flex justify-between border-b-blue-300 border-b-4">
      <Link className="font-semibold flex items-center" to={"/"}>
        <Zap className="mr-2" size={21} />
        Gym Tracker
      </Link>
      <div className="">
        {user && !loading ? (
          <button
            className="cursor-pointer"
            onClick={() => {
              navigate("/");
              logout();
            }}
          >
            Logout
          </button>
        ) : !user && !loading ? (
          <>
            <Link
              to={"/login"}
              className="text-white mr-8 text-[1.125rem]   rounded-md "
            >
              Login
            </Link>
            <Link
              to={"/signup"}
              className="text-white  rounded-md text-[1.125rem] "
            >
              Sign up
            </Link>{" "}
          </>
        ) : loading ? (
          <div className=""></div>
        ) : null}
        {user?.role === "admin" ? (
          <Link className="text-white ml-4" to={"/dashboard"}>
            Dashboard
          </Link>
        ) : null}
      </div>
    </div>
  );
};
export default Navbar;
