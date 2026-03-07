import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import {
  MatSlideToggleChange,
  MatSlideToggleModule,
} from '@angular/material/slide-toggle';
import { ConstantImage } from '../../shared/enum/imge-constant';
import { SnakbardService } from '../../shared/service/snakbard.service';

type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Deploy';

interface Skill {
  id: number;
  name: string;
  category: SkillCategory;
}

interface Tool {
  id: number;
  name: string;
}

interface WorkExperience {
  id: number;
  companyName: string;
  experience: string;
  info: string;
}

interface PortfolioProject {
  id: number;
  title: string;
  summary: string;
  impact: string;
  stack: string[];
  liveUrl: string;
  codeUrl: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [MatSlideToggleModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent implements OnInit {
  isLightTheme = false;
  readonly ConstantImage = ConstantImage;
  currentUser: any = {};

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object,
    private readonly snakbardService: SnakbardService,
  ) {}

  readonly skills: Skill[] = [
    { id: 1, name: 'Angular 19', category: 'Frontend' },
    { id: 2, name: 'TypeScript', category: 'Frontend' },
    { id: 3, name: 'JavaScript', category: 'Frontend' },
    { id: 4, name: 'REST APIs', category: 'Backend' },
    { id: 5, name: 'Bootstrap', category: 'Frontend' },
    { id: 6, name: 'HTML5', category: 'Frontend' },
    { id: 7, name: 'Ejs', category: 'Frontend' },
    { id: 8, name: 'SCSS', category: 'Frontend' },
    { id: 9, name: 'React', category: 'Frontend' },
    { id: 10, name: 'Node.js', category: 'Backend' },
    { id: 11, name: 'AWS deploy', category: 'Deploy' },
  ];

  readonly tools: Tool[] = [
    { id: 1, name: 'VS Code' },
    { id: 2, name: 'GitHub' },
    { id: 3, name: 'Fork' },
    { id: 4, name: 'Sublime Merge' },
    { id: 5, name: 'Docker' },
    { id: 6, name: 'CodeGPT' },
    { id: 7, name: 'Claude' },
    { id: 7, name: 'AWS' },
  ];

  readonly workExperience: WorkExperience[] = [
    {
      id: 1,
      companyName: 'Rapl Technologies',
      experience: 'Jan 2023 - Present',
      info: 'Working as a Frontend Developer building enterprise Angular (17-19) applications. Implemented API integrations, business logic, and responsive UI using TypeScript, SCSS, and Bootstrap. Integrated Angular apps with Node.js SSR (EJS) systems and deployed builds to AWS QA environments while collaborating closely with backend teams.',
    },
    {
      id: 2,
      companyName: 'Fetchto',
      experience: 'Oct 2022 - Jan 2023',
      info: 'Worked as a UI Designer designing intuitive user interfaces and navigation flows using Figma. Focused on improving user experience, simplifying complex workflows, and creating design systems and style guides for consistent product design.',
    },
  ];

  readonly keyStrengths: string[] = [
    '3+ years Frontend Developer experience',
    'Strong in Angular (17-19), TypeScript, HTML, CSS, SCSS',
    'Experience with Node.js, ejs SSR + Angular integration',
    'UI/UX Designer using Figma(With AI) / Adobe XD',
    'QA deployment with help of AWS deployments',
  ];

  readonly portfolioProjects: PortfolioProject[] = [
    {
      id: 1,
      title: 'Enterprise Dashboard Platform',
      summary:
        'Developed modular Angular interfaces with reusable components, route guards, and API-driven widgets.',
      impact:
        'Improved release speed by standardizing UI patterns and reducing duplicate implementation effort.',
      stack: ['Angular 19', 'TypeScript', 'SCSS', 'REST APIs'],
      liveUrl: '#',
      codeUrl: '#',
    },
    {
      id: 2,
      title: 'SSR Integrated Web Module',
      summary:
        'Integrated Angular pages into Node.js SSR (EJS) environment with optimized rendering and data flow.',
      impact:
        'Improved initial load behavior and enabled migration to a modern frontend architecture.',
      stack: ['Angular', 'Node.js', 'EJS', 'Bootstrap'],
      liveUrl: '#',
      codeUrl: '#',
    },
    {
      id: 3,
      title: 'Portfolio Landing Experience',
      summary:
        'Designed and developed a responsive portfolio with section-based architecture and reusable data models.',
      impact:
        'Created a clear professional showcase with maintainable content updates via TypeScript arrays.',
      stack: ['Angular', 'SCSS', 'Bootstrap 5.3'],
      liveUrl: '#',
      codeUrl: '#',
    },
  ];

  ngOnInit(): void {
    this.currentUser = {
      name: 'Lakshmikanth Rajamani',
      initalName: 'Lakshmikanth R',
      mail: 'lakshmikanthlk1211@gmail.com',
      mobile: '+91 9095173256',
    };

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const savedTheme = localStorage.getItem('theme');
    this.isLightTheme = savedTheme === 'light';
    this.applyTheme(this.isLightTheme);
  }

  onThemeChange(event: MatSlideToggleChange): void {
    this.isLightTheme = event.checked;
    this.applyTheme(this.isLightTheme);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('theme', this.isLightTheme ? 'light' : 'dark');
    }
  }

  applyTheme(isLight: boolean): void {
    const rootElement = this.document.documentElement;
    rootElement.classList.toggle('light-theme', isLight);
    rootElement.classList.toggle('dark-theme', !isLight);
  }

  copyToClipboard(text: string | undefined) {
    if (!text) return;

    navigator.clipboard
      .writeText(text)
      .then(() => {
        this.snakbardService.showCopiedMessage(text);
      })
      .catch((err) => {
        console.error('Failed to copy: ', err);
      });
  }
}
