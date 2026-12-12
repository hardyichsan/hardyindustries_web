import type { Category, Project, Service, Tutorial } from '@/lib/types'

/**
 * Dummy content ported from the approved mockup. Phase 2 replaces this file
 * with Payload collections; the shapes in lib/types.ts are the contract.
 */

export const categories: Category[] = [
  {
    key: 'iot',
    name: { id: 'IoT & Embedded', en: 'IoT & Embedded' },
    description: { id: 'ESP32, sensor, Modbus, MQTT', en: 'ESP32, sensors, Modbus, MQTT' },
    art: 'board',
  },
  {
    key: '3dp',
    name: { id: '3D Printing', en: '3D Printing' },
    description: { id: 'Enclosure, jig, part fungsional', en: 'Enclosures, jigs, functional parts' },
    art: 'print',
  },
  {
    key: 'laser',
    name: { id: 'Laser Cutting', en: 'Laser Cutting' },
    description: { id: 'Akrilik, MDF, panel, signage', en: 'Acrylic, MDF, panels, signage' },
    art: 'laser',
  },
  {
    key: 'lab',
    name: { id: 'Software & Home Lab', en: 'Software & Home Lab' },
    description: { id: 'Dashboard, server, otomasi', en: 'Dashboards, servers, automation' },
    art: 'rack',
  },
]

const loggerCode = `#include <WiFi.h>
#include <PubSubClient.h>
#include <ModbusMaster.h>
#include <SD.h>

#define RS485_DE 4          // DE/RE MAX485
ModbusMaster node;
WiFiClient net;
PubSubClient mqtt(net);

void preTx()  { digitalWrite(RS485_DE, HIGH); }
void postTx() { digitalWrite(RS485_DE, LOW);  }

void setup() {
  pinMode(RS485_DE, OUTPUT);
  Serial2.begin(9600, SERIAL_8N1, 16, 17);  // RX, TX
  node.begin(1, Serial2);                   // slave ID 1
  node.preTransmission(preTx);
  node.postTransmission(postTx);
  SD.begin(5);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  mqtt.setServer(MQTT_HOST, 1883);
}

void loop() {
  if (node.readHoldingRegisters(0x0000, 2) == node.ku8MBSuccess) {
    float t = node.getResponseBuffer(0) / 10.0;
    float h = node.getResponseBuffer(1) / 10.0;
    String js = "{\\"t\\":" + String(t) + ",\\"h\\":" + String(h) + "}";
    if (WiFi.status() == WL_CONNECTED && mqtt.connect("hi-logger")) {
      mqtt.publish("hardy/logger01", js.c_str());
    } else {
      File f = SD.open("/buffer.jsonl", FILE_APPEND);  // simpan saat offline
      f.println(js); f.close();
    }
  }
  delay(10000);
}`

