import express from "express";
const route = express.Router();

route.get("/", (req, res) => {
  res.send({
    message: "Lista de clientes",
    status: 200,
    type: "GET clientes"
  });
});

route.post("/", (req, res) => {
  res.send({
    message: "Cliente registrado correctamente",
    status: 200,
    type: "POST cliente"
  });
});

route.put("/", (req, res) => {
  res.send({
    message: " Cliente actualizado correctamente",
    status: 200,
    type: "PUT cliente"
  });
});

route.delete("/", (req, res) => {
  res.send({
    message: " Cliente eliminado correctamente",
    status: 200,
    type: "DELETE cliente"
  });
});

export default route;
