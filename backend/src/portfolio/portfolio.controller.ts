import { Controller, Get, Res, StreamableFile } from '@nestjs/common';
import {
  ApiOperation,
  ApiProduces,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Response } from 'express';
import * as fs from 'fs';
import { PortfolioService } from './portfolio.service';

@ApiTags('Portfolio')
@Controller()
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @Get('experience')
  @ApiOperation({ summary: 'Get work experience timeline' })
  @ApiResponse({ status: 200, description: 'List of work experiences' })
  getExperience() {
    return this.portfolioService.getExperience();
  }

  @Get('projects')
  @ApiOperation({ summary: 'Get featured projects' })
  @ApiResponse({ status: 200, description: 'List of projects' })
  getProjects() {
    return this.portfolioService.getProjects();
  }

  @Get('skills')
  @ApiOperation({ summary: 'Get categorized technical skills' })
  @ApiResponse({ status: 200, description: 'List of skill categories' })
  getSkills() {
    return this.portfolioService.getSkills();
  }

  @Get('resume')
  @ApiOperation({ summary: 'Download Bhanu Bansal resume PDF' })
  @ApiProduces('application/pdf')
  @ApiResponse({ status: 200, description: 'Resume PDF file' })
  downloadResume(@Res({ passthrough: true }) res: Response): StreamableFile {
    const filePath = this.portfolioService.getResumePath();
    const file = fs.createReadStream(filePath);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Bhanu_Bansal_Resume.pdf"',
    });
    return new StreamableFile(file);
  }
}