const loggerTutorial: Tutorial = {
  story: {
    v1: {
      id: 'Arduino Nano + modul Ethernet. Jalan, tapi hang tiap 2-3 hari dan data hilang saat jaringan putus.',
      en: 'Arduino Nano + Ethernet module. It worked, but hung every 2-3 days and lost data whenever the network dropped.',
    },
    v2: {
      id: 'Pindah ke ESP32 dengan buffer SD card. 90 hari jalan tanpa restart dan tidak ada data hilang.',
      en: 'Moved to an ESP32 with an SD card buffer. 90 days without a restart and no lost data.',
    },
  },
  gallery: [
    { art: 'board', caption: { id: 'Board terpasang di panel', en: 'Board mounted in the panel' } },
    { art: 'print', caption: { id: 'Enclosure PETG', en: 'PETG enclosure' } },
    { art: 'sensor', caption: { id: 'Sensor di lapangan', en: 'Sensor in the field' } },
    { art: 'rack', caption: { id: 'Data masuk ke server', en: 'Data arriving at the server' } },
  ],
  bom: [
    { part: { id: 'ESP32 DevKit V1', en: 'ESP32 DevKit V1' }, spec: { id: 'WROOM-32, 4 MB flash', en: 'WROOM-32, 4 MB flash' }, qty: 1, price: 65000 },
    { part: { id: 'MAX485 module', en: 'MAX485 module' }, spec: { id: 'Transceiver RS485, 5 V', en: 'RS485 transceiver, 5 V' }, qty: 1, price: 12000 },
    { part: { id: 'Sensor SHT20 RS485', en: 'SHT20 RS485 sensor' }, spec: { id: 'Suhu & kelembapan, Modbus RTU', en: 'Temperature & humidity, Modbus RTU' }, qty: 1, price: 185000 },
    { part: { id: 'MicroSD module + 8 GB', en: 'MicroSD module + 8 GB' }, spec: { id: 'Buffer data saat offline', en: 'Offline data buffer' }, qty: 1, price: 38000 },
    { part: { id: 'HLK-PM01', en: 'HLK-PM01' }, spec: { id: 'AC 220 V ke DC 5 V', en: 'AC 220 V to DC 5 V' }, qty: 1, price: 45000 },
    { part: { id: 'Enclosure cetak 3D', en: '3D printed enclosure' }, spec: { id: 'PETG, file STL di bawah', en: 'PETG, STL file below' }, qty: 1, price: 75000 },
  ],
  wiring: {
    note: {
      id: '5 V dari HLK-PM01 ke VIN ESP32, VCC MAX485, dan VCC sensor',
      en: '5 V from the HLK-PM01 to ESP32 VIN, MAX485 VCC and sensor VCC',
    },
    pins: [
      { pin: 'GPIO16', to: 'MAX485 RO', fn: { id: 'RX Serial2', en: 'Serial2 RX' } },
      { pin: 'GPIO17', to: 'MAX485 DI', fn: { id: 'TX Serial2', en: 'Serial2 TX' } },
      { pin: 'GPIO4', to: 'MAX485 DE + RE', fn: { id: 'Arah kirim/terima', en: 'Transmit/receive direction' } },
      { pin: 'GPIO5', to: 'SD CS', fn: { id: 'Chip select SD', en: 'SD chip select' } },
      { pin: 'GPIO18/19/23', to: 'SD SCK/MISO/MOSI', fn: { id: 'Bus SPI', en: 'SPI bus' } },
    ],
  },
  code: { filename: 'logger01.ino', language: 'cpp', source: loggerCode },
  steps: [
    { title: { id: 'Siapkan sensor', en: 'Prepare the sensor' }, body: { id: 'Set slave ID sensor ke 1 dan baud rate 9600 lewat software bawaan pabrik.', en: 'Set the sensor slave ID to 1 and baud rate to 9600 with the vendor tool.' } },
    { title: { id: 'Rakit wiring', en: 'Wire it up' }, body: { id: 'Sambungkan ESP32, MAX485, dan modul SD sesuai diagram. A dan B ke terminal sensor.', en: 'Connect the ESP32, MAX485 and SD module as in the diagram. A and B go to the sensor terminal.' } },
    { title: { id: 'Upload firmware', en: 'Upload the firmware' }, body: { id: 'Isi WIFI_SSID, WIFI_PASS, MQTT_HOST di config.h lalu upload lewat Arduino IDE atau PlatformIO.', en: 'Fill WIFI_SSID, WIFI_PASS, MQTT_HOST in config.h and upload from Arduino IDE or PlatformIO.' } },
    { title: { id: 'Uji di serial monitor', en: 'Check the serial monitor' }, body: { id: 'Pastikan nilai suhu terbaca sebelum memasang ke enclosure.', en: 'Make sure the temperature reads correctly before closing the enclosure.' } },
    { title: { id: 'Pasang dan cek broker', en: 'Mount and check the broker' }, body: { id: 'Subscribe ke hardy/logger01 dari MQTT Explorer dan lihat data masuk tiap 10 detik.', en: 'Subscribe to hardy/logger01 in MQTT Explorer and watch data arrive every 10 seconds.' } },
  ],
  gotchas: [
    { title: { id: 'Data selalu timeout', en: 'Every request times out' }, body: { id: 'A dan B tertukar. Tukar kabelnya; tidak akan merusak modul.', en: 'A and B are swapped. Swap them; it will not damage the module.' } },
    { title: { id: 'Bacaan acak di kabel panjang', en: 'Random readings on long cables' }, body: { id: 'Pasang resistor terminasi 120 ohm di ujung bus jika kabel lebih dari 50 m.', en: 'Add a 120 ohm termination resistor at the bus end for runs over 50 m.' } },
    { title: { id: 'ESP32 reset saat Wi-Fi connect', en: 'ESP32 resets on Wi-Fi connect' }, body: { id: 'Lonjakan arus. Tambahkan kapasitor 470 µF di jalur 5 V.', en: 'Current spike. Add a 470 µF capacitor on the 5 V rail.' } },
  ],
  downloads: [
    { name: 'enclosure_v2.stl', size: '1,8 MB', href: '#' },
    { name: 'logger01_firmware.bin', size: '912 KB', href: '#' },
    { name: 'wiring.pdf', size: '240 KB', href: '#' },
  ],
}

