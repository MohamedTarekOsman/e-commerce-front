import axios from "axios";

//axios instance
//timeout so a cold or dead backend cannot leave the UI waiting forever
const baseUrl= axios.create({baseURL:"https://e-commerce-back-e7fz.onrender.com", timeout: 60000})
//const baseUrl= axios.create({baseURL:"https://mohamed-tarek-e-commerce.cyclic.app"})
//const baseUrl= axios.create({baseURL:"http://localhost:8000"})

export default baseUrl
