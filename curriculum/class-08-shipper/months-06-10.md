# Class 8: Shipper. Months 6–10 (November–March) + Year-End

*Revonix Labs Curriculum 2.0 · Builder level · Class 8 "Shipper" (publish, connect, integrate) · 2 × 70-minute sessions per week · Batch ≤24 in-school / ≤10 online · 1 device per student, kits 1 per 2 (capstone teams of 2–3 share one kit).*

This file continues `months-01-05.md` (Class Overview + Months 1–5). Everything in the Overview §5 (consent pack, age check, AI rules 1–6, publishing rules, electronics safety) is binding here. Students arrive in November able to publish to GitHub Pages (M1), run a responsive portfolio with JS (M2), build a CloudDB community app and user-test it (M3), review code and spot misinformation (M4), and program an ESP32 in Wokwi and on hardware to read a sensor and serve a small web dashboard (M5).

## Conventions used in this file

- **Lesson ID:** `LB-C8-M[month]-S[session]` (B = Builder), as in Part A.
- **Remember Ring (5 min):** three spaced questions tagged **[1 wk]**, **[~4 wk]**, **[~12 wk]**, expected answers in brackets. Ask on mini-whiteboards or a no-login quiz using pseudonyms.
- **Flow tables** use running clock times and always end at **70 min**.
- **AI (Class 8 = supervised direct use):** approved assistant only (ChatGPT 13+ with parental permission, or Gemini via school Workspace for Education, or Copilot 13–17 with guardian agreement; never Claude.ai consumer), screens visible to the facilitator, "Write it, then ask AI", no PII in prompts. Under-13 students use the Revonix-moderated helper. **AI log** (`ai-log.md`: Date · Tool · Exact prompt · What came back · What I kept · What I changed and why · How I verified it) and **annotations** (`// AI#7: …`, App Inventor block comments "AI#7 …") are mandatory and assessed under *Responsible AI use*.
- **Safety baseline:** 3.3 V / 5 V via USB or power bank only; no mains (230 V) ever; relays switch only 5 V LED strips, USB fans or 5 V pumps on their own USB supply; peer short-circuit check before power-on; ESP32s join only the Revonix IoT guest router. Soldering: Months 7–8 only, supervised 1:4 (rules in M7.11).
- **Privacy (DPDP Act 2023 + Rules, Nov 2025):** pseudonyms and avatars on public work; faces on photo/video only with opt-in (default: hands, screens, gadgets); gadgets, apps and sites store **sensor data only**, never personal data.

## The integration pattern for Months 6–9: "One number, three screens"

All capstones use one simple architecture so a facilitator can debug 24 projects quickly.

```
 [Sensor] → [ESP32] ──HTTPS PATCH (every 10 s)──▶ [Cloud relay: Revonix Firebase Realtime DB, path /batchA/sNN]
               ▲                                         │                       │
               └────── GET /cmd.json (every 3 s) ────────┤                       │
                                                         ▼                       ▼
                                             [App Inventor app]         [GitHub Pages website]
                                             Web.Get / Web.PutText      fetch() every 5 s
```

- **Local mode** (M6-S1, S2): the ESP32 runs its own web server (as in M5) and the phone app talks to it directly on the guest router. Fast and works without internet, but a GitHub Pages site (HTTPS, on the internet) cannot reach `http://192.168.x.x`.
- **Cloud mode** (M6-S3 onward): the ESP32 sends readings over HTTPS to a **Revonix-owned** Firebase Realtime Database project (one per school, `asia-southeast1` region, created and administered by Revonix staff). Each team writes only to its own path (e.g. `/batchA/s07`). Only non-personal sensor numbers and short command words are stored. Students never hold admin credentials. The project is wiped at the end of March.
- Why Firebase rather than M3's CloudDB: CloudDB is easy from App Inventor but awkward from an ESP32 and a static website; Firebase's REST URL (`…/path.json`) works the same way from all three. Students who used Firebase as a stretch in M3 will recognise it.

---

# MONTH 6 · NOVEMBER · "Connect Everything"

| | |
|---|---|
| **Month #** | M6 |
| **Calendar month** | November |
| **Theme** | Connect Everything: ESP32 ↔ App Inventor ↔ website; capstone problem definition |
| **Sessions** | 8 × 70 min |
| **Driving question** | *How can one reading from a sensor show up on my phone and my website at the same moment, and which problem at my school or home is worth connecting?* |
| **Artifact** | Integration prototype ("one number, three screens") + capstone problem statement |

### Learning outcomes
Students will be able to:
1. Program an ESP32 to serve sensor data as JSON and to send it to a cloud database over HTTPS.
2. Build an App Inventor screen that reads JSON from a URL and sends a control command back to the gadget.
3. Write JavaScript (`fetch`, `await`, `setInterval`, `try/catch`) on their GitHub Pages site to show live data.
4. Explain three IoT security risks (default passwords, open endpoints, secrets in public code) and apply two fixes to their own gadget.
5. Interview real users at school or home and write a "How might we…" problem statement with three measurable success criteria.

### Standards mapping
| Framework | Mapping |
|---|---|
| CSTA Level 2 | 2-CS-02 (hardware + software to collect/exchange data), 2-CS-03 (troubleshooting), 2-NI-04 (HTTP/JSON over Wi-Fi), 2-NI-05 (cybersecurity threats), 2-AP-13 (decomposition), 2-AP-17 (testing), 2-AP-19 (documentation), 2-IC-20 (impacts) |
| CBSE CT & AI (2026–27, Classes 6–8) | Decomposition/abstraction of a system into components; data collection and representation; debugging *(map to official strand names, cbseacademic.nic.in/ct-ai.html)* |
| CBSE skill modules | Coding; Data Science (Class 8): collecting and presenting real data |
| NEP 2020 / NCF-SE 2023 | Vocational Education (Middle Stage): *work with machines and materials* (gadget), *work in human services* (problem at school/home); project-based learning |
| ATL (AIM) | Physical Computing (IoT) module; AIoT integration |

### Materials & tech
| Item | Ratio | Approx. ₹ | Notes |
|---|---|---|---|
| Laptop with Chrome, Arduino IDE 2 + *esp32 by Espressif* core, CP210x/CH340 drivers | 1 per student | school | Installed in M5 |
| Android phone/tablet with **MIT AI2 Companion** | 1 per pair | school test phones (×4) + students' phones with consent | Emulator fallback |
| Class 8 kit (ESP32, cable, 2 half breadboards, jumpers, DHT11, LDR, LEDs, button, OLED, relay, capacitive soil sensor) | 1 per 2 | ≈1,500–1,800 per kit (from Overview §4.2) | Reused from M5 |
| Revonix IoT guest router (2.4 GHz) | 1 per batch | 1,200–1,800 (already bought) | ESP32 is 2.4 GHz only |
| Revonix Firebase project (Spark free tier) | 1 per school | 0 | Facilitator receives path list `/batchA/s01…s12` |
| Sticky notes, chart paper, sketch pens, printed interview cards | class set | ~200 | S6–S7 |
| Spare data cables ×5, spare ESP32 ×2 | per batch | ~800 | |
| **Software / URLs** | | | wokwi.com · ai2.appinventor.mit.edu · github.com · developer.mozilla.org/en-US/docs/Web/API/Fetch_API · firebase.google.com/docs/database/rest/start |
| **Offline / low-kit fallback** | | | The whole month runs in **Wokwi** (ESP32 joins `Wokwi-GUEST`, no password, with internet). If the internet is down: local mode on the guest router, and the website reads a sample `data.json` committed to the repo. |

**New spend this month per batch of 24:** ~₹1,000–1,500 (spares, printing).

### Key vocabulary
Endpoint · JSON · HTTP GET / PUT / PATCH · Status code (200, 400, 401) · Cloud relay · Polling · Latency · Mixed content · `secrets.h` / `.gitignore` · Attack surface · User interview · "How might we…" (HMW) · Success criterion

---

### LB-C8-M6-S1 · One Number, Three Screens (hook + ESP32 JSON endpoint)

**Objectives:** Students will be able to (1) draw the gadget → app → website system as a block diagram; (2) turn their M5 dashboard into a JSON endpoint at `/data`; (3) predict exactly what the endpoint returns.

