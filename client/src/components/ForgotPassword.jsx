import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import PasswordInput from "./PasswordInput";

const ForgotPassword = () => {

    const { axios, navigate, setShowLogin } = useAppContext();

    const [method, setMethod] = useState("email");
    const [step, setStep] = useState(1);

    const [value, setValue] = useState("");
    const [otp, setOtp] = useState("");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const isSendOtpValid = value.trim().length > 0;

    const isResetValid =
        newPassword.trim() &&
        confirmPassword.trim() &&
        newPassword === confirmPassword;

    useEffect(() => {
        setShowLogin(false);
    }, []);

    // =========================
    // SEND OTP + CHECK USER EXISTS
    // =========================
    const sendOTP = async () => {
        try {
            if (!isSendOtpValid) return;

            const payload =
                method === "email"
                    ? { email: value }
                    : { mobile: value };

            const { data } = await axios.post("/api/user/forgot-password", payload);

            if (data.success) {
                toast.success("OTP sent successfully");
                setStep(2);
            } else {
                toast.error(data.message); // user not found handled here
            }

        } catch (err) {
            toast.error(err.message);
        }
    };

    // =========================
    // VERIFY OTP
    // =========================
    const verifyOTP = async () => {
        try {

            if (!otp.trim()) return toast.error("Enter OTP");

            const payload =
                method === "email"
                    ? { email: value, otp }
                    : { mobile: value, otp };

            const { data } = await axios.post("/api/user/verify-forgot-otp", payload);

            if (data.success) {
                toast.success("OTP verified");
                setStep(3);
            } else {
                toast.error("Invalid OTP");
            }

        } catch (err) {
            toast.error(err.message);
        }
    };

    // =========================
    // RESET PASSWORD
    // =========================
    const resetPassword = async () => {
        try {

            if (!isResetValid) return;

            const payload =
                method === "email"
                    ? { email: value, newPassword }
                    : { mobile:`+91${value}`, newPassword };

            const { data } = await axios.post("/api/user/reset-password", payload);

            if (data.success) {
                toast.success("Password updated");
                navigate("/");
            } else {
                toast.error(data.message);
            }

        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80">

            {/* 🔐 PASSWORD SECURITY BACKGROUND IMAGE */}
<div className="absolute inset-0">
    
    {/* background image */}
    <img
        src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80'
        alt="security background"
        className="w-full h-full object-cover opacity-30 scale-110 animate-pulse"
    />

    {/* gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-black via-black/70 to-indigo-900/40" />

    {/* soft glowing blobs */}
    <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/30 blur-3xl rounded-full animate-pulse" />
    <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/20 blur-3xl rounded-full animate-pulse" />
</div>

            <div className="relative z-10 w-[380px] bg-white/5 border border-white/10 rounded-2xl p-6 text-white">

                <h1 className="text-2xl text-center font-semibold">
                    Forgot Password
                </h1>

                {/* =========================
                    METHOD
                ========================= */}
                <div className="flex mt-6 rounded-full overflow-hidden bg-white/5">
                    <button
                        onClick={() => setMethod("email")}
                        className={`w-1/2 py-2 ${method === "email" ? "bg-indigo-600" : ""}`}
                    >
                        Email
                    </button>

                    <button
                        onClick={() => setMethod("mobile")}
                        className={`w-1/2 py-2 ${method === "mobile" ? "bg-indigo-600" : ""}`}
                    >
                        Mobile
                    </button>
                </div>

                {/* =========================
                    STEP 1 - SEND OTP
                ========================= */}
                {step === 1 && (
                    <div className="mt-5">

                         <input
    type={method === "email" ? "email" : "tel"}
    placeholder={method === "email" ? "Enter Email" : "10-digit mobile"}
    className="w-full h-12 bg-transparent px-2 outline-none"
    value={value}
    onChange={(e) => {
      if (method === "mobile") {
        let val = e.target.value.replace(/\D/g, "").slice(0, 10);
        setValue(val);
      } else {
        setValue(e.target.value);
      }
    }}
  />

                        <button
                            onClick={sendOTP}
                            disabled={!isSendOtpValid}
                            className={`mt-4 w-full h-11 rounded-full transition-all duration-300 ${
                                isSendOtpValid
                                    ? "bg-indigo-600 hover:bg-indigo-500"
                                    : "bg-gray-500 opacity-50 cursor-not-allowed"
                            }`}
                        >
                            Send OTP
                        </button>
                    </div>
                )}

                {/* =========================
                    STEP 2 - VERIFY OTP
                ========================= */}
                {step === 2 && (
                    <div className="mt-5 flex flex-col gap-3">

                        <input
                            type="text"
                            placeholder="Enter OTP"
                            className="w-full h-12 rounded-full bg-white/5 px-4 outline-none"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />

                        <button
                            onClick={verifyOTP}
                            className="w-full h-11 rounded-full bg-indigo-600 hover:bg-indigo-500"
                        >
                            Verify OTP
                        </button>

                    </div>
                )}

                {/* =========================
                    STEP 3 - RESET PASSWORD
                ========================= */}
                {step === 3 && (
                    <div className="mt-5 flex flex-col gap-3">

                        <PasswordInput
                            value={newPassword}
                            onChange={setNewPassword}
                            placeholder="New Password"
                            name="newPassword"
                        />

                        <PasswordInput
                            value={confirmPassword}
                            onChange={setConfirmPassword}
                            placeholder="Confirm Password"
                            name="confirmPassword"
                        />

                        <button
                            onClick={resetPassword}
                            disabled={!isResetValid}
                            className={`w-full h-11 rounded-full transition-all duration-300 ${
                                isResetValid
                                    ? "bg-indigo-600 hover:bg-indigo-500"
                                    : "bg-gray-500 opacity-50 cursor-not-allowed"
                            }`}
                        >
                            Reset Password
                        </button>

                    </div>
                )}

                {/* BACK */}
                <p
                    onClick={() => navigate("/")}
                    className="text-center text-sm text-gray-400 mt-4 cursor-pointer hover:underline"
                >
                    Back to login
                </p>

            </div>

              {/* Soft Backdrop */}
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-indigo-800/35 to-transparent rounded-full blur-3xl" />
                <div className="absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-indigo-700/35 to-transparent rounded-full blur-2xl" />
            </div>
        </div>
    );
};

export default ForgotPassword;