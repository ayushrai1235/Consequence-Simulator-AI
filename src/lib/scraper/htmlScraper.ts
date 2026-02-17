import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapePolicyPage(url: string): Promise<string> {
    try {
        const response = await axios.get(url);
        const $ = cheerio.load(response.data);

        // Remove scripts, styles, and navigation to get clean text
        $("script").remove();
        $("style").remove();
        $("nav").remove();
        $("header").remove();
        $("footer").remove();

        const text = $("body").text().replace(/\s+/g, " ").trim();
        return text;
    } catch (error) {
        console.error(`Failed to scrape ${url}`, error);
        throw new Error("Scraping failed");
    }
}
