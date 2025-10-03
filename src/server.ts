import 'dotenv/config';
import app from './app.js';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isFinite(port)) {
  throw new Error(`PORT inválido: "${process.env.PORT}". Usá un número, p.ej. 3000`);
}

app.listen(port, () => {
  console.log(`API en http://localhost:${port}`);
});
