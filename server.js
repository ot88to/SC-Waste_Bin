const express = require("express")
const app = express()
const http = require("http")
const { Server } = require("socket.io")
const server = http.createServer(app)
const io = new Server(server)
const path = require("path")
const PORT = process.env.PORT || 5500
const currentData = {
    percentageFilled: 0
}

app.set("view engine", "ejs")

app.use(express.json({ limit: "50mb" }))
app.use(express.static(path.join(__dirname, "/css")))
app.use(express.static(path.join(__dirname, "/scripts")))

app.get("/", (req, res) => {
    res.render("./home.ejs", {data: currentData})
})

app.post("/", (req, res, next) => {
    const data = req.body.data
    currentData.percentageFilled = data.percentageFilled
    io.emit("update", data)
    res.json({})
})

server.listen(PORT, () => {
    console.log(`server listening on port ${PORT}`)
})
