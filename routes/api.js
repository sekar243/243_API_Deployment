const express = require("express");
const router = express.Router();

const komikController = require("../controllers/komikController");
const userController = require("../controllers/userController");
const penulisController = require("../controllers/penulisController");
const genreController = require("../controllers/genreController");
const authMiddleware = require("../middleware/authMiddleware");
const uploadImage = require("../middleware/uploadImage");

router.post("/register", userController.register);
router.post("/login", userController.login);

router.get("/komik", komikController.getAllKomik);
router.get("/komik/:id", komikController.getKomikById);

router.post("/komik", authMiddleware, uploadImage, komikController.createKomik);
router.put("/komik/:id", authMiddleware, uploadImage, komikController.updateKomik);
router.delete("/komik/:id", authMiddleware, komikController.deleteKomik);

router.get("/penulis", penulisController.getAllPenulis);
router.get("/penulis/:id", penulisController.getPenulisById);
router.post("/penulis", authMiddleware, penulisController.createPenulis);
router.put("/penulis/:id", authMiddleware, penulisController.updatePenulis);
router.delete("/penulis/:id", authMiddleware, penulisController.deletePenulis);

router.get("/genre", genreController.getAllGenre);
router.get("/genre/:id", genreController.getGenreById);
router.post("/genre", authMiddleware, genreController.createGenre);
router.put("/genre/:id", authMiddleware, genreController.updateGenre);
router.delete("/genre/:id", authMiddleware, genreController.deleteGenre);

module.exports = router;