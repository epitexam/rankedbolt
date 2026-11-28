import { app } from "@rankedbolt/api-contract";

const port = Number(process.env.PORT ?? 3000);

app.listen(port);
console.log(`🦊 rankedbolt API is running at http://localhost:${port}`);
