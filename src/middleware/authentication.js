import jwt from 'jsonwebtoken'
import 'dotenv/config'

const secret_key = process.env.JWT_SECRET_KEY

export const authentication = (req, res, next) => {
  if (!req.headers['authorization']) {
    res.sendStatus(400)
  }

  const token = req.headers['authorization'].split(' ')[1] ?? null

  if (!token) return res.sendStatus(401)
  jwt.verify(token, secret_key, (err) => {
    if (err) return res.sendStatus(403)
    next()
  })
}
