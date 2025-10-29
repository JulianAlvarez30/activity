import express from "express";
const route = express.Router();

route.get("/", (req, res) => {
  res.send({
    message: " Lista de todas las mascotas",
    status: 200,
    type: "GET mascotas"
  });
});

route.post("/", (req, res) => {
  res.send({
    message: " Mascota creada correctamente",
    status: 200,
    type: "POST mascota"
  });
});

route.put("/", (req, res) => {
  res.send({
    message: " Mascota actualizada correctamente",
    status: 200,
    type: "PUT mascota"
  });
});

route.delete("/", (req, res) => {
  res.send({
    message: " Mascota eliminada correctamente",
    status: 200,
    type: "DELETE mascota"
  });
});

export default route;
