// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://192.168.1.20:3000/api/test",
//   headers: {
//     "Content-Type": "application/json"
//   }
// });




// export default api;

export const testConnection = async () => {
  try {
    const response = await fetch('http://192.168.1.20:3000/api/test'); // Remplacez par l'IP locale de votre PC
    const data = await response.json();
    console.log('Backend response:', data);
  } catch (error) {
    console.error('Erreur de connexion au backend:', error);
  }
};