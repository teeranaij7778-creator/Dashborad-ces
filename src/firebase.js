import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyA-aN2DUJn2dbaJVZ7Ay6Gyig_LsQv4OW4",
  authDomain: "dashboard-ces.firebaseapp.com",
  projectId: "dashboard-ces",
  storageBucket: "dashboard-ces.firebasestorage.app",
  messagingSenderId: "304410060659",
  appId: "1:304410060659:web:cc0db1b8449339e3cbc706"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const storage = getStorage(app)
