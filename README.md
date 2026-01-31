# NextBlog - Modern Blog Platform

A beautiful, modern blog application built with **Next.js 16** and deployed on **Vercel**. Perfect for showcasing Next.js deployment capabilities!

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-06B6D4)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## ✨ Features

- 📱 **Fully Responsive Design** - Beautiful UI that works on all devices
- 🎨 **Modern Gradient Design** - Eye-catching gradients and animations
- 🌓 **Dark Mode Support** - Automatic theme switching
- ⚡ **Server-Side Rendering** - Fast initial page loads with Next.js App Router
- 🔄 **Data Revalidation** - Smart caching with ISR (Incremental Static Regeneration)
- 💬 **Comments Section** - Each post includes comments from the API
- 🎯 **SEO Optimized** - Dynamic metadata for better search rankings
- 🚀 **External API Integration** - Fetches real data from JSONPlaceholder API
- ⏳ **Loading States** - Beautiful skeleton loading UI
- 🎭 **Smooth Transitions** - Hover effects and animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nextjs-blog
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy" and your site will be live in seconds!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/nextjs-blog)

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Geist Sans & Geist Mono
- **API:** JSONPlaceholder (https://jsonplaceholder.typicode.com)
- **Deployment:** Vercel

## 📁 Project Structure

```
nextjs-blog/
├── app/
│   ├── blog/
│   │   └── [id]/
│   │       ├── page.tsx      # Individual blog post page
│   │       └── loading.tsx   # Loading state for post
│   ├── page.tsx              # Home page (blog listing)
│   ├── layout.tsx            # Root layout
│   ├── loading.tsx           # Loading state for home
│   └── globals.css           # Global styles
├── public/                   # Static assets
└── package.json
```

## 🎥 YouTube Tutorial

This project was created for a YouTube tutorial on deploying Next.js applications to Vercel. 

**What you'll learn:**
- Setting up a Next.js project
- Integrating external APIs
- Creating dynamic routes
- Styling with Tailwind CSS
- Deploying to Vercel

## 🌟 Features Breakdown

### Home Page
- Grid layout of all blog posts
- Responsive design (1, 2, or 3 columns based on screen size)
- Hover effects and smooth transitions
- Post count badge
- Gradient header with branding

### Blog Post Page
- Full post content
- Author information
- Comments section with all comments
- Back navigation
- Dynamic metadata for SEO

### Performance
- Server-side rendering for fast initial loads
- Revalidation every hour (ISR)
- Optimized images and fonts
- Minimal JavaScript bundle

## 📝 API Reference

This app uses the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API:

- `GET /posts` - Fetch all posts
- `GET /posts/:id` - Fetch single post
- `GET /posts/:id/comments` - Fetch post comments

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) by Vercel
- [Tailwind CSS](https://tailwindcss.com)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com) for the free API
- [Vercel](https://vercel.com) for hosting

---

**Made with ❤️ for YouTube**

Happy Coding! 🚀
