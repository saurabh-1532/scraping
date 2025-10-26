import axios from "axios";
import * as cheerio from "cheerio";
import Profile from "../models/profile.model.js";
import connectDB from "../config/mongo.config.js";
connectDB();

export const scrapeCodeChefProfile = async (req, res) => {
  const { username } = req.body;

  try {
    const { data } = await axios.get(`https://www.codechef.com/users/${username}`);
    const $ = cheerio.load(data);

    

    const ratingText = $(".rating").text().trim(); 
    const ratingMatch = ratingText.match(/(\d+★)(\d+)/);

    let starLevel = "";
     let ratingPoints = "";

if (ratingMatch) {
  starLevel = ratingMatch[1];     
  ratingPoints = ratingMatch[2];  
}
    const usernameText = $(".m-username--link").text().trim();     
    const country = $(".user-country-name").text().trim();         

    
    const studentOrPro = $("ul.side-nav li").eq(2).find("span").text().trim();

    
    const institution = $("ul.side-nav li").eq(3).find("span").text().trim();

   
    const proPlan = $("ul.side-nav li").eq(4).find("span").clone().children().remove().end().text().trim();

    const contestsParticipated = $(".contest-participated-count b").text().trim();

    const globalRank = $(".global-rank").first().text().trim();

    const badges = [];
    $(".widget.badges .badge").each((_, el) => {
      const title = $(el).find(".badge__title").text().trim();
      badges.push(title);
    });
     
    const numberOfBadges = badges.length;

    if(!usernameText) {
      return res.status(404).json({ error: "User not found" });
    }
    
    const profileDoc = await Profile.findOneAndUpdate(
      { username: usernameText },
      {
        username: usernameText,
        starLevel,
        ratingPoints,
        country,
        studentOrPro,
        institution,
        proPlan,
        contestsParticipated,
        globalRank,
        badges,
        numberOfBadges,
        scrapedAt: new Date()
      },
      { new: true, upsert: true }
    );

    res.json({ message: "Profile scraped and saved", profile: profileDoc });

    
  } catch (err) {
    console.error("Error details:", err);
    if (err.code === 11000) {
      return res.status(400).json({ error: "This username has already been scraped" });
    }

    
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: "Invalid data provided" });
    }

    res.status(500).json({ error: err.message || "Failed to scrape profile" });
  }
};