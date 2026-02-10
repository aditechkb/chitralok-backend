import { ZohoDataStore } from '../catalyst/datastore.js';
import { ZohoStratus } from '../catalyst/stratus.js';
import  getCatalystApp  from '../catalyst/catalystApp.js';

/**
 * Factory class to abstract the creation of storage and database objects.
 * This ensures that the rest of the app is decoupled from the underlying provider.
 */
export class StorageFactory {
    /**
     * Returns an initialized DataStore wrapper.
     * @returns {ZohoDataStore}
     */
    static getDatabase(req) {
        // If you ever switch to AWS or Azure, you only change the return statement here.
        const app = getCatalystApp(req);
        return new ZohoDataStore(app);
    }

    /**
     * Returns an initialized Stratus (Object Storage) wrapper.
     * @returns {ZohoStratus}
     */
    static getObjectStorage(req) {
        const app = getCatalystApp(req);
        return new ZohoStratus(app);
    }
}