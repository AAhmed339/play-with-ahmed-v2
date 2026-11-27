import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import {getAuth,signInAnonymously} from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';
import {getDatabase,ref,onValue,set,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js';
import {getAnalytics,isSupported} from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js';
const app=initializeApp({apiKey:"AIzaSyCBRom4GQuYcoKm2rOgJxC4w08wYXzlpnY",authDomain:"play-with-ahmed.firebaseapp.com",projectId:"play-with-ahmed",databaseURL:"https://play-with-ahmed-default-rtdb.europe-west1.firebasedatabase.app",storageBucket:"play-with-ahmed.firebasestorage.app",messagingSenderId:"917956078477",appId:"1:917956078477:web:328a4bc1ea9c5847c2ebc4",measurementId:"G-W9NNCJSQWY"});
export const auth=getAuth(app),db=getDatabase(app);
export async function guest(){await auth.authStateReady();return auth.currentUser|| (await signInAnonymously(auth)).user;}
export {ref,onValue,set,runTransaction,serverTimestamp};
isSupported().then(ok=>{if(ok)getAnalytics(app)}).catch(()=>{});
