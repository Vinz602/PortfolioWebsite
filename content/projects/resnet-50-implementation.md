---
title: "ResNet-50 From Scratch in PyTorch"
slug: "resnet-50-implementation"
description: "PyTorch ResNet-50 built without torchvision: bottleneck residual blocks, the standard (3, 4, 6, 3) stages, and 25.6M parameters matching the official model"
category: "Deep Learning"
tags: ["Python", "PyTorch", "ResNet", "CNN", "From Scratch"]
date: "2026-11-21"
featured: false
image: "/images/projects/placeholder.svg"
githubUrl: "https://github.com/Vinz602/ResNet-50_Implementation"
demoUrl: "https://colab.research.google.com/github/Vinz602/ResNet-50_Implementation/blob/main/ResNet_50_Implementation.ipynb"
---

## Problem Statement

Using `torchvision.models.resnet50` hides how residual networks are actually wired. This notebook implements **ResNet-50 in PyTorch** from the paper's bottleneck design, so the stem, the four stages, the skip connections, and the initialization are all explicit.

A random `224×224` batch is run through the model to confirm the ImageNet head shape and the parameter count.

## Architecture

ResNet-50 uses the **bottleneck** block: a `1×1` squeeze, a `3×3` convolution, and a `1×1` expansion by 4, then a residual add. When the spatial size or channel count changes, a `1×1` projection shortcut matches the identity to `F(x)`.

```
Input [B, 3, 224, 224]
  → 7×7 conv, stride 2     [B, 64, 112, 112]
  → 3×3 max pool, stride 2  [B, 64, 56, 56]
  → stage 1: 3 bottlenecks  (64  → 256)
  → stage 2: 4 bottlenecks  (128 → 512), stride 2
  → stage 3: 6 bottlenecks  (256 → 1024), stride 2
  → stage 4: 3 bottlenecks  (512 → 2048), stride 2
  → adaptive average pool
  → linear                  [B, 1000]
```

The stage depths `(3, 4, 6, 3)` are the ResNet-50 configuration. The same `ResNet` class can build other depths by changing that tuple.

## Implementation details

- **He (Kaiming) initialization** on every convolution, with batch-norm weights set to 1 and biases to 0
- **Zero-init residual**: the last batch-norm in each bottleneck starts at zero, so each block begins as an identity and residual branches learn gradually
- ReLU is applied after the first two convolutions, and again after the skip is added. The third convolution is not activated before the add
- No bias on convolutions, since each is followed by batch norm

## Check

```python
model = resnet50()
y = model(torch.randn(2, 3, 224, 224))
# output: (2, 1000)
# params: 25,557,032  (matches torchvision)
```

The parameter count lines up with `torchvision`'s ResNet-50, which is a useful sanity check that the widths and block counts are correct.

## Technologies

- **Python**
- **PyTorch** (`torch.nn` only; no pretrained weights and no `torchvision` model)
- **Google Colab** for the notebook

## What this does not include

The notebook defines and smoke-tests the architecture. It does not train on ImageNet or report a classification accuracy. Training, data loading, and evaluation would sit on top of this module.
