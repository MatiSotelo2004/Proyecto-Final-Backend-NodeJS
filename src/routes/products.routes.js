import express from 'express'
import { authentication } from '../middleware/authentication.js'
import {
  getProductById,
  getAllProducts,
  getFeatureProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controller/products.controller.js'

const router = express.Router()

// GET ALL PRODUCTS
router.get('/products', getAllProducts)

// GET FEATURED PRODUCTS
router.get('/feature', getFeatureProducts)

// GET PRODUCT BY ID
router.get('/products/:id', getProductById)

// CREATE A PRODUCT
router.post('/products/create', authentication, createProduct)

// UPDATE A PRODUCT
router.put('/products/:id', authentication, updateProduct)

// DELETE A PRODUCT
router.delete('/products/:id', authentication, deleteProduct)

export default router
