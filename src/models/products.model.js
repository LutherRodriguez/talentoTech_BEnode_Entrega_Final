import { db } from '../data/data.js';
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';

const productsCollection = collection(db, 'products');

// Devuelve todos los productos (con su id)
export const getAllProducts = async () => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// Devuelve un producto por id, o null si no existe
export const getProductById = async (id) => {
  const productDoc = await getDoc(doc(productsCollection, id));

  if (!productDoc.exists()) {
    return null;
  }
  return { id: productDoc.id, ...productDoc.data() };
};

// Guarda un producto y devuelve el creado (con el id que asigna Firestore)
export const saveProduct = async (productData) => {
  const ref = await addDoc(productsCollection, productData);
  return { id: ref.id, ...productData };
};

// Elimina un producto; devuelve true si existía
export const deleteProduct = async (id) => {
  const ref = doc(productsCollection, id);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return false;
  }
  await deleteDoc(ref);
  return true;
};