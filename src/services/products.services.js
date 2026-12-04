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
  const { name, description, price, stars, isFeature, image, author } =
    productData
  return productModel.saveProduct(
    name,
    description,
    price,
    stars,
    isFeature,
    image,
    author,
  )
}

export const deleteProduct = async (id) => {
  return productModel.deleteProduct(id)
}
