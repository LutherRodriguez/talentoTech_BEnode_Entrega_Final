import { db } from './data.js';
import { collection, doc, writeBatch } from 'firebase/firestore';

// Pegá acá el array de productos que copiaste en el Paso 1.
const products = [
  {
    id: 1,
    title: "Remera Rex",
    price: 1000,
    category: "remeras",
    categoryType: 1,
  },
  {
    id: 2,
    title: "Pantalón Rex",
    price: 2000,
    category: "pantalones",
    categoryType: 2,
  },
  {
    id: 3,
    title: "Zapatillas Rex",
    price: 3000,
    category: "zapatillas",
    categoryType: 3,
  },
  {
    id: 4,
    title: "Remera Rex",
    price: 1000,
    category: "remeras",
    categoryType: 1,
  },
  {
    id: 5,
    title: "Pantalón Rex",
    price: 2000,
    category: "pantalones",
    categoryType: 2,
  },
  {
    id: 6,
    title: "Zapatillas Rex",
    price: 3000,
    category: "zapatillas",
    categoryType: 3,
  },
];
// Cada producto necesita: id, title, price, category y categoryType.
const initialProducts = [
  { id: 1, title: 'Remera Rex', price: 300, category: 'remeras', categoryType: 1 },
  { id: 2, title: 'Gorra Node', price: 150, category: 'accesorios', categoryType: 2 },
];

const seed = async () => {
  const productsCollection = collection(db, 'products');
  const batch = writeBatch(db);

  initialProducts.forEach(({ id, ...data }) => {
    batch.set(doc(productsCollection, String(id)), data);
  });

  await batch.commit();
  console.log(`Se cargaron ${initialProducts.length} productos`);
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});