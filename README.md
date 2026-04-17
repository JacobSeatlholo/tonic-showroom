# Tonic Design — Virtual Showroom

A Three.js walkable 3D showroom for Tonic Design, linked from [kloofstreet.online](https://www.kloofstreet.online).

## Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "feat: Tonic Design 3D virtual showroom"
git remote add origin https://github.com/JacobSeatlholo/tonic-showroom.git
git push -u origin main

# 2. Import project at vercel.com/new
# Framework: Next.js (auto-detected)
# No env vars needed
```

## Custom Domain
Set `showroom.kloofstreet.online` → your Vercel deployment in:
- Vercel Dashboard → Project → Settings → Domains
- kloofstreet.online DNS → add CNAME `showroom` → `cname.vercel-dns.com`

## Features
- Click & drag to look around
- Click floor to walk
- Click furniture → product panel with price & Tonic link
- 11 Tonic products placed in terracotta showroom matching reference image
- Warm PBR lighting, contact shadows, ACES filmic tone mapping
- Arch doorway to second room
- Responsive, mobile touch support

## Stack
- Next.js 16 + TypeScript
- Three.js + @react-three/fiber + @react-three/drei
- Deployed on Vercel
