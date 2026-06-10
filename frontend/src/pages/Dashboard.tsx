import { useState } from "react";
import ExercisesDashboard from "../components/ExercisesDashboard";

const Dashboard = () => {
  const [selectedPage, setSelectedPage] = useState<string>("exercises");
  return (
    <div className="w-full h-[calc(100vh-76px)] flex bg-zinc-950 text-white">
    
      {selectedPage === "exercises" && <ExercisesDashboard />}
    </div>
  );
};
export default Dashboard;
