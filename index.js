import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import { authentication } from "./src/middlewares/authentication.js";

const app = express();
const PORT = 3000;

// Middleware globales
app.use(cors());
app.use(bodyParser.json());

// Rutas simples que quedan en el archivo principal
app.get("/", (req, res) => {
  res.send("Bienvenid@ a nuestra API");
});

app.get("/ping", (req, res) => {
  res.type("text/plain").send("/pong");
});

app.use("/auth", authRoutes);

// Rutas protegidas por autenticación
app.use("/api", authentication, productsRoutes); // Se aplica el middleware de autenticación a todas las rutas de productos

//Middleware de autenticación para proteger las rutas de productos
app.use((req, res) => {
  res.status(404).send({ error: "Recurso no encontrado" });
});

// En Vercel no se abre un puerto: solo se exporta la app
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servicio corriendo en http://localhost:${PORT}`);
  });
}

export default app;
