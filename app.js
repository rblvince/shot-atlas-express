import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import familiesRouter from './routers/families.js';
import shotsRouter from './routers/shots.js';
import errorsHandler from './middlewares/errorsHandler.js';
import notFound from './middlewares/notFound.js';
import readFrontendUrl from './utils/readFrontendUrl.js';

const app = express();
const port = process.env.PORT || 3000;

// CORS first: the React frontend is a different origin. Checked at startup (fail fast).
app.use(cors({ origin: readFrontendUrl(process.env) }));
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
