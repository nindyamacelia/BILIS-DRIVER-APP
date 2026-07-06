# Bilis Tracker — Driver App
## Developer Specification Prompt

---

## Overview

Build the **Bilis Tracker Driver App** — a mobile application (Flutter, iOS & Android) used exclusively by campus shuttle bus drivers at UIN Jakarta. The app has one job: broadcast the driver's GPS location and bus occupancy status to the Bilis Tracker backend in real time, and give the driver a simple, distraction-free interface to manage their shift.

---

## Platform & Stack

| Item | Decision |
|---|---|
| Framework | Flutter (Dart) — single codebase for iOS and Android |
| State Management | Riverpod or BLoC |
| GPS | `geolocator` Flutter package |
| Networking | WebSocket (`web_socket_channel`) for telemetry push; `dio` for REST calls |
| Auth | JWT-based login, stored securely via `flutter_secure_storage` |
| Notifications | Local notification for shift reminders (optional) |
| Background GPS | `flutter_background_service` or `workmanager` for background location when app is minimized |

---

## Authentication

- Driver opens the app and sees a **Login screen**.
- Fields: `Employee ID` + `Password`.
- On success, the backend returns a JWT. Store it securely. All subsequent API calls include `Authorization: Bearer <token>`.
- The token encodes the driver's assigned `bus_id`, `route_id`, and `driver_id`.
- If the token is expired on app open, redirect back to Login.

---

## Core Screens

### 1. Login Screen
- Employee ID + Password fields.
- "Login" button.
- Show error message on failed auth (invalid credentials / network error).
- No registration flow — accounts are created by admin.

---

### 2. Home / Shift Screen *(main screen after login)*

This is the primary screen the driver uses during their entire shift. Keep it simple — drivers are operating a vehicle.

#### 2a. Shift Toggle
- A large, prominent **ON SHIFT / OFF SHIFT** toggle button (full-width, minimum 80px height).
- **OFF SHIFT state (default):**
  - Button is grey/inactive.
  - Label: `START SHIFT`
  - GPS telemetry is NOT transmitting.
  - Bus is NOT visible on the passenger map.
- **ON SHIFT state:**
  - Button turns green/active.
  - Label: `ON SHIFT — TAP TO END`
  - GPS telemetry begins transmitting immediately.
  - A shift timer starts counting up (HH:MM:SS).
  - Bus becomes visible on the passenger map.
- When the driver taps to end the shift, show a **confirmation dialog**: `"End your shift? The bus will be removed from the map."` — Cancel / End Shift.

#### 2b. Seat Occupancy Counter
Displayed directly below the shift toggle. Always visible, but only editable when ON SHIFT.

- Show: **`[taken] / [capacity]`** (e.g., `12 / 20`)
- Two large buttons: **`＋`** (increment) and **`－`** (decrement).
- Counter cannot go below 0 or above the bus's defined capacity.
- Every change immediately pushes the updated occupancy to the backend via WebSocket.
- Display a colored status badge based on occupancy:
  - `AVAILABLE` — green (0–49% full)
  - `FILLING UP` — amber (50–89% full)
  - `FULL` — red (90–100% full)

#### 2c. Live Status Panel
A compact status bar below the occupancy counter:

| Indicator | Details |
|---|---|
| GPS Signal | Icon + "Strong / Weak / No Signal" |
| Transmitting | Pulsing green dot when actively sending, grey when off-shift |
| Current Speed | From GPS data, displayed in km/h |
| Assigned Route | Route name from the JWT payload (e.g., "Route A — Gate 1 → Library") |
| Shift Duration | Counting up from shift start time |

---

### 3. History Screen *(accessible from bottom nav or menu)*

- List of past shifts: date, start time, end time, duration, route.
- Read-only. Pulls from REST API.
- Simple list, no editing required.

---

## GPS Telemetry Behavior

### When ON SHIFT:
- Collect GPS coordinates every **5 seconds**.
- Push the following payload via WebSocket to the backend:

```json
{
  "driver_id": "string",
  "bus_id": "string",
  "route_id": "string",
  "latitude": 0.000000,
  "longitude": 0.000000,
  "speed_kmh": 0.0,
  "accuracy_meters": 0.0,
  "seats_taken": 0,
  "seats_capacity": 0,
  "timestamp": "ISO8601"
}
```

