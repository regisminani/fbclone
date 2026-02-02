import firebase from "firebase/compat/app";
import "firebase/compat/storage";
import "firebase/compat/firestore";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBUsoo-3xz-auYdwSnib9ZNAyfZtjUiir4",
  authDomain: "fbcln-caff7.firebaseapp.com",
  projectId: "fbcln-caff7",
  storageBucket: "fbcln-caff7.appspot.com",
  messagingSenderId: "166234041616",
  appId: "1:166234041616:web:95c760ce06ffc99f738995",
};

// Initialize Firebase
const firebaseApp = !firebase.apps.length
  ? firebase.initializeApp(firebaseConfig)
  : firebase.app();

const db = firebaseApp.firestore();
const storage = firebase.storage();
export { db, storage };
