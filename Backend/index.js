import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bookRoutes from "./routes/book_routes.js";
import userRoutes from "./routes/user_routes.js";

const app = express();

// Middlewares
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Route d'accueil
app.get("/", (req, resp) => {
  resp.send("Bienvenue dans notre API");
});

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);

// Connexion à MongoDB et démarrage du serveur
mongoose
  .connect("mongodb://127.0.0.1:27017/DB_CATALOGUE")
  .then(() => {
    console.log("DB connected");
    app.listen(3000, () => {
      console.log("Server is running !!");
    });
  })
  .catch((error) => {
    console.log("Erreur MongoDB:", error.message);
  });
