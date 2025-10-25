import React, { Component } from "react";
import {
  Container,
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Button,
} from "@mui/material";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [
        { codigo: 1, descripcion: "Coca Cola", precio: 2.33 },
        { codigo: 2, descripcion: "Fanta", precio: 1.7 },
        { codigo: 3, descripcion: "Sprite", precio: 1.9 },
      ],
      nuevo: { codigo: "", descripcion: "", precio: "" },
    };
  }

  agregarProducto = () => {
    const { codigo, descripcion, precio } = this.state.nuevo;
    if (!codigo || !descripcion || !precio) {
      alert("Por favor completa todos los campos");
      return;
    }

    const nuevoProducto = {
      codigo: parseInt(codigo),
      descripcion,
      precio: parseFloat(precio),
    };

    this.setState((prev) => ({
      productos: [...prev.productos, nuevoProducto],
      nuevo: { codigo: "", descripcion: "", precio: "" },
    }));
  };

  render() {
    return (
      <Container maxWidth="md" sx={{ marginTop: 4 }}>
        <Paper elevation={3} sx={{ padding: 3 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Gestión de Productos con Material-UI
          </Typography>

          {/* Tabla de productos */}
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Código</b></TableCell>
                <TableCell><b>Descripción</b></TableCell>
                <TableCell><b>Precio (S/)</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {this.state.productos.map((p) => (
                <TableRow key={p.codigo}>
                  <TableCell>{p.codigo}</TableCell>
                  <TableCell>{p.descripcion}</TableCell>
                  <TableCell>{p.precio}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Formulario para agregar */}
          <Typography variant="h6" sx={{ marginTop: 3 }}>
            Agregar nuevo producto
          </Typography>

          <div style={{ marginTop: 10 }}>
            <TextField
              label="Código"
              size="small"
              value={this.state.nuevo.codigo}
              onChange={(e) =>
                this.setState({ nuevo: { ...this.state.nuevo, codigo: e.target.value } })
              }
              sx={{ marginRight: 2 }}
            />
            <TextField
              label="Descripción"
              size="small"
              value={this.state.nuevo.descripcion}
              onChange={(e) =>
                this.setState({
                  nuevo: { ...this.state.nuevo, descripcion: e.target.value },
                })
              }
              sx={{ marginRight: 2 }}
            />
            <TextField
              label="Precio"
              size="small"
              value={this.state.nuevo.precio}
              onChange={(e) =>
                this.setState({ nuevo: { ...this.state.nuevo, precio: e.target.value } })
              }
              sx={{ marginRight: 2 }}
            />
            <Button variant="contained" onClick={this.agregarProducto}>
              Agregar
            </Button>
          </div>
        </Paper>
      </Container>
    );
  }
}

export default App;

