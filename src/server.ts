import "dotenv/config";
import app from "./app.ts";
import { pool } from "./database/pool.ts";

const PORT = Number(process.env.PORT ?? 5001);

async function startServer() {
  try {
    await pool.query("SELECT 1");

    console.log("Database connected successfully");

    app.listen(PORT, (error) => {
      if (error) {
        console.error(error);
        void pool.end().finally(() => {
          process.exitCode = 1;
        });
        return;
      }

      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Application startup failed", error);

    await pool.end();

    process.exitCode = 1;
  }
}

void startServer();