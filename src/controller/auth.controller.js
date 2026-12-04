import * as authService from '../services/auth.services.js'

export async function login(req, res) {
  try {
    const { email, password } = req.body || {}

    if (!email || !password) {
      return res.sendStatus(400)
    }

    const result = await authService.login({ email, password })

    if (!result) {
      return res.sendStatus(401)
    }

    return res.json(result)
  } catch (error) {
    return res.status(500).json({ message: 'Error en autenticación', error: error.message })
  }
}
