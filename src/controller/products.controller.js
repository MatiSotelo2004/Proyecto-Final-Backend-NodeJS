import * as productService from '../services/products.services.js'

export const getAllProducts = async (req, res) => {
  const products = await productService.getAllProducts()
  res.status(200).json(products)
}

export const getProductById = async (req, res) => {
  const id = req.params.id
  const product = await productService.getProductById(parseInt(id))

  if (product) {
    res.status(200).json(product)
  } else {
    res.status(404).json({ message: 'Producto no encontrado' })
  }
}
export const getFeatureProducts = async (req, res) => {
  const feature = await productService.getFeatureProducts()
  res.status(200).json(feature)
}

export const createProduct = async (req, res) => {
  const { name, description, price, stars, isFeature, image, author } = req.body
  const newProduct = await productService.createProduct({
    name,
    description,
    price,
    stars,
    isFeature,
    image,
    author,
  })
  res.status(201).json(newProduct)
}

export const deleteProduct = async (req, res) => {
  const { id } = req.body
  productService.deleteProduct(id)
  res.status(200).json('Se ha eliminado el producto correctamente')
}
