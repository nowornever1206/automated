# Confidence Guide — Channel Style Analyst

## Mục đích
Hướng dẫn cách đánh giá và ghi nhận confidence level cho mỗi observation trong analysis.

---

## 3 Levels

### 🟢 High Confidence
Dùng khi:
- Observation được confirm trong ≥ 3/3 videos
- Hex value được đo trực tiếp từ frame (eyedropper)
- Font family được identify rõ ràng từ rendering
- Animation được quan sát trong sequence of frames

Examples:
- "Background color #0A0A0C — verified from 3 frame samples" → **High**
- "Impact font, ALL CAPS — present in all 3 videos" → **High**
- "BlurReveal entry — confirmed from frame sequence" → **High**

### 🟡 Medium Confidence
Dùng khi:
- Observation từ 2/3 videos
- Hex value estimated visually (không đo chính xác)
- Font inferred từ visual similarity (không có font detection tool)
- Motion inferred từ 1-2 frames (không có sequence)

Examples:
- "Yellow #F5E500 — estimated, could be #F0E000" → **Medium**
- "Font appears to be Impact — similar weight and condensed" → **Medium**
- "Transition appears to be cross-fade — inferred from 2 frames" → **Medium**

### 🔴 Low Confidence
Dùng khi:
- Observation từ 1/3 videos
- Highly inferred / speculative
- Counter-evidence exists in other videos
- Cannot verify without more data

Examples:
- "Green accent color — only seen once" → **Low**
- "Channel may target 25-35 age range — speculation from script tone" → **Low**
- "Possible blur-based transition — unclear from single frame" → **Low**

---

## Quy tắc xử lý theo confidence level

| Level | Action |
|-------|--------|
| High | Lock pattern → add to Core Rules → add to DO-NOT-BREAK |
| Medium | Add to pattern library with note → verify when more data available |
| Low | Note as observation only → DO NOT add to rules → flag for future verification |

---

## Khi nào nâng confidence

- Khi phân tích thêm videos và pattern được confirmed thêm
- Khi user xác nhận ("đúng rồi, kênh này luôn dùng màu đó")
- Khi có technical measurement (eyedropper, font detector)

## Khi nào hạ confidence

- Khi phân tích thêm videos và pattern bị contradict
- Khi user corrects ("không phải Impact, là Bebas Neue")
- Khi có multiple variations trong cùng một element

---

## Format ghi chú confidence trong document

```markdown
Background color: #0A0A0C — Confidence: High (measured from 3 frames)
Font: Impact — Confidence: Medium (visual match, not verified)
Audience age: 18-28 — Confidence: Low (inferred from script tone)
```
