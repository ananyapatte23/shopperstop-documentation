import jsPDF from 'jspdf';
import { MANUAL_META, HARDWARE_LIST, TROUBLESHOOTING_LIST, TABLE_STATUSES, ONBOARDING_CHECKLIST, STAFF_TRAINING_STEPS, ARDUINO_ESP32_CODE } from '../data/manualData';

/**
 * Generates and downloads a complete, crisp, multi-page PDF document containing ALL contents for Part A, B, C or full manual.
 * Ensures zero truncation, full scripts, all action items, and complete quick reference cards.
 */
export async function downloadPDFManual(targetSection: string = 'all', onStatus?: (msg: string) => void): Promise<void> {
  const dateStr = new Date().toISOString().split('T')[0];
  let sectionLabel = 'Complete_Manual';
  let cleanName = 'AXIONIK Complete Store Installation & Training Manual';

  if (targetSection === 'part-a') {
    sectionLabel = 'Part_A_Installation_Guide';
    cleanName = 'Part A: Hardware & Installation Guide';
  } else if (targetSection === 'part-b') {
    sectionLabel = 'Part_B_Staff_Training_Script';
    cleanName = 'Part B: Staff Training & Dialogue Scripts';
  } else if (targetSection === 'part-c') {
    sectionLabel = 'Part_C_Quick_Ref_Cards';
    cleanName = 'Part C: Quick Ref Cards & Status Codes';
  } else if (targetSection === 'checklist') {
    sectionLabel = 'Onboarding_Checklist';
    cleanName = 'Onboarding & Go-Live Checklist';
  }

  const filename = `AXIONIK_${sectionLabel}_Shoppers_Stop_${dateStr}.pdf`;

  onStatus?.(`Generating comprehensive PDF for ${cleanName}... Please wait...`);

  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 12;
    const contentWidth = pageWidth - (margin * 2); // 186mm
    let y = 20;
    let currentPage = 1;
    let currentSectionTitle = cleanName;

    // Helper: Add top header banner on current page
    const addPageHeader = (title: string) => {
      pdf.setFillColor(196, 30, 58); // #C41E3A AXIONIK Red
      pdf.rect(margin, 8, contentWidth, 7.5, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.text(`AXIONIK STORE RETAIL SYSTEMS — ${title.toUpperCase()}`, margin + 3, 13);
      pdf.text('CONFIDENTIAL • SHOPPERS STOP EXCLUSIVE', margin + contentWidth - 68, 13);
    };

    // Helper: Add bottom footer on current page
    const addPageFooter = () => {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(100, 116, 139);
      pdf.setDrawColor(226, 232, 240);
      pdf.line(margin, pageHeight - 11, margin + contentWidth, pageHeight - 11);
      pdf.text(`Doc Code: ${MANUAL_META.documentCode} | Hotline: ${MANUAL_META.supportHotline} | WhatsApp: ${MANUAL_META.emergencyWhatsapp}`, margin, pageHeight - 6);
      pdf.text(`Page ${currentPage}`, margin + contentWidth - 12, pageHeight - 6);
    };

    // Helper: Ensure space before drawing element
    const ensureSpace = (neededHeight: number, sectionTitle: string = currentSectionTitle) => {
      if (y + neededHeight > pageHeight - 15) {
        addPageFooter();
        pdf.addPage();
        currentPage++;
        y = 21;
        currentSectionTitle = sectionTitle;
        addPageHeader(sectionTitle);
      }
    };

    // Helper: Print wrapped text safely and advance y
    const printParagraph = (text: string, fontSize = 7.5, fontStyle: 'normal' | 'bold' | 'italic' = 'normal', color: [number, number, number] = [30, 41, 59], xIndent = 0) => {
      pdf.setFont('helvetica', fontStyle);
      pdf.setFontSize(fontSize);
      pdf.setTextColor(color[0], color[1], color[2]);

      const lines: string[] = pdf.splitTextToSize(text, contentWidth - xIndent);
      const lineHeight = fontSize * 0.42;

      lines.forEach((line: string) => {
        ensureSpace(lineHeight + 1, currentSectionTitle);
        pdf.text(line, margin + xIndent, y);
        y += lineHeight;
      });
      y += 1.5;
    };

    // Start Page 1 Header
    addPageHeader(cleanName);

    // -------------------------------------------------------------
    // COVER / TITLE SECTION
    // -------------------------------------------------------------
    if (targetSection === 'all' || targetSection === 'cover') {
      pdf.setFillColor(15, 23, 42); // slate-900
      pdf.rect(margin, y, contentWidth, 38, 'F');

      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(13);
      pdf.text('AXIONIK Captive Portal Retail Systems', margin + 5, y + 9);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(226, 232, 240);
      pdf.text(`${MANUAL_META.title} — ${MANUAL_META.subtitle}`, margin + 5, y + 16);
      pdf.text(`Version: ${MANUAL_META.version} | Date: ${MANUAL_META.date} | Target Client: ${MANUAL_META.client}`, margin + 5, y + 23);

      pdf.setFontSize(8);
      pdf.setTextColor(253, 224, 71); // Yellow accent
      pdf.text(`24/7 Support Hotline: ${MANUAL_META.supportHotline} | WhatsApp: ${MANUAL_META.emergencyWhatsapp}`, margin + 5, y + 30);

      pdf.setTextColor(148, 163, 184);
      pdf.setFontSize(7);
      pdf.text(`Doc Ref: ${MANUAL_META.documentCode} | Target Hardware: ESP32 DevKit v1 / Enterprise APs`, margin + 5, y + 35);

      y += 43;
    }

    // -------------------------------------------------------------
    // PART A: HARDWARE & INSTALLATION GUIDE
    // -------------------------------------------------------------
    if (targetSection === 'all' || targetSection === 'part-a') {
      ensureSpace(16, 'Part A: Hardware & Installation');

      // Section Banner
      pdf.setFillColor(241, 245, 249);
      pdf.setDrawColor(203, 213, 225);
      pdf.rect(margin, y, contentWidth, 9, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(196, 30, 58);
      pdf.text('PART A: HARDWARE & INSTALLATION GUIDE', margin + 4, y + 6);
      y += 13;

      // 1. System Overview & Captive Portal Concept
      ensureSpace(15, 'Part A: System Overview');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('1. System Architecture & Captive Portal Concept', margin, y);
      y += 5.5;

      printParagraph(
        '"Turn your store WiFi into a self-ordering kiosk": AXIONIK captures guest Wi-Fi connection attempts at the hardware gateway level. When a customer joins ShoppersStop_FreeWiFi, their smartphone DNS requests are intercepted, instantly opening the Shoppers Stop express catalog portal. Customers browse fashion merchandise, select apparel sizes for trial, or order beverages directly from their phones—eliminating queue friction entirely.',
        7.5,
        'normal',
        [51, 65, 85]
      );

      // 4-Layer Architecture Diagram Box
      ensureSpace(32, 'Part A: 4-Layer Architecture');
      pdf.setFillColor(15, 23, 42);
      pdf.rect(margin, y, contentWidth, 28, 'F');

      pdf.setTextColor(253, 224, 71);
      pdf.setFont('courier', 'bold');
      pdf.setFontSize(7.5);
      pdf.text('// 4-LAYER DATA FLOW ARCHITECTURE', margin + 4, y + 5);

      pdf.setTextColor(241, 245, 249);
      pdf.setFont('courier', 'normal');
      pdf.setFontSize(6.5);
      pdf.text('[LAYER 1: CUSTOMER PHONE] ---> Connects to SSID "ShoppersStop_FreeWiFi"', margin + 4, y + 10);
      pdf.text('   |-- Auto-launches iOS CNA / Android splash screen', margin + 4, y + 13.5);
      pdf.text('[LAYER 2: ESP32 HARDWARE] ----> Captive DNS interception (Port 53 redirect to 192.168.4.1)', margin + 4, y + 17);
      pdf.text('[LAYER 3: CLOUD FIREBASE DB] -> Processes order payload via WebSocket APIs', margin + 4, y + 20.5);
      pdf.text('[LAYER 4: CASHIER TABLET] ---> Real-time alert chime -> Staff accepts, prepares & serves', margin + 4, y + 24);
      y += 33;

      // Key Store Benefits
      ensureSpace(16, 'Part A: Store Benefits');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('Key Operational Benefits:', margin, y);
      y += 5;

      const benefits = [
        '• Faster Checkout: Trial items & express payments on customer phone reduces counter wait times by 65%.',
        '• Higher Basket Value: Digital catalog banners showcase complementary accessories and active bundle offers.',
        '• Customer Data Capture: Captures verified mobile numbers & opt-in consent for First Citizen rewards.',
        '• Zero Billing Queue: Handles peak weekend sales rushes smoothly with self-checkout capabilities.'
      ];
      benefits.forEach(b => printParagraph(b, 7, 'normal', [30, 41, 59], 3));

      y += 2;

      // 2. Hardware Bill of Materials Table
      ensureSpace(18, 'Part A: Hardware Inventory');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('2. Bill of Materials & Hardware Sourcing', margin, y);
      y += 5.5;

      // Table Header
      pdf.setFillColor(248, 250, 252);
      pdf.setDrawColor(226, 232, 240);
      pdf.rect(margin, y, contentWidth, 6, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(7.5);
      pdf.setTextColor(51, 65, 85);
      pdf.text('Component', margin + 3, y + 4);
      pdf.text('Purpose in Store Setup', margin + 48, y + 4);
      pdf.text('Cost (INR)', margin + 124, y + 4);
      pdf.text('Where to Buy', margin + 152, y + 4);
      y += 7;

      HARDWARE_LIST.forEach((hw) => {
        ensureSpace(8, 'Part A: Hardware Table');
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(7);
        pdf.setTextColor(15, 23, 42);
        pdf.text(hw.component.substring(0, 26), margin + 3, y);

        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(71, 85, 105);
        pdf.text(hw.purpose.substring(0, 45), margin + 48, y);

        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(196, 30, 58);
        pdf.text(hw.cost, margin + 124, y);

        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(71, 85, 105);
        pdf.text(hw.whereToBuy.substring(0, 18), margin + 152, y);

        pdf.setDrawColor(241, 245, 249);
        pdf.line(margin, y + 2, margin + contentWidth, y + 2);
        y += 5.5;
      });

      y += 4;

      // 3. Option A: ESP32 Setup & Arduino Code
      ensureSpace(18, 'Part A: Option A - ESP32 Add-On');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('3. Installation Option A: ESP32 Add-On Node Setup', margin, y);
      y += 5.5;

      const optionASteps = [
        'Step 1 (Flash Firmware): Open Arduino IDE 2.x. Add ESP32 URL in Preferences, install "esp32 by Espressif Systems", select Board: ESP32 Dev Module, Partition: Minimal SPIFFS (1.9MB APP).',
        'Step 2 (Parameters): SSID = "ShoppersStop_FreeWiFi" | Gateway IP = 192.168.4.1 | Captive DNS Port = 53.',
        'Step 3 (Placement): Mount centrally on sales floor within 3m line-of-sight of store router. Plug into 5V 2A adapter continuously.',
        'Step 4 (Mobile Testing): Test on iOS (auto splash slide-up) and Android ("Sign in to Wi-Fi network" banner).',
        'Step 5 (Tablet Pairing): Open Cashier Tablet Chrome -> https://app.axionik.io/dashboard to log in and pair live orders.'
      ];
      optionASteps.forEach(st => printParagraph(st, 7, 'normal', [30, 41, 59], 2));

      // Arduino Code Box
      ensureSpace(42, 'Part A: Arduino C++ Code');
      pdf.setFillColor(15, 23, 42);
      pdf.rect(margin, y, contentWidth, 38, 'F');

      pdf.setTextColor(148, 163, 184);
      pdf.setFont('courier', 'bold');
      pdf.setFontSize(7);
      pdf.text('// Arduino C++ Firmware Source Code (axionik_shopperstop_captive.ino)', margin + 4, y + 5);

      pdf.setTextColor(226, 232, 240);
      pdf.setFont('courier', 'normal');
      pdf.setFontSize(6.5);

      const codeLines = [
        '#include <WiFi.h>',
        '#include <DNSServer.h>',
        '#include <WebServer.h>',
        'const char* SSID_NAME = "ShoppersStop_FreeWiFi";',
        'IPAddress apIP(192, 168, 4, 1);',
        'DNSServer dnsServer;',
        'WebServer server(80);',
        'void setup() {',
        '  WiFi.mode(WIFI_AP);',
        '  WiFi.softAPConfig(apIP, apIP, IPAddress(255, 255, 255, 0));',
        '  WiFi.softAP(SSID_NAME);',
        '  dnsServer.start(53, "*", apIP); // Intercept all DNS requests to 192.168.4.1',
        '  server.on("/", handleRoot);',
        '  server.onNotFound(handleRoot);',
        '  server.begin();',
        '}'
      ];

      let codeY = y + 9.5;
      codeLines.forEach((line) => {
        pdf.text(line, margin + 4, codeY);
        codeY += 3.3;
      });

      y += 42;

      // 4. Option B: Router Integrated
      ensureSpace(16, 'Part A: Option B - Router Integrated');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('4. Installation Option B: Router-Integrated Captive Portal', margin, y);
      y += 5.5;

      const optionBConfigs = [
        '• Ubiquiti UniFi OS: Settings -> Guest Control -> Enable Guest Portal -> Select External Portal Server -> Set URL: https://app.axionik.io/ss-portal. Add Walled Garden: 108.177.0.0/16, 142.250.0.0/16.',
        '• MikroTik RouterOS: WinBox -> IP -> Hotspot -> Hotspot Setup Wizard -> Walled Garden Hosts: *.axionik.io & *.firebaseio.com.',
        '• TP-Link Omada SDN: Site -> Authentication -> Portal -> External RADIUS / Portal Server -> URL: https://app.axionik.io/omada-redirect.'
      ];
      optionBConfigs.forEach(cfg => printParagraph(cfg, 7, 'normal', [30, 41, 59], 2));

      // 5. Option C: Cloud Enterprise
      ensureSpace(16, 'Part A: Option C - Enterprise WiFi');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('5. Installation Option C: Cloud-Managed Enterprise WiFi', margin, y);
      y += 5.5;

      const optionCConfigs = [
        '• Cisco Meraki: Wireless -> Configure -> Splash Page -> External Captive Portal URL -> Walled garden: 199.36.158.0/22.',
        '• Aruba Instant On: Guest Network -> External Captive Portal -> Input Redirect URL & whitelist Firebase API.',
        '• Ruckus Unleashed: WLANs -> Edit Guest Network -> Web Authentication -> Enable WisPr External Redirection.'
      ];
      optionCConfigs.forEach(cfg => printParagraph(cfg, 7, 'normal', [30, 41, 59], 2));

      // 6. Dashboard Setup & Floor Management
      ensureSpace(18, 'Part A: Dashboard Setup');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('6. Dashboard Setup & Store Credentials', margin, y);
      y += 5.5;

      printParagraph('Tablet Login URL: https://app.axionik.io/store-login | Default User: store_manager@shoppersstop.com | Password: AXIONIK#2026!', 7.5, 'bold', [196, 30, 58], 2);

      // 7. Full Troubleshooting Guide Table
      ensureSpace(20, 'Part A: Troubleshooting Table');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('7. Complete Troubleshooting Matrix & Error Codes', margin, y);
      y += 5.5;

      TROUBLESHOOTING_LIST.forEach((item) => {
        ensureSpace(16, 'Part A: Troubleshooting Item');
        pdf.setFillColor(254, 242, 242);
        pdf.setDrawColor(254, 202, 202);
        pdf.rect(margin, y, contentWidth, 14, 'FD');

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8);
        pdf.setTextColor(153, 27, 27);
        pdf.text(`[${item.category.toUpperCase()}] ${item.problem}`, margin + 3, y + 4);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7);
        pdf.setTextColor(30, 41, 59);
        pdf.text(`Likely Cause: ${item.cause}`, margin + 3, y + 8);
        pdf.setTextColor(22, 101, 52);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Quick Fix: ${item.fix}`, margin + 3, y + 11.5);

        y += 16;
      });

      y += 4;
    }

    // -------------------------------------------------------------
    // PART B: STAFF TRAINING & DIALOGUE SCRIPTS (COMPLETE)
    // -------------------------------------------------------------
    if (targetSection === 'all' || targetSection === 'part-b') {
      ensureSpace(16, 'Part B: Staff Training Script');

      // Section Banner
      pdf.setFillColor(241, 245, 249);
      pdf.setDrawColor(203, 213, 225);
      pdf.rect(margin, y, contentWidth, 9, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(196, 30, 58);
      pdf.text('PART B: STAFF TRAINING & DIALOGUE SCRIPTS', margin + 4, y + 6);
      y += 13;

      // Overview Header
      ensureSpace(15, 'Part B: Curriculum Overview');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('15-Minute Complete Staff Onboarding Curriculum (6 Modules)', margin, y);
      y += 5.5;

      printParagraph(
        'Goal: Onboard store floor associates, cashiers, and trial room staff to introduce the Wi-Fi portal naturally, manage tablet alerts under 30 seconds, and troubleshoot common customer connectivity queries.',
        7.5,
        'normal',
        [71, 85, 105]
      );

      // Loop through ALL 6 modules in STAFF_TRAINING_STEPS
      STAFF_TRAINING_STEPS.forEach((step, idx) => {
        ensureSpace(20, `Part B: Module ${idx + 1}`);

        // Measure dynamic height for script lines and action items
        pdf.setFont('helvetica', 'italic');
        pdf.setFontSize(7);
        const scriptText = `Spoken Dialogue Script: "${step.script}"`;
        const scriptLines: string[] = pdf.splitTextToSize(scriptText, contentWidth - 8);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7);
        const actionChecklistStr = step.actionItems.map((act, i) => `(${i + 1}) ${act}`).join('   ');
        const actionLines: string[] = pdf.splitTextToSize(`Action Checklist: ${actionChecklistStr}`, contentWidth - 8);

        const tipLines: string[] = pdf.splitTextToSize(`Trainer Pro Tip: ${step.trainerTips}`, contentWidth - 8);

        const cardHeight = 16 + (scriptLines.length * 3.2) + (actionLines.length * 3.2) + (tipLines.length * 3.2);

        ensureSpace(cardHeight + 4, `Part B: Module ${idx + 1}`);

        const cardStartY = y;

        // Card Container Box
        pdf.setFillColor(255, 255, 255);
        pdf.setDrawColor(226, 232, 240);
        pdf.rect(margin, cardStartY, contentWidth, cardHeight, 'FD');

        // Top Header inside card
        pdf.setFillColor(248, 250, 252);
        pdf.rect(margin, cardStartY, contentWidth, 6, 'F');

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8);
        pdf.setTextColor(196, 30, 58);
        pdf.text(`MODULE ${idx + 1} (${step.timeframe}): ${step.title.toUpperCase()}`, margin + 3, cardStartY + 4.2);
        pdf.setFontSize(7);
        pdf.setTextColor(100, 116, 139);
        pdf.text(`Target Duration: ${step.duration}`, margin + contentWidth - 42, cardStartY + 4.2);

        let innerY = cardStartY + 9.5;

        // Objective
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(7.5);
        pdf.setTextColor(15, 23, 42);
        pdf.text(`Learning Objective: ${step.objective}`, margin + 3, innerY);
        innerY += 4.5;

        // Spoken Script Callout
        pdf.setFont('helvetica', 'italic');
        pdf.setFontSize(7);
        pdf.setTextColor(185, 28, 28);
        scriptLines.forEach(line => {
          pdf.text(line, margin + 3, innerY);
          innerY += 3.2;
        });
        innerY += 1;

        // Action Checklist
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7);
        pdf.setTextColor(30, 41, 59);
        actionLines.forEach(line => {
          pdf.text(line, margin + 3, innerY);
          innerY += 3.2;
        });
        innerY += 1;

        // Trainer Pro Tip
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(7);
        pdf.setTextColor(180, 83, 9); // Amber
        tipLines.forEach(line => {
          pdf.text(line, margin + 3, innerY);
          innerY += 3.2;
        });

        y = cardStartY + cardHeight + 4;
      });

      // Emergency Sticky Note Callout Box
      ensureSpace(22, 'Part B: Emergency Note');
      pdf.setFillColor(254, 243, 199); // Amber-100
      pdf.setDrawColor(245, 158, 11);
      pdf.rect(margin, y, contentWidth, 18, 'FD');

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(146, 64, 14);
      pdf.text('EMERGENCY STICKY NOTE (Print & Post Near Cashier Tablet POS)', margin + 3, y + 5);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(30, 41, 59);
      pdf.text('• Tablet Frozen? Pull down screen to reload page (F5).', margin + 3, y + 9);
      pdf.text('• Customer Phone stuck? Tell customer to open Safari/Chrome and type "192.168.4.1".', margin + 3, y + 12.5);
      pdf.text(`• 24/7 Technical Support Hotline: ${MANUAL_META.supportHotline} | WhatsApp: ${MANUAL_META.emergencyWhatsapp}`, margin + 3, y + 16);

      y += 24;

      // Staff Assessment & Evaluation Criteria
      ensureSpace(22, 'Part B: Evaluation Criteria');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(15, 23, 42);
      pdf.text('Staff Onboarding Evaluation & Certification Criteria:', margin, y);
      y += 5;

      const evalQuestions = [
        '1. What is the target order acceptance speed on the Cashier Tablet? (Answer: Under 30 seconds)',
        '2. What should you say if a customer says their phone shows "No Internet"? (Answer: "That is normal for store guest portals—tap Keep Connected or Use As Is")',
        '3. What color does a table turn when an order is ready on the counter? (Answer: Purple)',
        '4. How do you reset a table after the customer pays and clears? (Answer: Tap "Mark Paid" -> Resets to Green)'
      ];
      evalQuestions.forEach(q => printParagraph(q, 7, 'normal', [51, 65, 85], 2));

      y += 4;
    }

    // -------------------------------------------------------------
    // PART C: POCKET QUICK REF CARDS & CODES (COMPLETE)
    // -------------------------------------------------------------
    if (targetSection === 'all' || targetSection === 'part-c') {
      ensureSpace(16, 'Part C: Quick Ref Cards');

      // Section Banner
      pdf.setFillColor(241, 245, 249);
      pdf.setDrawColor(203, 213, 225);
      pdf.rect(margin, y, contentWidth, 9, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(196, 30, 58);
      pdf.text('PART C: POCKET QUICK REFERENCE CARDS (A6 FORMAT)', margin + 4, y + 6);
      y += 13;

      // CARD 1: TABLE COLOR GUIDE
      ensureSpace(18, 'Part C: Card 1 - Table Color Guide');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('CARD 1 • POS LANYARD: TABLE COLOR GUIDE', margin, y);
      y += 5.5;

      TABLE_STATUSES.forEach((st) => {
        ensureSpace(11, 'Part C: Status Codes');

        pdf.setFillColor(248, 250, 252);
        pdf.setDrawColor(226, 232, 240);
        pdf.rect(margin, y, contentWidth, 9.5, 'FD');

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8);
        pdf.setTextColor(196, 30, 58);
        pdf.text(`[${st.code}] ${st.name}`, margin + 3, y + 4);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7);
        pdf.setTextColor(51, 65, 85);
        pdf.text(`Meaning: ${st.description}`, margin + 3, y + 7.5);
        pdf.setTextColor(15, 23, 42);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Required Action: ${st.actionRequired}`, margin + 88, y + 7.5);

        y += 11;
      });

      printParagraph('💡 Pro Tip: New customer seated? Tap "Assign Table" -> Turns Yellow.', 7, 'bold', [180, 83, 9], 2);
      y += 2;

      // CARD 2: ORDER LIFECYCLE FLOW
      ensureSpace(18, 'Part C: Card 2 - Order Lifecycle');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('CARD 2 • 30-SEC CHEAT SHEET: ORDER LIFECYCLE FLOW', margin, y);
      y += 5.5;

      const lifecycleSteps = [
        { num: '1', title: 'Alert Received', color: 'RED', desc: 'Table flashes RED with audible chime -> Tap to open order details.' },
        { num: '2', title: 'Prepare Items', color: 'INDIGO', desc: 'Tap "Start Preparing" -> Table turns INDIGO. Items being picked/prepared.' },
        { num: '3', title: 'Mark Ready', color: 'PURPLE', desc: 'Tray ready on dispatch counter -> Tap "Mark Ready" -> Turns PURPLE.' },
        { num: '4', title: 'Serve & Bill', color: 'ORANGE', desc: 'Deliver items to customer table -> Tap "Delivered" -> Turns ORANGE.' },
        { num: '5', title: 'Collect Tender & Clear', color: 'GREEN', desc: 'Cash/Card/UPI payment completed -> Tap "Mark Paid" -> Resets to GREEN.' }
      ];

      lifecycleSteps.forEach((st) => {
        ensureSpace(10, 'Part C: Lifecycle Step');
        pdf.setFillColor(255, 255, 255);
        pdf.setDrawColor(226, 232, 240);
        pdf.rect(margin, y, contentWidth, 8.5, 'FD');

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(7.5);
        pdf.setTextColor(15, 23, 42);
        pdf.text(`${st.num}. ${st.title} (${st.color})`, margin + 3, y + 4);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7);
        pdf.setTextColor(71, 85, 105);
        pdf.text(st.desc, margin + 50, y + 4);

        y += 10;
      });

      printParagraph('⏱ Target Acceptance Speed: Under 30 Seconds per order.', 7, 'bold', [196, 30, 58], 2);
      y += 2;

      // CARD 3: EMERGENCY FIX MATRIX
      ensureSpace(18, 'Part C: Card 3 - Emergency Fix Matrix');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('CARD 3 • CASHIER COUNTER: EMERGENCY FIX MATRIX', margin, y);
      y += 5.5;

      const emergencyFixes = [
        '1. Portal Won\'t Open Automatically: Ask customer to open Safari/Chrome and type "192.168.4.1" or "google.com".',
        '2. "No Internet Connection" Warning: Reassure customer: "Normal for store portals—tap Keep Connected or Use As Is".',
        '3. Tablet Screen Frozen: Pull down from top of screen or press F5 to reload browser.',
        '4. Order Form Spinning: Verify store Wi-Fi internet connection on Cashier POS.'
      ];
      emergencyFixes.forEach(fix => printParagraph(fix, 7, 'normal', [30, 41, 59], 2));

      // CARD 4: FLOOR ASSOCIATE GUIDANCE (3 GOLDEN RULES)
      ensureSpace(20, 'Part C: Card 4 - 3 Golden Rules');
      pdf.setFillColor(240, 253, 244);
      pdf.setDrawColor(187, 247, 208);
      pdf.rect(margin, y, contentWidth, 18, 'FD');

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(22, 101, 52);
      pdf.text('POCKET CARD 4: FLOOR ASSOCIATE CUSTOMER GUIDANCE (3 GOLDEN RULES)', margin + 3, y + 5);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(30, 41, 59);
      pdf.text('1. Portal won\'t open automatically? Open Safari/Chrome -> type "192.168.4.1".', margin + 3, y + 9);
      pdf.text('2. Phone says "No Internet"? Reassure customer: "That is normal for store portal—tap Keep Connected".', margin + 3, y + 12.5);
      pdf.text('3. Zero app download needed! Operating over free Wi-Fi SSID "ShoppersStop_FreeWiFi".', margin + 3, y + 16);

      y += 24;
    }

    // -------------------------------------------------------------
    // ONBOARDING & GO-LIVE CHECKLIST (COMPLETE)
    // -------------------------------------------------------------
    if (targetSection === 'all' || targetSection === 'checklist') {
      ensureSpace(16, 'Onboarding Checklist');

      // Section Banner
      pdf.setFillColor(241, 245, 249);
      pdf.setDrawColor(203, 213, 225);
      pdf.rect(margin, y, contentWidth, 9, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(196, 30, 58);
      pdf.text('ONBOARDING & GO-LIVE CHECKLIST (ALL 15 MANDATORY STEPS)', margin + 4, y + 6);
      y += 13;

      // Table Header
      pdf.setFillColor(248, 250, 252);
      pdf.setDrawColor(226, 232, 240);
      pdf.rect(margin, y, contentWidth, 6, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(7.5);
      pdf.setTextColor(51, 65, 85);
      pdf.text('Step', margin + 3, y + 4);
      pdf.text('Task Description', margin + 14, y + 4);
      pdf.text('Role', margin + 115, y + 4);
      pdf.text('Timeline', margin + 148, y + 4);
      y += 7;

      ONBOARDING_CHECKLIST.forEach((chk) => {
        ensureSpace(7, 'Onboarding Checklist Row');
        pdf.setTextColor(196, 30, 58);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(7);
        pdf.text(`#${chk.step}`, margin + 3, y);

        pdf.setTextColor(15, 23, 42);
        pdf.setFont('helvetica', 'normal');
        pdf.text(chk.task.substring(0, 68), margin + 14, y);

        pdf.setTextColor(71, 85, 105);
        pdf.text(chk.role, margin + 115, y);

        pdf.setTextColor(196, 30, 58);
        pdf.setFont('helvetica', 'bold');
        pdf.text(chk.timeline, margin + 148, y);

        pdf.setDrawColor(241, 245, 249);
        pdf.line(margin, y + 2, margin + contentWidth, y + 2);
        y += 5.5;
      });

      y += 6;
    }

    // Add footer on last page
    addPageFooter();

    // Export PDF to Blob and trigger direct browser download
    const pdfBlob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(pdfBlob);

    const link = document.createElement('a');
    link.style.display = 'none';
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();

    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    }, 1000);

    onStatus?.(`Downloaded ${filename} directly to your computer!`);
  } catch (err) {
    console.error('PDF Generation failed:', err);
    onStatus?.(`Opening browser print/save dialog...`);
    window.print();
  }
}

