import type { VercelRequest, VercelResponse } from "@vercel/node";
import axios from "axios";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { year, month } = req.query;

  if (!year || !month) {
    return res.status(400).json({ error: "Missing year or month" });
  }

  const API_KEY = process.env.VITE_API_KEY;

  try {
    const { data } = await axios.get(
      `https://api.nytimes.com/svc/archive/v1/${year}/${month}.json?api-key=${API_KEY}`
    );
    res.status(200).json(data);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch NYT data" });
  }
}
