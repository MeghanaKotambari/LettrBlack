import { Request, Response } from "express";
import axios from "axios";
import { news } from "../models/news.model";

// Replace with your actual OpenRouter API key
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "YOUR_KEY_HERE";

export const getDailyNews = async (req: Request, res: Response) => {
  try {
    // Call OpenRouter API for news
    const prompt = "Fetch top 5 latest educational and tech news articles in JSON format with title, description, source, and link.";
    
    const response = await axios.post(
      "https://api.openrouter.ai/v1/chat/completions",
      {
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Parse response
    const aiMessage = response.data.choices?.[0]?.message?.content;
    if (!aiMessage) return res.status(500).json({ error: "No response from AI" });

    // Try parsing JSON
    let articles: any[] = [];
    try {
      articles = JSON.parse(aiMessage);
    } catch (err) {
      console.warn("AI returned non-JSON format, fallback parsing:", err);
      // You can implement regex/string extraction if needed
      return res.status(500).json({ error: "AI response not valid JSON" });
    }

    // Save articles to DB (optional)
    const savedArticles = await news.insertMany(
      articles.map((a) => ({
        title: a.title,
        description: a.description,
        source: a.source,
        link: a.link,
      }))
    );

    res.status(200).json({ news: savedArticles });
  } catch (err: any) {
    console.error("Error fetching news:", err.message);
    res.status(500).json({ error: err.message });
  }
};
