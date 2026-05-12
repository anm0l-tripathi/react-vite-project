import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const { axios, navigate } = useAppContext();

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const email = localStorage.getItem("verified_email");

  const handleReset = async (e) => {
    e.preventDefault();

    if (!password) {
      toast.error("Please enter a new password");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post("/api/user/reset-password", {
        email,
        newPassword: password,
      });

      if (data.success) {
        toast.success("Password updated successfully");
        localStorage.removeItem("verified_email");
        navigate("/login");
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <form
        onSubmit={handleReset}
        className="w-full max-w-md bg-white/5 p-6 rounded-xl shadow-lg"
      >
        <h1 className="text-xl font-semibold mb-4 text-center">
          Reset Password
        </h1>

        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 rounded bg-white/10 outline-none mb-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition p-2 rounded disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;