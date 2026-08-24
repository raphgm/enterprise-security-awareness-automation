# Enterprise Security Awareness Campaign & Phishing Simulation Program

Automated phishing simulation engine, employee risk scoring, and ISO 27001 compliance reporting integrated with Microsoft Defender 365 and Entra ID.

---

## 🎯 Architecture Diagram

```mermaid
flowchart TD
    Trigger["Automated Campaign Trigger"] --> GenPhish["1. Generate Phishing Simulation Template"]
    GenPhish --> Dispatch["2. Dispatch to Employee Cohorts"]
    Dispatch --> Track["3. Track Clicks / Submissions"]
    Track --> Score["4. Calculate Entra ID Risk Score"]
```

---

## 📚 Repository Structure

```text
.
├── README.md                          # Main repository documentation & guide
└── src/
    ├── bicep/
    │   └── main.bicep                 # Infrastructure as Code template
    ├── python/
    │   ├── main.py                    # Python logic / automation script
    │   └── requirements.txt           # Python dependencies
    └── app/                           # Interactive React SPA Cloud Lab (No icons)
        ├── package.json
        ├── vite.config.ts
        └── src/
            ├── App.tsx                # 3-panel interactive lab interface
            └── index.css
```

---

## 🛠️ Quick Start & Execution

### Deploy Infrastructure (Bicep IaC):
```bash
az deployment group create \
  --resource-group rg-enterprise-security-awareness-automation \
  --template-file src/bicep/main.bicep
```

### Run Python Verification Script:
```bash
cd src/python
pip install -r requirements.txt
python main.py
```

### Run Interactive Web Lab:
```bash
cd src/app
npm install
npm run dev
```
