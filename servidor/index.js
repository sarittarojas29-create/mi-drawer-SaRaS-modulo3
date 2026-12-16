const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const noticias = [
    { id: 1, titulo: "Nuevo chip promete duplicar la batería de los celulares", categoria: "hardware" },
    { id: 2, titulo: "La inteligencia artificial llega a las apps de salud", categoria: "ia" },
    { id: 3, titulo: "Aprende Angular en 2026: guía para principiantes", categoria: "programacion" },
    { id: 4, titulo: "Ciberseguridad: cómo proteger tus contraseñas", categoria: "seguridad" },
    { id: 5, titulo: "Nativescript 9 mejora el rendimiento en Android", categoria: "programacion" },
    { id: 6, titulo: "La IA generativa cambia la forma de estudiar", categoria: "ia" },
    { id: 7, titulo: "Qué es Redux y por qué se usa en apps grandes", categoria: "programacion" },
    { id: 8, titulo: "Las mejores laptops para estudiantes de sistemas", categoria: "hardware" },
];

app.get("/noticias", (req, res) => {
    const q = (req.query.q || "").toString().toLowerCase();

    const resultado = noticias.filter(n =>
        n.titulo.toLowerCase().includes(q) ||
        n.categoria.toLowerCase().includes(q)
    );

    res.json(resultado);
});

app.listen(3000, () => {
    console.log("Servidor listo en http://localhost:3000");
});
