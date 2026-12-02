import app from "./app.js";
import "dotenv/config.js";

const env = process.env.PORT

app.listen(env, ()=>{
  console.log(`Servidor corriendo con normalidad en el puerto ${env}`);
})

// Inicializar configuración base del proyecto: npm init -y
// Instalar framework principal: npm install express
// Configurar script "dev" con "node --watch src/index.js" para recarga automática en desarrollo
// Archivo raíz de ejecución: src/index.js
// Instalar paquetes adicionales: npm install cors dotenv