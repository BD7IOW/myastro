---
title: SENSE-HAT
description: I²C environmental sensor breakout documentation.
---

The **SENSE-HAT** packs temperature, humidity, pressure, and ambient light sensing onto a single
20 × 20 mm I²C breakout with a Qwiic/STEMMA-QT compatible connector.

:::note
To buy, visit the [SENSE-HAT product page](/products/sense-hat/).
:::

## Key specifications

| Parameter | Value |
| :-- | :-- |
| Sensors | Temperature, humidity, pressure, ambient light |
| Bus | I²C · up to 400 kHz |
| Logic level | 3.3 V / 5 V |
| Connector | Qwiic / STEMMA-QT compatible |
| Dimensions | 20 × 20 mm |

## Pinout

| Pin | Function |
| :-- | :-- |
| `VIN` | 2.7 V – 5.5 V input |
| `GND` | Ground |
| `SCL` | I²C clock |
| `SDA` | I²C data |
| `ADDR` | I²C address select (jumper) |
| `INT` | Interrupt output |

## Address selection

Bridge the `ADDR` jumper to shift the I²C address and run two SENSE-HATs on the same bus.

## Known limitations

- No on-board MCU — needs an I²C host.
- Pressure sensor has ±1 hPa absolute accuracy.

