import { generateToken } from '../utils/token-generator.js'

const defaultUser = {
  id: 1,
  email: 'admin@prueba.com',
  password: '123456789',
}

export const login = async ({ email, password }) => {
  if (email === defaultUser.email && password === defaultUser.password) {
    const user = { id: defaultUser.id, email }
    const token = generateToken(user)
    return { token }
  }

  return null
}
