import { ChecklistItem, HardwareItem, TroubleshootingItem, TableStatusInfo, TrainingStep } from '../types';

export const MANUAL_META = {
  title: "AXIONIK Store Installation Guide",
  subtitle: "SHOPPERS STOP Edition — Fashion Retail WiFi Ordering",
  version: "1.0",
  date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric', day: 'numeric' }),
  client: "Shoppers Stop Ltd.",
  vendor: "AXIONIK Tech Solutions",
  documentCode: "AXK-SS-INST-2026-V1",
  supportHotline: "+91 (022) 6180-2900 / support@axionik.io",
  emergencyWhatsapp: "+91 98200 12345"
};

export const HARDWARE_LIST: HardwareItem[] = [
  {
    component: "ESP32 DevKit v1",
    purpose: "WiFi captive portal broadcaster, DNS interceptor & offline redirect engine",
    cost: "₹350 - ₹500",
    whereToBuy: "Amazon.in, Robu.in, ElectronicsComp"
  },
  {
    component: "USB Data Cable (Micro-USB)",
    purpose: "Flashing firmware from laptop & continuous 5V power supply feed",
    cost: "₹100",
    whereToBuy: "Any local mobile store or Amazon"
  },
  {
    component: "5V 2A USB Adapter",
    purpose: "Stable power supply source for continuous 24/7 ESP32 operation",
    cost: "₹0 (Use spare smartphone charger)",
    whereToBuy: "Store spare inventory / Amazon"
  },
  {
    component: "Android / iPad Tablet (8\"+)",
    purpose: "Cashier & Floor Store Manager interactive dashboard for live order tracking",
    cost: "₹8,000 - ₹15,000",
    whereToBuy: "Amazon, Flipkart, Reliance Digital"
  },
  {
    component: "Optional: TV/Monitor (32\"+)",
    purpose: "Kitchen / Apparel Alteration & Fitting Room queue display board",
    cost: "₹10,000+",
    whereToBuy: "Local electronics store / Croma"
  }
];

export const TROUBLESHOOTING_LIST: TroubleshootingItem[] = [
  {
    problem: "Portal won't open automatically on phone",
    cause: "DNS request was not captured or phone cached previous cellular DNS settings.",
    fix: "Verify ESP32 is powered via blue LED. Disconnect & reconnect to 'ShoppersStop_FreeWiFi', or manually open browser and navigate to '192.168.4.1' or 'http://logout.com'.",
    category: "Connectivity"
  },
  {
    problem: "Phone shows 'No Internet Access' warning",
    cause: "Normal operating behavior for isolated captive portal hardware without WAN uplink.",
    fix: "Instruct customer to tap 'Keep Connected' or 'Use As Is'. The AXIONIK ordering portal operates locally without requiring external internet.",
    category: "Connectivity"
  },
  {
    problem: "Customer order form won't submit / spins endlessly",
    cause: "Backend Cloud API URL misconfigured in ESP32 firmware or store firewall blocking outbound port 443.",
    fix: "Verify backend HTTPS endpoint in ESP32 config header. Ensure store network permits outbound HTTPS traffic to *.axionik.io.",
    category: "Backend API"
  },
  {
    problem: "Orders not appearing on Tablet Dashboard",
    cause: "Firebase Service Account key expired, token desynced, or tablet lost local WiFi connection.",
    fix: "Refresh tablet browser page (F5 or pull down). Re-upload Firebase service key in Dashboard Settings if issue persists.",
    category: "Dashboard"
  },
  {
    problem: "Dashboard feels slow / 30s delay on initial order",
    cause: "Cloud server instance cold start on cloud hosting free-tier after period of inactivity.",
    fix: "Wait 20-30 seconds for warm-up or upgrade store subscription to AXIONIK Enterprise Dedicated Instance.",
    category: "Performance"
  },
  {
    problem: "Multiple customers report lag when connecting together",
    cause: "ESP32 DevKit v1 concurrent connection ceiling reached (maximum 10 simultaneous captive portal requests).",
    fix: "Upgrade to ESP32-S3 dual-core hardware or switch to Router-Integrated captive portal mode (Option B) for high-density stores.",
    category: "Hardware"
  }
];

