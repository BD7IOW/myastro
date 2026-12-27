---
title: LOGIC-8
description: 8-channel USB logic analyzer documentation.
---

The **LOGIC-8** is a pocket 8-channel USB logic analyzer / sniffer with hardware protocol
decoders and a browser-based UI. No drivers, no install.

:::caution
LOGIC-8 is not yet in production. Specifications may shift before launch — use **Notify me**
on the [product page](/products/logic-8/) to be the first to know.
:::

## Key specifications

| Parameter | Value |
| :-- | :-- |
| Channels | 8 digital + 1 trigger |
| Sample rate | Up to 100 MS/s |
| Interface | USB-C (USB 2.0) |
| Input range | 1.8 V – 5.5 V |
| Buffer | 256 k samples per channel |
| Dimensions | 36 × 18 mm |

## Pinout

| Pin | Function |
| :-- | :-- |
| `CH0–CH7` | Digital input channels |
| `TRIG` | External trigger input |
| `GND` | Ground (shared) |

## Decoded protocols

SPI, I²C, UART, and 1-Wire are decoded in hardware and rendered in the browser UI.

## Known limitations

- Logic analyzer only — no analog capture.
- 5.5 V max input; do not probe higher rails directly.

