import "dotenv/config";
import express from "express";
import multer from "multer";
import RunwayML from "@runwayml/sdk";

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
app.use(express.json({ limit: "2mb" }));
app.use(express.static("public"));

function runwayClient() {
  if (!process.env.RUNWAYML_API_SECRET) {
    const err = new Error("Falta RUNWAYML_API_SECRET. Configura tu archivo .env.");
    err.status = 503;
    throw err;
  }
  return new RunwayML({ apiKey: process.env.RUNWAYML_API_SECRET });
}

app.get("/api/status", (_req, res) => {
  res.json({ configured: Boolean(process.env.RUNWAYML_API_SECRET) });
});

// Recibe texto e inicia una tarea. La generación se procesa de forma asíncrona.
app.post("/api/generate/text", async (req, res) => {
  try {
    const { prompt, duration = 5, ratio = "1280:720", model = "gen4.5" } = req.body ?? {};
    if (!prompt || typeof prompt !== "string" || prompt.length > 2000) {
      return res.status(400).json({ error: "Escribe una descripción de hasta 2,000 caracteres." });
    }
    const seconds = Number(duration);
    if (![5, 10].includes(seconds)) {
      return res.status(400).json({ error: "La duración disponible en esta plantilla es 5 o 10 segundos." });
    }
    const runway = runwayClient();
    const task = await runway.textToVideo.create({
      model,
      promptText: prompt,
      ratio,
      duration: seconds
    });
    res.json({ taskId: task.id, status: task.status ?? "PENDING" });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message || "No se pudo iniciar la generación." });
  }
});

// Para imagen-a-video se espera una URL pública HTTPS de la imagen.
// Esto evita fingir que un archivo local ya está cargado en el proveedor.
app.post("/api/generate/image", async (req, res) => {
  try {
    const { prompt, imageUrl, duration = 5, ratio = "1280:720", model = "gen4_turbo" } = req.body ?? {};
    if (!prompt || !imageUrl || !/^https:\/\/.+/i.test(imageUrl)) {
      return res.status(400).json({ error: "Indica un prompt y una URL HTTPS pública de la imagen." });
    }
    const seconds = Number(duration);
    if (![5, 10].includes(seconds)) {
      return res.status(400).json({ error: "La duración disponible en esta plantilla es 5 o 10 segundos." });
    }
    const runway = runwayClient();
    const task = await runway.imageToVideo.create({
      model,
      promptText: prompt,
      promptImage: imageUrl,
      ratio,
      duration: seconds
    });
    res.json({ taskId: task.id, status: task.status ?? "PENDING" });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message || "No se pudo iniciar la animación." });
  }
});

app.get("/api/tasks/:id", async (req, res) => {
  try {
    const runway = runwayClient();
    const task = await runway.tasks.retrieve(req.params.id);
    res.json(task);
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message || "No se pudo consultar la tarea." });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`VideoMaker AI listo en http://localhost:${process.env.PORT || 3000}`);
});