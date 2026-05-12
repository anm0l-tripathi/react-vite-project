import imageKit from "../configs/imageKit.js";
import fs from "fs";

export const uploadDocument = async (req, res) => {
    try {
        const file = req.file;

        if (!file) {
            return res.json({ success: false, message: "No file uploaded" });
        }

        // upload to imagekit
        const buffer = fs.readFileSync(file.path);

        const response = await imageKit.upload({
            file: buffer,
            fileName: file.originalname,
            folder: "/documents"
        });

        fs.unlinkSync(file.path);

        return res.json({
            success: true,
            url: response.url
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};