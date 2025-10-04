import { Injectable } from '@nestjs/common';
import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';
import axios from 'axios';

@Injectable()
export class ScraperService {
  async scrapeWebsite(url: string, options?: { useBrowser?: boolean; selectors?: string[] }): Promise<any> {
    try {
      if (options?.useBrowser) {
        return await this.scrapeWithBrowser(url, options.selectors);
      } else {
        return await this.scrapeWithCheerio(url, options?.selectors);
      }
    } catch (error) {
      console.error('Error scraping website:', error);
      throw error;
    }
  }

  private async scrapeWithCheerio(url: string, selectors?: string[]): Promise<any> {
    const response = await axios.get(url);
    const $ = cheerio.load(response.data);

    const data: any = {
      title: $('title').text(),
      url,
      scrapedAt: new Date().toISOString(),
    };

    if (selectors && selectors.length > 0) {
      data.selectedData = {};
      selectors.forEach(selector => {
        data.selectedData[selector] = $(selector).text() || $(selector).attr('href') || $(selector).attr('src');
      });
    }

    return data;
  }

  private async scrapeWithBrowser(url: string, selectors?: string[]): Promise<any> {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    await page.goto(url, { waitUntil: 'networkidle2' });

    const data: any = {
      title: await page.title(),
      url,
      scrapedAt: new Date().toISOString(),
    };

    if (selectors && selectors.length > 0) {
      data.selectedData = {};
      for (const selector of selectors) {
        try {
          const element = await page.$(selector);
          if (element) {
            const text = await page.evaluate(el => el.textContent, element);
            const href = await page.evaluate(el => el.getAttribute('href'), element);
            const src = await page.evaluate(el => el.getAttribute('src'), element);
            data.selectedData[selector] = text || href || src;
          }
        } catch (error) {
          console.error(`Error scraping selector ${selector}:`, error);
        }
      }
    }

    await browser.close();
    return data;
  }

  async scrapeMultiple(urls: string[], options?: { useBrowser?: boolean; selectors?: string[] }): Promise<any[]> {
    const results: any[] = [];
    for (const url of urls) {
      try {
        const result = await this.scrapeWebsite(url, options);
        results.push(result);
      } catch (error) {
        console.error(`Error scraping ${url}:`, error);
        results.push({ url, error: error.message });
      }
    }
    return results;
  }
}
