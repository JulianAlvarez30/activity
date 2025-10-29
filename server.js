import express from "express";
import mascotasRoutes from "./routes/mascotas.js";
import empleadosRoutes from "./routes/empleados.js";
import clientesRoutes from "./routes/clientes.js";

const app = express();
app.use(express.json());


app.use("/api/mascotas", mascotasRoutes);
app.use("/api/empleados", empleadosRoutes);
app.use("/api/clientes", clientesRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
