import React, { useRef, useState } from "react";
import toast from "react-hot-toast";

const DocumentUpload = ({ onUpload }) => {
    const fileInputRef = useRef(null);

    const [preview, setPreview] = useState(null);
    const [fileType, setFileType] = useState("");
    const [docType, setDocType] = useState("");

    // 📷 OPEN FILE PICKER
    const openFilePicker = () => {
        if (!docType) {
            toast.error("Select document type first");
            return;
        }
        fileInputRef.current.click();
    };

    // 📄 HANDLE FILE
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (
            !file.type.startsWith("image/") &&
            file.type !== "application/pdf"
        ) {
            toast.error("Only image or PDF allowed");
            return;
        }

        setPreview(URL.createObjectURL(file));
        setFileType(file.type);

        onUpload({ file, type: docType });
    };

    return (
        <div className="w-full flex flex-col gap-4 mt-4">

            {/* 🔥 COMBINED UI */}
            <div className="flex items-center gap-3 w-full">

                {/* SELECT */}
                <select
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                    className="flex-1 h-11 px-3 rounded-lg bg-gray-900 text-white border border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="" className="text-gray-400">
                        Select Document
                    </option>
                    <option value="aadhaar">Aadhaar</option>
                    <option value="driving_license">Driving License</option>
                    <option value="pan">PAN Card</option>
                    <option value="other">Other</option>
                </select>

                {/* BUTTON */}
                <button
                    type="button"
                    onClick={openFilePicker}
                    disabled={!docType}
                    className={`h-11 px-5 rounded-lg text-white transition ${
                        docType
                            ? "bg-indigo-600 hover:bg-indigo-500"
                            : "bg-gray-600 cursor-not-allowed"
                    }`}
                >
                    Upload
                </button>
            </div>

            {/* HIDDEN INPUT */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                capture="environment"
                className="hidden"
                onChange={handleFileChange}
            />

            {/* PREVIEW */}
            {preview && (
                <div className="flex items-center gap-3 mt-2">
                    {fileType === "application/pdf" ? (
                        <p className="text-sm text-gray-400">
                            PDF Selected ({docType})
                        </p>
                    ) : (
                        <img
                            src={preview}
                            alt="preview"
                            className="w-20 h-20 object-cover rounded-lg border border-gray-700"
                        />
                    )}
                </div>
            )}

        </div>
    );
};

export default DocumentUpload;