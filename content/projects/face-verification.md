---
title: "Live Face Verification in the Browser"
slug: "face-verification"
description: "One-photo face verification that runs entirely in the browser: detect, align, embed with a ResNet-style network, and match a live webcam face by Euclidean distance"
category: "Computer Vision"
tags: ["JavaScript", "face-api", "ResNet", "Computer Vision", "Privacy", "Real-Time"]
date: "2026-12-02"
featured: true
image: "/images/projects/placeholder.svg"
githubUrl: "https://github.com/Vinz602/FaceVerification"
demoUrl: "https://bucolic-boba-38885a.netlify.app/"
---

## Problem Statement

Most face-recognition demos send photos to a server. This one does the opposite: enroll a person from **a single photo**, then recognize them on a live webcam, with detection, alignment, and embedding all running **in the browser**. No photo, frame, or embedding is uploaded.

Anyone else in the frame is labeled **Unknown**. The enrolled identity lives in memory only, so a reload clears it.

## How it works

```
frame → Tiny Face Detector → 68-point landmarks (alignment)
      → ResNet-style CNN → 128-D embedding f(x)
      → d = ‖f(live) − f(enrolled)‖₂
      → match if d < τ
```

| Stage | Input → output |
| --- | --- |
| Detect | video frame → face boxes |
| Align | box → aligned crop `[3, 150, 150]` |
| Embed | crop → vector `[128]` |
| Match | Euclidean distance to the enrolled vector |

Faces of the same person land close together in that embedding space, so recognition is a distance check. The strictness slider sets **τ** (default `0.55`). A lower τ rejects more lookalikes and also misses the real person more often. `0.6` is the usual library default.

With only one reference photo, the image is embedded twice, as-is and mirrored, and the closer of the two embeddings is used. That gives a little extra tolerance to head angle.

## Features

- Enroll one person from one front-facing photo and a name
- Live boxes, name labels, and the match distance `d` for every face
- Several faces in the same frame; only the enrolled person is named
- Adjustable strictness
- Static site: models are bundled, there is no backend and no build step
- Works offline after the page has loaded

The camera needs `localhost` or HTTPS. The public demo is hosted on Netlify. Locally:

```bash
python -m http.server 8000
```

## Technologies

- **HTML / JavaScript** — single-page app
- **[@vladmandic/face-api](https://github.com/vladmandic/face-api)** — Tiny Face Detector, 68 landmarks, and the 128-D face embedding network
- **Netlify** — static HTTPS hosting so the webcam is allowed

An optional Python script, `face_recognition_live.py`, does the same job with OpenCV and [facenet-pytorch](https://github.com/timesler/facenet-pytorch) (512-D embeddings, default threshold `0.9`).

## Limits

- One reference photo is a weak gallery. Glasses, hats, and side lighting often push the distance over τ
- There is **no liveness check**. A printed photo or a screen can match. This is not an authentication system
- Face embeddings are biometric data. Enroll only people who have agreed to it
- Accuracy of these models varies across groups. Treat the demo as a distance visualization, not a decision system
