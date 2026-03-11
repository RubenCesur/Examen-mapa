import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import miEnrutadorPrincipal from "./routes/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const puerto = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

app.use("/", miEnrutadorPrincipal);

app.listen(puerto, () => {
  console.log(`Servidor arrancado en http://localhost:${puerto}`);
});
