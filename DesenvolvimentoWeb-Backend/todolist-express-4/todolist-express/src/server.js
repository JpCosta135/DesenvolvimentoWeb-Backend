import express from "express";
import routes from "./routers/router.js";

const app = express();
const port = 3000;

app.use(express.json())
app.use(routes);

app.listen(port, () => {
    console.log(`Servidor aguardando requisições na porta ${port}`)
})