export const TABLE_STATUSES: TableStatusInfo[] = [
  {
    code: "EMPTY",
    name: "Empty / Free",
    colorClass: "bg-emerald-500",
    hex: "#10B981",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-300",
    textColor: "text-emerald-600",
    description: "Table / Fitting Section is available for new customer seating.",
    actionRequired: "Ready for assignment. Tap to register customer name."
  },
  {
    code: "SEATED",
    name: "Customer Seated",
    colorClass: "bg-amber-400",
    hex: "#FBBF24",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-300",
    textColor: "text-amber-600",
    description: "Customer is connected to portal and browsing merchandise/menu.",
    actionRequired: "Assigned. Monitor if assistance or fitting items requested."
  },
  {
    code: "ORDERED",
    name: "New Order Placed",
    colorClass: "bg-rose-500",
    hex: "#F43F5E",
    badgeBg: "bg-rose-100 text-rose-800 border-rose-300",
    textColor: "text-rose-600",
    description: "New order or trial request submitted by customer via phone portal.",
    actionRequired: "High priority! Tap to accept and route items to dispatch."
  },
  {
    code: "PREPARING",
    name: "Preparing Items",
    colorClass: "bg-indigo-500",
    hex: "#6366F1",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-300",
    textColor: "text-indigo-600",
    description: "Store associate or kitchen staff is picking / preparing items.",
    actionRequired: "In progress. Mark 'Ready' when items are packed / cooked."
  },
  {
    code: "READY",
    name: "Ready for Delivery",
    colorClass: "bg-purple-500",
    hex: "#A855F7",
    badgeBg: "bg-purple-100 text-purple-800 border-purple-300",
    textColor: "text-purple-600",
    description: "Items prepared & waiting on tray or pickup counter.",
    actionRequired: "Deliver items to customer table/lounge. Tap 'Mark Served'."
  },
  {
    code: "BILL_PENDING",
    name: "Bill / Served",
    colorClass: "bg-orange-500",
    hex: "#F97316",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-300",
    textColor: "text-orange-600",
    description: "Customer served. Awaiting payment at table or checkout POS.",
    actionRequired: "Collect Cash, swipe Card, or scan UPI. Tap 'Mark Paid'."
  },
  {
    code: "PAID",
    name: "Paid / Cleared",
    colorClass: "bg-slate-400",
    hex: "#94A3B8",
    badgeBg: "bg-slate-100 text-slate-800 border-slate-300",
    textColor: "text-slate-600",
    description: "Payment complete. Transaction recorded in daily ledger.",
    actionRequired: "Sanitize & clear table. Tap 'Clear Table' to reset to Green."
  }
];

