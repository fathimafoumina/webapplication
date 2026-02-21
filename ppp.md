flowchart LR
    %% Users
    D([Donor]):::users
    R([Receiver]):::users
    V([Volunteer]):::users
    A([Admin]):::users

    %% Frontend
    F(["Flutter App: OTP Auth, Donation Form, Realtime Updates"]):::frontend

    %% Backend
    B(["Spring Boot APIs: Auth & RBAC, Donation Workflow, Notifications"]):::backend

    %% Database
    DB[(Firebase Firestore: Profiles, Donations, Assignments)]:::database

    %% IoT
    IOT(["Raspberry Pi: MQTT/TLS"]):::iot

    %% AI
    AI(["TensorFlow Lite: Food Safety Validation"]):::ai

    %% Blockchain
    BC(["Hyperledger Fabric: Secure Logging, Audit Trail"]):::blockchain

    %% Cloud
    C(["Cloud Hosting: API Gateway, Scaling, Security"]):::cloud

    %% Security
    S(["Security Layer: TLS 1.3, AES-256, JWT, GDPR, DPDP 2023"]):::security

    %% Main Flows
    D --> F
    R --> F
    V --> F
    A --> F
    F --> B
    B --> DB
    B --> IOT
    B --> AI
    B --> BC
    B --> C

    %% Security Layer
    S -.-> F
    S -.-> B
    S -.-> DB
    S -.-> IOT
    S -.-> AI
    S -.-> BC
    S -.-> C

    %% Style Definitions
    classDef users fill=pink,stroke=#333,stroke-width=1px;
    classDef frontend fill=lightblue,stroke=#333,stroke-width=1px;
    classDef backend fill=lightgreen,stroke=#333,stroke-width=1px;
    classDef database fill=orange,stroke=#333,stroke-width=1px;
    classDef iot fill=violet,stroke=#333,stroke-width=1px;
    classDef ai fill=purple,stroke=#fff,stroke-width=1px;
    classDef blockchain fill=gray,stroke=#333,stroke-width=1px;
    classDef cloud fill=lightblue,stroke-dasharray: 5 5,stroke=#333,stroke-width=1px;
    classDef security fill=red,color=white,stroke=#333,stroke-width=1px;
