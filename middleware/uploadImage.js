const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadsDirectory = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadsDirectory, { recursive: true });

const extensionByMimeType = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/gif": ".gif",
    "image/webp": ".webp",
};

const upload = multer({
    storage: multer.diskStorage({
        destination: uploadsDirectory,
        filename: (req, file, callback) => {
            callback(null, `${crypto.randomBytes(16).toString("hex")}${extensionByMimeType[file.mimetype]}`);
        },
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        if (!extensionByMimeType[file.mimetype]) {
            return callback(new Error("File harus berupa gambar JPEG, PNG, GIF, atau WebP."));
        }
        callback(null, true);
    },
}).single("gambar");

function uploadImage(req, res, next) {
    upload(req, res, (error) => {
        if (!error) {
            return next();
        }
        const status = error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
        return res.status(status).json({ error: error.message });
    });
}

module.exports = uploadImage;
