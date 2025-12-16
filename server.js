import compression from "compression";
import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number.parseInt(process.env.PORT || "3000");

const app = express();


app.use(compression());
app.disable("x-powered-by");

  console.log("Starting production server");
  console.log(path.join(__dirname, "dist", "index.html"));
  app.use(
    "/assets",
    express.static("dist/assets", { immutable: true, maxAge: "1y" })
  );
  app.use(express.static("dist", { maxAge: "1h" }));
  app.use("*", (req, res) => {
    console.log("Sending file", path.join(__dirname, "dist", "index.html"));
    res.sendFile(path.join(__dirname, "dist", "index.html"));
  });


app.use(morgan("tiny"));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
