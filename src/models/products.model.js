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

export async function getProductById(id) {
  const productDoc = await getDoc(doc(productsCollection, id))
  if (productDoc.exists()) {
    return { id: productDoc.id, ...productDoc.data() }
  } else {
    return null
  }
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

export async function deleteProduct(id) {
  await deleteDoc(doc(productsCollection, id))
  return id
}
