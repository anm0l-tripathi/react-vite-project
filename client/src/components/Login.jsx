import React ,{ useState } from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import PasswordInput from "./PasswordInput";
import DocumentUpload from "../components/DocumentUpload";

const Login = () => {

    const { setShowLogin, axios, setToken, navigate } = useAppContext()

    const [state, setState] = useState("login");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");

    const [method, setMethod] = useState("email");
    const [role, setRole] = useState("user");

    const [documentFile, setDocumentFile] = useState(null);
    const [documentUrl, setDocumentUrl] = useState("");


        // ❌ FIX: upload function (no UI change)
    const uploadDoc = async ({ file, type }) => {
        try {
            const formData = new FormData();
            formData.append("document", file);
            formData.append("type", type);

            const { data } = await axios.post("/api/user/upload-document", formData);

            if (data.success) {
                setDocumentUrl(data.url);
                setDocumentFile(file);
                toast.success("Document uploaded");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };



    // ❌ FIX: validation
    const isFormValid =
        state === "login"
            ? (method === "email" ? email.trim() : mobile.trim()) && password.trim()
            : name.trim() &&
              email.trim() &&
              mobile.trim() &&
              password.trim() &&
              documentFile;   // FIXED

    // =========================
    // 🔥 SUBMIT
    // =========================
    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();

            // =========================
            // 🔥 REGISTER (OTP FLOW)
            // =========================
            if (state === "register") {

                const { data } = await axios.post("/api/user/send-signup-otp", {
                    email
                });

                if (data.success) {

                    localStorage.setItem("otp_mode", "signup");

                    localStorage.setItem("temp_data", JSON.stringify({
                        name,
                        email,
                        mobile,
                        password,
                        role, document: documentUrl
                    }));

                    toast.success("OTP sent");
                    navigate("/otp");

                } else {
                    toast.error(data.message);
                }

                return;
            }

            // =========================
            // 🔥 LOGIN
            // =========================
            const payload =
                method === "email"
                    ? { email, password }
                    : { mobile, password };

            const { data } = await axios.post(`/api/user/login`, payload);

            if (data.success) {

                 setShowLogin(false);
                navigate('/');
                setToken(data.token);
                localStorage.setItem('token', data.token);
                localStorage.setItem("role", data.user?.role);

                setShowLogin(false);
                navigate('/');

            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div
            onClick={() => setShowLogin(false)}
            className='fixed top-0 bottom-0 left-0 right-0 z-[100] flex items-center justify-center text-sm text-gray-600 bg-black/80'
        >
            <form
                onSubmit={onSubmitHandler}
                onClick={(e) => e.stopPropagation()}
                className="w-full sm:w-87.5 text-center bg-white/6 border border-white/10 rounded-2xl px-8"
            >
                <h1 className="text-white text-3xl mt-10 font-medium">
                    {state === "login" ? "Login" : "Sign up"}
                </h1>

                <p className="text-gray-400 text-sm mt-2">
                    Please sign in to continue
                </p>

                {/* =========================
                    NAME (REGISTER)
                ========================= */}
                {state === "register" && (
                    <div className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2">

                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full bg-transparent text-white outline-none"
                            value={name}
                            onChange={(e) => setName(e.target.value)}

                            
                        />
                       
                    </div>
                )}

                {/* =========================
                    LOGIN METHOD SWITCH
                ========================= */}
                {state === "login" && (
                    <div className="flex mt-6 rounded-full overflow-hidden bg-white/5">
                        <button
                            type="button"
                            onClick={() => setMethod("email")}
                            className={`w-1/2 py-2 ${method === "email" ? "bg-indigo-600" : ""}`}
                        >
                            Email
                        </button>

                        <button
                            type="button"
                            onClick={() => setMethod("mobile")}
                            className={`w-1/2 py-2 ${method === "mobile" ? "bg-indigo-600" : ""}`}
                        >
                            Mobile
                        </button>
                    </div>
                )}

                {/* =========================
                    EMAIL
                ========================= */}
                {(state === "register" || method === "email") && (
                    <div className="flex items-center w-full mt-4 bg-white/5 h-12 rounded-full pl-6">
                        <input
                            type="email"
                            placeholder="Email id"
                            className="w-full bg-transparent text-white outline-none"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                )}

                {/* =========================
                    MOBILE (REGISTER + LOGIN)
                ========================= */}
                {(state === "register" || method === "mobile") && (
                    <div className="flex items-center w-full mt-4 bg-white/5 h-12 rounded-full pl-6">
                        <input
    type="tel"
    placeholder="Mobile (10 digit)"
    className="w-full bg-transparent text-white outline-none"
    value={mobile}
    onChange={(e) => {
        let val = e.target.value;

        // remove everything except numbers
        val = val.replace(/\D/g, "");

        // keep only 10 digits
        if (val.length > 10) {
            val = val.slice(0, 10);
        }

        setMobile(val);
    }}
/>
                    </div>
                )}

                {/* =========================
                    PASSWORD
                ========================= */}
                <PasswordInput
                    value={password}
                    onChange={setPassword}
                    placeholder="Enter password"
                    name="password"
                />


                 {/* DOCUMENT (ONLY LOGIC FIXED) */}
                {state === "register" && (
                    <div className="mt:2">
                        <DocumentUpload onUpload={uploadDoc} />
                    </div>
                )}


                {/* ROLE */}
                {state === "register" && (
                    <div className="mt-5 text-white">
                        <label>
                            <input
                                type="radio"
                                checked={role === "user"}
                                onChange={() => setRole("user")}
                            />
                            User
                        </label>

                        <label className="ml-4">
                            <input
                                type="radio"
                                checked={role === "owner"}
                                onChange={() => setRole("owner")}
                            />
                            Owner
                        </label>


                            

                             

                             

                    </div>
                )}


               




                {/* FORGOT */}
                <div className="mt-4 text-left">
                    <button
                        type="button"
                        onClick={() => navigate("/forgot-password")}
                        className="text-indigo-400"
                    >
                        Forget password?
                    </button>
                </div>

                {/* SUBMIT */}
                <button
    type="submit"
    disabled={!isFormValid}
    className={`mt-5 w-full h-11 rounded-full text-white font-medium transition-all duration-300 ${
        isFormValid
            ? "bg-indigo-600 hover:bg-indigo-500 opacity-100 scale-100"
            : "bg-gray-500 opacity-50 scale-95 cursor-not-allowed"
    }`}
>
    {state === "login" ? "Login" : "Sign up"}
</button>

                {/* SWITCH */}
                <div className="mt-4 mb-10 text-center">
    
    <p className="text-gray-400 text-sm mb-2">
        {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
    </p>

    <button
        type="button"
        onClick={() =>
            setState((prev) => (prev === "login" ? "register" : "login"))
        }
        className="text-indigo-400 font-medium hover:text-indigo-300 transition-all duration-200"
    >
        {state === "login" ? "Sign up" : "Login"}
    </button>

</div>

            </form>
             {/* Soft Backdrop */}
            <div className="fixed inset-0 -z-10 pointer-events-none">
                <div className="absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-indigo-800/35 to-transparent rounded-full blur-3xl" />
                <div className="absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-indigo-700/35 to-transparent rounded-full blur-2xl" />
            </div>
        </div>
    )
}

export default Login;