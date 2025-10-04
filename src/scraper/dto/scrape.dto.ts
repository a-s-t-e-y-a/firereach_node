import { IsArray, IsOptional, IsString, IsUrl, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ScrapeWebsiteDto {
  @ApiProperty({ example: 'https://example.com' })
  @IsUrl()
  url: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  useBrowser?: boolean;

  @ApiProperty({ example: ['h1', '.content'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  selectors?: string[];
}

export class ScrapeMultipleDto {
  @ApiProperty({ example: ['https://example.com', 'https://example2.com'] })
  @IsArray()
  @IsUrl({}, { each: true })
  urls: string[];

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  useBrowser?: boolean;

  @ApiProperty({ example: ['h1', '.content'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  selectors?: string[];
}