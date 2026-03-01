# The Romantic Druid — Website

A Next.js website for [The Romantic Druid](https://www.youtube.com/@theromanticdruid) YouTube channel.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

## Customizing Your Content

### Replace Placeholder Videos
In `app/page.js` and `app/videos/page.js`, find the `VIDEO_ID_X` placeholders and replace them with your real YouTube video IDs.

To get a video ID from a YouTube URL:
- `https://www.youtube.com/watch?v=dQw4w9WgXcQ` → the ID is `dQw4w9WgXcQ`

### Update the About Page
Edit `app/about/page.js` to tell your real story.

### Update Social Links
In `components/Footer.js`, update the Twitter/X and Instagram `href="#"` links with your real social URLs (or remove them if not applicable).

### Connect the Contact Form
The contact form currently logs to console. To make it actually send emails, you can:
1. **Formspree** (easiest): Sign up at [formspree.io](https://formspree.io), create a form, and update the `handleSubmit` function to POST to your Formspree endpoint.
2. **API Route**: Create `app/api/contact/route.js` with a serverless function using Nodemailer or similar.

### Add Blog Posts
The blog currently uses hardcoded placeholder data. For a real blog, consider:
- **Markdown files** with `gray-matter` + `next-mdx-remote`
- **Headless CMS** like Sanity, Contentful, or Strapi

## Deploying to Vercel + Connecting Your Domain

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/Austinkthx/theromanticdruid.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project" → Import your `theromanticdruid` repo
3. Vercel auto-detects Next.js — just click "Deploy"
4. You'll get a live URL like `theromanticdruid.vercel.app`

### Step 3: Connect Your Namecheap Domain
1. In **Vercel**: Go to your project → Settings → Domains → Add `theromanticdruid.com`
2. Vercel will show you the DNS records you need (typically an A record pointing to `76.76.21.21`)
3. In **Namecheap**: Go to Domain List → Manage → Advanced DNS
4. Add the records Vercel specifies:
   - **A Record**: Host `@`, Value `76.76.21.21`
   - **CNAME Record**: Host `www`, Value `cname.vercel-dns.com`
5. Delete any conflicting default records (like the default parking page records)
6. Wait 5-30 minutes for DNS propagation
7. Vercel will auto-provision a free SSL certificate

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** for styling
- **Google Fonts**: Cormorant Garamond + Lora
- **Deployed on**: Vercel (recommended)

## Project Structure
```
theromanticdruid/
├── app/
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.js            # Root layout (navbar + footer)
│   ├── page.js              # Home page
│   ├── about/page.js        # About page
│   ├── videos/page.js       # Videos page
│   ├── blog/page.js         # Blog page
│   └── contact/page.js      # Contact page
├── components/
│   ├── Navbar.js            # Navigation bar
│   └── Footer.js            # Site footer
├── public/                  # Static assets (add images here)
├── next.config.js
├── tailwind.config.js
└── package.json
```