export const projects: Project[] = [
  {
    slug: 'esp32-modbus-logger',
    category: 'iot',
    art: 'board',
    level: 2,
    buildTime: { id: '1 hari', en: '1 day' },
    cost: 'Rp 420.000',
    platform: 'ESP32',
    version: 'V2',
    title: { id: 'Data logger Modbus RTU ke MQTT dengan ESP32', en: 'Modbus RTU to MQTT data logger with ESP32' },
    summary: {
      id: 'Membaca sensor industri lewat RS485, mengirim data ke broker MQTT, dan tetap mencatat ke SD card saat Wi-Fi putus.',
      en: 'Reads industrial sensors over RS485, publishes to an MQTT broker, and keeps logging to SD card when Wi-Fi drops.',
    },
    tutorial: loggerTutorial,
  },
  {
    slug: 'enclosure-ip65',
    category: '3dp',
    art: 'print',
    level: 1,
    buildTime: { id: '6 jam', en: '6 hours' },
    cost: 'Rp 85.000',
    platform: 'PETG',
    version: 'V3',
    title: { id: 'Enclosure sensor outdoor cetak 3D, tahan hujan', en: 'Rain-proof 3D printed outdoor sensor enclosure' },
    summary: {
      id: 'Desain parametrik dengan gasket TPU dan cable gland M16, diuji semprot air 30 menit.',
      en: 'Parametric design with a TPU gasket and M16 cable gland, tested under 30 minutes of water spray.',
    },
  },
  {
    slug: 'panel-hmi-akrilik',
    category: 'laser',
    art: 'laser',
    level: 1,
    buildTime: { id: '3 jam', en: '3 hours' },
    cost: 'Rp 120.000',
    platform: 'Akrilik 3 mm',
    version: 'V1',
    title: { id: 'Box panel akrilik finger-joint untuk HMI 7 inci', en: 'Finger-joint acrylic panel box for a 7-inch HMI' },
    summary: {
      id: 'File DXF siap potong, toleransi kerf 0,15 mm, dan bracket DIN rail.',
      en: 'Cut-ready DXF, 0.15 mm kerf allowance, and a DIN rail bracket.',
    },
  },
  {
    slug: 'homelab-grafana',
    category: 'lab',
    art: 'rack',
    level: 2,
    buildTime: { id: '1 hari', en: '1 day' },
    cost: 'Rp 2.100.000',
    platform: 'Mini PC + Docker',
    version: 'V2',
    title: { id: 'Home lab monitoring: Mosquitto, InfluxDB, dan Grafana', en: 'Home lab monitoring: Mosquitto, InfluxDB and Grafana' },
    summary: {
      id: 'Satu docker-compose untuk menampung data semua sensor rumah dan workshop.',
      en: 'One docker-compose stack that collects every sensor in the house and workshop.',
    },
  },
  {
    slug: 'esp32-pm25',
    category: 'iot',
    art: 'sensor',
    level: 1,
    buildTime: { id: '4 jam', en: '4 hours' },
    cost: 'Rp 310.000',
    platform: 'ESP32',
    version: 'V1',
    title: { id: 'Monitor kualitas udara PM2.5 dengan layar e-ink', en: 'PM2.5 air quality monitor with an e-ink display' },
    summary: {
      id: 'Sensor laser PMS5003, baterai 18650, dan update tiap 5 menit agar hemat daya.',
      en: 'PMS5003 laser sensor, 18650 battery, and 5-minute updates to save power.',
    },
  },
  {
    slug: 'jig-solder',
    category: '3dp',
    art: 'jig',
    level: 1,
    buildTime: { id: '2 jam', en: '2 hours' },
    cost: 'Rp 40.000',
    platform: 'PLA',
    version: 'V2',
    title: { id: 'Jig solder header untuk produksi batch PCB', en: 'Header soldering jig for batch PCB production' },
    summary: {
      id: 'Menahan 6 board sekaligus agar pin header tegak lurus. Waktu solder turun separuh.',
      en: 'Holds six boards at once so headers stay square. Soldering time cut in half.',
    },
  },
]

