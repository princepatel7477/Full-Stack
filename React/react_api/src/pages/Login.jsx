import { useTheme } from "../context/ThemeContext";

const Login = () => {
  const { isDark } = useTheme();

  return (
    <div
      className={`h-[85vh] flex justify-center items-center ${isDark ? "bg-black text-white" : ""}`}
    >
      <form className="border rounded shadow p-6 flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-400 p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-400 p-2 rounded"
        />
        <button type="submit" className="bg-green-500 py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;