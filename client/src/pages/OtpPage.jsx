import React, { useState, useRef, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const OtpPage = () => {
    const { axios, navigate } = useAppContext();

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputsRef = useRef([]);

   const tempData = JSON.parse(localStorage.getItem("temp_data"));
const email = tempData?.email;
const mobile = tempData?.mobile;
    const mode = localStorage.getItem("otp_mode"); 
    // signup | forgot

    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, []);

    // HANDLE INPUT
    const handleChange = (value, index) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    // BACKSPACE FIX
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const finalOtp = otp.join("");

    // VERIFY OTP
    const handleVerify = async () => {
        try {
            if (finalOtp.length !== 6) {
                return toast.error("Enter 6-digit OTP");
            }

            // =========================
            // SIGNUP FLOW
            // =========================
           if (mode === "signup") {

    const tempData = JSON.parse(localStorage.getItem("temp_data"));

    const { data } = await axios.post(
        "/api/user/verify-signup-otp",
        {
            name: tempData.name,
            email: tempData.email,
              mobile: tempData.mobile, 
            password: tempData.password,
            role: tempData.role,
             document: tempData.document,
            otp: finalOtp,
        }
    );

    if (data.success) {
        toast.success("Account created");

        localStorage.removeItem("temp_data");
        localStorage.removeItem("otp_mode");

        navigate("/");
    } else {
        toast.error(data.message);
    }
}
            // =========================
            // FORGOT PASSWORD FLOW
            // =========================
            else if (mode === "forgot") {
                const { data } = await axios.post(
                    "/api/user/verify-forgot-otp",
                    {
                        email,
                        mobile,
                        otp: finalOtp,
                    }
                );

                if (data.success) {
                    toast.success("OTP verified");
                    navigate("/reset-password");
                } else {
                    toast.error(data.message);
                }
            }

        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <div className="fixed top-0 bottom-0 left-0 right-0 z-[100] flex items-center justify-center bg-black/80 text-white">

            <div className="w-[380px] bg-white/5 border border-white/10 rounded-2xl px-8 py-8 text-center">

                <h1 className="text-3xl font-medium">
                    OTP Verification
                </h1>

                <p className="text-gray-400 text-sm mt-2">
                    Enter 6-digit OTP sent to {email || mobile}
                </p>

                {/* OTP BOXES */}
                <div className="flex justify-center gap-2 mt-8">
                    {otp.map((digit, i) => (
                        <input
                            key={i}
                            ref={(el) => (inputsRef.current[i] = el)}
                            value={digit}
                            onChange={(e) => handleChange(e.target.value, i)}
                            onKeyDown={(e) => handleKeyDown(e, i)}
                            maxLength={1}
                            className="w-10 h-12 text-center bg-white/5 rounded-md outline-none text-white text-lg focus:border-indigo-500 border border-transparent"
                        />
                    ))}
                </div>

                {/* VERIFY */}
                <button
                    onClick={handleVerify}
                    className="mt-8 w-full h-11 rounded-full bg-indigo-600 hover:bg-indigo-500 transition"
                >
                    Verify OTP
                </button>

                {/* BACK */}
                <p
                    onClick={() => navigate("/")}
                    className="text-sm text-gray-400 mt-4 cursor-pointer hover:underline"
                >
                    Back to home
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

export default OtpPage;