export const ONBOARDING_CHECKLIST: ChecklistItem[] = [
  {
    id: "chk-1",
    step: 1,
    task: "Verify hardware package receipt (ESP32, power supply, USB cable, Tablet)",
    role: "Store Owner",
    timeline: "Day 1",
    category: "Hardware",
    description: "Unpack all hardware components and check against the bill of materials."
  },
  {
    id: "chk-2",
    step: 2,
    task: "Mount ESP32 hardware centrally within 3 meters of main router",
    role: "AXIONIK Team",
    timeline: "Day 1",
    category: "Hardware",
    description: "Position unit at elevated height (1.5m - 2m) free from metal obstructions."
  },
  {
    id: "chk-3",
    step: 3,
    task: "Connect ESP32 to continuous 5V 2A power adapter and verify LED status",
    role: "Store Owner",
    timeline: "Day 1",
    category: "Hardware",
    description: "Red power LED should remain solid. Blue activity LED will blink during boot."
  },
  {
    id: "chk-4",
    step: 4,
    task: "Flash AXIONIK captive portal firmware with store-specific credentials",
    role: "AXIONIK Team",
    timeline: "Day 2",
    category: "Software",
    description: "Upload code compiled with store ID, SSID 'ShoppersStop_FreeWiFi', and API endpoints."
  },
  {
    id: "chk-5",
    step: 5,
    task: "Configure router SSID & Walled Garden rules (Options B/C if applicable)",
    role: "AXIONIK Team",
    timeline: "Day 2",
    category: "Network",
    description: "Add mandatory bypass domains for iOS captive detection and Firebase API endpoints."
  },
  {
    id: "chk-6",
    step: 6,
    task: "Test captive portal splash page popup on iOS (iPhone) devices",
    role: "Joint",
    timeline: "Day 3",
    category: "Network",
    description: "Verify Apple Captive Network Assistant automatically pops up within 3 seconds of connecting."
  },
  {
    id: "chk-7",
    step: 7,
    task: "Test captive portal splash page notification on Android devices",
    role: "Joint",
    timeline: "Day 3",
    category: "Network",
    description: "Verify 'Sign in to Wi-Fi network' notification triggers automatically."
  },
  {
    id: "chk-8",
    step: 8,
    task: "Setup tablet browser shortcut to AXIONIK Store Manager Dashboard",
    role: "AXIONIK Team",
    timeline: "Day 4",
    category: "Software",
    description: "Bookmark store dashboard URL, save credentials, and pin application to home screen."
  },
  {
    id: "chk-9",
    step: 9,
    task: "Configure floor map layout, section names, and table/lounge numbers",
    role: "Store Owner",
    timeline: "Day 4",
    category: "Software",
    description: "Match digital table grid to physical store sections (Menswear, Ladies Fashion, Cafe, Fitting Rooms)."
  },
  {
    id: "chk-10",
    step: 10,
    task: "Upload digital catalog items, price list, and active promotional banners",
    role: "AXIONIK Team",
    timeline: "Day 5",
    category: "Software",
    description: "Ensure stock items, trial request flags, and prices match store POS master data."
  },
  {
    id: "chk-11",
    step: 11,
    task: "Conduct 15-Minute Staff Training Walkthrough with all shift supervisors",
    role: "Joint",
    timeline: "Day 5",
    category: "Training",
    description: "Walk staff through Minutes 0-15 script, practicing order handling and table color transitions."
  },
  {
    id: "chk-12",
    step: 12,
    task: "Distribute Quick Reference Cards (Pocket-Sized) to billing & floor staff",
    role: "Store Owner",
    timeline: "Day 6",
    category: "Training",
    description: "Print and laminate Cards 1, 2, and 3; place Card 3 near Cashier POS."
  },
  {
    id: "chk-13",
    step: 13,
    task: "Place QR Code table tent cards & window stickers near entrance and lounge",
    role: "Store Owner",
    timeline: "Day 6",
    category: "Hardware",
    description: "Ensure clear signage instructing shoppers: 'Connect to ShoppersStop_FreeWiFi to Order & Browse'."
  },
  {
    id: "chk-14",
    step: 14,
    task: "Execute end-to-end dry run test order (Order → Kitchen → Serve → Pay)",
    role: "Joint",
    timeline: "Day 7",
    category: "Go-Live",
    description: "Simulate real customer workflow, print receipt, and clear test record from daily ledger."
  },
  {
    id: "chk-15",
    step: 15,
    task: "Sign off Onboarding Protocol & declare store LIVE on AXIONIK Network",
    role: "Joint",
    timeline: "Day 7",
    category: "Go-Live",
    description: "Formal sign-off between Store General Manager and AXIONIK Lead Technical Engineer."
  }
];

