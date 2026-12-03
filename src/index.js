import app from "./app.js";
import "dotenv/config.js";

const env = process.env.PORT;

app.listen(env, () => {
  console.log(`Servidor corriendo con normalidad en el puerto ${env}`);
});