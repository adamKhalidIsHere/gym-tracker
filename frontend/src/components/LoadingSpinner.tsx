import { LoaderCircle } from "lucide-react";

const LoadingSpinner = () => {
  return (
    <div className="w-full h-[calc(100vh-71px)] bg-zinc-950 flex justify-center items-center">
      <LoaderCircle className="animate-spin text-blue-500 " size={50} />
    </div>
  );
};
export default LoadingSpinner;