export const STAFF_TRAINING_STEPS: TrainingStep[] = [
  {
    timeframe: "MINUTE 0 - 2",
    title: "System Purpose & Concept Overview",
    duration: "2 Minutes",
    objective: "Understand how AXIONIK turns store WiFi into an instant self-ordering and catalog portal.",
    script: "Welcome team! AXIONIK is our new self-ordering and express check-out kiosk system running directly over store Wi-Fi. Customers connect to 'ShoppersStop_FreeWiFi' on their phones, and an instant portal opens automatically—no app installation required! They can browse merchandise, order food/beverages, or request trial fitting items. All incoming orders show up instantly on this tablet dashboard right at our cashier counter.",
    actionItems: [
      "Explain zero-friction mobile access (no app store download).",
      "Show how customer orders feed directly to store tablet in real time.",
      "Emphasize queue reduction and higher average basket values."
    ],
    trainerTips: "Hold up a mobile phone to demonstrate how fast the captive portal opens without entering passwords."
  },
  {
    timeframe: "MINUTE 2 - 5",
    title: "Understanding the Dashboard & Table Colors",
    duration: "3 Minutes",
    objective: "Master reading the store floor plan and visual color state indicators on the dashboard.",
    script: "Take a look at the tablet screen. This is our live Floor Map layout showing every lounge and fitting table in the store. Each box represents a physical table or fitting lounge, and its color tells us its exact status at a glance: GREEN means empty; YELLOW means a customer is seated; RED means a new order is waiting; INDIGO means items are being picked or cooked; PURPLE means ready for delivery; ORANGE means bill is pending; and GRAY means paid and waiting to be cleared.",
    actionItems: [
      "Point to each color block on the tablet display.",
      "Demonstrate receiving a new customer alert popup on screen.",
      "Show how tapping 'Assign Table' changes status from Green to Yellow."
    ],
    trainerTips: "Test staff by pointing to random colors on screen and asking: 'What does Red mean?' (Answer: New Order waiting!)."
  },
  {
    timeframe: "MINUTE 5 - 8",
    title: "Processing & Fulfilling Customer Orders",
    duration: "3 Minutes",
    objective: "Learn the step-by-step order fulfillment workflow from order placement to serving.",
    script: "When a customer places an order on their phone, the table block flashes RED with an audible chime! Tap the red block to view ordered items (e.g., 1x Denim Jacket - M, 1x Espresso). Next, tap 'Start Preparing'—the block turns INDIGO so everyone knows staff is on it. Once kitchen or stockroom delivers the items to your counter, tap 'Mark Ready'—it turns PURPLE. Take the tray or items to the table, and tap 'Mark Served'—it turns ORANGE.",
    actionItems: [
      "Simulate receiving a 2-item fashion trial or beverage order.",
      "Demonstrate the status progression: Red → Indigo → Purple → Orange.",
      "Show where special customer instructions or size notes appear on screen."
    ],
    trainerTips: "Stress speed: Red orders should be accepted within 30 seconds of ringing."
  },
  {
    timeframe: "MINUTE 8 - 11",
    title: "Payment Processing & Table Clearing",
    duration: "3 Minutes",
    objective: "Handle counter settlement via Cash, Card, or UPI, print receipts, and reset tables.",
    script: "When the customer comes to the cashier counter or requests bill at table, their table block is ORANGE (Bill Pending). Tap the table to open settlement window. Select their chosen payment method: Cash, Card, or UPI QR code. Once payment is confirmed on POS, click 'Mark Paid'—the table turns GRAY. Print receipt if requested. After customer leaves and table is sanitized, tap 'Clear Table'—the block turns GREEN again, ready for the next guest!",
    actionItems: [
      "Demonstrate Cash tender change calculation.",
      "Demonstrate UPI QR code display on tablet for customer scanning.",
      "Show how 'Clear Table' resets state to Green (Empty)."
    ],
    trainerTips: "Remind staff: Never clear a table until it is physically cleaned and ready for the next customer."
  },
  {
    timeframe: "MINUTE 11 - 14",
    title: "Handling On-Floor Customer Connectivity Questions",
    duration: "3 Minutes",
    objective: "Equip staff to confidently resolve customer WiFi connection issues on the store floor.",
    script: "Shoppers may occasionally ask for help connecting. Here are the 3 golden rules: 1. If portal doesn't open automatically, tell them: 'Please open Safari or Chrome and type 192.168.4.1 or google.com'. 2. If their phone says 'No Internet', reassure them: 'That is normal for our secure store portal—just tap Keep Connected!' 3. If they want to order more items later, tell them to re-open browser tab.",
    actionItems: [
      "Roleplay customer query: 'My phone says No Internet!'",
      "Roleplay customer query: 'Where do I enter WiFi password?' (Answer: Open portal, no password needed!).",
      "Practice directing customer to QR code table tent cards."
    ],
    trainerTips: "Keep responses warm and reassuring. Mention that no personal phone data or password is required."
  },
  {
    timeframe: "MINUTE 14 - 15",
    title: "Emergency Protocols & Support Contacts",
    duration: "1 Minute",
    objective: "Know quick troubleshooting steps and emergency escalation support contacts.",
    script: "If the tablet screen ever freezes, simply pull down from top of screen or press F5 to reload. If orders stop syncing, verify Wi-Fi icon at top right. For any persistent system issue, do not panic! Refer to Emergency Card #3 posted right next to POS or call AXIONIK 24/7 Store Support at +91 (022) 6180-2900 or WhatsApp +91 98200 12345.",
    actionItems: [
      "Point out physical location of Card 3 emergency sticky note.",
      "Demonstrate page reload gesture on tablet.",
      "Conclude session with Q&A."
    ],
    trainerTips: "Ensure all staff members have saved the emergency WhatsApp support number on store mobile."
  }
];

