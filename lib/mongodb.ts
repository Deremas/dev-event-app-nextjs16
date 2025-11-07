import { MongoClient, Db, MongoClientOptions } from "mongodb";

/**
 * Small helper type to attach a cached connection onto globalThis.
 * This avoids creating multiple connections during development when
 * Next.js hot-reloads modules.
 */
type MongoCache = {
    promise?: Promise<{ client: MongoClient; db: Db }>;
    conn?: { client: MongoClient; db: Db };
};

/**
 * Augment globalThis with a typed _mongo property so TypeScript knows
 * about our cache on the global scope.
 */
declare global {
    // eslint-disable-next-line no-var
    var _mongo: MongoCache | undefined;
}

/**
 * Read connection info from environment. Fail fast with clear messages
 * so deployment errors are obvious.
 */
const uri = process.env.MONGODB_URI;
const dbName =
    process.env.MONGODB_DB ?? (uri ? new URL(uri).pathname.replace(/^\//, "") : undefined);

if (!uri) {
    throw new Error("MONGODB_URI environment variable is required.");
}
if (!dbName) {
    throw new Error("MONGODB_DB environment variable is required, or include the DB name in MONGODB_URI.");
}

/**
 * Optional MongoClient options. Keep minimal and explicit for production use.
 * Adjust poolSize / maxPoolSize according to your workload and hosting environment.
 */
const clientOptions: MongoClientOptions = {
    // Example: set a sensible connection pool size for serverless or low-memory envs
    // maxPoolSize: 10,
};

/**
 * Connect to MongoDB and return a cached { client, db } pair.
 *
 * Caching strategy:
 * - In production, modules are loaded once, so a module-level variable is sufficient.
 * - In development (with HMR), module state can be reset. Attaching a cache to globalThis
 *   prevents creating multiple concurrent connections.
 */
export default async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
    // Use the typed global cache
    if (globalThis._mongo?.conn) {
        return globalThis._mongo.conn;
    }

    if (!globalThis._mongo) {
        globalThis._mongo = {};
    }

    if (!globalThis._mongo.promise) {
        const client = new MongoClient(uri as string, clientOptions);
        globalThis._mongo.promise = client
            .connect()
            .then((connectedClient) => {
                const db = connectedClient.db(dbName as string);
                return { client: connectedClient, db };
            })
            .catch((err) => {
                // Clear the promise so future attempts can retry
                globalThis._mongo!.promise = undefined;
                throw err;
            });
    }

    globalThis._mongo.conn = await globalThis._mongo.promise;
    return globalThis._mongo.conn;
}