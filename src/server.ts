import { createApp } from './app';
import { connectDB } from './config/db';

const PORT = process.env.PORT || 3000;

(async () => {
  await connectDB();
  const app = createApp();
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
})();
