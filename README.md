# LOKAL — AI Fashion Intelligence Platform

> AI-powered customer segmentation & product recommendation system for fashion brands.

## 🗂 Project Structure

```
lokal-ai/
├── index.html          → Home page
├── segmentation.html   → Customer Clustering Model
├── recommendations.html→ Recommendation System
├── style.css           → Global styles (Black + Lime brand)
├── app.js              → AI model logic (mock data, no API needed)
└── vercel.json         → Vercel deployment config
```

## 🚀 Deploy to Vercel (Step by Step)

### 1. Push to GitHub

```bash
cd lokal-ai
git init
git add .
git commit -m "Initial LOKAL website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/lokal-ai.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **"Add New Project"**
3. Import your `lokal-ai` repository
4. Settings:
   - **Framework Preset**: `Other` ← IMPORTANT
   - **Root Directory**: `./`
   - **Build Command**: leave empty
   - **Output Directory**: leave empty
5. Click **Deploy** ✅

## 🎨 Brand Colors

| Token | Value |
|-------|-------|
| Accent (Lime) | `#C8F135` |
| Background | `#0a0a0a` |
| Card | `#161616` |
| Text | `#ffffff` |

## 🤖 AI Models

### Model 1 — Customer Segmentation
- Input: Age, Style, Budget, Frequency, Channel
- Output: Cluster (A/B/C/D) + Marketing Strategy

### Model 2 — Recommendation System  
- Input: Gender, Style, Color, Occasion, Budget
- Output: 4 personalized product picks + Style DNA

Both models run on **mock data** — no API key required.

## 📦 No dependencies, no build step needed.
Pure HTML + CSS + JS. Works everywhere.
