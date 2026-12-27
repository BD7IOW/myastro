// ─────────────────────────────────────────────────────────────────────────────
//  Product catalog. Replace these example products with your own hardware.
//  Each product drives its own detail page (/products/<slug>/).
// ─────────────────────────────────────────────────────────────────────────────

export type ProductStatus = 'preorder' | 'notify' | 'instock';

export interface Product {
	slug: string;
	name: string;
	codename: string;
	category: string;
	status: ProductStatus;
	price: string;
	priceNote: string;
	tagline: string;
	summary: string;
	boardColor: string;
	features: string[];
	specs: [string, string][];
	pinout: [string, string][];
	bom: [string, string][];
	limitations: string[];
	docPath: string;
	buyLabel: string;
}

export const STATUS: Record<ProductStatus, { label: string; cls: string }> = {
	preorder: { label: 'Pre-order', cls: 'badge--info' },
	notify: { label: 'Notify me', cls: 'badge--warn' },
	instock: { label: 'In stock', cls: 'badge--ok' },
};

export const PRODUCTS: Product[] = [
	{
		slug: 'tiny-32',
		name: 'TINY-32',
		codename: 'TB-01',
		category: 'Dev board',
		status: 'preorder',
		price: '$18.00',
		priceNote: 'Reserve with a $5 fully-refundable deposit',
		tagline: 'Feather-compatible 32-bit dev board in a 22 × 38 mm footprint.',
		summary:
			'A tiny, low-power development board built around a 32-bit ARM Cortex-M33 MCU, with USB-C, castellated edge pads, and a Feather-compatible pinout so it drops straight into existing projects.',
		boardColor: '#14432f',
		features: [
			'ARM Cortex-M33 @ 96 MHz — 512 KB flash / 192 KB SRAM',
			'USB-C for power and native USB data (no UART bridge)',
			'Castellated edge pads for direct SMD mounting',
			'On-board LiPo charger + JST-PH battery connector',
			'Feather-compatible 40-pin layout',
			'RGB status LED, reset and boot buttons',
		],
		specs: [
			['MCU', 'ARM Cortex-M33 @ 96 MHz'],
			['Memory', '512 KB flash · 192 KB SRAM'],
			['USB', 'USB-C · native USB 2.0'],
			['GPIO', '40-pin · Feather-compatible'],
			['Logic level', '3.3 V'],
			['Power', '3.3 V LDO · LiPo charger · 5 V USB'],
			['Dimensions', '22 × 38 mm'],
		],
		pinout: [
			['3V3', '3.3 V regulated output'],
			['GND', 'Ground'],
			['VBAT', 'LiPo battery input'],
			['USB+ / USB−', 'Native USB data pair'],
			['GPIO 0–29', 'Digital I/O, PWM, I²C, SPI, UART'],
			['A0–A5', 'Analog input / ADC'],
			['SCL / SDA', 'I²C bus (shared with GPIO)'],
		],
		bom: [
			['MCU', 'ARM Cortex-M33, QFN-48'],
			['Regulator', '3.3 V LDO, 600 mA'],
			['USB', 'USB-C receptacle, 16-pin'],
			['Charger', 'TP4056-class LiPo charger'],
			['Crystals', '12 MHz + 32.768 kHz'],
		],
		limitations: [
			'No on-board debugger — use an external SWD probe',
			'3.3 V I/O only — level-shift for 5 V logic',
			'Pre-production silicon; SDK is in beta',
		],
		docPath: '/docs/products/tiny-32/',
		buyLabel: 'Reserve yours',
	},
	{
		slug: 'logic-8',
		name: 'LOGIC-8',
		codename: 'TB-02',
		category: 'Test & measurement',
		status: 'notify',
		price: '$29.00',
		priceNote: 'Estimated — join the waitlist for launch',
		tagline: '8-channel USB logic analyzer / sniffer for SPI, I²C and UART.',
		summary:
			'A pocket 8-channel logic analyzer with 100 MS/s sampling, hardware protocol decoders, and a browser-based UI. No drivers, no install — plug in and decode SPI, I²C, UART, and parallel buses.',
		boardColor: '#1f3a5f',
		features: [
			'8 channels · 100 MS/s max sample rate',
			'Hardware decoders for SPI, I²C, UART, 1-Wire',
			'Cross-platform browser UI — no driver install',
			'External trigger input + pattern trigger',
			'Open firmware and protocol',
		],
		specs: [
			['Channels', '8 digital + 1 trigger'],
			['Sample rate', 'Up to 100 MS/s'],
			['Interface', 'USB-C (USB 2.0)'],
			['Input range', '1.8 V – 5.5 V'],
			['Buffer', '256 k samples per channel'],
			['Dimensions', '36 × 18 mm'],
		],
		pinout: [
			['CH0–CH7', 'Digital input channels'],
			['TRIG', 'External trigger input'],
			['GND', 'Ground (shared)'],
		],
		bom: [
			['FPGA/CPLD', 'Small programmable logic device'],
			['USB', 'USB-C receptacle'],
			['Buffer', 'Level-translating input buffer'],
			['Clock', '100 MHz oscillator'],
		],
		limitations: [
			'Logic analyzer only — no analog capture',
			'5.5 V max input; do not probe higher rails directly',
			'Not yet in production — specs may shift',
		],
		docPath: '/docs/products/logic-8/',
		buyLabel: 'Notify me',
	},
	{
		slug: 'sense-hat',
		name: 'SENSE-HAT',
		codename: 'TB-03',
		category: 'Sensor breakout',
		status: 'instock',
		price: '$12.00',
		priceNote: 'Small batch ready to ship',
		tagline: 'I²C environmental sensor breakout — temperature, humidity, pressure, light.',
		summary:
			'A compact I²C breakout that packs temperature, humidity, pressure, and ambient light sensing onto a single 20 × 20 mm board with a common 4-pin connector and selectable I²C address.',
		boardColor: '#3a2b4d',
		features: [
			'Temperature, humidity, pressure, and light in one board',
			'Standard 4-pin I²C (VIN / GND / SCL / SDA)',
			'Selectable I²C address via solder jumper',
			'3.3 V / 5 V tolerant with on-board regulator',
			'Qwiic/STEMMA-QT compatible connector',
		],
		specs: [
			['Sensors', 'Temp, humidity, pressure, ambient light'],
			['Bus', 'I²C · up to 400 kHz'],
			['Logic level', '3.3 V / 5 V'],
			['Connector', 'Qwiic / STEMMA-QT compatible'],
			['Dimensions', '20 × 20 mm'],
		],
		pinout: [
			['VIN', '2.7 V – 5.5 V input'],
			['GND', 'Ground'],
			['SCL', 'I²C clock'],
			['SDA', 'I²C data'],
			['ADDR', 'I²C address select (jumper)'],
			['INT', 'Interrupt output'],
		],
		bom: [
			['Sensor', 'Combined temp / humidity / pressure'],
			['Light', 'Ambient light sensor (I²C)'],
			['Regulator', '3.3 V LDO'],
			['Connector', 'Qwiic / STEMMA-QT'],
		],
		limitations: [
			'No on-board MCU — needs an I²C host',
			'Pressure sensor has ±1 hPa absolute accuracy',
			'Breakout only; no enclosure included',
		],
		docPath: '/docs/products/sense-hat/',
		buyLabel: 'Buy now',
	},
];

