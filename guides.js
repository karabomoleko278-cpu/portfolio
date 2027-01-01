// Public case studies. Keep source repositories and deployment configuration private.
const guides = {
 nexis: {
  title:'Nexis Capital Core',
  question:'What happens after a borrower gets a quote?',
  intro:'A monthly estimate is only the first step in a loan application. Nexis gives borrowers, underwriters and collections staff separate workspaces so each can act on the same application without sharing the same permissions.',
  role:'I led the team and worked on system architecture, backend development and security.',
  steps:[
   ['Estimate','A borrower changes the loan amount or term to compare monthly instalments before submitting an application.'],
   ['Review','The affordability check routes exceptions to an underwriter. The reviewer compares declared expenses with benchmarks and records a reason for an override.'],
   ['Collect','Collections staff choose a processing date, review the instalments due and export a debit order batch.']
  ],
  design:[
   ['Separate lending rules from screens','The Next.js interface passes validated inputs to TypeScript services. Zod checks the shape of requests. The domain model represents money in cents so the calculation does not depend on rounded display values.'],
   ['Preserve the decision history','Firebase Authentication identifies the user. Firestore rules restrict access by role and prevent edits or deletions of existing audit entries. An override leaves a record that a reviewer can revisit.']
  ],
  example:'Compare the estimate with the underwriting queue. The calculator answers what a loan would cost. The queue shows which applications still need a person to make a decision.'
 },
 smartx: {
  title:'Smart-X IoT Mesh',
  question:'How can an operator trace a sensor alert?',
  intro:'A sensor can stop reporting because of a device fault or a lost network link. Smart-X combines readings, device controls and a map of wireless connections so an operator can investigate before issuing a command.',
  role:'I led the system design and engineering work on telemetry, device commands and mesh routing.',
  steps:[
   ['Ingest','The gateway receives sensor readings in batches. A queue preserves arrival order while the system validates and indexes each reading.'],
   ['Inspect','The dashboard groups devices by gateway and plots recent readings. Operators can compare an alert with earlier values from the same device.'],
   ['Respond','An operator can trace an alternative path through the mesh or review the consequences of a hardware override before confirming it.']
  ],
  design:[
   ['Find a time window quickly','A balanced AVL tree indexes telemetry. A time-range query can skip branches outside the requested interval instead of reading the complete history. SignalR sends updates to the Blazor dashboard.'],
   ['Choose the right network calculation','The C# graph represents devices as nodes and wireless links as weighted edges. Dijkstra’s algorithm finds a low-cost path to one device. Prim’s and Kruskal’s algorithms compare ways of connecting the whole mesh at minimum total cost.']
  ],
  example:'If several sensors disappear together, a connectivity scan can reveal an isolated group. The operator can investigate the shared link before treating each sensor as a separate fault.'
 },
 hustlehub: {
  title:'HustleHub',
  question:'What if a client submits a booking twice?',
  intro:'HustleHub connects clients with technical service providers. It keeps the service catalogue, booking history and provider earnings separate while tying each transaction to the people involved.',
  role:'The team project covers service discovery, booking, payment records and administrative oversight.',
  steps:[
   ['Publish','A provider creates a listing. Other providers can browse the offer, but only its owner can edit it.'],
   ['Book','A client selects an offer and submits a booking. The API checks the user’s role and whether it has already processed that request.'],
   ['Reconcile','Clients can inspect order and escrow records. Providers track their earnings, while administrators review the audit trail.']
  ],
  design:[
   ['Protect a booking against retries','The React client sends a request identifier to the Express API. A repeated identifier triggers a conflict response instead of creating a second booking. MongoDB stores the booking record.'],
   ['Test the boundaries between roles','The server checks both the role and the ownership of a listing. The project uses Vitest for interface tests and Newman for API scenarios, with automated checks in GitHub Actions.']
  ],
  example:'Consider a client who loses the connection after clicking Book. A second submission with the same identifier is rejected as a duplicate. The existing order remains available in the client’s history.'
 },
 vaultquest: {
  title:'VaultQuest',
  question:'Where did this month’s budget go?',
  intro:'VaultQuest is an Android budget tracker. A user can record income and expenses, keep a photo of a receipt and compare spending with monthly category limits, even without a connection.',
  role:'As lead developer, I implemented the core features and checked the app against the project requirements.',
  steps:[
   ['Record','Enter income or an expense, select a category and optionally attach a photo of the receipt.'],
   ['Budget','Set a monthly limit for each category. The dashboard shows the current balance and recent transactions.'],
   ['Review','Use the category chart to identify large expenses, then open the transaction history to inspect individual entries.']
  ],
  design:[
   ['Keep records on the device','The Kotlin app stores transactions locally with Room. Recording an expense and reading earlier entries do not depend on a network request. This also means the local records are tied to the device.'],
   ['Connect totals to transactions','Material Design 3 provides the navigation and light and dark themes. MPAndroidChart displays the spending breakdown. The history list supplies the individual amounts behind each slice.']
  ],
  example:'A grocery receipt can be recorded in the shop while offline. At month-end, the user can compare grocery spending with the category limit and check the original receipt if an amount looks unfamiliar.'
 },
 ecoloop: {
  title:'EcoLoop SA',
  question:'How do recycling rewards work offline?',
  intro:'A resident at a recycling depot may have limited mobile data or no signal. EcoLoop SA saves the drop-off on the device first, then sends it to the service once connectivity returns.',
  role:'I led the project and worked on the ASP.NET Core API, authentication, Firebase integration and release preparation.',
  steps:[
   ['Find a depot','Residents filter the map by material and search for a collection point that accepts their recycling.'],
   ['Record a deposit','The resident selects the material and mass and can attach photographic proof. The app estimates points and avoided emissions.'],
   ['Synchronise','The app keeps unsent deposits in a local queue. A background worker submits pending records when connected, and the wallet displays rewards for redemption.']
  ],
  design:[
   ['Distinguish saved from synchronised','Room stores each new deposit with a pending status. WorkManager collects pending entries and sends a batch to the ASP.NET Core API. The sync screen helps users see which entries still need attention.'],
   ['Explain how rewards are calculated','The calculator applies a different points rate to each material. It estimates avoided emissions separately, so residents can compare their environmental impact with their rewards.']
  ],
  example:'In the project’s example rates, 2 kg of paper earns 20 points and 2 kg of glass earns 16. The same weight leads to different rewards because each material has its own rate.'
 }
};
