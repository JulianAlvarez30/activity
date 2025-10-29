import express from "express";
const route = express.Router();

route.get("/", (req, res) => {
  res.send({
    message: " Lista de empleados",
    status: 200,
    type: "GET empleados"
  });
});

route.post("/", (req, res) => {
  res.send({
    message: " Empleado registrado correctamente",
    status: 200,
    type: "POST empleado"
  });
});

route.put("/", (req, res) => {
  res.send({
    message: " Empleado actualizado correctamente",
    status: 200,
    type: "PUT empleado"
  });
});

route.delete("/", (req, res) => {
  res.send({
    message: " Empleado eliminado correctamente",
    status: 200,
    type: "DELETE empleado"
  });
});

export default route;
