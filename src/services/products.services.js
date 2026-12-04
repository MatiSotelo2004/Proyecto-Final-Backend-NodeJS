import * as productModel from '../models/products.model.js'

export const getAllProducts = async () => {
  return productModel.getAllProducts()
}

export const getFeatureProducts = async () => {
  const products = await productModel.getAllProducts()
  return products.filter((p) => p.isFeature === true)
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

export const deleteProduct = async (id) => {
  return productModel.deleteProduct(id)
}
