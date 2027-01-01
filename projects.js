const $ = selector => document.querySelector(selector);
const projects = [
  {
    ...gallery[0], short:'Nexis', title:['Nexis','Capital Core'], field:'Digital lending',
    stack:['TypeScript','Next.js','Firestore','Firebase Auth'],
    summary:'A lending platform where borrowers can estimate monthly payments and lenders can review applications against underwriting rules.',
    detail:'A repayment schedule separates principal and interest for each period. Reviewers can follow an application from the underwriting queue to the loan ledger.'
  },
  {
    id:'tbbfx', name:'TBBFX Intelligence', short:'TBBFX', title:['TBBFX','Intelligence'],
    field:'Quantitative trading', stack:['JavaScript','Python','FastAPI','Lightweight Charts'],
    summary:'A quantitative research terminal for tracking market activity, mapping global events and testing trading strategies against historical data.',
    detail:'The terminal combines MetaTrader 5 data with listed options, reference trades and economic events. Python and FastAPI serve research data to the JavaScript interface. Lightweight Charts renders price history. These are saved research and demo screens.',
    shots: [
      ['stream.png','Realtime Stream','The candlesticks trace EUR/USD at 15-minute intervals. The bars below count broker ticks, while the table shows estimated options exposure at each strike.'],
      ['order-flow.jpg','Order Flow','The Order Flow Audit groups executed trades by price. Compare aggressive buys and sells on the left with individual trades on the right.'],
      ['ssvi-surface.jpg','SSVI Surface Fit','The surface models implied volatility across strikes and expiries. The smile chart compares the fitted curve with observed options quotes, including quotes set aside for testing.'],
      ['macro-map.jpg','Macro Map','The Macro Regime Map connects economic events and news to regions. Select an instrument in the terminal to see which events may affect it.'],
      ['risk-covariance.jpg','Risk & Covariance','The matrix shows which instruments move together. The model uses a Ledoit–Wolf covariance estimate to reduce noise in the 60-session sample.'],
      ['execution-logs.jpg','Execution Logs','The demo trade record puts entry, exit, stop and target on one line. This helps reconcile the recorded fill with the intended trade.'],
      ['backtest-matrix.jpg','Backtest Matrix','Each row tests a strategy variant on historical data. Read trade count and drawdown alongside returns. The status column flags variants that failed validation.'],
      ['limits.jpg','Portfolio Limits','The final check compares account usage with broker rules for margin and pending orders. This demo shows the thresholds and remaining headroom.']
    ].map(([file,...rest])=>['assets/screenshots/tbbfx/'+file,...rest])
  },
  {
    ...gallery[1], short:'Smart-X', title:['Smart-X','IoT Mesh'], field:'Connected devices',
    stack:['C#','.NET 10','Blazor','SignalR'],
    summary:'A monitoring dashboard that helps operators trace device connections, investigate unusual sensor readings and prioritise alerts.',
    detail:'The system checks device relationships for loops before accepting a change. Statistical checks flag unusual readings so operators can investigate the affected device.'
  },
  {
    ...gallery[2], short:'HustleHub', title:['HustleHub','Platform'], field:'Services marketplace',
    stack:['Node.js','Express','MongoDB','React'],
    summary:'A marketplace that connects clients with service providers and tracks bookings from the first request through payment.',
    detail:'The API checks who can act on a booking and which changes are valid at each stage. A transaction history records how funds move through escrow.'
  },
  {
    ...gallery[3], short:'VaultQuest', title:['VaultQuest','Engine'], field:'Personal finance', mobile:true,
    stack:['Kotlin','Room','Material Design 3','MPAndroidChart'],
    summary:'An Android app for tracking income, expenses and monthly budgets, with receipt photos and offline reports.',
    detail:'Room stores transactions locally. Category charts and transaction history show where the monthly budget goes.'
  },
  {
    ...gallery[4], short:'EcoLoop SA', title:['EcoLoop','SA'], field:'Recycling rewards', mobile:true,
    stack:['Kotlin','Jetpack Compose','Room','ASP.NET Core'],
    summary:'An Android app that lets residents record recycling drop-offs and earn vouchers, even when connectivity is unreliable.',
    detail:'Location checks verify that users are near a collection depot. Room queues offline records until they can sync, and signed vouchers let users redeem rewards.'
  }
];

const stories=[
 [['Loan origination portal','Borrowers can start a loan calculation, while underwriters can open their application queue.'],['Loan comparison','The revised estimate shows how changing the principal affects the monthly payment.'],['Underwriting queue','Reviewers can prioritise applications that need an exception or a closer look.'],['Debit order batches','Collections staff select a date, review the instalments in the batch and download the payment file.']],
 [['Hardware override','An operator checks the proposed device change and its risks before confirming an override.'],['Gateway overview','The dashboard groups devices and sensor trends for a single gateway.'],['Command stream','Alerts sit beside device controls so an operator can investigate a reading before responding.'],['Predictive monitoring','Trend charts put recent sensor activity in context for the team investigating an alert.']],
 [['Workspace access','Clients and service providers enter the marketplace through a shared sign-in screen.'],['Service catalogue','Clients filter technical services by category and compare available offers.'],['Order history','The client ledger ties bookings to payment and escrow records.'],['Provider earnings','The provider dashboard separates earnings from work that is still in progress.']],
 [['Account overview','The home screen puts available funds, recent activity and budget progress in one place.'],['Category budgets','Set a monthly limit for each category and see how much is left.'],['Accounts','Separate accounts keep balances organised for everyday spending.'],['Spending report','Compare spending against the monthly budget and identify the largest categories.']],
 [['Recycling dashboard','Residents track progress toward their next reward and check recent deposits.'],['Resident sign-in','The welcome screen offers a choice of sign-in methods and languages.'],['Collection map','Residents can find nearby depots and see which materials each location accepts.'],['Reward wallet','A redeemed reward produces a barcode for the resident to present at checkout.']]
];
projects.forEach(p=>{
 const i=gallery.findIndex(item=>item.id===p.id);
 if(i>=0)p.shots=p.shots.map(([src],j)=>[src,...stories[i][j]]);
});
