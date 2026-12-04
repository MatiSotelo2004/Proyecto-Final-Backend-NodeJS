import { generateToken } from '../utils/token-generator.js'

const getDefaultUser = () => ({
  id: 1,
  email: process.env.ADMIN_EMAIL || 'admin@prueba.com',
  password: process.env.ADMIN_PASSWORD || '123456789',
})

export const login = async ({ email, password }) => {
  const defaultUser = getDefaultUser()

  if (email === defaultUser.email && password === defaultUser.password) {
    const user = { id: defaultUser.id, email }
    const token = generateToken(user)
    return { token }
  }

  return null
}
