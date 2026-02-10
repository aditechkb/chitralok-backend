import express from 'express';
const router = express.Router();

// GET - Get Image Metadata
// Params: latest N, collectionPath, or id
router.get('/', async (req, res) => {
    // TODO: Instantiate MediaOrchestrator
    // TODO: Call orchestrator.getMediaMetadata(req.query)
    res.status(200).json({ message: "Placeholder for Get Media Metadata" });
});

// POST - Upsert Image Metadata
// Logic: Handle single id, array of ids (bulk), or new insert
router.post('/upsert', async (req, res) => {
    // TODO: Instantiate MediaOrchestrator
    // TODO: Call orchestrator.upsertMediaMetadata(req.body)
    res.status(200).json({ message: "Placeholder for Upsert Media Metadata" });
});

// POST - Replace/Update Object Storage File
// Logic: Overwrite existing file in Stratus
router.post('/storage/replace', async (req, res) => {
    // TODO: Instantiate MediaOrchestrator
    // TODO: Call orchestrator.replaceStorageFile(req.body)
    res.status(200).json({ message: "Placeholder for Storage Replace" });
});

// DELETE - Delete Image
// Logic: Delete from DataStore and Stratus (supports bulk IDs)
router.delete('/', async (req, res) => {
    // TODO: Instantiate MediaOrchestrator
    // TODO: Call orchestrator.deleteMedia(req.body.ids)
    res.status(200).json({ message: "Placeholder for Delete Media" });
});

export default router;