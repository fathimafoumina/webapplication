```mermaid
%% FULLFILL Donation Platform Architecture

flowchart TD
%% ======================
%% Users (Pink Ellipses)
%% ======================
style Donor fill:#ffc0cb,stroke:#333,stroke-width:1px
style Receiver fill:#ffc0cb,stroke:#333,stroke-width:1px
style Volunteer fill:#ffc0cb,stroke:#333,stroke-width:1px
Donor((Donor))
Receiver((Receiver))
Volunteer((Volunteer))

%% ======================
%% Frontend (Blue Box)
%% ======================
style Frontend fill:#add8e6,stroke:#333,stroke-width:1px,rx:15,ry:15
Frontend[/"Flutter App\n(OTP Auth, Donation Request,\nReal-time Updates)"/]

%% ======================
%% Backend (Green Box)
%% ======================
style Backend fill:#90ee90,stroke:#333,stroke-width:1px,rx:15,ry:15
Backend[/"Spring Boot APIs\n(Authentication, RBAC, Donation Workflow, Notifications)"/]

%% ======================
%% Database (Orange Cylinder)
%% ======================
style Database fill:#ffa500,stroke:#333,stroke-width:1px
Database[(Firebase Firestore\nProfiles, Donation Records,\nVolunteer Assignments, Real-time Sync)]

%% ======================
%% AI & IoT Layer (Purple Boxes)
%% ======================
style IoT fill:#dda0dd,stroke:#333,stroke-width:1px,rx:15,ry:15
style AI fill:#dda0dd,stroke:#333,stroke-width:1px,rx:15,ry:15
IoT[/"Raspberry Pi IoT\n(Temp & Humidity Sensors via MQTT/TLS)"/]
AI[/"TensorFlow Lite\n(Food Safety Validation)"/]

%% ======================
%% Blockchain (Gray Box)
%% ======================
style Blockchain fill:#d3d3d3,stroke:#333,stroke-width:1px,rx:15,ry:15
Blockchain[/"Hyperledger Fabric\n(Secure Donation Logging, Traceability, Audit Trail)"/]

%% ======================
%% Cloud Hosting (Dashed Light Blue Box)
%% ======================
style Cloud fill:none,stroke:#87cefa,stroke-dasharray: 5 5,rx:15,ry:15
Cloud[/"Cloud Hosting\n(API Gateway, Scaling, Security)"/]

%% ======================
%% Security & Compliance (Red Note Box)
%% ======================
style Security fill:#ff6347,stroke:#333,stroke-width:1px,rx:10,ry:10
Security[/"TLS 1.3, AES-256, JWT tokens,\nGDPR, DPDP 2023, HACCP Food Safety"/]

%% ======================
%% Main Flows (Solid Arrows)
%% ======================
Donor --> Frontend
Receiver --> Frontend
Volunteer --> Frontend

Frontend --> Backend
Backend --> Database
Backend --> IOT
Backend --> AI
Backend --> Blockchain
Backend --> Cloud

%% Security applies to all
Security -.-> Frontend
Security -.-> Backend
Security -.-> Database
Security -.-> IoT
Security -.-> AI
Security -.-> Blockchain
Security -.-> Cloud

%% ======================
%% Error Handling (Dashed Arrows)
%% ======================
IoT -- "Validation Failed" -.-> ManualInspection[/"Manual Inspection"/]
Volunteer -- "Pickup Failed" -.-> AutoReassign[/"Auto Reassign / Escalation / Cancel"/]
Blockchain -- "Logging Failed" -.-> RetryFirebase[/"Retry / Temp Log in Firebase / Alert Admin"/]
```