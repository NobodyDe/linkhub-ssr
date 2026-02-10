import express from "express";
import data from "./dados.json" with { type: "json" };

const app = express();
const port = 3333;

app.set("view engine", "ejs");
app.set("views", "views");
app.use("/", express.static("public"));

app.get("/person/:id", (req, res) => {
  const personId = parseInt(req.params.id);
  const personInfo = data.find((person) => person.id === personId);

  if (personInfo === undefined) {
    return res.status(404).send("Ops, perfil não encontrado!");
  }

  res.render("pagina", { personInfo });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
