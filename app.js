import express from 'express';
import cors from 'cors';
import familiesRouter from './routers/families.js';
import shotsRouter from './routers/shots.js';
import errorsHandler from './middlewares/errorsHandler.js';
import notFound from './middlewares/notFound.js';
import readFrontendUrl from './utils/readFrontendUrl.js';
import readTrustProxy from './utils/readTrustProxy.js';
import staticHeaders, { PUBLIC_DIR } from './utils/staticHeaders.js';

const app = express();
const port = process.env.PORT || 3000;

// Behind a hosting proxy req.ip must be the client's, or the write limiter sees one IP for everyone.
app.set('trust proxy', readTrustProxy(process.env));

// CORS first: the React frontend is a different origin. Checked at startup (fail fast).
app.use(cors({ origin: readFrontendUrl(process.env) }));
app.use(express.json());
// Static files from this folder whatever the cwd (nosniff everywhere, a week of cache on the frames).
app.use(express.static(PUBLIC_DIR, { setHeaders: staticHeaders }));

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
