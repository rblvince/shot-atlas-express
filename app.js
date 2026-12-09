import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import familiesRouter from './routers/families.js';
import shotsRouter from './routers/shots.js';
import errorsHandler from './middlewares/errorsHandler.js';
import notFound from './middlewares/notFound.js';

const app = express();
const port = process.env.PORT || 3000;

// CORS first: the React frontend (FRONTEND_URL, no trailing slash) is a different origin.
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());
// Static files from this folder whatever the cwd; nosniff so browsers trust only the served type.
app.use(express.static(fileURLToPath(new URL('./public', import.meta.url)), {
  setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff'),
}));

app.get('/', (req, res) => {
  res.json({ name: 'Atlante delle inquadrature', routes: ['/families', '/shots', '/shots/:id'] });
});

app.use('/families', familiesRouter);
app.use('/shots', shotsRouter);

app.use(errorsHandler);
app.use(notFound);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
