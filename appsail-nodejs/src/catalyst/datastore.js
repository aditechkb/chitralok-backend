/**
 * Infrastructure layer for Zoho Catalyst DataStore operations.
 */

import app from './catalystApp.js';

export class ZohoDataStore {
    constructor(app) {
        // 'app' is the initialized instance passed from the Factory/Orchestrator
        this.datastore = app.datastore();
    }


    // GET - Get Collections / Media Metadata
    async getRecords(tableName, queryOptions = {}) {
        // TODO: Implement logic to handle different query types:
        // 1. Fetch by ID
        // 2. Fetch by ParentPath (for hierarchical collections)
        // 3. Fetch Latest N (using ZCQL if needed)
        console.log(`Fetching records from ${tableName} with options:`, queryOptions);
        return []; 
    }

    /**
     * POST - Insert or Update (Upsert)
     * @param {string} tableName - Name of the table
     * @param {Object} data - Data to be saved
     * @returns {Promise<Object>} Formatted result for the Orchestrator
     */
    async upsertRecord(tableName, data) {
        const table = this.datastore.table(tableName);
        
        try {
            let result;

            // In Catalyst, ROWID existence determines if it's an update vs insert
            if (data.ROWID) {
                console.log(`Executing Update on ${tableName} for ROWID: ${data.ROWID}`);
                // updateRow returns the updated row object
                result = await table.updateRow(data);
            } else {
                console.log(`Executing Insert into ${tableName}`);
                // insertRow returns the new row object including the new ROWID
                result = await table.insertRow(data);
            }

            // SUCCESS RESPONSE
            // We return a standard object so the Orchestrator doesn't have to 
            // guess the structure of the Catalyst SDK response.
            return {
                success: true,
                data: result, // This contains the ROWID and timestamps
                message: data.ROWID ? "Record updated successfully" : "Record created successfully"
            };

        } catch (error) {
            // ERROR HANDLING
            // Catalyst errors usually contain a 'code' and 'message'
            console.error(`DataStore Error [${tableName}]:`, error);

            return {
                success: false,
                errorCode: error.code || 'DB_OP_FAILURE',
                message: error.message || 'Failed to communicate with the DataStore'
            };
        }
    }

    // DELETE - Delete Rows
    async deleteRecords(tableName, ids) {
        const table = this.datastore.table(tableName);
        
        // TODO: Implement Logic for single delete vs bulk delete
        // Catalyst table.deleteRow(id) or handle array of IDs
        console.log(`Deleting IDs from ${tableName}:`, ids);
        return { success: true };
    }
}