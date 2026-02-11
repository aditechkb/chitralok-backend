import express from 'express';
import multer from 'multer';
import { StorageFactory } from '../factory/storageFactory.js';

const router = express.Router();

// Configure Multer to hold the file in memory for the transfer
const upload = multer({ storage: multer.memoryStorage() });

/**
 * TEST ENDPOINT: Direct upload to objectSotrage
 * URL: /api/media/test-upload
 */
router.post('/test-starus-single-upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded in the 'image' field." });
        }

        const objectSotrage = StorageFactory.getObjectStorage(req);

        console.log(`Testing direct upload for: ${req.file.originalname}`);
        const result = await objectSotrage.uploadFile(req.file);

        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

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