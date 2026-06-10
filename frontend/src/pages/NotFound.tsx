import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="w-full h-[calc(100vh-76px)] bg-zinc-950 flex items-center justify-between  text-white px-50">
      <div className="">
        <h1 className="text-6xl font-bold">Oops!</h1>
        <p className="mt-6 text-3xl w-100">
          We can't seem to find the page you are looking for.
        </p>
        <p className="mt-6 text-xl text-zinc-400">Error code: 404</p>
        <p className="mt-6 mb-4 text-xl">Some helpful Links:</p>
        <div className="flex flex-col">
          {" "}
          <Link to={"/"} className="mt-2 text-blue-300">
            Home
          </Link>
          <Link to={"/signup"} className="mt-2 text-blue-300">
            Sign up
          </Link>
          <Link to={"/login"} className="mt-2 text-blue-300">
            Login
          </Link>
    
        </div>
      </div>
      <div className="">
        <img src="./error.png" alt="" />
      </div>
    </div>
  );
};
export default NotFound;
