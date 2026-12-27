---
title: TINY-32
description: Feather-compatible 32-bit development board documentation.
---

The **TINY-32** is a tiny, low-power 32-bit development board in a 22 × 38 mm footprint, with a
Feather-compatible pinout, USB-C, castellated edge pads, and an on-board LiPo charger.

:::note
This is the hardware page. To reserve a unit, visit the
[TINY-32 product page](/products/tiny-32/).
:::

## Key specifications

| Parameter | Value |
| :-- | :-- |
| MCU | ARM Cortex-M33 @ 96 MHz |
| Memory | 512 KB flash · 192 KB SRAM |
| USB | USB-C · native USB 2.0 |
| Logic level | 3.3 V |
| Dimensions | 22 × 38 mm |

## Pinout

| Pin | Function |
| :-- | :-- |
| `3V3` | 3.3 V regulated output |
| `GND` | Ground |
| `VBAT` | LiPo battery input |
| `USB+` / `USB−` | Native USB data pair |
| `GPIO 0–29` | Digital I/O, PWM, I²C, SPI, UART |
| `A0–A5` | Analog input / ADC |
| `SCL` / `SDA` | I²C bus |

## Powering the board

- **USB-C** — 5 V in, powers the board and charges a connected LiPo cell.
- **VBAT** — a single-cell LiPo (3.7 V) via JST-PH.

## Known limitations

- No on-board debugger — use an external SWD probe.
- 3.3 V I/O only — level-shift for 5 V logic.
- Pre-production silicon; the SDK is in beta.

