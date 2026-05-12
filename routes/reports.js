const express = require("express")
const router = express.Router()

const db = require("../db")

const multer = require("multer")

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname)
    }
})

const upload = multer({ storage })

router.post("/create", upload.single("imagem"), (req, res) => {

    const {
        tipo,
        descricao,
        latitude,
        longitude,
        usuario_id
    } = req.body

    const imagem = req.file
        ? req.file.filename
        : null

    db.query(
        `INSERT INTO reports
        (tipo, descricao, latitude, longitude, imagem, usuario_id)
        VALUES (?, ?, ?, ?, ?, ?)`,

        [
            tipo,
            descricao,
            latitude,
            longitude,
            imagem,
            usuario_id
        ],

        err => {

            if(err){
                console.log(err)
                return res.json({ success:false })
            }

            res.json({ success:true })
        }
    )
})

router.get("/", (req, res) => {

    db.query(
        `SELECT reports.*, usuarios.nome
         FROM reports
         JOIN usuarios
         ON usuarios.id = reports.usuario_id
         ORDER BY reports.id DESC`,

        (err, result) => {
            res.json(result)
        }
    )
})

router.put("/status/:id", (req, res) => {

    const { status } = req.body

    db.query(
        "UPDATE reports SET status = ? WHERE id = ?",
        [status, req.params.id],
        err => {
            if(err){
                return res.json({ success:false })
            }

            res.json({ success:true })
        }
    )
})

module.exports = router
























