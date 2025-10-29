import express from "express";
const route = express.Router();

route.get("/", (req, res) => {
  res.send({
    message: "Lista de todos los clientes",
    status: 200,
    type: "get clientes"
  });
});

route.post("/", (req, res) => {
  res.send({
    message: "Creando un nuevo cliente",
    status: 200,
    type: "post clientes"
  });
});

route.put("/", (req, res) => {
  res.send({
    message: "Actualizando un cliente",
    status: 200,
    type: "put clientes"
  });
});

route.delete("/", (req, res) => {
  res.send({
    message: "Eliminando un cliente",
    status: 200,
    type: "delete clientes"
  });
});

export default route;
