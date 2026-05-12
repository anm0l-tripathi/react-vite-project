import React from "react";
import { useAppContext } from "../context/AppContext";

const RoleBasedForm = () => {
    const { user } = useAppContext();

    const role = user?.role; // "user" | "owner"

    return (
        <div className="p-6 bg-white rounded-xl shadow-md space-y-4">

            <h2 className="text-xl font-bold">
                Role Based Form
            </h2>

            {/* COMMON FIELD (EVERYONE CAN SEE) */}
            <input
                type="text"
                placeholder="Enter name"
                className="w-full border p-2 rounded"
            />

            {/* =========================
                OWNER ONLY FIELD
            ========================= */}
            {role === "owner" && (
                <input
                    type="text"
                    placeholder="Car Listing Title (Owner Only)"
                    className="w-full border p-2 rounded"
                />
            )}

            {/* =========================
                USER ONLY FIELD
            ========================= */}
            {role === "user" && (
                <input
                    type="text"
                    placeholder="User Preference Field"
                    className="w-full border p-2 rounded"
                />
            )}

            {/* =========================
                BUTTON CONTROL
            ========================= */}
            <button
                disabled={role !== "owner"}
                className={`w-full py-2 rounded text-white transition-all ${
                    role === "owner"
                        ? "bg-green-600 hover:bg-green-500"
                        : "bg-gray-400 cursor-not-allowed"
                }`}
            >
                {role === "owner" ? "Post Car" : "Only Owner Can Post Cars"}
            </button>

            {/* =========================
                SECOND BUTTON EXAMPLE
            ========================= */}
            <button
                disabled={role !== "user"}
                className={`w-full py-2 rounded text-white transition-all ${
                    role === "user"
                        ? "bg-blue-600 hover:bg-blue-500"
                        : "bg-gray-400 cursor-not-allowed"
                }`}
            >
                {role === "user" ? "Book Car" : "Only Users Can Book"}
            </button>

        </div>
    );
};

export default RoleBasedForm;