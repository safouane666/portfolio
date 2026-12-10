'use client';

import {
  ActionIcon,
  Button,
  Card,
  Divider,
  Grid,
  Group,
  Image,
  Modal,
  Stack,
  Text,
  Title,
  Tooltip,
} from '@mantine/core';

import gastleylawScreenShot from './img/GastleyLawScreenShot.webp';
import gastleylawThumb from './img/GastleyLaw.webp';
import joyaThumb from './img/joyaThumb.webp';
import joyaScreenShot from './img/joyaScreenShot.webp';
import pennyScreenShot from './img/PennyScreenShot.webp';
import pennyThumb from './img/PennyThumb.webp';
import phronexusScreenShot from './img/PhronexusScreenShot.webp';
import phronexusThumb from './img/PhronexusThumb.webp';
import tmata3Thumb from './img/tmata3thumb.webp';
import tmata3ScreenShot from './img/tmata3screenshot.webp';
import { useState } from 'react';
import { useLanguage } from '@/i18n/language';

const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
const techIconStyle = { border: '1px solid rgba(148, 163, 184, 0.3)' };

const projects = [
  {
    id: 1,
    title: 'Gastley Law Website',
    shortDescription: `A high-trust lead generation website for a Georgia law firm focused on diminished value and property damage claims. It pairs a premium, authority-first design with a custom Diminished Value Calculator, a free case-evaluation funnel, published monthly case-result reports and a blog, all on a technical SEO and AI-search (GEO) foundation that includes schema markup and an llms.txt file.`,
    image: gastleylawThumb,
    websiteUrl: 'https://gastleylaw.com/',
    screenshot: gastleylawScreenShot,
    techStack: [
      { name: 'WordPress', src: si('wordpress') },
      { name: 'Elementor', src: si('elementor') },
      { name: 'Hostinger', src: si('hostinger') },
      { name: 'Google Apps Script', src: si('googleappsscript') },
      { name: 'Google Analytics', src: si('googleanalytics') },
      { name: 'Mailchimp', src: si('mailchimp') },
    ],
    fullDescription: `The Gastley Law website is the firm's primary client acquisition channel: a fast, authoritative platform that turns Georgia drivers with a low insurance offer into qualified case evaluations.

## Content Overview and Page Structure
- Hero & Case Evaluation: A clear promise ("We help Georgia drivers increase insurance offers"), click-to-call and a free case-evaluation form above the fold.
- Diminished Value Calculator: A custom estimator, reachable from a sticky call-to-action on every page, that captures leads with real claim data.
- Proof in Numbers: Live trust metrics (40+ claims resolved per month, $3M+ recovered in 12 months, 5/5 Google rating) and a "No win, no fee" guarantee.
- Case Results & Monthly Reports: A track record of settlements plus monthly reports on claims, recoveries and lawsuits filed.
- Services, Team, Reviews & Blog: Dedicated pages for diminished value, property damage and insurance disputes, client testimonials and educational articles.

## Design & User Experience (UI/UX)
- Authority-First Visual Identity: Navy and gold palette, serif headlines and claim-file imagery that signal a serious, specialized practice.
- Conversion-Focused Hierarchy: Every section leads to the calculator or the case-evaluation form, with a persistent mobile call-to-action.
- Social Proof Everywhere: Google reviews, named testimonials and verifiable results placed next to each decision point.

## Development & Technical Execution
- Custom Calculator & Intake: Real-time estimator and intake forms whose submissions flow into the firm's referral intake sheet through Google Apps Script automations.
- Technical SEO & GEO: Mobile-first templates, schema markup, clean site architecture, a regularly updated blog and an llms.txt file so search engines and AI assistants can understand and cite the firm.
- Performance: Optimized media and caching on LiteSpeed hosting for strong Core Web Vitals.

## Strategic Value for the Client
- Qualified Leads on Autopilot: Visitors self-qualify through the calculator before the first call.
- Accelerated Trust: Published results and monthly reports answer "can they win my case?" before it is asked.
- Compounding Organic Growth: Content and structured data keep bringing in cost-efficient traffic from Google and AI search.`,
    clientPrompt: `The client, a law firm specializing in diminished value and property damage claims in Georgia, needed a new high-performance website to become its main lead generation engine: establish immediate authority and trust, put a proprietary Diminished Value Calculator at the center of the user journey, route every inquiry into their intake workflow, and build on a technical SEO foundation that drives long-term organic growth.`,
  },
  {
    id: 5,
    title: 'Tmata3 E-Commerce Store',
    shortDescription: `A custom bilingual (Arabic RTL and French) online store for the Tunisian market, rebuilt from a hosted theme into a fast Next.js storefront. It features category browsing, best-seller carousels with sale pricing, a cash-on-delivery checkout, order tracking, a WhatsApp support button, a mobile app-style bottom navigation and a private admin with analytics, plus structured data and llms.txt for Google and AI search visibility.`,
    image: tmata3Thumb,
    websiteUrl: 'https://tmata3.net/',
    screenshot: tmata3ScreenShot,
    techStack: [
      { name: 'Next.js', src: si('nextdotjs') },
      { name: 'TypeScript', src: si('typescript') },
      { name: 'Tailwind CSS', src: si('tailwindcss') },
      { name: 'MongoDB', src: si('mongodb') },
      { name: 'Docker', src: si('docker') },
      { name: 'Nginx', src: si('nginx') },
    ],
    fullDescription: `Tmata3 is a full custom e-commerce platform built for a fast-moving retail business in Tunisia, where most shoppers browse on their phones and pay cash on delivery.

## Content Overview and Page Structure
- Bilingual Storefront: Arabic (right-to-left) and French versions with a one-tap language switcher and localized product content.
- Shop by Category: Eight category hubs (fashion, home and kitchen, health and beauty, family and kids, tech, car and travel, sport, garden) plus deals and bundles.
- Best Sellers & Promotions: Auto-scrolling best-seller carousel, sale badges and before/after prices in TND, and seasonal promo banners.
- Checkout & After-Sale: Cash-on-delivery checkout, nationwide delivery, easy returns, order tracking and clear legal pages (terms, privacy, delivery, cookies).

## Design & User Experience (UI/UX)
- Mobile-First, App-Like Navigation: A bottom tab bar (home, categories, offers, account) and large touch targets make shopping feel like a native app.
- Warm, Trustworthy Visual Identity: Soft cream backgrounds, green and orange accents and lifestyle hero imagery tailored to the local audience.
- Trust Signals: Delivery, cash-on-delivery and returns promises repeated in the top bar, homepage and footer, with WhatsApp support one tap away.

## Development & Technical Execution
- Next.js Storefront: App Router, server rendering and incremental regeneration for fast, crawlable product and category pages.
- Private Admin: A hidden admin for products, categories, CSV import/export, orders with timelines and a first-party analytics dashboard.
- SEO & GEO: Hreflang, JSON-LD (product, breadcrumb, organization), XML sitemap, shopping feeds and a dynamic llms.txt so AI assistants can read the catalog.
- Self-Hosted Deployment: Dockerized app behind Nginx with SSL on a VPS.

## Strategic Value for the Client
- Ownership: No platform fees or theme limits; the store, data and customer relationships belong to the client.
- Higher Conversion on Mobile: Speed, local payment habits and app-style navigation reduce drop-off from social media traffic.
- Room to Grow: Feeds, analytics and automation hooks are ready for ads, marketplaces and new markets.`,
    clientPrompt: `The client wanted to move beyond a hosted store theme to a fast, fully owned online store for the Tunisian market: Arabic and French support, a frictionless cash-on-delivery checkout, mobile-first navigation, simple product and order management, and strong visibility on Google and social channels.`,
  },
  {
    id: 4,
    title: 'Joya Energy Solar Solutions Landing Page',
    shortDescription: `A conversion-focused website for a Tunisian energy services company that finances solar installations: "Joya invests, you save." It explains the zero-upfront, pay-on-results model with an interactive savings simulator (bill, climate zone, system size, ROI), a four-step process, sector pages for industry, education and health, and hospitality, partner onboarding and previews of the Joya OS client dashboard.`,
    image: joyaThumb,
    websiteUrl: 'https://joya-energy.com/',
    screenshot: joyaScreenShot,
    techStack: [
      { name: 'Angular', src: si('angular') },
      { name: 'TypeScript', src: si('typescript') },
      { name: 'Node.js', src: si('nodedotjs') },
      { name: 'Express', src: si('express') },
      { name: 'MongoDB', src: si('mongodb') },
      { name: 'Docker', src: si('docker') },
      { name: 'Railway', src: si('railway') },
    ],
    fullDescription: `The Joya Energy website sells a simple idea to businesses: Joya pays for and installs the solar panels, and the client pays only from the savings it measures. The site's job is to make that model instantly credible and to turn interest into qualified projects.

## Content Overview and Page Structure
- Hero: "Joya investit. Vous economisez." with a 0 DT upfront promise and direct entry points to the savings calculator and an advisor.
- Interactive Savings Simulator: Users enter their monthly bill and climate zone to get estimated yearly savings, peak power, investment, maintenance cost and payback period in real time.
- Four-Step Process: Analysis, validation within 48 hours, turnkey installation and pay-on-results billing.
- Joya OS Previews: Dashboard views showing active clients, savings generated, solar production and projects, for both clients and partners.
- Sector Pages: Industry and agri-food, education and health, hospitality and retail, each with tailored benefits and a potential estimate.
- Impact & Partners: Yearly savings and CO2 avoided for a typical installation, energy incentives and a partner program to submit clients.

## Design & User Experience (UI/UX)
- Confident, Premium Look: Deep blue hero with warm orange accents, glassy navigation and large data-driven visuals.
- Product-Led Storytelling: Real dashboard previews show the service rather than describing it.
- Fully Responsive Tools: Simulators and dashboards adapt cleanly to mobile.

## Development & Technical Execution
- Custom Simulation Engine: Front-end calculations for savings, sizing, cost and ROI without page reloads.
- Full-Stack Architecture: Angular frontend with a Node.js / Express API and MongoDB, containerized and deployed on Railway.
- Lead Capture: Simulation data flows into contact and appointment requests so the sales team receives pre-qualified prospects.

## Strategic Value for the Client
- Higher-Quality Leads: Prospects arrive knowing their potential savings and payback.
- Shorter Sales Cycle: The site handles education and objection handling before the first meeting.
- Two Acquisition Channels: Direct clients and partners who submit their own customers.`,
    clientPrompt: `The client, an energy services company offering third-party-financed solar installations, needed a website that explains its zero-investment, pay-on-results model, lets businesses simulate their savings and payback instantly, presents its Joya OS monitoring platform, speaks to each target sector, and captures qualified leads and partner applications.`,
  },
  {
    id: 6,
    title: 'Phronexus - Private AI Infrastructure Platform',
    shortDescription: `The marketing site for Phronexus, a private AI infrastructure platform that lets companies run AI models on their own servers, connect their existing tools through an OpenAI-compatible API and monitor every request. The landing page combines bold animated storytelling, a live data-leak counter, an interactive Nexus dashboard preview, a rent-vs-own cost comparison and a free deployment-plan funnel, in multiple languages and currencies.`,
    image: phronexusThumb,
    websiteUrl: 'https://phronexus-ai.com/',
    screenshot: phronexusScreenShot,
    techStack: [
      { name: 'Next.js', src: si('nextdotjs') },
      { name: 'React', src: si('react') },
      { name: 'TypeScript', src: si('typescript') },
      { name: 'Tailwind CSS', src: si('tailwindcss') },
      { name: 'Docker', src: si('docker') },
      { name: 'Vercel', src: si('vercel') },
    ],
    fullDescription: `Phronexus sells private AI infrastructure to regulated and privacy-sensitive businesses (legal, medical, accounting, finance and more). The website has to explain a technical product to non-technical decision makers and convert them into demo users and deployment-plan requests.

## Content Overview and Page Structure
- Hero: "Own the intelligence your business runs on." with an animated diagram of the local stack and free-demo and deployment-plan calls to action.
- The Problem, Made Tangible: A live counter of company information sent to third-party AI servers while the visitor reads.
- Free Deployment Plan: A short questionnaire that returns a written hardware, model and 3-year cost plan.
- What Changes: Data that stays inside, a rent-vs-own cost curve with break-even, and per-user activity logs.
- Nexus Dashboard Preview: An interactive replica of the admin console (nodes, models, usage, users).
- Platform & Tools: OpenAI-compatible API, multi-device access, roles and audit trail, plus private chat, document Q&A, deep research, voice and image generation.
- Licence, Updates & Support: Signed updates, support commitments, pricing and security pages.

## Design & User Experience (UI/UX)
- Dark, Technical Premium Aesthetic: Navy background, gold accents and monospace labels that feel like infrastructure, not a chatbot.
- Scroll-Driven Storytelling: Animated sections reveal the product step by step.
- Privacy-First Consent: Analytics stay off until the visitor chooses, with a clear necessary-only option.

## Development & Technical Execution
- Next.js & Tailwind: Component-driven, statically optimized pages deployed on Vercel.
- Internationalization: Language and currency switching across the site.
- SEO: Metadata, structured content and fast loading for organic and AI-search discovery.

## Strategic Value
- Clear Positioning: Separates the product from generic AI chat tools.
- Low-Friction Funnel: Free demo plus free written plan, no sales call required.
- Trust by Design: Security, data-handling and pricing pages answer procurement questions up front.`,
    clientPrompt: `Phronexus needed a premium, credible website for a private AI infrastructure product aimed at privacy-sensitive businesses: explain self-hosted AI in plain language, show the real admin dashboard, quantify the cost and data-risk of cloud AI, and convert visitors into free demo users and deployment-plan requests in several languages.`,
  },
  {
    id: 7,
    title: 'Penny - AI Money Tracker App',
    shortDescription: `Penny is a web app for tracking personal and shared finances with an AI companion. Users log income and expenses in seconds, see their net result and "safe to spend" amount at a glance, manage salary, subscriptions and loans, set goals, view reports, and keep separate personal, household or shared spaces, in English, French or Arabic with multiple currencies.`,
    image: pennyThumb,
    websiteUrl: 'https://penny.phronexus-ai.com/app/home',
    screenshot: pennyScreenShot,
    techStack: [
      { name: 'Next.js', src: si('nextdotjs') },
      { name: 'TypeScript', src: si('typescript') },
      { name: 'Tailwind CSS', src: si('tailwindcss') },
      { name: 'Hono', src: si('hono') },
      { name: 'PostgreSQL', src: si('postgresql') },
      { name: 'Docker', src: si('docker') },
      { name: 'Nginx', src: si('nginx') },
    ],
    fullDescription: `Penny is a calm, modern money tracker: one ledger for every part of life, with an AI assistant that helps users understand where their money goes.

## Product Overview
- Home Dashboard: Net result, income, expenses and a "safe to spend" figure for the selected period, plus a monthly summary.
- Fast Logging: Add an entry in seconds with a category grid and custom labels.
- Salary, Subscriptions & Loans: Recurring income and bills stay visible so month-end never surprises.
- Spaces: Separate personal, household and shared ledgers, with private invite links and clear roles.
- Goals & Reports: Savings goals, spending breakdowns by category and filtered activity history.
- Ask Penny: An AI companion that reviews spending and offers coaching in plain language.
- Smart Reminders: Daily logging nudges, weekly wrap-ups, month-end and salary alerts.
- Languages & Currencies: English, French and Arabic, with USD, EUR, GBP, JPY, INR and TND support.

## Design & User Experience (UI/UX)
- Clean, Reassuring Interface: White space, soft green accents and clear typography keep finances stress-free.
- Try Before Signing Up: A local demo mode lets visitors explore the app before creating an account.
- Responsive Layout: Sidebar navigation on desktop and a mobile-friendly layout for on-the-go logging.

## Development & Technical Execution
- Modern Full-Stack Monorepo: Next.js web app, Hono API, PostgreSQL with a typed ORM, and a shared domain package for money arithmetic, reports and permissions.
- Background Workers: Jobs for AI reports and exports.
- Self-Hosted Deployment: Docker services behind Nginx with SSL.

## Value
- Shows end-to-end product delivery: landing page, authentication, data model, AI features and production hosting in one app.`,
    clientPrompt: `Build a privacy-respecting AI money tracker that works for individuals, households and shared groups: instant expense logging, a clear "safe to spend" view, recurring income and subscriptions, goals and reports, an AI assistant for coaching, multiple languages and currencies, and a public landing page to acquire users.`,
  },
];

