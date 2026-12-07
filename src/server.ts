import app from "./app.ts";

const PORT = Number(process.env.PORT ?? 5001);

app.listen(PORT, (error) => {
  if (error) {
    console.error(error);
    process.exitCode = 1;
    return;
  }

  console.log(`Server is running on port ${PORT}`);
});
