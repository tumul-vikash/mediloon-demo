# Mediloon - Developer Screening Task (Mobile POC)

This is a high-fidelity Proof of Concept (POC) mobile application built for **Mediloon** using React Native. The application simulates secure, HIPAA-compliant prescription retrieval, verification status tracking, interactive pharmacy routing, and order history tracking.

---

## 🛠️ Technology Stack

*   **Core**: React Native CLI, TypeScript
*   **Navigation**: React Navigation (Stack)
*   **State Management**: Redux, Redux Thunk (Async actions), Redux Logger (Development debugging), Redux Persist (On-device persistence)
*   **Storage**: `@react-native-async-storage/async-storage`
*   **Styling**: Vanilla StyleSheet (Harmonious Teal/Navy medical color palette, Outfit-inspired custom typography)
*   **Icons**: `lucide-react-native`

---

## 📂 Directory Structure

The codebase replicates the exact structure of the reference project, keeping code modular and maintainable:

```text
mobile/
├── src/
│   ├── components/       # Reusable components (Button, StatusTracker, HelpModal)
│   ├── data/             # JSON files representing mock backend records (success & failure payloads)
│   ├── navigation/       # Navigation routes and stack setup
│   ├── screens/          # App views (Splash, Start, SessionStatus, PrescriptionReview, PharmacySelection, OrderConfirmation)
│   ├── services/         # Async Mock SDK/API layer simulating backend operations and failure injections
│   ├── store/            # Redux store, actions, actionTypes, and reducers
│   ├── theme/            # Global theme styling tokens (COLORS, TYPOGRAPHY, SPACING, SIZES)
│   ├── types/            # TypeScript interface definitions
│   └── utils/            # Data masking utility helpers
├── App.tsx               # Root App wrapper initializing Redux, PersistGate, and Navigation
└── package.json          # Package manifest and script definitions
```

---

## ⚡ Setup & Installation

### Prerequisites