export const ARDUINO_ESP32_CODE = `/**
 * AXIONIK Captive Portal Firmware - Shoppers Stop Edition v1.0
 * Hardware Target: ESP32 DevKit v1
 * Board: ESP32 Dev Module (Partition Scheme: Minimal SPIFFS / 1.9MB APP)
 */

#include <WiFi.h>
#include <DNSServer.h>
#include <WebServer.h>

const byte DNS_PORT = 53;
IPAddress apIP(192, 168, 4, 1);
DNSServer dnsServer;
WebServer server(80);

const char* SSID_NAME = "ShoppersStop_FreeWiFi";
const char* BACKEND_URL = "https://app.axionik.io/api/v1/shoppers-stop";

const char PORTAL_HTML[] PROGMEM = R"rawliteral(
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shoppers Stop WiFi Portal</title>
  <style>
    body { font-family: sans-serif; background: #f8fafc; margin: 0; padding: 20px; text-align: center; }
    .card { background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); max-width: 360px; margin: auto; }
    .logo { background: #C41E3A; color: white; width: 48px; height: 48px; line-height: 48px; font-weight: bold; font-size: 24px; border-radius: 8px; margin: 0 auto 16px; }
    h2 { color: #0f172a; margin: 0 0 8px; font-size: 20px; }
    p { color: #64748b; font-size: 14px; margin-bottom: 20px; }
    .btn { display: block; background: #C41E3A; color: white; text-decoration: none; padding: 14px; border-radius: 8px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">A</div>
    <h2>SHOPPERS STOP</h2>
    <p>Welcome to Express WiFi Self-Ordering & Fashion Lounge Portal.</p>
    <a href="https://app.axionik.io/ss-store" class="btn">ENTER PORTAL</a>
  </div>
</body>
</html>
)rawliteral";

void handleRoot() {
  server.send(200, "text/html", PORTAL_HTML);
}

void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_AP);
  WiFi.softAPConfig(apIP, apIP, IPAddress(255, 255, 255, 0));
  WiFi.softAP(SSID_NAME);

  // Captive DNS routing - redirect all incoming DNS queries to ESP32 IP
  dnsServer.start(DNS_PORT, "*", apIP);

  server.on("/", handleRoot);
  server.onNotFound(handleRoot); // Captive portal fallback
  server.begin();
  
  Serial.println("AXIONIK Captive Portal Initialized.");
  Serial.print("AP SSID: "); Serial.println(SSID_NAME);
  Serial.print("Gateway IP: "); Serial.println(apIP);
}

void loop() {
  dnsServer.processNextRequest();
  server.handleClient();
}
`;