- If the WebSocket connection drops, attempt reconnect every 3 seconds.
- Queue coordinates locally (max 30 seconds / 6 frames) and flush on reconnect.
- If reconnect fails after 30 seconds, show a non-blocking banner: `"Connection lost — retrying…"`

### When OFF SHIFT:
- Stop all GPS polling immediately.
- Close the WebSocket connection gracefully.
- Send a final `OFF_SHIFT` event to the backend:

```json
{
  "driver_id": "string",
  "bus_id": "string",
  "event": "OFF_SHIFT",
  "timestamp": "ISO8601"
}
```

### Background Behavior:
- When the app is backgrounded (driver locks phone), GPS must continue transmitting.
- Use a foreground service (Android) / background location (iOS) with proper permission handling.
- Show a persistent notification on Android: `"Bilis Tracker — Shift Active"`.

---

## Permissions

Request the following at runtime with clear explanations shown to the driver:

| Permission | When | Reason shown to driver |
|---|---|---|
| Location (always/background) | On first shift start | "Required to share your bus location with passengers." |
| Internet | On app open | (silent — required for API) |
| Notifications | On first shift start | "Used to show your active shift in the status bar." |

If location permission is denied, show a blocking error on shift start: `"Location permission is required to start a shift."` with a deep-link to device settings.

---

## Error States

| Scenario | Behavior |
|---|---|
| No internet on login | Show: `"No connection. Check your network and try again."` |
| GPS unavailable | Show banner: `"GPS signal lost. Last location held."` — hold last known position for 15 s, then send a `SIGNAL_LOST` event |
| Session expired mid-shift | End shift gracefully, show: `"Session expired. Please log in again."` Redirect to Login. |
| Backend WebSocket error | Retry silently (see reconnect logic above). Show banner after 30 s. |

---

## UI / UX Requirements

- **Accessibility first:** Large tap targets (minimum 48×48dp). High contrast text. No small icons without labels.
- **Single-hand usable:** The most-used controls (shift toggle, seat counter) must be reachable with one thumb in the bottom half of the screen.
- **No distracting animations:** This is a tool used while driving. Avoid complex transitions. Functional feedback only (button press states, brief success toasts).
- **Dark mode supported:** Follow system theme. Provide both light and dark asset variants.
- **Localization-ready:** All string literals must be externalized to an ARB/l10n file. Initial locale: English (`en`) with a placeholder for Bahasa Indonesia (`id`).

---

## API Contracts (Backend Reference)

### REST Endpoints (consumed by Driver App)

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/auth/login` | Authenticate driver, returns JWT |
| `GET` | `/driver/me` | Get driver profile + assigned bus/route |
| `GET` | `/driver/shifts` | Paginated shift history |

### WebSocket

- **Endpoint:** `wss://<host>/ws/telemetry`
- **Auth:** Send JWT in the connection upgrade header: `Authorization: Bearer <token>`
- **Protocol:** Send JSON frames per the telemetry payload above.
- **Heartbeat:** Send a `PING` frame every 20 seconds; expect `PONG` from server.

---

## Out of Scope (Driver App v1)

- In-app messaging or notifications from dispatch.
- Route navigation / turn-by-turn directions.
- Passenger count via camera or sensor.
- Admin controls or fleet management.
- Multi-bus assignment per driver.

---

## Definition of Done

- [ ] Driver can log in and log out securely.
- [ ] Shift toggle correctly starts and stops GPS telemetry.
- [ ] GPS coordinates transmit every 5 seconds via WebSocket while ON SHIFT.
- [ ] Seat counter updates and pushes occupancy to backend in real time.
- [ ] Seat status badge (Available / Filling Up / Full) updates reactively.
- [ ] App continues transmitting when backgrounded or screen is locked.
- [ ] Offline queue flushes correctly on reconnect.
- [ ] All error states show appropriate non-blocking UI feedback.
- [ ] Permissions are requested with user-facing explanations.
- [ ] Shift history is viewable.
- [ ] App passes basic accessibility checks (contrast ratio ≥ 4.5:1, tap targets ≥ 48dp).
- [ ] Tested on Android 10+ and iOS 15+.

---

*Bilis Tracker · Driver App Spec v1.0 · UIN Jakarta*