export default function ProjectsSection() {
  const { language } = useLanguage();
  const copy = {
    en: {
      visit: 'Visit',
      learnMore: 'Learn More',
      clientRequest: 'Client Request',
      techStack: 'Tech Stack',
      visitWebsite: 'Visit Website',
    },
    fr: {
      visit: 'Visiter',
      learnMore: 'Voir plus',
      clientRequest: 'Demande client',
      techStack: 'Stack Technique',
      visitWebsite: 'Visiter le site',
    },
    es: {
      visit: 'Visitar',
      learnMore: 'Saber mas',
      clientRequest: 'Solicitud del cliente',
      techStack: 'Stack Tecnologico',
      visitWebsite: 'Visitar sitio web',
    },
  } as const;
  const t = copy[language];

  const [opened, setOpened] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const openModal = (project: any) => {
    setSelectedProject(project);
    setOpened(true);
  };

  const renderFormattedDescription = (text: string) => {
    const lines = text.trim().split('\n');
    return lines.map((line, i) => {
      if (!line.trim()) return <div key={i} style={{ height: 12 }} />;
      if (line.startsWith('##'))
        return (
          <Title key={i} order={3} mt="lg" mb="sm" c="cyan.8" style={{ fontSize: 20 }}>
            {line.replace('##', '').trim()}
          </Title>
        );
      if (line.startsWith('- '))
        return (
          <Text key={i} size="sm" style={{ lineHeight: 1.7, marginLeft: 20 }}>
            • {line.replace('- ', '').trim()}
          </Text>
        );
      return (
        <Text key={i} size="sm" style={{ lineHeight: 1.7 }}>
          {line.trim()}
        </Text>
      );
    });
  };

  return (
    <section style={{ padding: '20px 0' }}>
      <Grid gutter="xl" justify="center">
        {projects.map((project) => (
          <Grid.Col span={{ base: 12, sm: 6 }} key={project.id}>
            <Card
              shadow="md"
              radius="lg"
              padding="lg"
              withBorder
              style={{
                textAlign: 'center',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Card.Section>
                <Image src={project.image} alt={project.title} height={220} fit="cover" />
              </Card.Section>

              <Stack gap="xs" mt="md">
                <Text fw={600} size="lg">
                  {project.title}
                </Text>
                <Text size="sm" c="dimmed">
                  {project.shortDescription}
                </Text>

                {/* Tech Stack under card */}
                <Group mt="sm">
                  {project.techStack?.map((tech: { name: string; src: string }) => (
                    <Tooltip label={tech.name} key={tech.name} withArrow position="top">
                      <ActionIcon variant="white" radius="xl" size={36} style={techIconStyle}>
                        <Image src={tech.src} alt={tech.name} w={20} h={20} fit="contain" />
                      </ActionIcon>
                    </Tooltip>
                  ))}
                </Group>
              </Stack>

              <Group mt="lg" justify="space-between">
                <Button
                  variant="outline"
                  color="cyan"
                  onClick={() => window.open(project.websiteUrl, '_blank')}
                >
                  {t.visit}
                </Button>
                <Button color="cyan" onClick={() => openModal(project)}>
                  {t.learnMore}
                </Button>
              </Group>
            </Card>
          </Grid.Col>
        ))}
      </Grid>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title={<Title order={3}>{selectedProject?.title}</Title>}
        size="lg"
        centered
      >
        {selectedProject && (
          <>
            <Image
              src={selectedProject.screenshot}
              alt={selectedProject.title}
              radius="md"
              mb="lg"
            />
            {/* Client Request */}
            <Stack mt="md">
              <Title order={4} c="cyan">
                {t.clientRequest}
              </Title>
              <Text size="sm" style={{ lineHeight: 1.7 }}>
                {selectedProject.clientPrompt}
              </Text>
            </Stack>
            <Divider my="lg" />
            <Stack>{renderFormattedDescription(selectedProject.fullDescription)}</Stack>

            <Divider my="lg" />

            {/* Tech Stack inside modal */}
            <Stack mt="md">
              <Title order={4} c="cyan">
                {t.techStack}
              </Title>
              <Group mt="xs">
                {selectedProject.techStack?.map((tech: { name: string; src: string }) => (
                  <Tooltip label={tech.name} key={tech.name} withArrow position="top">
                    <ActionIcon size={36} variant="white" radius="xl" style={techIconStyle}>
                      <Image src={tech.src} alt={tech.name} w={20} h={20} fit="contain" />
                    </ActionIcon>
                  </Tooltip>
                ))}
              </Group>
            </Stack>

            <Button
              fullWidth
              mt="xl"
              color="cyan"
              onClick={() => window.open(selectedProject.websiteUrl, '_blank')}
            >
              {t.visitWebsite}
            </Button>
          </>
        )}
      </Modal>
    </section>
  );
}
