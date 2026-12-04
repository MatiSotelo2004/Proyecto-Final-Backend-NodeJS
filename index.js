import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import bodyParser from 'body-parser'
import productsRouter from './src/routes/products.routes.js'
import authRouter from './src/routes/auth.routes.js'

const PORT = process.env.PORT || 3000
const app = express()
app.use(cors())
app.use(bodyParser.json())

//ENDPOINTS
app.use('/api', productsRouter)
app.use('/auth', authRouter)

//NOT FOUND
app.use((req, res, next) => {
  res.status(404).json({ message: 'Ruta no encontrada.' })
})

//ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Error interno del servidor', error: err.message })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
