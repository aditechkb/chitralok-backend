import express from 'express';
import { CollectionOrchestrator } from '../orchestrators/collectionOrchestrator.js';

const router = express.Router();

// POST - Upsert Collections
// Logic: If ROWID is present -> Update; Else -> Insert
router.post('/upsert', async (req, res) => {
    try {
        // CHANGE: Pass 'req' to the Orchestrator so it can initialize the SDK correctly
        const orchestrator = new CollectionOrchestrator(req);

        const result = await orchestrator.upsertCollection(req.body);

        if (result.success) {
            const statusCode = req.body.ROWID ? 200 : 201;
            return res.status(statusCode).json({
                status: "success",
                message: result.message,
                data: result.data 
            });
        } else {
            return res.status(500).json({
                status: "error",
                code: result.errorCode || 'UPSERT_FAILED',
                message: result.message
            });
        }
    } catch (error) {
        console.error("API Route Error [collections/upsert]:", error);
        return res.status(500).json({
            status: "error",
            message: "An internal server error occurred."
        });
    }
});


// GET - Get Collections
// Params: root, parentPath, or id
router.get('/', async (req, res) => {
    // TODO: Instantiate CollectionOrchestrator
    // TODO: Call orchestrator.getCollections(req.query)
    res.status(200).json({ message: "Placeholder for Get Collections" });
});

// DELETE - Delete Collection
// Logic: Recursive delete for sub-collections and images
router.delete('/:id', async (req, res) => {
    // TODO: Instantiate CollectionOrchestrator
    // TODO: Call orchestrator.deleteCollection(req.params.id)
    res.status(200).json({ message: "Placeholder for Delete Collection" });
});

export default router;