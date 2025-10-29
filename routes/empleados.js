import express from "express";
const route = express.Router();

route.get("/", (req, res) => {
  res.send({
    message: "Lista de todos los empleados",
    status: 200,
    type: "get empleados"
  });
});

route.post("/", (req, res) => {
  res.send({
    message: "Creando un nuevo empleado",
    status: 200,
    type: "post empleados"
  });
});

route.put("/", (req, res) => {
  res.send({
    message: "Actualizando un empleado",
    status: 200,
    type: "put empleados"
  });
});

route.delete("/", (req, res) => {
  res.send({
    message: "Eliminando un empleado",
    status: 200,
    type: "delete empleados"
  });
});

export default route;