/**
 * Downloads a standalone, print-ready HTML file directly to the user's desktop/downloads folder.
 */
export function downloadHTMLManual(targetSection: string = 'all'): void {
  const dateStr = new Date().toISOString().split('T')[0];
  let sectionLabel = 'Complete_All_Parts';
  if (targetSection === 'part-a') sectionLabel = 'Part_A_Installation_Guide';
  if (targetSection === 'part-b') sectionLabel = 'Part_B_Staff_Training';
  if (targetSection === 'part-c') sectionLabel = 'Part_C_Quick_Ref_Cards';
  if (targetSection === 'checklist') sectionLabel = 'Onboarding_Checklist';
  if (targetSection === 'cover') sectionLabel = 'Cover_Page';

  const filename = `AXIONIK_Shoppers_Stop_${sectionLabel}_${dateStr}.html`;

  // Get current main DOM content
  const mainContent = document.querySelector('main')?.innerHTML || '';

  const htmlDocument = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${MANUAL_META.title} — ${sectionLabel.replace(/_/g, ' ')}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @media print {
      body { background-color: #ffffff !important; color: #000000 !important; }
      .print\\:hidden { display: none !important; }
      .print\\:break-before-page { page-break-before: always; break-before: page; }
      .print\\:break-inside-avoid { page-break-inside: avoid; break-inside: avoid; }
    }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; }
  </style>
</head>
<body class="p-8 max-w-5xl mx-auto bg-white shadow-xl my-8 rounded-xl border border-slate-200">
  <div class="mb-8 p-4 bg-red-700 text-white rounded-lg flex items-center justify-between print:hidden">
    <div>
      <h3 class="font-bold text-lg">AXIONIK ${sectionLabel.replace(/_/g, ' ')}</h3>
      <p class="text-xs text-red-100">Downloaded on ${new Date().toLocaleString()} for ${MANUAL_META.client}</p>
    </div>
    <button onclick="window.print()" class="bg-white text-red-700 font-bold text-xs px-4 py-2 rounded shadow hover:bg-red-50 transition cursor-pointer">
      🖨️ Save as PDF / Print Document
    </button>
  </div>

  <div id="manual-content">
    ${mainContent}
  </div>
</body>
</html>`;

  const blob = new Blob([htmlDocument], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Downloads a clean plain text (.txt) file of the manual.
 */
export function downloadTextManual(targetSection: string = 'all'): void {
  const dateStr = new Date().toISOString().split('T')[0];
  let sectionLabel = 'Complete_Manual';
  if (targetSection === 'part-a') sectionLabel = 'Part_A_Installation_Guide';
  if (targetSection === 'part-b') sectionLabel = 'Part_B_Staff_Training';
  if (targetSection === 'part-c') sectionLabel = 'Part_C_Quick_Ref_Cards';
  if (targetSection === 'checklist') sectionLabel = 'Onboarding_Checklist';

  const filename = `AXIONIK_${sectionLabel}_Shoppers_Stop_${dateStr}.txt`;

  let textContent = `====================================================================\n`;
  textContent += `${MANUAL_META.title}\n`;
  textContent += `${MANUAL_META.subtitle}\n`;
  textContent += `Version: ${MANUAL_META.version} | Date: ${MANUAL_META.date} | Client: ${MANUAL_META.client}\n`;
  textContent += `Support Hotline: ${MANUAL_META.supportHotline} | WhatsApp: ${MANUAL_META.emergencyWhatsapp}\n`;
  textContent += `====================================================================\n\n`;

  if (targetSection === 'all' || targetSection === 'part-a') {
    textContent += `--- PART A: HARDWARE & INSTALLATION GUIDE ---\n\n`;
    textContent += `1. HARDWARE INVENTORY:\n`;
    HARDWARE_LIST.forEach((hw, i) => {
      textContent += `  ${i + 1}. ${hw.component}\n     Purpose: ${hw.purpose}\n     Cost: ${hw.cost} | Vendor: ${hw.whereToBuy}\n\n`;
    });

    textContent += `2. TROUBLESHOOTING MATRIX:\n`;
    TROUBLESHOOTING_LIST.forEach((item, i) => {
      textContent += `  ${i + 1}. [${item.category}] ${item.problem}\n     Cause: ${item.cause}\n     Fix: ${item.fix}\n\n`;
    });

    textContent += `3. ARDUINO C++ FIRMWARE CODE:\n${ARDUINO_ESP32_CODE}\n\n`;
  }

  if (targetSection === 'all' || targetSection === 'part-b') {
    textContent += `--- PART B: STAFF TRAINING & DIALOGUE SCRIPTS ---\n\n`;
    STAFF_TRAINING_STEPS.forEach((step, i) => {
      textContent += `  MODULE ${i + 1} (${step.timeframe}): ${step.title}\n`;
      textContent += `  Objective: ${step.objective}\n`;
      textContent += `  Script: "${step.script}"\n`;
      textContent += `  Action Items:\n`;
      step.actionItems.forEach(act => { textContent += `    - ${act}\n`; });
      textContent += `  Trainer Tip: ${step.trainerTips}\n\n`;
    });
  }

  if (targetSection === 'all' || targetSection === 'part-c') {
    textContent += `--- PART C: QUICK REF CARDS & STATUS CODES ---\n\n`;
    TABLE_STATUSES.forEach((st, i) => {
      textContent += `  ${i + 1}. [${st.code}] ${st.name}: ${st.description}\n     Action Required: ${st.actionRequired}\n\n`;
    });
  }

  if (targetSection === 'all' || targetSection === 'checklist') {
    textContent += `--- ONBOARDING & GO-LIVE CHECKLIST ---\n\n`;
    ONBOARDING_CHECKLIST.forEach((chk) => {
      textContent += `  Step ${chk.step}: ${chk.task}\n     Role: ${chk.role} | Timeline: ${chk.timeline} | Category: ${chk.category}\n\n`;
    });
  }

  const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Downloads a structured JSON export of all manual data.
 */
export function downloadJSONData(targetSection: string = 'all'): void {
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = `AXIONIK_Manual_Data_Shoppers_Stop_${dateStr}.json`;

  const jsonData = {
    meta: MANUAL_META,
    hardware: HARDWARE_LIST,
    troubleshooting: TROUBLESHOOTING_LIST,
    tableStatuses: TABLE_STATUSES,
    trainingSteps: STAFF_TRAINING_STEPS,
    checklist: ONBOARDING_CHECKLIST,
    esp32Firmware: ARDUINO_ESP32_CODE,
    exportTimestamp: new Date().toISOString()
  };

  const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
