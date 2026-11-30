import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PortfolioService {
  private readJsonFile<T>(filename: string): T {
    const candidates = [
      path.join(__dirname, '..', 'data', filename),
      path.join(process.cwd(), 'src', 'data', filename),
    ];

    for (const filePath of candidates) {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(raw) as T;
      }
    }

    throw new NotFoundException(`Data file ${filename} not found`);
  }

  getExperience() {
    return this.readJsonFile('experience.json');
  }

  getProjects() {
    return this.readJsonFile('projects.json');
  }

  getSkills() {
    return this.readJsonFile('skills.json');
  }

  getResumePath(): string {
    const candidates = [
      path.join(__dirname, '..', 'assets', 'resume.pdf'),
      path.join(process.cwd(), 'src', 'assets', 'resume.pdf'),
      path.join(process.cwd(), '..', 'frontend', 'public', 'resume.pdf'),
    ];

    for (const filePath of candidates) {
      if (fs.existsSync(filePath)) {
        return filePath;
      }
    }

    throw new NotFoundException('Resume PDF not found');
  }
}
