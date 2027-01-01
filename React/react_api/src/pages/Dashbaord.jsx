import { useTheme } from "../context/ThemeContext";

const Dashbaord = () => {
  const { isDark } = useTheme();

  return (
    <div
      className={`h-[85vh] flex justify-center items-center ${isDark ? "bg-black text-white" : ""}`}
    >
      <h1 className="text-3xl">Dashboard</h1>
    </div>
  );
};

export default Dashbaord;