import express from "express";
const route = express.Router();

route.get("/", (req, res) => {
  res.send({
    message: "Lista de todas las mascotas",
    status: 200,
    type: "get mascotas"
  });
});

route.post("/", (req, res) => {
  res.send({
    message: "Creando una nueva mascota",
    status: 200,
    type: "post mascotas"
  });
});

route.put("/", (req, res) => {
  res.send({
    message: "Actualizando una mascota",
    status: 200,
    type: "put mascotas"
  });
});

route.delete("/", (req, res) => {
  res.send({
    message: "Eliminando una mascota",
    status: 200,
    type: "delete mascotas"
  });
});

export default route;
