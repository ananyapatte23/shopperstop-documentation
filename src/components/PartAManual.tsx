import React, { useState } from 'react';
import { HARDWARE_LIST, TROUBLESHOOTING_LIST, TABLE_STATUSES, ONBOARDING_CHECKLIST, ARDUINO_ESP32_CODE } from '../data/manualData';
import { Copy, Check, Server, Wifi, Smartphone, Tablet, ArrowRight, ShieldAlert, CheckSquare, Zap, ExternalLink, HelpCircle, FileCode, CheckCircle2 } from 'lucide-react';

interface PartAManualProps {
  searchQuery?: string;
  onNavigateToSimulator?: () => void;
}

export const PartAManual: React.FC<PartAManualProps> = ({ onNavigateToSimulator }) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(ARDUINO_ESP32_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div id="part-a-section" className="space-y-12 text-slate-800">

      {/* SECTION 2: SYSTEM OVERVIEW */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            2
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Overview</h2>
            <p className="text-xs text-slate-500">Captive Portal Architecture & Operational Flow</p>
          </div>
        </div>

        <div className="bg-red-50/80 border-l-4 border-[#C41E3A] p-4 rounded-r-xl mb-8">
          <h3 className="text-base font-bold text-slate-900 mb-1">
            "Turn your store WiFi into a self-ordering kiosk"
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            AXIONIK captures guest Wi-Fi connection attempts at the hardware gateway level. When a customer joins <strong>ShoppersStop_FreeWiFi</strong>, their smartphone DNS requests are intercepted, instantly opening the Shoppers Stop express catalog portal. Customers browse fashion merchandise, select apparel sizes for trial, or order beverages directly from their phones—eliminating queue friction entirely.
          </p>
        </div>

        {/* 3-Layer Visual Diagram */}
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 text-center">
          3-Layer Data Flow Architecture
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mb-2">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase text-amber-700 tracking-wider">Layer 1</span>
            <h4 className="font-bold text-slate-900 text-sm mt-1">Customer Phone</h4>
            <p className="text-[11px] text-slate-500 mt-1">Connects to SSID. Auto-launches iOS/Android splash screen.</p>
          </div>

          <div className="flex items-center justify-center text-slate-400 hidden md:flex">
            <ArrowRight className="w-6 h-6 text-[#C41E3A]" />
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-red-100 text-[#C41E3A] rounded-full flex items-center justify-center mb-2">
              <Wifi className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase text-red-700 tracking-wider">Layer 2</span>
            <h4 className="font-bold text-slate-900 text-sm mt-1">ESP32 Hardware</h4>
            <p className="text-[11px] text-slate-500 mt-1">Captive DNS interception. Redirects to web portal endpoint.</p>
          </div>

          <div className="flex items-center justify-center text-slate-400 hidden md:flex">
            <ArrowRight className="w-6 h-6 text-[#C41E3A]" />
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mb-2">
              <Server className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase text-blue-700 tracking-wider">Layer 3</span>
            <h4 className="font-bold text-slate-900 text-sm mt-1">Cloud Backend</h4>
            <p className="text-[11px] text-slate-500 mt-1">Processes order payload, pushes state to Firebase DB.</p>
          </div>

          <div className="flex items-center justify-center text-slate-400 hidden md:flex">
            <ArrowRight className="w-6 h-6 text-[#C41E3A]" />
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mb-2">
              <Tablet className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase text-emerald-700 tracking-wider">Layer 4</span>
            <h4 className="font-bold text-slate-900 text-sm mt-1">Store Dashboard</h4>
            <p className="text-[11px] text-slate-500 mt-1">Real-time alert on Cashier Tablet. Staff accepts & serves.</p>
          </div>
        </div>

        {/* ASCII Data Flow Diagram Box */}
        <div className="bg-slate-900 text-slate-200 p-5 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto shadow-inner mb-8">
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-2">// System Data Flow Matrix</p>
          <pre>{`[CUSTOMER PHONE] --(Wi-Fi 802.11 b/g/n)--> [ESP32 CAPTIVE NODE (192.168.4.1)]
       |                                                |
       |-- DNS Query: google.com                       |-- Intercepts DNS -> Returns 192.168.4.1
       |-- HTTP Request: Captive Portal Splash           |-- Serves Shoppers Stop Portal HTML
       v                                                v
[SECURE HTTPS REST API] <---------------------- [PORTAL SUBMIT ACTION]
       |
       v
[CLOUD FIREBASE REALTIME DB] =====(WebSocket)=====> [CASHIER TABLET DASHBOARD]
                                                         |
                                                         v
                                                [STAFF FULFILLMENT & POS]`}</pre>
        </div>

        {/* Key Benefits Grid */}
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
          Key Store Benefits
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
            <Zap className="w-5 h-5 text-amber-500 mb-2" />
            <h4 className="font-bold text-slate-900 text-sm">Faster Checkout</h4>
            <p className="text-xs text-slate-600 mt-1">Customers select trial items or express payment on phone, reducing counter wait times by 65%.</p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
            <Zap className="w-5 h-5 text-[#C41E3A] mb-2" />
            <h4 className="font-bold text-slate-900 text-sm">Higher Basket Value</h4>
            <p className="text-xs text-slate-600 mt-1">Digital catalog banners showcase complementary accessories and active bundle offers.</p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
            <Zap className="w-5 h-5 text-blue-500 mb-2" />
            <h4 className="font-bold text-slate-900 text-sm">Data Capture</h4>
            <p className="text-xs text-slate-600 mt-1">Captures verified customer mobile numbers & opt-in consent for Shoppers Stop First Citizen rewards.</p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
            <Zap className="w-5 h-5 text-emerald-500 mb-2" />
            <h4 className="font-bold text-slate-900 text-sm">Zero Billing Queue</h4>
            <p className="text-xs text-slate-600 mt-1">Peak weekend sales rushes handled smoothly with lounge self-checkout capabilities.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: HARDWARE REQUIREMENTS */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            3
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Hardware Requirements</h2>
            <p className="text-xs text-slate-500">Bill of Materials, Cost Estimates & Sourcing</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 mb-6">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Component</th>
                <th className="py-3 px-4">Purpose in Store Setup</th>
                <th className="py-3 px-4">Cost (INR)</th>
                <th className="py-3 px-4">Where to Buy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-medium text-slate-700">
              {HARDWARE_LIST.map((hw, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#C41E3A]"></span>
                    <span>{hw.component}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{hw.purpose}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{hw.cost}</td>
                  <td className="py-3.5 px-4 text-slate-500">{hw.whereToBuy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 flex items-start space-x-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Hardware Procurement Note:</strong> Ensure the USB micro cable purchased supports data transmission lines (not power-only cables), as data connectivity is mandatory for flashing the firmware from your setup laptop.
          </div>
        </div>
      </section>

      {/* SECTION 4: INSTALLATION OPTION A - ESP32 ADD-ON */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            4
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Installation Option A: ESP32 Add-On Node</h2>
            <p className="text-xs text-slate-500">Best for: Small to Medium standalone stores with existing unmanaged WiFi</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <span className="bg-[#C41E3A] text-white text-xs px-2 py-0.5 rounded font-bold">Step 1</span>
                <span>Flash ESP32 DevKit Board (Arduino IDE Setup)</span>
              </h3>
              <button
                onClick={handleCopyCode}
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied Code!' : 'Copy ESP32 Firmware C++'}</span>
              </button>
            </div>

            <ol className="list-decimal list-inside text-xs text-slate-700 space-y-1.5 mb-4">
              <li>Open Arduino IDE 2.x on your technical laptop. Navigate to <code>File → Preferences</code>.</li>
              <li>Add ESP32 Board Manager URL: <code>https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json</code></li>
              <li>Go to <code>Tools → Board → Boards Manager</code>, search <code>esp32</code> by Espressif Systems and install.</li>
              <li>Select Board: <code>ESP32 Dev Module</code>, Port: <code>COM / /dev/cu.usbserial</code>, Partition: <code>Minimal SPIFFS (1.9MB APP)</code>.</li>
              <li>Paste the firmware C++ code below and click <strong>Upload (Ctrl+U)</strong> while holding down the ESP32 <code>BOOT</code> button.</li>
            </ol>

            {/* Code snippet display */}
            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl text-[11px] font-mono overflow-x-auto border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 text-[10px] pb-2 border-b border-slate-800 mb-2">
                <span>axionik_shopperstop_captive.ino</span>
                <span>ESP32 Arduino C++</span>
              </div>
              <pre className="text-slate-300 max-h-52 overflow-y-auto">{ARDUINO_ESP32_CODE}</pre>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 flex items-center space-x-2">
              <span className="bg-[#C41E3A] text-white text-xs px-2 py-0.5 rounded font-bold">Step 2</span>
              <span>Configure Store Identity & Backend Parameters</span>
            </h3>
            <p className="text-xs text-slate-600 mb-2">
              Before flashing, update the constant variables at the top of the header:
            </p>
            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
              <li><code>SSID_NAME</code>: Set strictly to <code>ShoppersStop_FreeWiFi</code></li>
              <li><code>BACKEND_URL</code>: Set to your store's assigned HTTPS cloud endpoint (e.g. <code>https://app.axionik.io/api/v1/store-mumbai-04</code>)</li>
              <li><code>DNS_PORT</code>: Keep locked at <code>53</code> for captive packet redirection.</li>
            </ul>
          </div>

          {/* Step 3 */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 flex items-center space-x-2">
              <span className="bg-[#C41E3A] text-white text-xs px-2 py-0.5 rounded font-bold">Step 3</span>
              <span>Physical Placement & Power Mounting</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mount the ESP32 hardware centrally on the main retail sales floor or fashion lounge area, strictly within <strong>3 meters line-of-sight</strong> of the store's primary internet access point router. Plug into the 5V 2A adapter continuously. Ensure the red power LED remains solid red.
            </p>
          </div>

          {/* Step 4 */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 flex items-center space-x-2">
              <span className="bg-[#C41E3A] text-white text-xs px-2 py-0.5 rounded font-bold">Step 4</span>
              <span>Test Portal Interception on Mobile Devices</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">🍎 iOS (iPhone / iPad) Test:</span>
                Connect to <em>ShoppersStop_FreeWiFi</em>. The Apple Captive Network Assistant window should slide up automatically within 3 seconds, displaying the Shoppers Stop branding splash page.
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">🤖 Android Test:</span>
                Connect to <em>ShoppersStop_FreeWiFi</em>. A system notification banner stating "Sign in to Wi-Fi network" should appear. Tapping it opens the full browser ordering window.
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 flex items-center space-x-2">
              <span className="bg-[#C41E3A] text-white text-xs px-2 py-0.5 rounded font-bold">Step 5</span>
              <span>Connect & Pair Cashier Tablet Dashboard</span>
            </h3>
            <p className="text-xs text-slate-600 mb-2">
              Open Chrome browser on the Cashier Tablet (8"+) and navigate to <code>https://app.axionik.io/dashboard</code>. Log in using store manager credentials to pair live websocket updates.
            </p>
            {onNavigateToSimulator && (
              <button
                onClick={onNavigateToSimulator}
                className="mt-2 inline-flex items-center space-x-2 bg-slate-900 text-white text-xs font-semibold px-3.5 py-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>Launch Interactive Dashboard Practice Tool</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 5: INSTALLATION OPTION B - ROUTER INTEGRATED */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            5
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Installation Option B: Router-Integrated Captive Portal</h2>
            <p className="text-xs text-slate-500">Best for: Stores with managed networking hardware (Ubiquiti UniFi, MikroTik, TP-Link Omada)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Ubiquiti */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-2">
              Ubiquiti UniFi OS
            </h3>
            <ol className="list-decimal list-inside text-xs text-slate-600 space-y-2">
              <li>Go to <strong>Settings → Guest Control</strong>.</li>
              <li>Enable <strong>Guest Portal</strong> & select <strong>External Portal Server</strong>.</li>
              <li>Set IP/URL: <code>https://app.axionik.io/ss-portal</code></li>
              <li>Add Walled Garden Subnets: <code>108.177.0.0/16</code>, <code>142.250.0.0/16</code> (Firebase API).</li>
            </ol>
          </div>

          {/* MikroTik */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-2">
              MikroTik RouterOS
            </h3>
            <ol className="list-decimal list-inside text-xs text-slate-600 space-y-2">
              <li>Open WinBox → Navigate to <strong>IP → Hotspot</strong>.</li>
              <li>Run <strong>Hotspot Setup Wizard</strong> on Guest Bridge interface.</li>
              <li>Under <strong>Walled Garden</strong>, add Destination Hosts: <code>*.axionik.io</code> & <code>*.firebaseio.com</code>.</li>
              <li>Replace <code>redirect.html</code> in hotspot directory with AXIONIK portal script.</li>
            </ol>
          </div>

          {/* TP-Link Omada */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50">
            <h3 className="font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-2">
              TP-Link Omada SDN
            </h3>
            <ol className="list-decimal list-inside text-xs text-slate-600 space-y-2">
              <li>Navigate to <strong>Site → Authentication → Portal</strong>.</li>
              <li>Add Portal → Type: <strong>External RADIUS / Portal Server</strong>.</li>
              <li>Server URL: <code>https://app.axionik.io/omada-redirect</code></li>
              <li>Configure Access Control Walled Garden rules for HTTPS port 443 API bypass.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 6: INSTALLATION OPTION C - CLOUD MANAGED */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            6
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Installation Option C: Cloud-Managed Enterprise WiFi</h2>
            <p className="text-xs text-slate-500">Best for: Large retail chains, mall flagship stores & enterprise multi-AP deployments</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <h3 className="font-bold text-slate-900 text-sm mb-2">Cisco Meraki Dashboard</h3>
            <p className="text-xs text-slate-600 mb-2">
              Under <strong>Wireless → Configure → Splash Page</strong>, select "Exito/External Captive Portal" and paste your AXIONIK tenant key URL.
            </p>
            <span className="inline-block bg-slate-100 text-slate-800 text-[10px] font-mono px-2 py-1 rounded">
              Walled Garden Range: 199.36.158.0/22
            </span>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <h3 className="font-bold text-slate-900 text-sm mb-2">Aruba Instant On / Central</h3>
            <p className="text-xs text-slate-600 mb-2">
              Navigate to <strong>Guest Network → External Captive Portal</strong>. Input Redirect URL and whitelist Firebase API servers.
            </p>
            <span className="inline-block bg-slate-100 text-slate-800 text-[10px] font-mono px-2 py-1 rounded">
              Auth Method: Anonymous RADIUS
            </span>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <h3 className="font-bold text-slate-900 text-sm mb-2">Ruckus Unleashed</h3>
            <p className="text-xs text-slate-600 mb-2">
              Select <strong>WLANs → Edit Guest Network → Web Authentication</strong>. Enable WisPr External Web Portal redirection.
            </p>
            <span className="inline-block bg-slate-100 text-slate-800 text-[10px] font-mono px-2 py-1 rounded">
              Bypass MAC: Store Cashier Tablet
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 7: STORE ONBOARDING CHECKLIST */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            7
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Store Onboarding Checklist</h2>
            <p className="text-xs text-slate-500">15-Step Deployment & Go-Live Protocol (Day 1 to Day 7)</p>
          </div>
        </div>

        <div className="space-y-3">
          {ONBOARDING_CHECKLIST.map((chk) => (
            <div key={chk.id} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              <div className="w-5 h-5 rounded border border-slate-300 bg-white flex items-center justify-center text-[#C41E3A] font-bold shrink-0 mt-0.5">
                {chk.step}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-slate-900">{chk.task}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded">
                      {chk.timeline}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      chk.role === 'AXIONIK Team' ? 'bg-red-100 text-[#C41E3A]' : chk.role === 'Store Owner' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {chk.role}
                    </span>
                  </div>
                </div>
                <p className="text-slate-600 text-[11px] mt-1">{chk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: DASHBOARD SETUP GUIDE */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            8
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Dashboard Setup & Floor Management Guide</h2>
            <p className="text-xs text-slate-500">Operating the Store Cashier Tablet Application</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Access Credentials */}
          <div className="p-4 bg-slate-900 text-white rounded-xl text-xs">
            <h3 className="font-bold text-amber-400 text-sm mb-1">Store Tablet Login Credentials</h3>
            <p className="text-slate-300 mb-2">URL: <code>https://app.axionik.io/store-login</code></p>
            <div className="grid grid-cols-2 gap-4 bg-slate-800 p-3 rounded-lg font-mono">
              <div>Default User: <code>store_manager@shoppersstop.com</code></div>
              <div>Default Pass: <code>AXIONIK#2026!</code></div>
            </div>
          </div>

          {/* Table Colors Breakdown */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm mb-3">Floor Map Color State Matrix</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TABLE_STATUSES.map((st) => (
                <div key={st.code} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-start space-x-3">
                  <span className={`w-4 h-4 rounded-full ${st.colorClass} shrink-0 mt-0.5 shadow-sm`}></span>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 text-xs">{st.name}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${st.badgeBg}`}>
                        {st.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">{st.description}</p>
                    <p className="text-[10px] font-semibold text-slate-800 mt-1">Action: {st.actionRequired}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workflow Steps */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="font-bold text-slate-900 text-sm mb-3">Step-by-Step Order Lifecycle</h3>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-center text-xs">
              <div className="bg-rose-50 border border-rose-200 p-3 rounded-lg">
                <span className="font-bold text-rose-700 block">1. ORDERED</span>
                <p className="text-[10px] text-slate-600 mt-1">Flashing Red. Tap to view item list.</p>
              </div>
              <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-lg">
                <span className="font-bold text-indigo-700 block">2. PREPARING</span>
                <p className="text-[10px] text-slate-600 mt-1">Indigo. Items picked or cooked.</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 p-3 rounded-lg">
                <span className="font-bold text-purple-700 block">3. READY</span>
                <p className="text-[10px] text-slate-600 mt-1">Purple. On tray waiting for delivery.</p>
              </div>
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg">
                <span className="font-bold text-amber-700 block">4. SERVED</span>
                <p className="text-[10px] text-slate-600 mt-1">Delivered. Customer enjoys items.</p>
              </div>
              <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg">
                <span className="font-bold text-orange-700 block">5. PAID</span>
                <p className="text-[10px] text-slate-600 mt-1">Cash, Card, or UPI tender completed.</p>
              </div>
              <div className="bg-slate-100 border border-slate-300 p-3 rounded-lg">
                <span className="font-bold text-slate-700 block">6. CLEARED</span>
                <p className="text-[10px] text-slate-600 mt-1">Table sanitized. Reset to Green.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: TROUBLESHOOTING GUIDE */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm print:break-after-page">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-4 mb-6">
          <div className="w-8 h-8 bg-[#C41E3A] text-white font-bold rounded-lg flex items-center justify-center text-sm">
            9
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Troubleshooting Guide</h2>
            <p className="text-xs text-slate-500">5 Most Common Store Issues & Quick Resolution Steps</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Problem</th>
                <th className="py-3 px-4">Likely Technical Cause</th>
                <th className="py-3 px-4">Quick Fix Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-medium text-slate-700">
              {TROUBLESHOOTING_LIST.map((ts, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-start space-x-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-1"></span>
                    <span>{ts.problem}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{ts.cause}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900 bg-amber-50/50">{ts.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
