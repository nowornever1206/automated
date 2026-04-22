---
name: ui-ux-pro-max
description: >
  AI-powered design intelligence toolkit: searchable databases of 67 UI styles,
  161 color palettes, 57 font pairings, 25 chart types, and UX guidelines.
  Kích hoạt khi: 'thiết kế UI', 'chọn màu', 'chọn font', 'design system',
  'landing page', 'color palette', 'chart recommendation', 'UX best practices'.
  KHÔNG dùng cho: code logic, backend, video production.
---

# UI/UX Pro Max — Design Intelligence Engine

AI-powered design intelligence toolkit cung cấp searchable databases cho
UI styles, color palettes, font pairings, chart types, và UX guidelines.

---

## Khi nào dùng

- User cần chọn UI style cho project mới
- User cần color palette phù hợp với ngành nghề
- User cần font pairing recommendations
- User thiết kế landing page, dashboard, hoặc portfolio
- User cần chart type recommendations cho data visualization
- User cần UX best practices hoặc anti-pattern checks

## Khi nào KHÔNG dùng

- User code backend/API → dùng `api-design-principles`
- User làm video/animation → dùng `remotion-best-practices`
- User cần security review → dùng `security-auditor`

---

## Search Command

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain <domain> [-n <max_results>]
```

### Domain search
| Domain | Mô tả |
|--------|--------|
| `product` | Product type recommendations (SaaS, e-commerce, portfolio) |
| `style` | UI styles (glassmorphism, minimalism, brutalism) + AI prompts + CSS keywords |
| `typography` | Font pairings với Google Fonts imports |
| `color` | Color palettes by product type |
| `landing` | Page structure và CTA strategies |
| `chart` | Chart types và library recommendations |
| `ux` | Best practices và anti-patterns |

### Stack search
```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --stack <stack>
```
Stacks: `html-tailwind`, `react`, `nextjs`, `astro`, `vue`, `nuxtjs`, `svelte`, `shadcn`, `react-native`, `flutter`, `swiftui`, `jetpack-compose`

---

## Data Files (CSV Databases)

Tất cả data nằm trong `data/`:
- `products.csv` — 161 industry recommendations
- `styles.csv` — 67 UI styles với CSS keywords và AI prompts
- `colors.csv` — 161 color palettes theo industry
- `typography.csv` — 57 font pairings với Google Fonts imports
- `charts.csv` — 25 chart types với library recommendations
- `ux.csv` — UX best practices
- `stacks/` — Stack-specific guidelines

---

## Workflow

1. Xác định product type và target audience
2. Search style recommendations: `python3 scripts/search.py "saas dashboard" --domain style`
3. Search color palette: `python3 scripts/search.py "fintech" --domain color`
4. Search font pairing: `python3 scripts/search.py "modern professional" --domain typography`
5. Apply design system tokens
6. Validate với UX anti-pattern check

---

## Prerequisites

- Python 3.x (không cần thêm thư viện ngoài)
