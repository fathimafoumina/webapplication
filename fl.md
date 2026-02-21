# FULLFILL Donation Platform - System Architecture

```mermaid
flowchart LR
  Donor([Donor]):::user
  Receiver([Receiver]):::user
  Volunteer([Volunteer]):::user

  FE[[Flutter App<br>(OTP, Donation, Real-time Updates)]]:::frontend
  BE[[Spring Boot APIs<br>(Auth, RBAC, Workflow, Notifications)]]:::backend
  DB[(Firebase Firestore<br>(Profiles, Records, Assignments, Sync))]:::database
  IoT[[Raspberry Pi IoT<br>(Sensors, MQTT/TLS)]]:::aiiot
  AI[[TensorFlow Lite<br>(Food Safety Validation)]]:::aiiot
  BC[[Hyperledger Fabric<br>(Secure Logging, Audit Trail)]]:::blockchain
  Cloud[[Cloud Hosting<br>(API Gateway, Scaling, Security)]]:::cloud
  Sec[/Security & Compliance<br>(TLS 1.3, AES-256, JWT, GDPR, DPDP, HACCP)/]:::security

  Donor --> FE
  Receiver --> FE
  Volunteer --> FE
  FE -->|HTTPS| BE
  BE <--> DB
  BE <--> IoT
  BE <--> AI
  BE <--> BC
  BE --> Cloud

  Sec -.-> FE
  Sec -.-> BE
  Sec -.-> DB
  Sec -.-> IoT
  Sec -.-> AI
  Sec -.-> BC
  Sec -.-> Cloud

  IoT -.->|Validation fails → Manual Inspection| FE
  Volunteer -.->|Pickup fails → Reassign/Escalate| FE
  BC -.->|Fail → Temp Log + Retry| DB

  classDef user fill=#ffc0cb,stroke=#333,stroke-width=1px;
  classDef frontend fill=#add8e6,stroke=#333,stroke-width=1px,rx=10,ry=10;
  classDef backend fill=#90ee90,stroke=#333,stroke-width=1px,rx=10,ry=10;
  classDef database fill=#ffa500,stroke=#333,stroke-width=1px;
  classDef aiiot fill=#dda0dd,stroke=#333,stroke-width=1px,rx=10,ry=10;
  classDef blockchain fill=#d3d3d3,stroke=#333,stroke-width=1px,rx=10,ry=10;
  classDef cloud fill=#e0ffff,stroke=#333,stroke-dasharray: 5 5,rx=10,ry=10;
  classDef security fill=#ff0000,color=white,stroke=#333,stroke-width=1px;
