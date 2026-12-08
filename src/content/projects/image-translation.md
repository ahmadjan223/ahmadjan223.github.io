---
title: Image translation at marketplace scale
summary: Replaced a per-image paid API with an in-house OCR and translation pipeline that runs on millions of product images for the cost of compute.
year: '2025'
context: Markaz
role: Design and implementation
stack: [Python, OCR, asyncio, Open-source models]
outcomes:
  - ~10× faster than available APIs
  - Comparable translation quality
  - Cost reduced to compute only
order: 1
---

## The problem

Product-detail images from suppliers carry text in Chinese. Paid options — Alibaba's image translation API or general-purpose LLMs — cost about **$0.01 per image**. Across millions of images, that is not a production budget.

## The approach

I reverse-engineered what the commercial API does step by step, then rebuilt each stage from open-source components:

- Text detection and OCR, which I learned from scratch and tuned for speed rather than benchmark accuracy.
- Translation of the extracted text, with layout preserved.
- Re-rendering the translated text onto the original image.

The whole pipeline is asynchronous, with semaphores bounding concurrency so throughput stays high without exhausting memory.

## Trade-offs

> Building is the easy part; making it practical is the hard part.

Every design here had a cost. The work was deciding what could be compromised — a little OCR accuracy on decorative text — and what was non-negotiable: readable output and predictable cost per image.

## Outcome

The pipeline ran in production over millions of images, about ten times faster than the APIs we evaluated, at comparable quality, with compute as the only cost.
