import mongoose from "mongoose";


type connectionObject = {
    isConnected?: number,
}

const connection: connectionObject = {}

export default async function dbConnect(): Promise<void> {
    if (connection.isConnected) {
        console.log("Already connected to the database");
        return
    }
    try {
        const db = await mongoose.connect(process.env.MONGODB_URI as string || "", {})
        connection.isConnected = db.connections[0].readyState
        console.log("Connected to the database");
    } catch (error) {
        console.log("Failed to connect to the database", error);
        // process.exit(1) - Removed to prevent server crash
    }
}

