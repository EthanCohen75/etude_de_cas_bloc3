const request = require("supertest");
const { app } = require("../server");
const mockingoose = require("mockingoose");
const jwt = require("jsonwebtoken");
const config = require("../config");
const Article = require("../api/articles/articles.schema");
const articlesService = require("../api/articles/articles.service");

describe("Tests API Articles", () => {
  let tokenAdmin;
  let tokenUser;
  const USER_ID = "12345";
  const ADMIN_ID = "99999";

  const MOCK_ARTICLE = {
    _id: "article1",
    title: "Test article",
    content: "Contenu",
    status: "draft",
    user: USER_ID,
  };

  beforeEach(() => {
    tokenUser = jwt.sign({ _id: USER_ID, role: "member" }, config.secretJwtToken);
    tokenAdmin = jwt.sign({ _id: ADMIN_ID, role: "admin" }, config.secretJwtToken);
  });

  test("[Articles] Création d'article", async () => {
    mockingoose(Article).toReturn(MOCK_ARTICLE, "save");

    const res = await request(app)
      .post("/api/articles")
      .set("x-access-token", tokenUser)
      .send({ title: "Test article", content: "Contenu", status: "draft" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Test article");
  });

  test("[Articles] Mise à jour (admin)", async () => {
    mockingoose(Article).toReturn(MOCK_ARTICLE, "findOneAndUpdate");

    const res = await request(app)
      .put(`/api/articles/${MOCK_ARTICLE._id}`)
      .set("x-access-token", tokenAdmin)
      .send({ title: "Titre modifié" });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Test article");
  });

  test("[Articles] Suppression (admin)", async () => {
    mockingoose(Article).toReturn({}, "deleteOne");

    const res = await request(app)
      .delete(`/api/articles/${MOCK_ARTICLE._id}`)
      .set("x-access-token", tokenAdmin);

    expect(res.status).toBe(204);
  });
});
