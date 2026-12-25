import { db } from "./db";

const main = async () => {
    try{
        const result = await db.execute<{now:Date}>(`SELECT NOW() AS now;`);
        console.log("Database connection successful");
        console.log(result.rows)
    } catch (error) {
        console.error("Error connecting to the database:", error);
        process.exitCode= 1
    }finally{
        await db.$client.end();
    }
}
main()