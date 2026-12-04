import * as productModel from '../models/products.model.js'

export const getAllProducts = async (filters = {}) => {
  const products = await productModel.getAllProducts()
  const { category, author, featured, search } = filters

  return products.filter((product) => {
    if (
      category &&
      String(product.category).toLowerCase() !== String(category).toLowerCase()
    ) {
      return false
    }

    if (
      author &&
      String(product.author).toLowerCase() !== String(author).toLowerCase()
    ) {
      return false
    }

    if (featured !== undefined) {
      const isFeatured = String(featured).toLowerCase() === 'true'
      if (Boolean(product.featured) !== isFeatured) {
        return false
      }
    }

    if (search) {
      const term = String(search).toLowerCase()
      const title = String(product.title || '').toLowerCase()
      const productAuthor = String(product.author || '').toLowerCase()
      if (!title.includes(term) && !productAuthor.includes(term)) {
        return false
      }
    }

    return true
  })
}

export const getFeatureProducts = async () => {
  const products = await productModel.getAllProducts()
  return products.filter((product) => product.featured === true)
}

export const getProductById = async (id) => {
  return productModel.getProductById(id)
}

export const createProduct = async (productData) => {
  const product = Object.fromEntries(
    Object.entries(productData).filter(([, value]) => value !== undefined),
  )
  return productModel.saveProduct(product)
}

export const updateProduct = async (id, productData) => {
  const product = Object.fromEntries(
    Object.entries(productData).filter(([, value]) => value !== undefined),
  )
  return productModel.updateProduct(id, product)
}

export const deleteProduct = async (id) => {
  return productModel.deleteProduct(id)
}