export const services: Service[] = [
  {
    key: 'iot',
    art: 'board',
    name: { id: 'Custom IoT device', en: 'Custom IoT devices' },
    price: 'Rp 750.000',
    description: {
      id: 'Logger, gateway Modbus/MQTT, monitoring sensor, dashboard. Termasuk firmware dan dokumentasi.',
      en: 'Loggers, Modbus/MQTT gateways, sensor monitoring, dashboards. Firmware and documentation included.',
    },
    highlights: {
      id: ['Desain skematik dan PCB', 'Firmware ESP32/STM32', 'Integrasi ke dashboard'],
      en: ['Schematic and PCB design', 'ESP32/STM32 firmware', 'Dashboard integration'],
    },
  },
  {
    key: '3dp',
    art: 'print',
    name: { id: 'Jasa 3D printing', en: '3D printing' },
    price: 'Rp 1.500/gram',
    description: {
      id: 'PLA, PETG, TPU, ABS. Prototipe sampai produksi batch kecil.',
      en: 'PLA, PETG, TPU, ABS. Prototypes to small batch runs.',
    },
    highlights: {
      id: ['Cek file dan orientasi cetak', 'Pilihan infill dan material', 'Finishing opsional'],
      en: ['File and orientation check', 'Infill and material options', 'Optional finishing'],
    },
  },
  {
    key: 'laser',
    art: 'laser',
    name: { id: 'Laser cutting', en: 'Laser cutting' },
    price: 'Rp 25.000/menit',
    description: {
      id: 'Akrilik, MDF, plywood. Potong dan grafir untuk panel, box, dan signage.',
      en: 'Acrylic, MDF, plywood. Cutting and engraving for panels, boxes and signage.',
    },
    highlights: {
      id: ['File DXF/SVG/AI', 'Grafir logo dan label', 'Rakit opsional'],
      en: ['DXF/SVG/AI files', 'Logo and label engraving', 'Optional assembly'],
    },
  },
  {
    key: 'design',
    art: 'jig',
    name: { id: 'Jasa desain', en: 'Design' },
    price: 'Rp 300.000',
    description: {
      id: 'Desain 3D CAD, enclosure, dan file siap produksi untuk printer atau laser.',
      en: '3D CAD, enclosure design and production-ready files for printing or laser.',
    },
    highlights: {
      id: ['Revisi 2 kali', 'File STEP/STL/DXF', 'Render produk'],
      en: ['Two revisions', 'STEP/STL/DXF files', 'Product renders'],
    },
  },
]

export const getCategory = (key: string) => categories.find((c) => c.key === key)
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
