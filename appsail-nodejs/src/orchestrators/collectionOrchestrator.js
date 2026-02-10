import { StorageFactory } from '../factory/storageFactory.js';

/**
 * Orchestrator for Collection-related business logic.
 * Coordinates between the API layer and the Storage/DB layers.
 */
export class CollectionOrchestrator {
    constructor(req) {
        // Retrieve the abstracted database object from the factory
        this.db = StorageFactory.getDatabase(req);
    }

    /**
     * Handles the logic for creating or updating a collection.
     * @param {Object} collectionData - The raw data from the request body.
     * @returns {Promise<Object>} The result of the operation.
     */
    async upsertCollection(collectionData) {
        try {
            // 1. Logic: Prepare the path hierarchy
            // For SEO, we ensure the Full_Path is always correctly formatted
            const name = collectionData.name;
            const slug = collectionData.slug || this.#generateSlug(name);
            const parentPath = collectionData.parentPath || '/';

            // Construct the Full_Path: e.g., /shiva + /meditation = /shiva/meditation
            const fullPath = this.#formatPath(parentPath, name);

            // 2. Prepare the final row data for DataStore
            const rowData = {
                ...collectionData,
                slug: slug,
                fullPath: fullPath,
                parentPath: parentPath
            };

            // 3. Coordinate with DataStore via the abstracted wrapper
            console.log(`Orchestrator: Requesting upsert for collection: ${fullPath}`);
            const result = await this.db.upsertRecord('Collections', rowData);

            return result;

        } catch (error) {
            console.error("Orchestrator Error [upsertCollection]:", error);
            return {
                success: false,
                message: "Business logic coordination failed.",
                error: error.message
            };
        }
    }

    /**
     * Simple private helper to generate a URL-friendly slug.
     */
    #generateSlug(text) {
        return text
            .toString()
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')     // Replace spaces with -
            .replace(/[^\w-]+/g, '')    // Remove all non-word chars
            .replace(/--+/g, '-');    // Replace multiple - with single -
    }

    #formatPath(parentPath, name) {
    const slug = this.#generateSlug(name);
    // Ensure parentPath starts with / and name is appended correctly
    const cleanParent = parentPath.startsWith('/') ? parentPath : `/${parentPath}`;
    const cleanPath = `${cleanParent}/${slug}`.replace(/\/+/g, '/'); // Remove accidental double slashes
    return cleanPath;
}
}