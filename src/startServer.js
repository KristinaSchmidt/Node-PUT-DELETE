import express from "express";
import cors from "cors";
import "dotenv/config";

const {PORT} = process.env;

const startServer =() => {
    const app= express();
    app.use(cors());


    app.use((req, res, next) => {
        if(req.method ==="PUT") {
            res.status(200).set("Content-Type", "text/plain").send("PUT-запрос обработан")
        }
        else if(req.method === "DELETE") {
            res.status(200).set("Content-Type", "text/plain").send("DELETE-запрос обработан")
        }
        else {
            res.status(405).set("Content-Type", "text/plain").send("Метод не поддерживается");
    }
    });



    const port = Number(PORT) ||3000;

    app.listen(port, () => console.log(`Server running on ${port} port`));
}

export default startServer;