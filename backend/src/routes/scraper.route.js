import express from "express";
import {scrapeCodeChefProfile} from "../controller/scrapper.controller.js";

const router = express.Router();

router.post("/scrape",scrapeCodeChefProfile);

export default router;