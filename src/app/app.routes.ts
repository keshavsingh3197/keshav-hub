import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    pathMatch: 'full',
    data: {
      title: 'Keshav Singh — Free Apps for Families, Students & Creators | keshavsingh.in',
      description:
        'Live Hindu Panchang for your city, a birth-tithi finder, festival quiz and free apps by Keshav Singh for families, students and YouTube creators, in English and Hindi.',
    },
  },
  {
    path: 'apps',
    loadComponent: () => import('./pages/apps/apps.page').then((m) => m.AppsPageComponent),
    data: {
      title: 'My Apps for Families, Students & Creators | keshavsingh.in',
      description:
        'Eight free apps by Keshav Singh: Hindu Panchang, Valmiki Ramayan Story Game, Ghar Ledger, FamSphere, Pratiyogita, AnimStudio AI, SocialPulse and his portfolio.',
    },
  },
  {
    path: 'apps/:slug',
    loadComponent: () => import('./pages/apps/app-detail.page').then((m) => m.AppDetailPageComponent),
  },
  {
    path: 'tools',
    loadComponent: () => import('./pages/tools/tools.page').then((m) => m.ToolsPageComponent),
    data: {
      title: 'Free Panchang & YouTube Calculators | keshavsingh.in',
      description:
        'Free calculators that run in your browser: YouTube earnings estimator, Shorts pacing planner, Vikram Samvat & Rahu Kaal calculator, and Tithi & Nakshatra explorer.',
    },
  },
  {
    path: 'tools/:slug',
    loadComponent: () => import('./pages/tools/tool-detail.page').then((m) => m.ToolDetailPageComponent),
  },
  {
    path: 'festivals',
    loadComponent: () => import('./pages/festivals/festivals.page').then((m) => m.FestivalsPageComponent),
    data: {
      title: 'Hindu Festivals Through the Year — Tithi, Meaning & Traditions | keshavsingh.in',
      description:
        'Every major Hindu festival month by month: which tithi it falls on, what it celebrates, how families observe it, plus all 24 Ekadashis.',
    },
  },
  {
    path: 'panchang-guide',
    loadComponent: () => import('./pages/panchang-guide/panchang-guide.page').then((m) => m.PanchangGuidePageComponent),
    data: {
      title: 'How to Read a Hindu Panchang — Tithi, Nakshatra, Rahu Kaal Explained | keshavsingh.in',
      description:
        'A plain-language guide to the five limbs of the Panchang, Shukla and Krishna Paksha, Rahu Kaal, Choghadiya and Vikram Samvat, with an interactive moon-phase explorer.',
    },
  },
  {
    path: 'creators',
    loadComponent: () => import('./pages/creators/creators.page').then((m) => m.CreatorsPageComponent),
    data: {
      title: 'Creator Studios, 3D Animated Series & YouTube Channels | keshavsingh.in',
      description:
        'Discover official YouTube creator channels (@keshavsinghworld, @OmkarShivBhakti, @KESHAV-ANIM-FF), original 3D animations, and searchable video episodes.',
    },
  },
  {
    path: 'plans',
    loadComponent: () => import('./pages/plans/plans-roadmap.page').then((m) => m.PlansPageComponent),
    data: {
      title: 'Community Access, Creator Workspaces & Support | keshavsingh.in',
      description:
        'Compare open community access, Creator Studio Central SSO membership, and Pratiyogita tournament sponsorship.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'roadmap',
    loadComponent: () => import('./pages/plans/plans-roadmap.page').then((m) => m.RoadmapPageComponent),
    data: {
      title: 'What’s New Across My Apps | keshavsingh.in',
      description:
        'Shipped engineering releases and active development tracks across keshavsingh.in, AnimStudio AI, Hindu Panchang, and Pratiyogita.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'interact',
    loadComponent: () => import('./pages/plans/plans-roadmap.page').then((m) => m.InteractPageComponent),
    data: {
      title: 'How to Interact & Collaborate | keshavsingh.in',
      description:
        'Ways to join live stream quizzes, moderated technical blog comments, SSO creator access, and community feedback.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/contact-about/about-contact.page').then((m) => m.AboutPageComponent),
    data: {
      title: 'About Keshav Singh — Why I Build Free Apps | keshavsingh.in',
      description:
        'Who Keshav Singh is, why he builds free apps for families, students and creators, and how to reach him.',
    },
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact-about/about-contact.page').then((m) => m.ContactPageComponent),
    data: {
      title: 'Contact Keshav Singh & Ecosystem Support | keshavsingh.in',
      description:
        'Message Keshav Singh directly regarding technical feedback, creator memberships, sponsorships, or privacy requests.',
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.PrivacyPolicyPageComponent),
    data: {
      title: 'Privacy Policy (AdSense, Central SSO & FamSphere) | keshavsingh.in',
      description:
        'Privacy policy covering keshavsingh.in, Google AdSense third-party advertising cookies, Central SSO, and FamSphere mobile permissions.',
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.PrivacyPolicyPageComponent),
    data: {
      title: 'Privacy Policy (AdSense & FamSphere) | keshavsingh.in',
      description:
        'Official Privacy Policy for keshavsingh.in and FamSphere Android/iOS mobile app (in.keshavsingh.famsphere).',
      canonicalPath: '/privacy-policy',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'terms',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.TermsPageComponent),
    data: {
      title: 'Terms & Conditions | keshavsingh.in',
      description: 'Terms governing use of the calculators and connected apps across keshavsingh.in.',
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'terms-and-conditions',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.TermsPageComponent),
    data: {
      title: 'Terms & Conditions | keshavsingh.in',
      description: 'Terms governing use of the calculators and connected apps across keshavsingh.in.',
      canonicalPath: '/terms',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'cookie-policy',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.CookiePolicyPageComponent),
    data: {
      title: 'Cookie Policy & Consent Settings | keshavsingh.in',
      description: 'Details on essential theme/consent preferences, telemetry, and advertising cookies on keshavsingh.in.',
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'cookies',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.CookiePolicyPageComponent),
    data: {
      title: 'Cookie Policy & Consent Settings | keshavsingh.in',
      description: 'Details on essential theme/consent preferences, telemetry, and advertising cookies on keshavsingh.in.',
      canonicalPath: '/cookie-policy',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'security',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.SecurityPageComponent),
    data: {
      title: 'Security Architecture & Responsible Disclosure | keshavsingh.in',
      description:
        'How keshavsingh.in protects accounts with passkeys, HttpOnly sessions and TLS — and how to report a security vulnerability responsibly.',
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'disclaimer',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.DisclaimerPageComponent),
    data: {
      title: 'General, Financial & Astronomical Disclaimer | keshavsingh.in',
      description: 'Scope disclosures for financial estimators, Panchang timings, and outbound platform links.',
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'data-deletion',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.DataDeletionPageComponent),
    data: {
      title: 'Account & Data Deletion Instructions | keshavsingh.in',
      description: 'How to delete your Central SSO account, FamSphere app records, or Contact Inbox submissions.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'robots',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.RobotsPageComponent),
    data: {
      title: 'Robots.txt Directives | keshavsingh.in',
      description: 'Human-readable view of search crawler access rules on keshavsingh.in.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'sitemap',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.SitemapPageComponent),
    data: {
      title: 'Complete Site Directory | keshavsingh.in',
      description: 'Directory of every app, calculator and policy page on keshavsingh.in.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'resume',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.ResumeBridgePageComponent),
    data: {
      title: 'Resume & Portfolio | keshavsingh.in',
      description: 'Keshav Singh’s CV and PDF resume live at portfolio.keshavsingh.in.',
      noindex: true,
      inSitemap: false,
      adsEligible: false,
    },
  },
  {
    path: 'status',
    loadComponent: () => import('./pages/status/status.page').then((m) => m.StatusPageComponent),
    data: {
      title: 'System Status & Live Service Health | keshavsingh.in',
      description:
        'Live availability, HTTP status, and response latency across all Keshav Ecosystem web apps and Cloud Run backend APIs.',
      inSitemap: true,
      adsEligible: false,
    },
  },
  {
    path: '404',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.NotFoundPageComponent),
    data: { title: 'Page Not Found | keshavsingh.in', description: 'Route not found.', noindex: true, inSitemap: false, adsEligible: false },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.NotFoundPageComponent),
    data: { title: 'Page Not Found | keshavsingh.in', description: 'Route not found.', noindex: true, inSitemap: false, adsEligible: false },
  },
];
