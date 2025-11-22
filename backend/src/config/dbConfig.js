import mongoose from "mongoose";

const connecDb = async () => {
    try {
        const connect = await mongoose.connect(`${process.env.CONNECTION_STRING}`);
        console.log(
            "Database connected: ",
            connect.connection.host,
            connect.connection.name
        );
    } catch (error) {
        console.error("Database connection error: ", error);
        process.exit(1);
    }
};

export default connecDb;