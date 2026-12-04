import { generateToke } from '../utils/token-generator.js'

const defaultUser = {
  id: 1,
  email: 'admin@prueba.com',
  password: '123456789',
}

export async function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    res.sendStatus(400)
  }

  const user = { id: 1, email }

  if (email === defaultUser.email && password === defaultUser.password) {
    const token = generateToke(user)
    res.json({ token })
  } else {
    res.sendStatus(401)
  }
}