Ensure you have completed the [React Native Environment Setup Guide](https://reactnative.dev/docs/set-up-your-environment) for React Native CLI.

### Step 1: Install Dependencies

Run the following command from the `mobile` directory:

```bash
npm install
```

### Step 2: Start the Metro Server

Start the JavaScript builder in its own terminal window:

```bash
npm start
```

### Step 3: Run the Application

In a new terminal window, execute the run script depending on your target platform:

#### Android Emulator
```bash
npm run android
```

#### iOS Simulator (macOS Only)
Before running on iOS, configure the native pods:
```bash
cd ios
bundle install
bundle exec pod install
cd ..
npm run ios
```

---

## 🧠 Key Design Decisions & Implementation Highlights

### 1. Dashboard-Centric Flow
Instead of a simple one-way linear flow that leaves the user stranded after completion, we implemented a stateful **Start Screen Dashboard**. The dashboard transitions through states conditionally based on Redux state:
*   **Default State**: Displays an *"Action Required"* card to retrieve a new prescription from the doctor.
*   **Retrieved State**: Once verification completes, the card switches to *"Ready to Order"*, directing the user to select their pharmacy.
*   **Completed State**: Once the order is placed and the user taps "Done" on the confirmation screen, the active session is cleared, and the dashboard updates to **"All Set / No Action Required"**.
*   **Simulation Link**: A button is provided to easily trigger/retrieve a new prescription simulation for continuous testing.

### 2. HIPAA Compliance & Data Masking
To replicate production requirements for protected health information (PHI):
*   Sensitive identifiers (prescription token IDs) are securely masked at the presentation layer using a utility helper ([utils/mask.ts](file:///d:/development/react-native/mediloon/mobile/src/utils/mask.ts)).
*   For example, token ID `RX-8841-9205` is displayed to the user as `RX-****-9205` across all screens to ensure compliance.

### 3. Contextual Help modal Tooltips
A question mark `?` icon is present in the top-right header of every screen. Tapping this launches an instruction modal ([HelpModal.tsx](file:///d:/development/react-native/mediloon/mobile/src/components/HelpModal.tsx)) with screen-specific educational information explaining:
*   HIPAA privacy guidelines.
*   Security check timeline details.
*   Pharmacy routing procedures.
*   Next steps for pickup.

### 4. Dynamic Order History Tracker
We introduced a persistent order history tracker. When an order is placed:
*   The newly created order (with random `ORD-XXXXXX` references and live timestamps) is appended to `ordersList` in the Redux store.
*   The history list is persisted in device memory via `redux-persist` + `AsyncStorage`.
*   An **Order History** section dynamically renders on the dashboard, displaying all past orders with status tags (e.g. *Reviewing*).

### 5. Highlighting Medication Details
In the **Review Details** and **Order Status** screens, the medication details section is styled as a premium card using a soft medical teal/emerald container and a `Pill` icon. It highlights the dosage instructions, quantity, refills remaining, and prescribing doctor.

---

## 🔍 How to Test the Application

### 1. The Happy Path (Success Flow)
1.  On the **Dashboard**, notice the *Action Required* card for a new prescription (Amoxicillin 500mg). Tap **"Retrieve Prescription"**.
2.  On the **Session Status Screen**, watch the timeline indicator step through the verification phases. Once completed, tap **"Return to Dashboard"**.
3.  On the **Dashboard**, notice the card has updated to *"Ready to Order"*. Tap **"Review & Select Pharmacy"**.
4.  On the **Review Screen**, examine the highlighted *Medication Details* card.
5.  Look at the *Dispensing Pharmacy* block. It displays the doctor's default pre-selected pharmacy (*Mediloon Central Pharmacy*). Tap **"Change"**.
6.  On the **Pharmacy Selection Screen**, verify that the pre-selected pharmacy is checked by default and has a teal **"Preferred"** tag.
7.  Select a different pharmacy (e.g., *Heights Pharmacy*) and tap **"Confirm"**.
8.  Verify that you are returned to the **Review Screen** and the chosen pharmacy name and address have updated.
9.  Tap **"Submit Order Request"**. Watch the loading indicator, and verify you land on the **Order Status (Confirmation) Screen** showing your random Order ID and next-step pickup instructions.
10. Tap **"Done"**.
11. On returning to the **Dashboard**, verify the card now displays **"No Action Required - All Set"**.
12. Look below the card and verify your newly placed order is dynamically listed under **"Order History"** with the status *Reviewing*.

### 2. Testing Failure / Recovery Modes
The SDK includes a simple interceptor for testing network errors and session timeout flows. 
To test, open [prescriptionSDK.ts](file:///d:/development/react-native/mediloon/mobile/src/services/prescriptionSDK.ts) and modify the `SIMULATE_ERROR_MODE` constant at the top of the file (line 16):

```typescript
// Set to one of the following strings:
const SIMULATE_ERROR_MODE: string | null = 'service_unavailable'; // Or 'session_expired' or 'network_failed'
```

#### A. Service Unavailable (Outage on Start)
1.  Set `SIMULATE_ERROR_MODE = 'service_unavailable'`.
2.  On the Dashboard, tap **"Retrieve Prescription"**.
3.  Verify that the app fails immediately and presents an error status screen explaining that registry services are currently offline with a retry option.

#### B. Session Expired (Timeout during verification)
1.  Set `SIMULATE_ERROR_MODE = 'session_expired'`.
2.  Tap **"Retrieve Prescription"**.
3.  The timeline will advance to phase 2 (*Waiting for Authorization*) and then halt. It will display a session timeout message instructing the user to restart the retrieval process.

#### C. Network Failure (Loss of Connection during decryption)
1.  Set `SIMULATE_ERROR_MODE = 'network_failed'`.
2.  Tap **"Retrieve Prescription"**.
3.  The timeline will advance to phase 3 (*Prescription Received*) and then fail. The screen will explain that connection to the authorization server was lost, prompting the user to check their internet connection and retry.

### 3. Verification of Persistence
1.  Complete a Happy Path order flow.
2.  Return to the dashboard and confirm that the order is listed under *Order History*.
3.  Force-quit the application or reload Metro by pressing `R` twice in your terminal.
4.  Relaunch the app. Confirm that your order history remains saved and rendered on the home dashboard.
