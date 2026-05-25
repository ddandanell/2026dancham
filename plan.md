# DanCham 2026 — Full-Stack Website Build Plan

## Project Overview
Build the complete DanCham (Danish-Indonesian Business Chamber) website — a modern, mobile-first, full-stack web application with frontend, backend, database, and admin panel. The site transforms DanCham from a traditional WordPress presence into a cutting-edge 2026 digital platform.

## Key Requirements Extracted from Documents

### Color Palette
- Danish Navy #0F1F3C — headings, nav, footer
- Danish Red #C41E3A — CTAs, accents, hover
- Warm Gold #C9A96E — premium accents
- Slate Blue #3A4F6A — secondary headings, cards
- Near Black #1E1E1E — body text
- Warm White #F8F7F4 — backgrounds
- Light Gray #E8E6E0 — dividers

### Site Structure (10 Sections)
1. Home — Hero, stats, events, testimonials, newsletter
2. About — Story, pillars, board, partners
3. Membership — Tiers, pricing, FAQ, signup
4. Events — Calendar, registration, archive
5. Member Directory — Searchable profiles, categories
6. Resources — Guides, newsletters, videos
7. Advocacy — Policy, letters, impact
8. News & Insights — Blog, spotlights, market analysis
9. Contact — Form, map, office info
10. Join — Frictionless signup + payment

### Tech Stack (from Technical Spec)
- Frontend: React + TypeScript + Tailwind CSS
- Backend: Node.js + tRPC
- Database: MySQL + Drizzle ORM
- Auth: bcrypt sessions, role-based (admin/editor)

### Database Tables
1. global_settings — company info, contact, banking, SEO
2. users — admin panel accounts (admin/editor roles)
3. news_articles — blog posts, press releases
4. events — full event details + registration
5. members — member directory entries
6. page_content — editable static page sections
7. event_registrations — attendee data

### Admin Panel (/admin)
- Dashboard with stats, quick actions, activity feed
- News CRUD
- Events CRUD with attendee management
- Member directory management
- Page content editing
- Global settings (change once → update everywhere)
- User management
- Media library

## Execution Stages

### Stage 1 — Design & Asset Generation
- Skill: `vibecoding-webapp-swarm`
- Design the complete visual system (colors, typography, spacing)
- Create design.md with full specifications
- Generate/search all required image assets (hero, event photos, member spotlights, board members, etc.)

### Stage 2 — Full-Stack Application Development
- Skill: `vibecoding-webapp-swarm`
- Initialize the project with React + TypeScript + Tailwind + shadcn/ui
- Build the complete frontend: all 10 pages/sections, mobile-first, animations
- Build the backend: tRPC API routes, all database tables with Drizzle ORM, auth system
- Build the admin panel: /admin dashboard, all CRUD modules, global settings
- Seed database with realistic DanCham content
- Deploy the complete application

## File Deliverables
- Complete source code (React + Node.js + MySQL)
- Admin panel with full CRUD
- Database schema and seed data
- Deployed and live website
