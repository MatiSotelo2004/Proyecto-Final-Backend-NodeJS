import express from 'express'
import { authentication } from '../middleware/authentication.js'
import {
  getProductById,
  getAllProducts,
  getFeatureProducts,
  createProduct,
  deleteProduct,
} from '../controller/products.controller.js'

const router = express.Router()

//GET ALL PRODUCTS
router.get('/products', getAllProducts)

//GET FEATURE PRODUCTS
router.get('/feature', getFeatureProducts)

//GET PRODUCT BY ID
router.get('/products/:id', getProductById)

//CREATE A PRODUCT
router.post('/products/create', authentication, createProduct)

//DELETE A PRODUCT

router.delete('/products/:id', authentication, deleteProduct)

export default router
