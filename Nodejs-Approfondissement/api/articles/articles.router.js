const express = require("express");
const router = express.Router();
const articlesController = require("./articles.controller");
const authMiddleware = require("../../middlewares/auth");

router.post("/", authMiddleware, articlesController.create); // POST /api/articles (utilisateur connecté)
router.put("/:id", authMiddleware, articlesController.update); // PUT /api/articles/:id (admin uniquement)
router.delete("/:id", authMiddleware, articlesController.delete); // DELETE /api/articles/:id (admin uniquement)            

module.exports = router;