**Remember Ring**
1. [1 wk] In your Festival Hack, why must an analog sensor use GPIO 32–39 when Wi-Fi is on? *(Those are ADC1 pins; ADC2 pins stop working while Wi-Fi is active.)*
2. [~4 wk] Name two signs that a video may be a deepfake. *(Lip-sync mismatch, odd blinking/lighting, no trusted original source.)*
3. [~12 wk] In your August community app, where does CloudDB keep data and who can read it? *(On MIT's/Revonix's CloudDB server; anyone using the same project token.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | Whiteboards, quick reveal |
| 5–12 | Hook | Facilitator demo: capacitive soil sensor in a *tulsi* pot. Squeeze wet cotton onto the soil; the number changes on the facilitator's phone app **and** on a website on the projector. "How many computers just talked?" Pairs draw arrows on a 3-box sheet. |
| 12–24 | Teach (PRIMM) | Show the code below. **Predict:** "If I open `http://<ip>/data`, what text appears?" **Run** on the demo board. **Investigate:** what does `server.on` do? Why `application/json`? Why the `Access-Control-Allow-Origin` header? |
| 24–42 | Guided build (Modify) | Pairs wire soil sensor (or LDR/DHT11 from M5) to GPIO 34, adapt their M5 sketch, open `/data` from a laptop on the guest router. Modify: add `"led"` showing the LED state. |
| 42–62 | Independent build (Create) | Add `/led?state=on` and `/led?state=off`. Test from the address bar. Stretch: add `"percent"`. Log any AI help (`AI#n`). |
| 62–70 | Share & reflect | Two pairs show `/data` on the projector. Exit ticket. |

**Teaching code (ESP32):**
```cpp
#include <WiFi.h>
#include <WebServer.h>
#include "secrets.h"            // WIFI_NAME, WIFI_PASS (secrets.h is listed in .gitignore)

const int SENSOR_PIN = 34;      // ADC1 pin: safe with Wi-Fi
const int LED_PIN = 2;          // on-board LED
WebServer server(80);

void handleData() {
  int raw = analogRead(SENSOR_PIN);                          // 0–4095
  String json = "{\"moisture\":" + String(raw) +
                ",\"led\":" + String(digitalRead(LED_PIN)) + "}";
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json", json);
}

void handleLed() {
  String state = server.arg("state");                        // from ?state=on
  if (state == "on" || state == "off") {                     // ignore anything else
    digitalWrite(LED_PIN, state == "on" ? HIGH : LOW);
    server.send(200, "text/plain", "LED " + state);
  } else {
    server.send(400, "text/plain", "use on or off");
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
  WiFi.begin(WIFI_NAME, WIFI_PASS);
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.print("\nOpen: http://"); Serial.print(WiFi.localIP()); Serial.println("/data");
  server.on("/data", handleData);
  server.on("/led", handleLed);
  server.begin();
}

void loop() { server.handleClient(); }
```
`secrets.h` (never committed; `.gitignore` contains the line `secrets.h`):
```cpp
#define WIFI_NAME "Revonix-IoT"
#define WIFI_PASS "********"
```

**Differentiation:** *Support:* photo card of the wiring + sketch with only `handleLed` blank. *Stretch:* calibrate dry/wet values and add `"percent": map(raw, DRY, WET, 0, 100)` with `constrain()`.

**Common misconceptions:** "My page is now on the internet" (it is reachable only on the same router). "JSON needs quotes around numbers" (keys need double quotes; numbers do not). Using GPIO 4/15 (ADC2) and seeing 0 or 4095.

**Exit ticket:** If `raw` is 2100 and the LED is off, write exactly what `/data` returns. *(`{"moisture":2100,"led":0}`)*

**Facilitator notes:** Flash and test the demo board on the guest router before class. Remind students: `secrets.h` goes in `.gitignore` *before* the first commit, because Git history remembers deleted lines (M1). Most S1 failures are laptop and ESP32 on different networks. Say: *"This month we stop building three separate things and start building one system."*

---

### LB-C8-M6-S2 · My Phone Talks to My Gadget (App Inventor ↔ ESP32, local mode)

**Objectives:** Students will be able to (1) use the App Inventor **Web** component to GET JSON and decode it into a dictionary; (2) send a command from a button; (3) refresh data with a **Clock** every 3 seconds.

**Remember Ring**
1. [1 wk] What does `server.arg("state")` return for `/led?state=on`? *("on")*
2. [~4 wk] Write a role + task + constraint prompt asking AI to explain a C++ error without fixing it. *(e.g., "You are a tutor. Explain this compile error in 2 sentences. Don't give me corrected code.")*
3. [~12 wk] Name one accessibility check from your July portfolio. *(alt text, contrast ≥4.5:1, heading order, keyboard focus.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Switch on the LED without touching the laptop." Facilitator taps a phone; LED lights. |
| 10–22 | Teach (Use) | Build the blocks live. Predict: "What happens if the phone is on mobile data instead of the guest router?" *(Error 1101: cannot reach host.)* |
| 22–42 | Guided build | Screen1: `TextBoxIP`, `LabelReading`, `LabelStatus`, `ButtonOn`, `ButtonOff`, `Web1`, `Clock1` (TimerInterval 3000). |
| 42–60 | Independent build | Label turns orange when soil is dry (raw > 3000; adjust after calibrating); one Notifier alert when it first becomes dry, not every 3 s (use a `wasDry` global). |
| 60–70 | Share & reflect | Swap phones: can another pair switch your LED? *(Yes, if they know your IP. Seeds S3.)* Exit ticket. |

**App Inventor blocks (as text):**
```
when ButtonOn.Click
    set Web1.Url to join("http://", TextBoxIP.Text, "/led?state=on")
    call Web1.Get

when Clock1.Timer
    set Web1.Url to join("http://", TextBoxIP.Text, "/data")
    call Web1.Get

when Web1.GotText(url, responseCode, responseType, responseContent)
    if responseCode = 200 and contains(text: url, piece: "/data")
        initialize local d to call Web1.JsonTextDecodeWithDictionaries(jsonText: responseContent)
        initialize local m to get value for key "moisture" in dictionary d or if not found -1
        set LabelReading.Text to join("Moisture: ", m)
        if m > 3000
            set LabelReading.BackgroundColor to orange
            if not(global wasDry)  →  call Notifier1.ShowAlert("Plant is thirsty!") ; set global wasDry to true
        else
            set LabelReading.BackgroundColor to green ; set global wasDry to false
    else if responseCode ≠ 200
        set LabelStatus.Text to join("Problem: code ", responseCode)
```

**Differentiation:** *Support:* `.aia` starter with layout done; students snap only the GotText blocks. *Stretch:* store the IP in TinyDB; keep the last 10 readings in a list and show the average.

**Common misconceptions:** One `GotText` handles every request, so check *which* URL replied. Error 1101 is a network problem, not a block bug. Setting the Clock to 100 ms floods the ESP32.

**Exit ticket:** Draw the two requests your app makes; label each "reads data" or "sends command".

**Facilitator notes:** Post each kit's IP on the wall (reserve addresses on the router if it allows). Phones not allowed? Use the App Inventor emulator on a laptop joined to the guest router.

---

### LB-C8-M6-S3 · Into the Cloud, Safely (cloud relay + IoT security micro-lesson)

**Objectives:** Students will be able to (1) explain why a GitHub Pages site cannot call the ESP32 directly; (2) send readings to the Revonix cloud relay with an HTTPS PATCH; (3) name three IoT risks and apply two fixes.

**Remember Ring**
1. [1 wk] What does `responseCode 200` mean in App Inventor? *(Success.)*
2. [~4 wk] What is the difference between `analogRead` and `digitalRead`? *(0–4095 range vs HIGH/LOW.)*
3. [~12 wk] What does `git push` do? *(Sends my local commits to GitHub.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | On a student's live site, the facilitator runs `fetch("http://192.168.0.20/data")` in the browser console: red *Mixed Content* error. "Why? Where could a middleman live that everyone can reach?" |
| 10–28 | **Digital citizenship micro-lesson (18 min)** | "Who else can switch on your LED?" (see Month 6 micro-lesson below) |
| 28–38 | Teach (PRIMM) | Code below. Predict: after three PATCH calls with 2000, 2500, 1800, what does the cloud show? *(Only 1800: PATCH updates, it does not keep a list.)* |
| 38–62 | Guided + independent build | Add cloud code; set `MY_PATH`; flash; open `https://…/batchA/sNN.json` in a browser to see the value. Commit (check `secrets.h` is *not* in the commit). Stretch: send only when the value changes by more than 50. |
| 62–70 | Share & reflect | "One security fix I made today" round; exit ticket. |

**Cloud code (add to the S1 sketch):**
```cpp
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
// secrets.h now also has:  #define MY_PATH "/batchA/s07"

const String DB = "https://revonix-c8-<school>-default-rtdb.asia-southeast1.firebasedatabase.app";

void sendReading(int raw) {
  WiFiClientSecure client;
  client.setInsecure();                 // classroom shortcut: skips certificate check (see notes)
  HTTPClient http;
  http.begin(client, DB + MY_PATH + ".json");
  http.addHeader("Content-Type", "application/json");
  String body = "{\"moisture\":" + String(raw) + ",\"uptime\":" + String(millis() / 1000) + "}";
  int code = http.PATCH(body);          // PATCH = update only these keys
  Serial.printf("Cloud replied %d\n", code);   // 200 = saved
  http.end();
}

unsigned long lastSend = 0;
void loop() {
  server.handleClient();                // local mode keeps working
  if (millis() - lastSend > 10000) {    // every 10 s; never faster than 5 s
    sendReading(analogRead(SENSOR_PIN));
    lastSend = millis();
  }
}
```

**Differentiation:** *Support:* facilitator-provided "cloud sender" sketch with only `MY_PATH` to edit. *Stretch:* compute `"status":"dry"/"ok"` on the device and send it too.

**Common misconceptions:** "HTTPS means nobody can misuse it" (it hides data in transit; anyone with the URL can still write). "The cloud keeps a history" (PATCH overwrites). `delay(10000)` in `loop()` blocks the local web server; use `millis()`.

**Exit ticket:** Name one risk in your S1/S2 setup and the exact fix you applied.

**Facilitator notes:** Revonix staff set up the project and rules before November. Sample rules (only batch paths, numbers or short strings):
```json
{ "rules": {
  ".read": false, ".write": false,
  "batchA": { "$team": {
    ".read": true, ".write": true,
    "cmd":    { ".validate": "newData.isString() && newData.val().length < 10" },
    "$other": { ".validate": "newData.isNumber() || (newData.isString() && newData.val().length < 20)" }
  } } } }
```
Be honest with students: this is a teaching sandbox where anyone with the URL can write numbers, which is exactly why no personal data ever goes there. `setInsecure()` is a classroom shortcut; Creator level (Classes 9–10) uses proper certificates and server proxies.

---

### LB-C8-M6-S4 · My Website Shows Live Data

**Objectives:** Students will be able to (1) read JSON from the cloud relay with `fetch` and `await`; (2) refresh part of a page every 5 s with `setInterval`; (3) handle failure with `try/catch` and show a "sensor offline" message.

**Remember Ring**
1. [1 wk] Why PATCH and not PUT? *(PUT replaces the whole node and would delete `cmd`; PATCH updates only the keys sent.)*
2. [~4 wk] Your M5 dashboard was served by the ESP32. Why can't GitHub Pages do the same job? *(Pages is static and on the internet; the ESP32 is on a private network.)*
3. [~12 wk] What does `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` do? *(As many ≥200 px columns as fit, sharing leftover space.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Projector: a "Live from my tulsi pot" card updates by itself on the facilitator's portfolio. |
| 10–22 | Teach (PRIMM) | Predict: what does the card show if the ESP32 is unplugged? *(The last saved value, which is misleading.)* Investigate `uptime` as a freshness check. |
| 22–40 | Guided build | Add a `live.html` page (or a section on the Projects page) with the code below; commit, push, open on a phone. |
| 40–62 | Independent build | Style with portfolio CSS; "Updated at…" line; "Sensor seems offline" if `uptime` is unchanged for 30 s. Annotate any AI-assisted CSS. |
| 62–70 | Share & reflect | Pairs open each other's live page on phones; Glow & Grow on clarity. Exit ticket. |

**Website code:**
```html
<section class="card" aria-live="polite">
  <h2>Live from my plant</h2>
  <p>Moisture: <strong id="moist">loading…</strong></p>
  <p id="status"></p>
</section>
<script>
  const URL = "https://revonix-c8-<school>-default-rtdb.asia-southeast1.firebasedatabase.app/batchA/s07.json";
  let lastUptime = null, sameCount = 0;

  async function load() {
    try {
      const res = await fetch(URL);
      const d = await res.json();
      if (!d) { document.getElementById("status").textContent = "No data yet"; return; }
      document.getElementById("moist").textContent = d.moisture;
      sameCount = (d.uptime === lastUptime) ? sameCount + 1 : 0;
      lastUptime = d.uptime;
      document.getElementById("status").textContent = sameCount >= 6
        ? "Sensor seems offline"
        : "Updated " + new Date().toLocaleTimeString("en-IN");
    } catch (err) {
      document.getElementById("status").textContent = "Can't reach the cloud right now";
    }
  }
  load();
  setInterval(load, 5000);   // pass the function name, not load()
</script>
```

**Differentiation:** *Support:* students type the block (not paste) and add a comment in their own words on every line. *Stretch:* a `<meter min="0" max="100">` bar or a 10-point sparkline using an array.

**Common misconceptions:** `fetch` returns data instantly (it returns a Promise; needs `await`). `setInterval(load(), 5000)` runs once only. GitHub Pages can take ~1 minute to update after a push.

**Exit ticket:** Predict what happens if the path is empty and the cloud returns `null` without the `if (!d)` line. *(`d.moisture` throws an error; the catch shows "Can't reach the cloud", which is the wrong message.)*

**Facilitator notes:** Point out `aria-live="polite"` (screen readers announce updates), linking to M2 accessibility. Check every repo: the cloud path URL may be public; Wi-Fi passwords may not.

---

### LB-C8-M6-S5 · Close the Loop (app → cloud → gadget)

**Objectives:** Students will be able to (1) send a command from the app to the cloud with `Web.PutText`; (2) make the ESP32 poll `cmd` and act on it; (3) measure and explain latency.

**Remember Ring**
1. [1 wk] What does `aria-live="polite"` do? *(Screen readers announce changes without interrupting.)*
2. [~4 wk] What may a relay on our ESP32 switch, and what must it never switch? *(A separate 5 V load like an LED strip or USB fan; never 230 V mains.)*
3. [~12 wk] TinyDB vs CloudDB? *(TinyDB stays on one phone; CloudDB is shared through a server.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Stopwatch: "How many seconds from tap to LED?" Predict, then time the demo (usually 1–4 s). |
| 10–20 | Teach | Code below. Why does the gadget *ask* (poll) rather than the cloud *telling* it? (Simple, works through routers; cost: delay.) |
| 20–40 | Guided build | App: `ButtonCloudOn/Off` with a second Web component. ESP32: `checkCommand()` every 3 s plus Wi-Fi reconnect. |
| 40–62 | Independent build | **Integration prototype checklist:** (a) value visible on app + site; (b) app command reaches gadget via cloud; (c) gadget recovers if the router is switched off for 10 s; (d) README "How it works" with a diagram. |
| 62–70 | Share & reflect | "Explain your delay" round (the winner explains best, not fastest). Exit ticket. |

**App Inventor:**
```
when ButtonCloudOn.Click
    set Web2.Url to join(global DB, global MY_PATH, "/cmd.json")
    call Web2.PutText(text: "\"on\"")        ← a JSON string needs the inner quotes
```
**ESP32:**
```cpp
void checkCommand() {
  WiFiClientSecure client; client.setInsecure();
  HTTPClient http;
  http.begin(client, DB + MY_PATH + "/cmd.json");
  if (http.GET() == 200) {
    String cmd = http.getString();             // arrives as "on" with quotes
    if (cmd == "\"on\"")  digitalWrite(LED_PIN, HIGH);
    if (cmd == "\"off\"") digitalWrite(LED_PIN, LOW);   // anything else is ignored
  }
  http.end();
}

unsigned long lastCheck = 0;
// inside loop():
//   if (WiFi.status() != WL_CONNECTED) { WiFi.reconnect(); delay(500); return; }
//   if (millis() - lastCheck > 3000) { checkCommand(); lastCheck = millis(); }
```

**Differentiation:** *Support:* commands stay in local mode; only readings go to the cloud. *Stretch:* an "auto" mode where the gadget follows its own threshold unless the app overrides it.

**Common misconceptions:** `PutText("on")` without inner quotes is invalid JSON (Firebase replies 400). Faster polling is not always better (free-tier limits, network load, power).

**Exit ticket:** In two sentences, where does the delay in your system come from? *(Up to 3 s waiting for the next poll + network time to the Singapore server and back.)*

**Facilitator notes:** The most technically dense session. Keep "known-good" `.ino` and `.aia` on a pen drive. Early finishers become "integration buddies". Record a 20-second clip of each working loop (hands and screens only) for the portfolio.

---

### LB-C8-M6-S6 · Find a Problem Worth Solving (capstone discovery)

**Objectives:** Students will be able to (1) run a 5-minute user interview with open questions; (2) turn notes into a "How might we…" statement; (3) check whether a problem fits a sensor + app + website solution.

**Remember Ring**
1. [1 wk] Why does the ESP32 poll every 3 s instead of every millisecond? *(Limits, network load, power; 3 s is fast enough for people.)*
2. [~4 wk] Give a prompt that could make AI invent a library that does not exist, and how you'd check. *("Give me the ESP32 library for X sensor" → search the Arduino Library Manager / GitHub for it.)*
3. [~12 wk] In August you tested your app with 5 users. What did a user do that surprised you?

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook | Three photos: an overflowing overhead water tank, wilted school-garden plants, fans running in an empty classroom. "Which could a sensor notice before a human does?" |
| 12–22 | Teach | Interview rules: ask about the *last time* it happened; no leading questions ("Wouldn't an app be great?" is banned); notes not recordings; no names ("Person A, librarian"). Facilitator models one interview with a volunteer staff member. |
| 22–47 | Guided field work | Pairs interview 2–3 people inside school (librarian, sports teacher, canteen or support staff, juniors) with the interview card. Homework option: one family member. |
| 47–62 | Independent | Affinity map on sticky notes; draft 2 HMW statements; run the fit check. Optional supervised AI: "Here are my interview notes (no names). Suggest 3 follow-up questions I didn't ask." Log it. |
| 62–70 | Share & reflect | Each pair reads one HMW; class signals "clear / needs work". Exit ticket. |

**Interview card:** (1) Tell me about the last time ___ happened. (2) What did you do? (3) What was the hardest part? (4) How do you find out it is happening? (5) If it were solved, what would be different for you?

**Capstone fit check:** ✔ a sensor can measure it (water level, soil moisture, light, temperature/humidity, motion/PIR, distance, sound level); ✔ someone would act on an alert or dashboard; ✔ runs on USB/5 V. ✘ no cameras on people, no mains appliances, no personal data, no medical claims.

**Example problems (Indian context):** overhead tank overflow alarm (motor left on); school-garden soil moisture with watering reminders; fans/lights left on in empty classrooms (LDR + PIR); library noise meter; desert-cooler water reminder (stagnant water and dengue); canteen dustbin fill level (ultrasonic); kitchen *atta*/rice bin running-low reminder; classroom heat/humidity log for summer heat advisories; "is the lab door open?" reed switch for the ATL.

**Differentiation:** *Support:* choose from the example list and interview one person. *Stretch:* put a number on the problem ("overflowed 3 times last week, ~200 litres each").

**Common misconceptions:** Starting from a part ("I want to use a servo") instead of a person's problem. Thinking bigger is better ("end pollution in Delhi" is not a 10-week capstone).

**Exit ticket:** "How might we help ___ (who) know/do ___ so that ___?"

**Facilitator notes:** Clear interviews with the school coordinator a week ahead; brief staff. Students stay in pairs, inside school premises. Form capstone teams of 2–3 by S7 with at least one hardware-confident member per team.

---

### LB-C8-M6-S7 · Problem Statement + Prototype Peer Check (mid-point)

**Objectives:** Students will be able to (1) write a problem statement with user, evidence and 3 measurable success criteria; (2) give structured feedback on another team's prototype; (3) fix one issue a peer found.

**Remember Ring**
1. [1 wk] Make this open: "Don't you hate it when the tank overflows?" *("Tell me about the last time the tank overflowed.")*
2. [~4 wk] Which pins should you avoid for analog reads with Wi-Fi on? *(ADC2: GPIO 0, 2, 4, 12–15, 25–27.)*
3. [~12 wk] Two things every README should contain. *(What it is/does, how to use or run it; live link; credits.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Two problem statements (one vague, one sharp). "Which could a team start building on Monday?" |
| 10–20 | Teach | Template below; measurable criteria ("alert reaches the app within 30 s of the tank passing 90%"). |
| 20–38 | Guided | Teams fill the template; facilitator conferences 2 min per team. |
| 38–60 | Peer check | Integration test swap: each team tests another team's prototype with the S5 checklist, writes 2 bugs + 1 glow as a GitHub Issue (M4 skill), then fixes one bug on their own. |
| 60–70 | Share & reflect | Pin statements on the wall. Exit ticket. |

**Problem statement template:**
> **User:** ___ (role, no names) · **Problem:** ___ · **Evidence:** "3 of 4 people we interviewed said…" · **HMW:** ___ · **System idea:** sensor ___ → ESP32 → app does ___ → website shows ___ · **It works when:** (1) ___ (2) ___ (3) ___ · **Safety/privacy check:** ___

**Differentiation:** *Support:* sentence starters + a filled example card. *Stretch:* argue "why not just a buzzer?" (what the app and website add).

**Common misconceptions:** Untestable criteria ("make it better"). Feedback that is only praise; insist on "I noticed… / I wonder…".

**Exit ticket:** One of your success criteria that contains a number.

**Facilitator notes:** This is the month's mid-point check. Note teams whose loop is not closed yet; pair them with an integration buddy for S8.

---

### LB-C8-M6-S8 · Gallery Walk, Rubric & Integrator Badge

**Objectives:** Students will be able to (1) demo their prototype in 90 seconds; (2) self-assess against the rubric and answer a walk-through question; (3) publish a portfolio entry.

**Remember Ring**
1. [1 wk] Read your best success criterion. Is it testable? Why?
2. [~4 wk] How do you turn JSON text into something you can look up by key in App Inventor? *(`JsonTextDecodeWithDictionaries` → `get value for key`.)*
3. [~12 wk] Why should a commit message be specific? *(So you and others can find and undo changes later.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Set-up | Desks: gadget, phone with app, laptop with the live page |
| 10–40 | Gallery walk (Glow & Grow) | Half demo, half visit; swap at 25. Visitors leave a Glow, a Grow and an "I tried to break it by…" note. |
| 40–55 | Assessment | Rubric self-assessment; facilitator verifies the live loop and does a 2-minute walk-through + live modification per team (e.g., "make the site refresh every 10 s", "change the dry threshold"). |
| 55–65 | Portfolio entry | Project card on the portfolio: clip, diagram, problem statement, link to `ai-log.md`. |
| 65–70 | Badge & close | Integrator badges; December preview (soldering + Showcase). |

**Differentiation:** *Support:* demo script card ("This is… It measures… Watch what happens when…"). *Stretch:* let visitors drive the test while you narrate the data path.

**Common misconceptions:** A working demo = finished (process evidence and AI log count).

**Exit ticket:** One Grow note you received and the first change you will make.

**Facilitator notes:** Award Integrator only after verifying the loop live (or in Wokwi for teams without hardware). Missing criteria → "badge pending" card and a 15-minute catch-up in M7-S1.

---

### Month 6 Project Brief: Integration Prototype + Problem Statement
**Brief:** Build "one number, three screens": a sensor reading from your ESP32 appears on your App Inventor app and your live website, and a button in the app changes something on the gadget. Then find a real problem at your school or home and write the problem statement for your capstone.
**Deliverables:** working loop (hardware or Wokwi), `.ino` + `.aia` in GitHub with `secrets.h` ignored, live page URL, problem statement card, AI log entries, 20-second clip.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Sensor reads on Serial Monitor only | Data reaches app *or* site | Data reaches app **and** site; app command reaches gadget | Also handles router drop, empty path and bad commands |
| **Concept use** | Copies code without explaining | Explains one part (e.g., GET) | Explains GET/PATCH, JSON, polling, why a cloud relay is needed | Compares local vs cloud mode and justifies choices (latency, security) |
| **Creativity / Design** | Default labels and layout | Clear labels | Readable, accessible card and app screen; problem statement specific with evidence | Interface designed around the real user; HMW backed by 3+ interviews |
| **Process** | No commits or notes | Some commits; vague notes | Regular clear commits; debug journal has 2+ hypothesis→test→fix entries; acted on peer Issue | Documents a tricky bug in the README so others can learn |
| **Responsible AI use** | AI used, no log | Log lists prompts only | Log complete; AI lines annotated `AI#n`; explains every line | Shows a case where AI was wrong and how they verified and corrected it |

### Digital citizenship micro-lesson (S3, 18 min): "Who else can switch on your LED?"
1. **(4 min) Story:** In 2016 the Mirai botnet took over hundreds of thousands of cameras and routers that still used factory passwords like `admin/admin` and used them to knock big websites offline. Keep it factual, not scary.
2. **(6 min) Map your attack surface:** in S2 another pair switched your LED just by knowing your IP. On the board: who can reach `/led`? Who can write to your cloud path? What happens if someone writes `9999` as your moisture?
3. **(5 min) Fixes we use:** Wi-Fi password only in `secrets.h` (ignored by Git); gadget on the guest router, never the school admin network; validate inputs (ignore anything that is not `on`/`off`); sensor data only, no personal data; keep firmware updated; at home, ask an adult to change the router's default password.
4. **(3 min) Commit:** each student adds a "Security notes" section with 3 bullet points to their README.

### Skill Badge: **Integrator** (badge 6 of 8)
Criteria: (1) live sensor value on own app **and** website; (2) app command changes the gadget through the cloud; (3) no secrets in the public repo (facilitator checks history); (4) explains the data path in one breath ("sensor → ESP32 → PATCH → cloud → `fetch`/`Web.Get` → screen"); (5) AI log up to date with annotations.

### Parent update (November)
> This month your child connected three things they built: a small Wi-Fi sensor gadget, a phone app and their website, so one reading shows up everywhere at once. They also learned why default passwords make smart devices at home unsafe. Ask them: "Show me your live page, then press the app button and explain what happens." They interviewed people at school to find a real problem for their final project, and you could be their next interview!

### Facilitator tips & troubleshooting (Month 6)
| Symptom | Likely cause | Fix |
|---|---|---|
| ESP32 prints dots forever | 5 GHz network, wrong password, captive portal | Use the 2.4 GHz guest router; print `WiFi.status()` |
| "Failed to connect to ESP32: Timed out" on upload | Not in boot mode; charge-only cable | Hold **BOOT** as upload starts; swap cable; reinstall CP210x/CH340 driver |
| Analog stuck at 0 or 4095 | ADC2 pin with Wi-Fi; loose jumper | Use GPIO 32–39; reseat wires |
| App shows Error 1101 | Phone on mobile data/other Wi-Fi; wrong IP | Same router; re-read IP from Serial Monitor |
| Website: "Can't reach the cloud" | Typo, missing `.json` | Open the URL directly in a browser first |
| Cloud replies 401 / permission denied | Path outside `/batchA/sNN` | Check `MY_PATH` |
| Cloud replies 400 | Invalid JSON | Print `body` on Serial; check quotes |
| Board resets when relay clicks | Brown-out from USB | Power the load from a separate 5 V USB supply; common GND |
| "It worked yesterday" | Router gave a new IP | Address reservation, or show IP on the OLED |
| `secrets.h` was committed | Added before `.gitignore` | Change the router password (facilitator), `git rm --cached secrets.h`, commit; explain that history still holds the old one |

**Electrical safety this month:** unplug USB before rewiring; peer short-circuit check (no wire from 3V3/5V straight to GND); relays switch only the 5 V test LED strip or USB fan; no 230 V "just to try"; a hot smell or a hot board means unplug and call the facilitator. The MQ-135 heater gets warm (normal); keep fingers off it.

---

# MONTH 7 · DECEMBER · "Blueprint, Solder, Showcase"

| | |
|---|---|
| **Month #** | M7 |
| **Calendar month** | December |
| **Theme** | Term 1 Showcase + capstone design (soldering intro, supervised) |
| **Sessions** | 7 × 70 min (Showcase falls in S6, aligned with the school's Annual Day or a Saturday slot) |
| **Driving question** | *Can we plan our capstone so clearly that a stranger could build it, and show our first working system to a real audience?* |
| **Artifact** | Term 1 Showcase booth (integration prototype + capstone poster); **capstone design doc v1** in the repo; soldered practice board |

### Learning outcomes
Students will be able to:
1. Write a capstone design doc: system diagram, data shape (JSON), pin map, bill of materials with ₹ costs, screen sketches, test plan and risk/safety/privacy check.
2. Solder three reliable through-hole joints on perfboard under supervision, following every safety step, and verify them with a multimeter continuity test.
3. Present a working prototype to visitors in a 2-minute explanation and answer questions about how it works.
4. Explain photo/video consent and recognise how a showcase video of them could be misused (deepfakes), choosing what to share.

### Standards mapping
| Framework | Mapping |
|---|---|
| CSTA Level 2 | 2-AP-13 (decompose into a plan), 2-AP-19 (documentation), 2-CS-01 (design improvement from user interaction), 2-CS-03 (troubleshooting with a multimeter), 2-IC-20/23 (impacts; consent and media) |
| CBSE CT & AI | Decomposition, abstraction (block diagrams), algorithm design; AI ethics: deepfakes and consent |
| CBSE skill modules | Coding; Artificial Intelligence (ethics) |
| NEP 2020 / NCF-SE 2023 | Vocational Education: *work with machines and materials* (soldering as a real workshop skill; Kaushal Bodh 8 tool-safety approach); communication and presentation |
| ATL (AIM) | Electronics fabrication, prototyping; showcase/exhibition culture |

### Materials & tech
| Item | Ratio | Approx. ₹ | Notes |
|---|---|---|---|
| **Temperature-controlled soldering station** (adjustable 200–450 °C, with stand + sponge/brass wool) | 3 per batch | 2,000–3,000 each | From the shared lab kit (Overview §4.2). No plain unregulated "pencil" irons. |
| Lead-free rosin-core solder 0.8 mm (Sn99.3/Cu0.7 or SAC) | 1 × 100 g reel per batch | 500–800 | Lead-free only; set iron to ~350 °C |
| Fume extractor fan with carbon filter (or a small desk fan blowing *away* across the bench + open window) | 1–2 per bench | 1,500–3,000 | |
| Safety glasses | 1 per person at the bench (12) | 80–150 each | |
| Silicone heat-resistant mats | 3 | 300 each | Protect desks |
| Helping hands with clips | 3 | 250–400 each | Keeps fingers away from the tip |
| Brass-wool tip cleaner | 3 | 150 each | |
| Flush cutters, tweezers | 3 each | 100–200 each | |
| Perfboard / dot PCB 5×7 cm | 1 per student + spares | 20–40 each | |
| Practice parts: 2 LEDs, 2 × 220 Ω resistors, 1 × 2-pin and 1 × 3-pin male header, 15 cm hook-up wire | 1 set per student | ~20 | |
| Digital multimeters | 4 | 400 each | Continuity (beep) mode |
| Burn first-aid: cold running water access, burn gel, sterile dressing | 1 kit | 300 | Plus the school's fire extinguisher location known |
| Chart paper / A3 printouts for capstone posters | 1 per team | 30 | |
| Showcase: QR codes printed, extension board (for laptops only, handled by adults), table labels, feedback cards, "photo OK" / "no photo" stickers | per event | 500–800 | |
| **Software** | | | GitHub (design doc as `DESIGN.md`), draw.io / diagrams.net (no login) or paper for system diagrams, Wokwi (pin map check), App Inventor (screen mock-ups) |
| **Offline fallback** | | | Design doc on the paper template, photographed and committed later. If a batch cannot staff the soldering bench at 1:4, see the alternative in the safety section. |

**New spend per batch (one-time, if not already bought):** ₹9,000–12,000 soldering bench; consumables ~₹1,500/year.

### Key vocabulary
Design doc · System (block) diagram · Data shape / schema · Pin map · Bill of materials (BOM) · Minimum viable product (MVP) · Soldering iron tip · Tinning · Flux / rosin · Through-hole joint · Cold joint · Solder bridge · Continuity test · Consent · Deepfake

### Soldering bench rotation (used in S2, S3, S5)
- **Bench:** 3 stations, 4 students per 20-minute slot, **1 adult (the facilitator) at the bench for those 4**. Three students solder; the fourth runs continuity checks and reads the safety checklist aloud, then they swap within the slot.
- **Two slots per session × three sessions = 24 students.** Keep a printed roster on the bench.
- **The rest of the room** works on the design doc or showcase prep, supervised by a **second adult** (school computer/ATL teacher or Revonix assistant). **If no second adult is present, do not run the bench that day.** Swap the session order instead; never leave the bench or the room unsupervised.
- **Practice task (everyone, same task):** on a 5×7 cm perfboard, (1) tin the tip and a wire end; (2) solder one 220 Ω resistor and one LED in series; (3) solder a 2-pin header for 3.3 V/GND; (4) pass visual inspection (shiny volcano shape, no bridges) and continuity check; (5) power it from the ESP32's 3V3 pin with jumpers and see the LED light.

---

### LB-C8-M7-S1 · From Problem to Blueprint (design doc part 1)

**Objectives:** Students will be able to (1) draw a system diagram for their capstone showing every component and data path; (2) define the data shape their gadget will send; (3) separate MVP features from "nice to have".

**Remember Ring**
1. [1 wk] What did your peer's Issue say was broken, and did you fix it? *(Own answer; check the closed Issue.)*
2. [~4 wk] Name the three parts of "one number, three screens" and the job of each. *(ESP32 measures and sends; cloud relay stores; app and website read/command.)*
3. [~12 wk] In September's code review, what made a review comment useful? *(Specific line, why it matters, a suggestion, kind tone.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show two "blueprints" of the same water-tank alarm: a messy sketch and a clean system diagram. "Which one could another team build from if you were absent for a week?" |
| 10–22 | Teach | Walk through a model design doc (the facilitator's tulsi-pot monitor). Sections 1–4 today: problem statement, system diagram, data shape, MVP list. |
| 22–40 | Guided build | Teams draw the system diagram on A3 or diagrams.net: sensor(s) → ESP32 pins → cloud path keys → app screens → website sections. |
| 40–60 | Independent build | Write the data shape and MoSCoW list (Must/Should/Could/Won't). Supervised AI option: "Here is my system diagram as text. List 3 things that could go wrong in it." Log and annotate. Badge-pending students from M6 do their 15-min catch-up with the facilitator. |
| 60–70 | Share & reflect | Two teams present their diagram in 60 s each; class asks one "what if…" question. Exit ticket. |

**Model data shape (in `DESIGN.md`):**
```json
// /batchA/s07  (written by the gadget every 10 s; cmd written by the app)
{
  "level": 72,          // water tank % full (0-100), number
  "alarm": "ok",        // "ok" | "high" | "overflow", short string
  "uptime": 3605,       // seconds since boot, for "offline" check
  "cmd": "auto"         // "auto" | "buzzer_off", written by the app only
}
```

**Model MoSCoW (water-tank alarm):** *Must:* level reading, app alert at 90%, website live card. *Should:* buzzer at the tank, "snooze" from the app. *Could:* daily overflow count on the website. *Won't (this year):* switching the motor pump (that is 230 V mains: never in Class 8).

**Differentiation:** *Support:* fill-in system diagram template with the boxes drawn. *Stretch:* add a sequence diagram ("at 09:00:00 the sensor reads 91% → at 09:00:10 PATCH → at 09:00:15 the app polls…").

**Common misconceptions:** Writing features instead of data ("it will be smart"). Including mains switching "with a relay because relays can do it" (relays may, our rules do not).

**Exit ticket:** List the keys your gadget will send and the type of each (number or string).

**Facilitator notes:** Check every MoSCoW list for safety: any idea touching mains, Li-ion cells, cameras on people or personal data moves to *Won't* with a reason written. Note which teams need a second sensor (budget in S4).

---

### LB-C8-M7-S2 · Hot Tools, Cool Heads (soldering safety + bench slot 1)

**Objectives:** Students will be able to (1) state and follow the 8 soldering safety rules; (2) explain what makes a good vs cold joint; (3) (bench group) tin a tip and make their first joints.

**Remember Ring**
1. [1 wk] What is the difference between a Must and a Could feature? *(Must = the MVP fails without it; Could = only if time allows.)*
2. [~4 wk] What does `client.setInsecure()` skip, and why is it only OK in our classroom sandbox? *(Certificate checking; acceptable only because no personal data is sent and the sandbox is temporary.)*
3. [~12 wk] Name one sign of AI misinformation you learnt in September. *(Confident but uncited claims; fake quotes/sources; invented functions.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Under a phone magnifier on the projector, show a shiny "volcano" joint and a dull, blobby cold joint. "One of these will fail at your Demo Day. Which?" |
| 10–25 | Teach (whole class) | Safety rules (below), live demo by the facilitator at the bench with the camera on the tip: heat pad + lead together for 2 s, feed solder to the joint (not the tip), remove solder, remove iron, count 3 before moving. Students repeat the rules aloud and sign the bench card. |
| 25–65 | Bench slots 1 & 2 (20 min each) + room work | **Bench (8 students):** practice task steps 1–3. **Room (16 students):** design doc sections 5–6 (pin map using Wokwi to check pins; BOM with ₹ from the kit list) with the second adult. |
| 65–70 | Share & reflect | Bench students show one joint under the magnifier; exit ticket. |

**The 8 soldering rules (print on the bench card):**
1. Glasses on before the iron is switched on. Long hair tied, dupatta/ties tucked, sleeves rolled, no loose bangles.
2. The iron lives in its stand. Never on the table, never handed to someone: put it in the stand and let them pick it up.
3. Hold the iron like a pen, by the grip only. The metal part is ~350 °C: assume everything metal near the bench is hot.
4. Parts are held by helping hands or tape, never by your fingers near the joint.
5. Fume fan on; lean back, don't breathe the smoke. Lead-free solder only.
6. No eating or drinking at the bench; wash hands after soldering.
7. Circuit is never powered while soldering. Power only after the continuity check.
8. Burn? Tell the adult, **cool running water 10–20 minutes**, no ice, no toothpaste or butter. The adult switches off the iron.

**Differentiation:** *Support:* pre-tinned wires and a perfboard with holes marked in marker. *Stretch:* desolder a joint with copper braid and redo it.

**Common misconceptions:** "Melt solder on the tip and carry it to the joint" (makes cold joints; heat the joint, feed solder there). "More solder = stronger" (blobs bridge to neighbours). "It's off, so it's cool" (tips stay hot for minutes).

**Exit ticket:** Write 3 of the 8 rules from memory and draw a good joint.

**Facilitator notes:** Set the bench up 15 minutes early: stations at ~350 °C, sponge damp (not wet) or brass wool, fan positioned, first-aid kit visible, extinguisher location known. The facilitator does not leave the bench while any iron is on. Turn irons off between slots if the gap is more than 5 minutes. Record which students completed which step on the roster.

---

### LB-C8-M7-S3 · Joints that Work (bench slot 3–4 + continuity testing)

**Objectives:** Students will be able to (1) (bench group) complete the practice board and pass inspection; (2) use a multimeter in continuity mode to find a break; (3) (room group) finish the design doc test plan.

**Remember Ring**
1. [1 wk] What do you do in the first 20 minutes after a small burn? *(Tell an adult; cool running water 10–20 min.)*
2. [~4 wk] Why did we check `uptime` on the website? *(To tell a live sensor from a stale value.)*
3. [~12 wk] What is a Pull Request or Issue used for on GitHub? *(To discuss or propose changes and track bugs.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Mystery board": a facilitator board with one hidden break. Who can find it fastest with a multimeter? |
| 10–20 | Teach (whole class) | Multimeter continuity mode: beep = connected. Test a jumper, a good joint, a cold joint. Predict before each beep. |
| 20–60 | Bench slots 3 & 4 (20 min each) + room work | **Bench (8 students):** practice task steps 1–5 (slot-1/2 students who did not finish may join slot 4 if space). **Room:** design doc section 7 *Test plan* (below), section 8 *Risks, safety & privacy*, section 9 *AI plan*. |
| 60–70 | Share & reflect | Bench group: LED lights from 3V3 (only after the continuity check). Room group: read one test case aloud. Exit ticket. |

**Test plan table (design doc section 7):**
| # | What we test | How | Expected | Actual | Pass? |
|---|---|---|---|---|---|
| T1 | Tank at 90% triggers app alert | Raise water in a bucket model | Alert within 30 s | | |
| T2 | Router off for 30 s | Unplug router | Gadget reconnects; site shows "offline" then recovers | | |
| T3 | Bad command | PutText "\"banana\"" to cmd | Gadget ignores it | | |

**AI plan (design doc section 9):** where we will use AI (e.g., "explain an HC-SR04 timing bug", "review our CSS for contrast"), where we won't (writing the problem statement, interview notes, the demo script's first draft), and how we will verify AI suggestions (test case, datasheet, second AI answer, facilitator).

**Differentiation:** *Support:* test plan with T1 filled in. *Stretch:* add a "what we will measure with real users" row (e.g., how many alerts were useful vs annoying).

**Common misconceptions:** Continuity on a powered circuit (always unpowered). "If the LED doesn't light, the LED is broken" (check polarity: long leg to +).

**Exit ticket:** You hear no beep between the resistor leg and the LED leg. List two possible causes. *(Cold/missing joint; wrong holes, not on the same strip; broken lead.)*

**Facilitator notes:** Inspect each board with the magnifier and initial the roster: "joints OK", "continuity OK", "rules followed". These three ticks are the soldering half of the Blueprint & Solder badge.

---

### LB-C8-M7-S4 · Showcase Ready (booth prep + digital citizenship: "Your face, your choice")

**Objectives:** Students will be able to (1) script a 2-minute booth explanation; (2) prepare a stable demo with a fallback; (3) explain photo/video consent and how showcase media could be misused.

**Remember Ring**
1. [1 wk] What does a beep in continuity mode mean? *(The two points are electrically connected.)*
2. [~4 wk] What does `Access-Control-Allow-Origin: *` allow? *(Pages from any website may read the response in a browser.)*
3. [~12 wk] Give a role + task + constraint prompt that asks AI to *review*, not rewrite, your HTML.

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Play (muted, facilitator-chosen, age-appropriate) a 20-second clip of a school event uploaded publicly. "Who agreed to be in this video? Who can download it now?" |
| 10–28 | **Digital citizenship micro-lesson (18 min)** | "Your face, your choice" (see below) |
| 28–38 | Teach | Booth script frame: **Problem (20 s) → Who it's for (10 s) → Live demo (50 s) → How it works (25 s) → What's next: our capstone (15 s)**. Model it. |
| 38–62 | Team build | Write the script; prepare the booth: QR to live site and APK, printed system diagram, capstone poster (problem statement + design sketch). **Fallback plan:** a 30-second screen recording of the loop working, in case the venue Wi-Fi fails. |
| 62–70 | Share & reflect | One team does a timed run; class times it. Exit ticket. |

**Differentiation:** *Support:* script cards with sentence starters; nervous speakers take the "live demo" part with a teammate narrating. *Stretch:* prepare a "for a 10-year-old" and a "for an engineer" version.

**Common misconceptions:** "A demo is me reading my code" (visitors want the problem and the moment it works). "If the Wi-Fi fails, the demo is over" (local mode + recording).

**Exit ticket:** Write the first sentence a visitor will hear at your booth.

**Facilitator notes:** Check consent records: which students opted in to photos/video with faces. Prepare stickers (green "photo OK", red "no photo") from the consent list so the school photographer and parents can see them. Confirm venue power (extension boards handled by adults, for laptops/chargers only) and that the guest router will be at the venue.

---

### LB-C8-M7-S5 · Critical Friends + Dress Rehearsal (design doc review, bench slots 5–6)

**Objectives:** Students will be able to (1) review another team's design doc with the critical-friend protocol; (2) improve their own doc from feedback; (3) run their booth demo end-to-end within 2 minutes.

**Remember Ring**
1. [1 wk] Under DPDP rules, what must Revonix have before your face appears in a public video? *(Verifiable parental consent / your opt-in.)*
2. [~4 wk] Your app's `PutText` sends `"\"on\""`. Why the extra quotes? *(The cloud needs a valid JSON string.)*
3. [~12 wk] What is one thing a Lighthouse accessibility audit checks? *(Contrast, alt text, labels, headings.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Could a stranger build it?" Teams swap design docs. |
| 10–15 | Teach | Critical-friend protocol: 2 min silent read → "I understand…" → "I wonder…" → "I'd worry about…" (safety/privacy/time). |
| 15–55 | Peer review + bench slots 5–6 | **Room:** review partner doc (15 min), revise own doc (25 min), commit `DESIGN.md` v1. **Bench (8 students):** practice task for the final 8 students. |
| 55–67 | Dress rehearsal | Each team runs its booth demo to one other team with a timer. |
| 67–70 | Reflect | Exit ticket. |

**Differentiation:** *Support:* review checklist with tick-boxes (diagram? data shape? BOM ₹? test plan? safety/privacy? AI plan?). *Stretch:* reviewer estimates hours per Must feature and compares with the team's estimate.

**Common misconceptions:** Peer review = finding spelling mistakes. Focus on "could I build this?" and "is it safe?".

**Exit ticket:** One change you made to your design doc because of today's review.

**Facilitator notes:** By the end of S5 every student should have three ticks on the soldering roster. Absentees get a make-up bench slot in M8-S7 (permanent build session). Final venue check: tables, labels, QR printouts, router, power banks charged.

---

### LB-C8-M7-S6 · Term 1 Showcase / Demo Day

**Objectives:** Students will be able to (1) demonstrate their integration prototype to real visitors; (2) explain their capstone plan; (3) collect visitor feedback to use in January.

**Remember Ring** *(run quickly in the team huddle before doors open)*
1. [1 wk] What is your fallback if the Wi-Fi fails? *(Local mode or the 30-second recording.)*
2. [~4 wk] What should you never say about a feature you haven't built? *(That it works; say "planned for January".)*
3. [~12 wk] Which of your earlier projects (portfolio, community app, festival gadget) will you point visitors to on your site?

**Flow (70 min of student time within the event; see run-sheet)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Huddle + Remember Ring | Roles, stickers, fallbacks checked |
| 5–15 | Booth set-up & safety check | Peer short-circuit check, power banks, router up, QR codes on table |
| 15–60 | Showcase rounds | Visitors circulate; teams rotate presenter/demo roles every 15 min so everyone presents at least twice and also visits two other booths |
| 60–70 | Pack-down + quick reflect | Count feedback cards; one-line reflection |

**Differentiation:** *Support:* a quieter student can run the "try it yourself" station while a teammate talks. *Stretch:* present to the chief guest/principal or to visiting juniors (Class 6–7) as an "explain it to a younger student" challenge.

**Common misconceptions:** Showing everything at once. One clear moment of "it works" beats ten features.

**Exit ticket:** Write the best question a visitor asked you.

**Facilitator notes:** See the run-sheet below. You are host, safety officer and time-keeper; the second adult watches the booths and the photo-consent stickers.

---

### LB-C8-M7-S7 · Retro & Sprint Plan (design doc sign-off + badges)

**Objectives:** Students will be able to (1) run a team retrospective (keep / change / try); (2) turn visitor feedback into GitHub Issues; (3) plan the January build in four one-week sprints.

**Remember Ring**
1. [1 wk] What did visitors find most confusing at your booth?
2. [~4 wk] What are the three ticks needed on the soldering roster? *(Joints OK, continuity OK, rules followed.)*
3. [~12 wk] What is the difference between a public and a private GitHub repo, and which kind is your portfolio? *(Public: anyone can read it; portfolio is public, so nothing secret goes in it.)*

**Flow (70 min)**
| Clock | Stage | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Share the showcase "numbers": visitors, feedback cards, best questions (read anonymously). |
| 10–25 | Teach + guided | Retro board: Keep / Change / Try. Turn every useful feedback card into a GitHub Issue with a label (`bug`, `idea`, `must`). |
| 25–50 | Team build | **Sprint plan** for January in the GitHub Project board (or paper Kanban): Sprint 1 hardware, Sprint 2 cloud + app, Sprint 3 website + integration, Sprint 4 user test + polish. Each Must feature → an Issue with an owner. |
| 50–65 | Assessment | Facilitator signs off `DESIGN.md` v1 with each team (5-min "walk me through the design" per team, while others finish the board); Showcase Star and Blueprint & Solder badges awarded. |
| 65–70 | Close | Winter holiday challenge (optional): order or find any extra part on the BOM with an adult; photograph the problem location (no people). |

**Differentiation:** *Support:* pre-made Issue templates. *Stretch:* add story points and a burndown sketch.

**Common misconceptions:** Planning every sprint full; leave 20% slack for bugs.

**Exit ticket:** Your team's first Issue for Sprint 1 and its owner.

**Facilitator notes:** Teams with missing BOM parts: confirm by S7 what Revonix will supply (the extra-sensor budget is ~₹150–300 per team: HC-SR04, PIR, float switch, sound sensor, small 5 V pump). Students do not buy online themselves without an adult.

---

### Term 1 Showcase run-sheet (Demo Day, December)

**Format:** 90-minute slot, ideally within the school's Annual Day/Exhibition, or a Saturday morning in the school hall or ATL. Audience: parents, Class 6–7 students, teachers, principal. Booths: one per team (≈10–12 booths for 24 students).

| Time | What | Who | Notes |
|---|---|---|---|
| T–7 days | Invitations via school; consent list checked; venue, tables, power confirmed | Facilitator + school coordinator | Invite says: "photos only of students with a green sticker" |
| T–1 day | Charge power banks; flash known-good firmware on spare boards; print QR codes, labels, feedback cards | Facilitator + student "tech crew" | Test the guest router at the venue |
| T–60 min | Set up router, tables, booth labels, sticker table | Facilitator, second adult, tech crew | Extension boards handled by adults, laptops/chargers only |
| T–30 min | Students arrive; stickers on (green/red); huddle; Remember Ring; fallback check | All | Phones collected except demo phones |
| T–15 min | Booth set-up; peer short-circuit check on every gadget | Teams | Facilitator initials each booth card |
| T 0:00 | Welcome (3 min): "These Class 8 Shippers connected a gadget, an app and a website. Ask them how." | Facilitator / student MCs | Remind audience about the photo stickers |
| 0:03–0:15 | Chief guest/principal walk-through of 3 pre-selected booths | Facilitator escorts | Rotate which teams get selected each term |
| 0:15–1:15 | Open showcase rounds; presenters rotate every 15 min | Teams | Visitors get 3 feedback cards: "I liked…", "I wondered…", "Try…" |
| 0:45 | "Juniors' corner": Class 6–7 visitors try a live modification guided by the team (change the threshold) | Teams | Inspires the younger classes |
| 1:15–1:25 | Showcase Star announcements (all students who met the criteria; no ranking) + parent reminder about January | Facilitator | |
| 1:25–1:30 | Pack-down: unplug, parts back in labelled boxes | Teams | Kit count before leaving |
| T+1 day | Thank-you note to school; photos (green-sticker only) shared with the school, not on public social media without separate consent | Facilitator | |

**Contingencies:** Wi-Fi down → local mode or 30-second recording. Gadget dead → spare ESP32 with known-good firmware. A visitor photographs a red-sticker student → politely ask them to delete it; inform the coordinator. Hot/smelling part → unplug, move away, inform an adult.

**Showcase Star (term badge) criteria:** presented the working prototype at least twice; answered a "how does it work?" question correctly; used a fallback calmly if needed; collected ≥3 feedback cards; followed safety and consent rules.

### Month 7 Project Brief: Capstone Design Doc v1 + Showcase Booth
**Brief:** Plan your capstone so clearly that another team could build it from your `DESIGN.md`, learn to solder safely, and show your integration prototype at the Term 1 Showcase.
**Deliverables:** `DESIGN.md` (problem statement, system diagram, data shape, pin map, BOM with ₹, MoSCoW, screen sketches, test plan with ≥3 cases, risks/safety/privacy, AI plan, sprint plan); soldered practice board (photo); showcase booth + feedback turned into Issues; AI log entries.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Design doc missing major sections; prototype not shown | Most sections present; prototype partly works at showcase | All sections complete; prototype worked at showcase (or fallback used well); practice board passes inspection | Design detailed enough that a peer team successfully explains how to build it; board perfect first time |
| **Concept use** | Diagram does not match the system | Diagram correct but data shape vague | Diagram, data shape and pin map consistent and correct | Includes sequence/timing reasoning (polling delay, failure cases) |
| **Creativity / Design** | Generic problem; no user detail | User named by role; some evidence | Clear user, evidence from interviews, sensible MoSCoW and screen sketches | Thoughtful trade-offs (e.g., why a float switch over ultrasonic) backed by testing or cost |
| **Process** | No Issues or plan | Some Issues; plan unrealistic | Feedback → Issues with owners; 4-sprint plan with slack; soldering rules followed every time | Retro insights clearly change the plan; helps another team's review |
| **Responsible AI use** | AI used, not logged | Logged without verification | AI plan written; log complete with verification method; annotations | Compares two AI answers on a design question and justifies the choice |

### Digital citizenship micro-lesson (S4, 18 min): "Your face, your choice"
1. **(4 min) Why it matters:** a showcase video can be copied, cut and re-posted forever. With today's AI tools, a few seconds of someone's face and voice can be used to make a fake video of them saying things they never said (recap M4 deepfakes).
2. **(6 min) Sort it:** cards: "photo of my booth", "video of me talking", "a friend's face in the background", "my pseudonym on a poster", "my real name + school on Instagram". Sort into *OK to share / Ask first / Don't share*.
3. **(5 min) The rules for our Showcase:** green/red stickers come from consent forms; you may change your mind to "no photo" any time; never post a classmate's face without asking them; our portfolio demo videos show hands, screens and gadgets by default; voice-over is allowed with consent.
4. **(3 min) If it goes wrong:** if you see a fake or unwanted video of you or a friend: don't share it, screenshot the link, tell a trusted adult, report it on the platform; India's cybercrime portal (cybercrime.gov.in, helpline 1930) is for serious cases, used with a parent.

### Skill Badge: **Blueprint & Solder** (badge 7 of 8)
Criteria: (1) `DESIGN.md` v1 signed off with all sections; (2) system diagram + data shape + pin map consistent; (3) soldering roster shows three ticks (joints OK, continuity OK, all 8 rules followed); (4) explains in a 5-minute walk-through how the design meets each success criterion; (5) AI plan + AI log entries complete.

**Term badge: Showcase Star** (criteria in the run-sheet above).

### Parent update (December)
> This month your child learned to solder safely under close supervision (glasses on, iron in its stand, adult at the bench at all times) and wrote a full "blueprint" for their final project, which solves a real problem at school or home. Thank you for coming to the Term 1 Showcase. Ask them: "What feedback did visitors give you, and what will you change in January?" Over the holidays they may ask for help finding a part on their list; please don't buy any mains-powered parts or loose lithium cells.

### Facilitator tips & troubleshooting (Month 7)
| Symptom | Likely cause | Fix |
|---|---|---|
| Solder balls up and won't stick | Pad not heated; dirty/oxidised tip | Clean tip on brass wool, re-tin; heat pad + lead for 2 s first |
| Dull, grainy joint | Moved before it cooled (cold joint) | Reheat with a little fresh solder; count 3 before moving |
| Bridge between pads | Too much solder | Drag the clean tip between pads, or desolder braid |
| Tip turns black, won't tin | Too hot for too long / no solder on tip in the stand | Lower to ~330–350 °C, always leave a little solder on the tip when parked |
| LED not lighting on practice board | Reversed polarity; resistor in wrong holes | Long leg to 3V3 side; check continuity path |
| Design doc stalls | Team can't agree on scope | Facilitator decides the MVP using the success criteria; park the rest as *Could* |
| Showcase Wi-Fi fails | Venue interference | Local mode; recording; move the router to the middle of the hall |

**Electrical and soldering safety this month (non-negotiable):**
- Soldering only with a temperature-controlled station, lead-free solder, glasses, fume extraction, heat mat, helping hands; **1 adult at the bench for at most 4 students**; the adult never leaves while an iron is on.
- No soldering on anything connected to power; no soldering of the ESP32 module itself (headers come pre-soldered); no soldering of batteries.
- Irons off and unplugged at the end; tips cool in the stand for 10 minutes before packing; a "HOT" sign on the bench until then.
- Burns: cool running water 10–20 min, inform the parent the same day, note in the incident log.
- **Alternative when supervision is not possible:** skip live soldering; students do the "solder-free" version (screw-terminal blocks + pre-soldered modules) and a virtual inspection task (spot good/cold/bridged joints from photos). The badge criterion (3) is then met by the inspection task plus a supervised session later in January.

---

# MONTH 8 · JANUARY · "Integrated Capstone Build"

## Month 8 — January: Integrated Capstone, "Solve one problem at my school/home"
**Sessions:** 8 × 70 min · **Artifact:** Working capstone: gadget (ESP32) + app (App Inventor) + site (GitHub Pages), built from the signed-off `DESIGN.md`
**Driving question:** *Can my team turn our design into a working system that real users can try, and can each of us explain and change any part of it?*

- **Outcomes:** (1) Build and test the gadget, app and site in four 2-session sprints using the "one number, three screens" pattern; (2) solder the final connections (supervised) and verify with continuity and a power-on checklist; (3) run a user test with at least 3 real users and change one thing from the evidence.
- **Standards:** CBSE CT&AI (Class 8: project design, testing, responsible AI); CSTA 2-CS-03 (system problems), 2-AP-11 (data), 2-AP-17 (testing), 2-AP-18 (security), 2-IC-20 (impact).
- **Materials (INR, per team):** ESP32 + sensors from the BOM (cap ~₹1,200 per team, school-funded); perfboard ~₹40, screw terminals/headers ~₹60, jumper wire ~₹50, project box or cardboard enclosure ~₹100, lead-free solder (shared). Revonix Firebase path per team; Wokwi, GitHub, App Inventor.
- **Vocabulary:** sprint, MVP, integration, regression, continuity, enclosure, user story, bug triage, demo script.
- **Safety note (soldering and hardware):** Months 7-8 soldering only: temperature-controlled station, glasses, fume extraction, 1 adult per 4 students, adult present while iron is on; no soldering on powered circuits; USB/power bank only; relay switches only 5 V loads; peer short-circuit check before every power-on. Non-solder fallback: screw-terminal version.
- **Digital-citizenship micro-lesson (S5, 15 min), "Test with people, protect people":** User testing consent (verbal + guardian-aware for under-18s), no names or faces recorded, store only anonymous notes ("User A"), and the right to stop at any time. Students rewrite their test script to include a consent line.
- **Skill Badge: Ship It** (badge 8 of 8): gadget + app + site all working together; live modification done on request; 3-user test and one change; README with run instructions; AI log complete.
- **Parent update (January):** *In January your child's team is building the final project of the year: a gadget, a phone app and a website that work together to solve a real problem at school or home. Some sessions include supervised soldering. If your child asks to test the project with you, please be a friendly first user and give honest feedback. We will invite you to Demo Day in February.*
- **Troubleshooting:** (1) Cloud reading stops after hours -> reconnect Wi-Fi in `loop()`; check the 10 s rate limit and path name. (2) App and site disagree -> one team member owns the JSON shape (`DESIGN.md`); print the raw JSON before blaming the display. (3) Team behind schedule -> cut a "Could" item, protect the MVP (reading on all three screens); never skip testing.

| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C8-M8-S1 | Sprint 1 planning and gadget skeleton | 0-5 Remember Ring (relay safety; JSON shape; `fetch`). 5-15 Stand-up: re-read `DESIGN.md`, set sprint goal "sensor value reaches cloud". 15-55 Build: sensor + ESP32 + `HTTPS PATCH` to team path; Serial prints status code 200. 55-65 Commit, open Issues for risks. 65-70 Exit. | *Support:* working M6 starter. *Stretch:* add retry with back-off. | Sprint goal met? Blocker? |
| LB-C8-M8-S2 | Sprint 1 review: one number on the screen | 0-5 Remember Ring. 5-45 Build app or site screen that shows the live number (`Web.Get` or `fetch`). 45-58 Pair check; each student explains one line of the data path. 58-65 Retro. 65-70 Exit. | *Support:* M6 app and site templates. *Stretch:* handle an offline gadget ("last seen 30 s ago"). | What happens if the gadget goes silent? |
| LB-C8-M8-S3 | Sprint 2: control path and second screen | 0-5 Remember Ring. 5-15 Stand-up. 15-55 Add a command (`/cmd`: on/off/mode) from the app; gadget polls every 3 s and acts; the site shows state read-only. 55-65 Test, log bugs as Issues. 65-70 Exit. | *Support:* command word table. *Stretch:* confirm back from the gadget ("ack"). | One security rule for commands. |
| LB-C8-M8-S4 | Soldering bench: final connections | 0-5 Remember Ring (8 soldering rules). 5-15 Safety briefing + bench roster (4 students per adult). 15-60 Rotating bench slots: solder headers/terminals on perfboard for sensor and relay; continuity test before power; students not at bench continue app/site work. 60-70 Photo of joints, exit. | *Support:* solder-free terminal version. *Stretch:* heat-shrink and strain relief. | Three checks before powering a soldered board. |
| LB-C8-M8-S5 | Integration day and user-test script | 0-5 Remember Ring. 5-20 Micro-lesson "Test with people, protect people". 20-50 End-to-end test: gadget -> cloud -> app -> site; fix mismatches; write a 3-task user-test script with consent line. 50-65 Mid-point peer check against rubric. 65-70 Exit. | *Support:* script template. *Stretch:* automate a data-range check in the site. | Which task will you ask a user to try first? |
| LB-C8-M8-S6 | User testing with 3 real users | 0-5 Remember Ring. 5-15 Setup: roles (host, note-taker, builder). 15-50 Run tests with invited students/staff; capture time, stuck points, quotes ("User A"). 50-62 Find the top issue; plan one change. 62-70 Exit. | *Support:* findings sheet. *Stretch:* rank issues by severity x frequency. | Our top finding and one change. |
| LB-C8-M8-S7 | Sprint 4: fix, enclose, document | 0-5 Remember Ring. 5-15 Stand-up. 15-50 Implement the change from testing and retest; mount in enclosure; write README (what, parts, wiring, run steps, limits, AI use, credits). 50-65 Rehearse the live modification drill. 65-70 Exit. | *Support:* README template. *Stretch:* add an About page with safe privacy statement. | What is the first line of your README? |
| LB-C8-M8-S8 | Ship It review and badge | 0-5 Remember Ring. 5-45 Team walk-throughs (6 min each) to facilitator: demo, data path, one AI-assisted line, live modification (e.g., change a threshold, colour or command word). 45-62 Rubric conversations and next-step plan for February. 62-70 **Ship It** badge for teams that meet criteria; exit. | *Support:* walk-through script. *Stretch:* swap teams and explain each other's data path. | Biggest risk for Demo Day. |

### Month 8 Project Brief: Integrated Capstone Build
Deliver a working gadget, app and site that solve the team's stated problem, with a 3-user test, one evidence-based change, README, soldered or terminal-block build, and AI log. Every student owns a named part and must explain any part.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Only one component runs | Two of three work; data path unreliable | Gadget, app and site work together on the cloud path; control works | Plus offline handling, alerts or history; stable for 30 min |
| **Concept use** | Cannot trace the data | Traces part of the path | Explains sensor -> ESP32 -> cloud -> app/site and JSON shape | Explains failure modes and trade-offs (polling rate, security) |
| **Design** | Confusing for users | Usable with help | Clear for first-time user; accessible; sensible enclosure | Testing-driven refinements; excellent clarity |
| **Process** | No plan or tests | Some testing; sprint notes thin | Sprint log, Issues, 3-user test, change and retest | Metrics before/after; helps another team |
| **Responsible AI use** | No log | Log without verification | Log complete; annotated; verified; no secrets/PII in prompts | Rejects or corrects AI advice with evidence |

---

# MONTH 9 · FEBRUARY · "Final Demo Day + Certificate"

## Month 9 — February: Final Demo Day and Builder Level Certificate
**Sessions:** 7 × 70 min · **Artifact:** Recorded 2-minute demo + live Demo Day + capstone folder
**Driving question:** *How do I show my work so anyone can understand it in two minutes, and prove I really understand it when someone asks me to change it?*

- **Outcomes:** (1) Plan, script and record a clear 2-minute demo that shows problem, solution and proof; (2) defend the build in a 5-minute oral and a live modification; (3) reflect on teamwork, mistakes and next steps in a personal retrospective.
- **Standards:** CBSE CT&AI (communication, reflection, responsible AI); CSTA 2-IC-21 (perspectives), 2-AP-19 (document), 2-NI-06 (secure design); communication-skills strand.
- **Materials (INR):** phone/tripod (~₹200 if needed), printed booth cards and certificates (~₹30 per student), power strips and spare USB cables (~₹300). Free editors (e.g., CapCut/Clipchamp/Shotcut); no face on video unless opted in.
- **Vocabulary:** storyboard, voice-over, oral defence, live modification, retrospective, accessibility caption, demo risk.
- **Digital-citizenship micro-lesson (S3, 15 min), "Credit, consent, caption":** Credit music/images (CC BY or royalty-free), caption videos for accessibility, ask consent before showing anyone's face or voice, and post only with a guardian-approved pseudonym.
- **Skill Badge:** reuse **Ship It** (if still pending); term badge **Capstone Complete** (capstone, 2-minute demo, oral and live modification passed).
- **Parent update (February):** *This month is Demo Day. Your child will present their gadget-app-website project, answer questions and make a small live change to show they understand their own work. Please join us if you can (details to follow). Recordings show hands, screens and gadgets by default; please sign the consent slip if you are happy for your child's voice to be used.*
- **Troubleshooting:** (1) Venue Wi-Fi fails -> use local mode and a pre-recorded backup. (2) Video too long -> cut to problem (15 s), demo (75 s), proof (20 s), next steps (10 s). (3) Student cannot explain team's part -> pair walk-through rehearsals; oral is individual.

| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C8-M9-S1 | Story and storyboard for a 2-minute demo | 0-5 Remember Ring. 5-15 Hook: two demos (rambling vs focused). 15-25 Teach: problem-demo-proof-next structure; shot list. 25-60 Write script and storyboard; list screens to capture. 60-70 Peer script check. | *Support:* script template. *Stretch:* add a one-line "who is this for?" captioned opener. | Your opening line. |
| LB-C8-M9-S2 | Record and edit | 0-5 Remember Ring. 5-50 Record screen + gadget close-ups (hands only), voice-over; trim to 2:00. 50-65 Add captions and credits. 65-70 Exit. | *Support:* recording checklist. *Stretch:* annotate data path in-video. | Length of your cut; what did you trim? |
| LB-C8-M9-S3 | Citizenship + portfolio case study | 0-5 Remember Ring. 5-20 Micro-lesson "Credit, consent, caption". 20-60 Write a capstone case study page for the portfolio (problem, process, evidence, what I'd do next, AI use). 60-70 Exit. | *Support:* case-study outline. *Stretch:* add diagram or test chart. | One credit/consent fix. |
| LB-C8-M9-S4 | Oral defence practice and live-modification drills | 0-5 Remember Ring. 5-15 Rubric walk-through. 15-55 Rotations: 5-minute oral with a partner as examiner (explain data path, one AI-assisted line, a failure); 3 live modification cards drawn at random. 55-65 Feedback. 65-70 Exit. | *Support:* question bank. *Stretch:* examiner writes a harder variant. | Your weakest answer and plan. |
| LB-C8-M9-S5 | Dress rehearsal | 0-5 Remember Ring. 5-50 Full run-through at booths with timing, backups, and spare parts kit. 50-65 Fix list. 65-70 Exit. | *Support:* setup checklist. *Stretch:* host a booth for a guest. | Top risk and fallback. |
| LB-C8-M9-S6 | **Final Demo Day** | See run-sheet below. | *Support:* demo cue card. *Stretch:* visitor guide at booth. | Glow/Grow cards. |
| LB-C8-M9-S7 | Retrospective, certificate and badges | 0-5 Remember Ring. 5-25 Personal retrospective (what I built, what I learned, what I got wrong, what next). 25-50 Peer Glow/Grow letters; review feedback from visitors. 50-65 Certificate ceremony (Bronze/Silver/Gold). 65-70 Exit. | *Support:* reflection prompts. *Stretch:* write advice to next year's Class 8. | One sentence for next year's Class 8. |

### Final Demo Day run-sheet (S6, 70 min)
| Time | Activity | Owner |
|---|---|---|
| T-15 | Booth setup, power, router check, spare cables, recorded backup on laptop | Teams, facilitator |
| 0-5 | Welcome, consent reminder (no photos without a green sticker), how to give Glow/Grow | Facilitator |
| 5-25 | Round 1: half the teams run booths (2-min live demo loop); visitors try the project and leave cards | Teams A |
| 25-45 | Round 2: swap | Teams B |
| 45-60 | Orals + live modification in a quiet corner with facilitator/guest assessor (rotating, 5 min per student, 3 at a time) | Assessors |
| 60-66 | Short feedback and thanks; awards (Best Explainer, Most Useful, Most Improved) | Facilitator |
| 66-70 | Clean-up, parts returned, irons not used | All |

**Run-sheet notes:** Backup plan for each team (local mode or video). Visitors sign in with first names only. Recordings only per consent list. Orals assessed individually even in team booths.

### Month 9 Project Brief: Final Demo Day Package
Each student submits a 2-minute demo video (captioned, credited), a case-study page, an oral/live-modification pass, and a retrospective. Teams run the live booth.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Demo fails and no backup | Demo partly works; backup used | Demo works live or with clean backup; within time | Handles unexpected questions/inputs smoothly |
| **Concept use** | Cannot explain how it works | Explains parts, not links | Explains full data path; passes live modification | Explains improvements, limits and security |
| **Design** | Unclear story | Story mostly clear | Problem-demo-proof-next clear; readable captions | Memorable, accessible, concise |
| **Process** | No reflection | Brief reflection | Specific retrospective with evidence | Retro leads to concrete next plan and mentoring |
| **Responsible AI use** | No disclosure | Mentions AI only | AI use disclosed on case study; log complete | Reflects on AI limits and what only the student could do |

---

# MONTH 10 · MARCH · "Reflect & Level Up"

## Month 10 — March: Portfolio Polish and Creator Preview (light month)
**Sessions:** 4 × 70 min · **Artifact:** Public portfolio with 3 artifacts (Portfolio v1 page, Community App card, Capstone case study)
**Driving question:** *What would a stranger understand about me as a builder in three minutes, and what do I want to learn next?*

- **Outcomes:** (1) Polish the portfolio so it meets the public checklist (accessibility, links, credits, privacy); (2) write an honest "About me" and project summaries with evidence; (3) try a Creator-level taste (APIs and databases preview) and set learning goals.
- **Standards:** CBSE CT&AI (portfolio, reflection); CSTA 2-AP-19, 2-IC-22 (collaboration), 2-IC-23; communication-skills strand.
- **Materials (INR):** laptops, GitHub (free), Lighthouse; printed checklists (~₹50 per batch). Optional free API (weather/quotes) for the preview.
- **Vocabulary:** case study, alt text, Lighthouse score, API, endpoint, request/response, goal setting.
- **Digital-citizenship micro-lesson (S1, 15 min), "Your public footprint":** Pseudonym vs real name, no school/address/phone/photos of face on the public page, search yourself, ask for removal rights; parent sign-off before going fully public.
- **Skill Badge:** none new; **Portfolio Publisher** recognition (pass the public checklist).
- **Parent update (March):** *This final month is a light, reflective one. Your child is polishing their public portfolio with three projects and a short story about what they learned. Please review it with them before it is shared publicly and confirm the consent form. We will also send a short note about the Creator course in the next class.*
- **Troubleshooting:** (1) Broken links after rename -> use relative paths and recheck with a link checker. (2) Lighthouse score drops -> compress images, add alt text, check contrast. (3) Student unsure what to show -> choose the three that best show different skills (web, cloud app, integrated build).

| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C8-M10-S1 | Public-ready audit | 0-5 Remember Ring. 5-20 Micro-lesson "Your public footprint". 20-60 Audit own portfolio against the checklist (links, alt text, credits, no PII, Lighthouse >= 90 accessibility); open Issues for fixes. 60-70 Exit. | *Support:* checklist card. *Stretch:* add a privacy statement page. | One item you fixed. |
| LB-C8-M10-S2 | Case studies that show thinking | 0-5 Remember Ring. 5-15 Teach: problem, role, process, evidence, result, next step. 15-60 Write/improve 3 case studies with screenshots and test results; credit teammates. 60-70 Peer read. | *Support:* outline. *Stretch:* add a short video embed. | Evidence you added. |
| LB-C8-M10-S3 | Creator preview: first API call | 0-5 Remember Ring. 5-15 Hook: weather widget from a public API. 15-60 `fetch()` JSON from a keyless API, show on a page, handle errors; compare with ESP32 JSON from M6. 60-70 Reflect: what changes with a real server and database? | *Support:* starter. *Stretch:* parse and display 3 fields with a loading state. | What does an API return? |
| LB-C8-M10-S4 | Launch, goals and handover | 0-5 Remember Ring. 5-25 Final publish with parent consent check; share link with family (not publicly searched). 25-50 Goal setting (3 skills, 1 project, 1 habit); AI-use reflection. 50-65 Celebration, farewell to Class 8, bridge to Creator. 65-70 Exit. | *Support:* goal template. *Stretch:* mentor a Class 7 student for 10 min. | My first goal for next year. |

### Month 10 Project Brief: Public Portfolio with 3 Artifacts
Publish a portfolio with Portfolio v1, the Community App case card and the Capstone case study, each with evidence and credits.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Broken links/pages | Most pages work | All links and pages work; responsive | Fast, polished, no console errors |
| **Concept use** | Cannot explain choices | Explains some | Explains structure and semantic/accessibility choices | Explains performance and maintenance plan |
| **Design** | Cluttered | Consistent in places | Clear hierarchy, readable, consistent | Distinct identity while accessible |
| **Process** | No audit | Audit partial | Audit with Issues closed and Lighthouse proof | Teaches or reviews another portfolio |
| **Responsible AI use** | No disclosure | Mentions AI | AI-use page; log summary; no PII | Reflection on how AI helped and where it misled |

---

# YEAR-END · Builder Level Certificate, Capstone Rubric, Portfolio Checklist and Bridge to Class 9

## 1. Builder Level Certificate (awarded February; confirmed in March)
**Core conditions for any level:** >= 75% attendance; >= 6 of 8 skill badges; completed capstone; public portfolio (parent-consented); AI log complete; responsible conduct (online and hardware safety).

| Level | Criteria |
|---|---|
| **Bronze** | Meets core conditions; capstone Proficient in at least 3 of 5 rubric criteria; oral passed with prompting; portfolio has Portfolio v1 plus 1 other artifact |
| **Silver** | Meets core conditions; 7+ of 8 badges; capstone Proficient in all criteria, Advanced in at least 1; oral passed independently and live modification done within 10 min; portfolio with 3 artifacts and case studies; reviewed another student's code (Code Critic) |
| **Gold** | Meets core conditions; all 8 badges; Advanced in at least 3 criteria; oral + live modification fluent including an unseen variant; portfolio exemplary (Lighthouse >= 90 on all 4 categories, evidence-rich); mentors or peer-reviews beyond requirements; documented AI hallucination caught and corrected |

## 2. Capstone rubric (weight: Function 25, Concept 20, Design 15, Process 20, Responsible AI 20)
Use the criteria table in Month 8 plus these assessment components:
- **5-minute oral (individual):** (a) explain the problem and users (1 min); (b) trace the data path with a diagram (2 min); (c) explain one AI-assisted line, how it was verified and one thing AI got wrong (1 min); (d) answer one "why not...?" question (1 min). Scored 1-4 against Concept use and Responsible AI use.
- **Live modification (individual, 10 min max):** facilitator draws a card, for example change a threshold and the dashboard colour, add a command word, rename a Firebase path in all three places, or add a new field to the JSON. Student predicts, edits, tests and commits. Scored on Function and Process; unaided success = Proficient, plus explanation of side effects = Advanced.
- **Evidence pack:** `DESIGN.md`, README, sprint log, 3-user test, AI log, soldering roster, 2-minute demo.

## 3. Public portfolio checklist (all must be ticked before sharing)
- [ ] Pseudonym or first name only; no school name, address, phone, class roll number or face photo unless guardian-consented
- [ ] 3 artifacts with problem, process, evidence, result, credits
- [ ] Mobile (360 px) and desktop (1280 px) layouts work; keyboard navigation; Lighthouse Accessibility >= 90
- [ ] Alt text on all images; contrast passes; headings in order
- [ ] No secrets or Wi-Fi passwords in the repo (history checked); `secrets.h` ignored
- [ ] AI-use page linking summarised AI log; all code annotations present
- [ ] Licence/credit for third-party images, fonts, music
- [ ] Working links; README with how to run the capstone; contact via a safe route (guardian email or none)
- [ ] Parent/guardian consent form signed; facilitator final review

## 4. Bridge to Class 9 (Creator)
- **What carries over:** Git/GitHub habits, responsive HTML/CSS/JS, cloud data thinking, IoT pattern, user testing, AI log.
- **What changes:** Class 9 default is *Gear 2* (AI explains and hints but does not write code); you move from App Inventor to coding-first web apps (framework, Supabase database/auth), APIs, deployment (Netlify/Vercel) and product design with Figma.
- **Preview taste:** M10 API call; read about the Revonix AI Gateway and the Three Gears policy.
- **Summer-style tasks (optional):** refresh your portfolio, read one open-source README, rebuild one app screen in plain JS.
- **Handover pack:** portfolio link, badge list, AI log summary, teacher comment, interest survey for Creator project themes.

---
