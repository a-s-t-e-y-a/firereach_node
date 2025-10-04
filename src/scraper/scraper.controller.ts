import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ScraperService } from './scraper.service';
import { ScrapeWebsiteDto, ScrapeMultipleDto } from './dto/scrape.dto';

@Controller('scraper')
export class ScraperController {
  constructor(private readonly scraperService: ScraperService) {}

  @Post('scrape')
  async scrapeWebsite(@Body() scrapeDto: ScrapeWebsiteDto) {
    return this.scraperService.scrapeWebsite(scrapeDto.url, {
      useBrowser: scrapeDto.useBrowser,
      selectors: scrapeDto.selectors,
    });
  }

  @Post('scrape-multiple')
  async scrapeMultiple(@Body() scrapeDto: ScrapeMultipleDto) {
    return this.scraperService.scrapeMultiple(scrapeDto.urls, {
      useBrowser: scrapeDto.useBrowser,
      selectors: scrapeDto.selectors,
    });
  }

  @Get('test')
  async testScrape(@Query('url') url: string) {
    return this.scraperService.scrapeWebsite(url);
  }
}
