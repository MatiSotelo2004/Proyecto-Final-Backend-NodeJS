import { db } from '../data/data.js'
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  deleteDoc,
  updateDoc,
} from 'firebase/firestore'

const productsCollection = collection(db, 'products')

export async function getProductById(id) {
  const productDoc = await getDoc(doc(productsCollection, id))
  if (productDoc.exists()) {
    return { id: productDoc.id, ...productDoc.data() }
  }
  return null
}

export async function getAllProducts() {
  const productsDoc = await getDocs(productsCollection)
  const products = []
  productsDoc.forEach((docSnap) => {
    products.push({ id: docSnap.id, ...docSnap.data() })
  })
  return products
}

export async function saveProduct(product) {
  const docRef = await addDoc(productsCollection, product)
  return { id: docRef.id, ...product }
}

export async function updateProduct(id, productData) {
  const productRef = doc(productsCollection, id)
  const productDoc = await getDoc(productRef)

  if (!productDoc.exists()) {
    return null
  }

  await updateDoc(productRef, productData)
  const updatedDoc = await getDoc(productRef)
  return { id: updatedDoc.id, ...updatedDoc.data() }
}

export async function deleteProduct(id) {
  const productRef = doc(productsCollection, id)
  const productDoc = await getDoc(productRef)

  if (!productDoc.exists()) {
    return null
  }

  await deleteDoc(productRef)
  return id
}
