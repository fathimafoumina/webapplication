<!DOCTYPE html>
<html lang=<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>FULLFILL System Architecture Flowchart</title>
  <!-- Load Mermaid.js -->
  <script type="module">
    import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs";
    mermaid.initialize({ startOnLoad: true, theme: "default" });
  </script>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }
    h2 {
      text-align: center;
      color: #222;
    }
    .mermaid {
      margin: 20px auto;
      max-width: 1200px;
      background: #fff;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>
  <h2>FULLFILL Donation Platform - System Architecture</h2>

  <div class="mermaid">
    flowchart LR
      %% Users
      Donor([Donor]):::user
      Receiver([Receiver]):::user
      Volunteer([Volunteer]):::user

      %% Frontend
      FE[[Flutter App<br>(OTP, Donation, Real-time Updates)]]:::frontend

      %% Backend
      BE[[Spring Boot APIs<br>(Auth, RBAC, Workflow, Notifications)]]:::backend

      %% Database
      DB[(Firebase Firestore<br>(Profiles, Records, Assignments, Sync))]:::database

      %% AI & IoT
      IoT[[Raspberry Pi IoT<br>(Sensors, MQTT/TLS)]]:::aiiot
      AI[[TensorFlow Lite<br>(Food Safety Validation)]]:::aiiot

      %% Blockchain
      BC[[Hyperledger Fabric<br>(Secure Logging, Audit Trail)]]:::blockchain

      %% Cloud
      Cloud[[Cloud Hosting<br>(API Gateway, Scaling, Security)]]:::cloud

      %% Security
      Sec[/Security & Compliance<br>(TLS 1.3, AES-256, JWT, GDPR, DPDP, HACCP)/]:::security

      %% Main Flows
      Donor --> FE
      Receiver --> FE
      Volunteer --> FE
      FE -->|HTTPS| BE
      BE <--> DB
      BE <--> IoT
      BE <--> AI
      BE <--> BC
      BE --> Cloud

      %% Security (dashed links)
      Sec -.-> FE
      Sec -.-> BE
      Sec -.-> DB
      Sec -.-> IoT
      Sec -.-> AI
      Sec -.-> BC
      Sec -.-> Cloud

      %% Error Handling (dashed arrows)
      IoT -.->|Validation fails → Manual Inspection| FE
      Volunteer -.->|Pickup fails → Reassign/Escalate| FE
      BC -.->|Fail → Temp Log + Retry| DB

      %% Styles
      classDef user fill=#ffc0cb,stroke=#333,stroke-width=1px;
      classDef frontend fill=#add8e6,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef backend fill=#90ee90,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef database fill=#ffa500,stroke=#333,stroke-width=1px;
      classDef aiiot fill=#dda0dd,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef blockchain fill=#d3d3d3,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef cloud fill=#e0ffff,stroke=#333,stroke-dasharray: 5 5,rx=10,ry=10;
      classDef security fill=#ff0000,color=white,stroke=#333,stroke-width=1px;
  </div>
</body>
</html>
"en">
<head>
  <meta charset="UTF-8">
  <title>FULLFILL System Architecture Flowchart</title>
  <!-- Load Mermaid.js -->
  <script type="module">
    import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs";
    mermaid.initialize({ startOnLoad: true, theme: "default" });
  </script>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f9f9f9;
      padding: 20px;
    }
    h2 {
      text-align: center;
      color: #333;
    }
    .mermaid {
      margin: 0 auto;
      max-width: 1200px;
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>
  <h2>FULLFILL Donation Platform - System Architecture</h2>

  <div class="mermaid">
    flowchart LR
      %% Users
      Donor([Donor]):::user
      Receiver([Receiver]):::user
      Volunteer([Volunteer]):::user

      %% Frontend
      FE[[Flutter App<br>(OTP, Donation, Real-time Updates)]]:::frontend

      %% Backend
      BE[[Spring Boot APIs<br>(Auth, RBAC, Workflow, Notifications)]]:::backend

      %% Database
      DB[(Firebase Firestore<br>(Profiles, Records, Assignments, Sync))]:::database

      %% AI & IoT
      IoT[[Raspberry Pi IoT<br>(Sensors, MQTT/TLS)]]:::aiiot
      AI[[TensorFlow Lite<br>(Food Safety Validation)]]:::aiiot

      %% Blockchain
      BC[[Hyperledger Fabric<br>(Secure Logging, Audit Trail)]]:::blockchain

      %% Cloud
      Cloud[[Cloud Hosting<br>(API Gateway, Scaling, Security)]]:::cloud

      %% Security
      Sec[/Security & Compliance<br>(TLS 1.3, AES-256, JWT, GDPR, DPDP, HACCP)/]:::security

      %% Main Flows
      Donor --> FE
      Receiver --> FE
      Volunteer --> FE
      FE -->|HTTPS| BE
      BE <--> DB
      BE <--> IoT
      BE <--> AI
      BE <--> BC
      BE --> Cloud

      %% Security applies everywhere (dashed connections)
      Sec -.-> FE
      Sec -.-> BE
      Sec -.-> DB
      Sec -.-> IoT
      Sec -.-> AI
      Sec -.-> BC
      Sec -.-> Cloud

      %% Error Handling (dashed arrows)
      IoT -.->|Validation fails → Manual Inspection| FE
      Volunteer -.->|Pickup fails → Reassign/Escalate| FE
      BC -.->|Fail → Temp Log + Retry| DB

      %% Styles
      classDef user fill=#ffc0cb,stroke=#333,stroke-width=1px;
      classDef frontend fill=#add8e6,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef backend fill=#90ee90,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef database fill=#ffa500,stroke=#333,stroke-width=1px;
      classDef aiiot fill=#dda0dd,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef blockchain fill=#d3d3d3,stroke=#333,stroke-width=1px,rx=10,ry=10;
      classDef cloud fill=#e0ffff,stroke=#333,stroke-dasharray: 5 5,rx=10,ry=10;
      classDef security fill=#ff0000,color=white,stroke=#333,stroke-width=1px;
  </div>
</body>
</html>
