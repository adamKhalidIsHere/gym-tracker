import { Link } from "react-router-dom";

const HomeScreen = () => {
  return (
    <div className="w-full h-[calc(100vh-79px)] bg-zinc-950 flex items-center justify-between px-50 overflow-hidden max-md:px-20">
      <div className="w-100 ">
        <p className="text-white font-bold text-5xl mb-15 max-md:text-3xl">
          Your Gym bro is here, Track your exercises now
        </p>
        <Link to={"/signup"} className="bg-blue-500 px-10 py-4 rounded-4xl text-2xl text-white duration-300 hover:bg-black">Sign up</Link>
      </div>
      <div className="">
        <img src="./landing-page-image.png" className="object-cover w-50 h-40 scale-400 object-right max-md:hidden max-lg:hidden" alt="" />
      </div>
    </div>
  );
};
export default HomeScreen;
