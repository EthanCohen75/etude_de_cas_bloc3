const articlesService = require("./articles.service");

class ArticlesController {
  // POST 
  async create(req, res, next) {
    try {
      const data = {
        title: req.body.title,
        content: req.body.content ?? "",
        status: req.body.status, 
        user: req.user._id,      
      };

      const created = await articlesService.create(data);
      req.io?.emit("article:create", created); // temps réel
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  }

  // PUT 
  async update(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Accès réservé aux admins" });
      }

      const updated = await articlesService.update(req.params.id, req.body);
      if (!updated) return res.status(404).json({ message: "Article introuvable" });

      req.io?.emit("article:update", updated); //temps réel 
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }

  // DELETE 
  async delete(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Accès réservé aux admins" });
      }

      await articlesService.delete(req.params.id);
      req.io?.emit("article:delete", { id: req.params.id }); // temps réel
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ArticlesController();
