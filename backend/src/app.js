// import express from "express";
// import cors from "cors";

// import scrapeRoutes from "./routes/scraper.route.js"

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({extended:true}));


// app.get("/", (req, res) => {
//   res.send("Server is running 🚀");
// });

// app.use("/api",scrapeRoutes);

// app.listen(8000, () => console.log("Server running on port 8000"));

// export default app;


import express from "express";
import cors from "cors";
import scrapeRoutes from "./routes/scraper.route.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Server is running on Vercel 🚀");
});

app.use("/api", scrapeRoutes);

// ⚠️ Remove app.listen()
// Instead, export the app for Vercel to use
export default app;
