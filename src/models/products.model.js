import { db } from '../data/data.js'
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  deleteDoc,
} from 'firebase/firestore'

const productsCollection = collection(db, 'products')

export async function getProductsById(id) {
  const productDoc = await getDoc(doc(productsCollection, id))
  if (productDoc.exists()) {
    return productDoc.data()
  } else {
    return null
  }
}

export async function getAllProducts(id) {
  const productsDoc = await getDocs(productsCollection)
  const products = []
  productsDoc.forEach((doc) => {
    products.push({ id: doc.id, ...doc.data() })
  })
  return products
}

export async function savaeProduct(product) {
  await addDoc(productsCollection, product)
}

export async function deleteProduct(id) {
  await deleteDoc(doc(productsCollection, id))
}
