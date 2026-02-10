import Express from "express";
// Import routers (we will create these files next)
import collectionRoutes from "./src/api/collections.js";
import mediaRoutes from "./src/api/media.js";

const expressApp = Express();
const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 9000;

// Global Middleware
expressApp.use(Express.json());

// 4) Proper Routing: API Path Definitions
expressApp.use('/api/collections', collectionRoutes);
expressApp.use('/api/media', mediaRoutes);

// Health Check
expressApp.get('/', (req, res) => {
  res.send('Chitralok API is live!');
});

expressApp.listen(port, () => {
  console.log(`Chitralok Backend listening on port ${port}`);
});