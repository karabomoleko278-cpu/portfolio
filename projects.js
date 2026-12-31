const $ = selector => document.querySelector(selector);
const projects = [
  {
    name:'TBBFX Intelligence', short:'TBBFX', title:['TBBFX','Intelligence'],
    field:'Quantitative trading', stack:['JavaScript','Python','FastAPI','Lightweight Charts'],
    summary:'A quantitative research terminal for tracking market activity, mapping global events and testing trading strategies against historical data.',
    detail:'The terminal combines MetaTrader 5 data with listed options, reference trades and economic events. Python and FastAPI serve research data to the JavaScript interface. Lightweight Charts renders price history. These are saved research and demo screens.',
    shots: [
      ['stream.png','Realtime Stream','The candlesticks trace EUR/USD at 15-minute intervals. The bars below count broker ticks, while the table shows estimated options exposure at each strike.'],
      ['microstructure-dom.jpg','Microstructure & DOM','Compare bid and ask quotes across six instruments. The depth panel distinguishes quoted prices from available order sizes, which this feed does not supply.'],
      ['order-flow.jpg','Order Flow','The Order Flow Audit groups executed trades by price. Compare aggressive buys and sells on the left with individual trades on the right.'],
      ['ssvi-surface.jpg','SSVI Surface Fit','The surface models implied volatility across strikes and expiries. The smile chart compares the fitted curve with observed options quotes, including quotes set aside for testing.'],
      ['macro-map.jpg','Macro Map','The Macro Regime Map connects economic events and news to regions. Select an instrument in the terminal to see which events may affect it.'],
      ['hrp-blotter.jpg','HRP Blotter','Hierarchical risk parity groups instruments with similar returns. The branches show the clusters used to distribute portfolio risk, and the table shows the resulting weights.'],
      ['risk-covariance.jpg','Risk & Covariance','The matrix shows which instruments move together. The model uses a Ledoit–Wolf covariance estimate to reduce noise in the 60-session sample.'],
      ['execution-logs.jpg','Execution Logs','The demo trade record puts entry, exit, stop and target on one line. This helps reconcile the recorded fill with the intended trade.'],
      ['backtest-matrix.jpg','Backtest Matrix','Each row tests a strategy variant on historical data. Read trade count and drawdown alongside returns. The status column flags variants that failed validation.'],
      ['limits.jpg','Portfolio Limits','The final check compares account usage with broker rules for margin and pending orders. This demo shows the thresholds and remaining headroom.']
    ].map(([file,...rest])=>['assets/screenshots/tbbfx/'+file,...rest])
  },
  {
    ...gallery[0], short:'Nexis', title:['Nexis','Capital Core'], field:'Digital lending',
    stack:['TypeScript','Next.js','Firestore','Firebase Auth'],
    summary:'A lending platform where borrowers can estimate monthly payments and lenders can review applications against underwriting rules.',
    detail:'A repayment schedule separates principal and interest for each period. Reviewers can follow an application from the underwriting queue to the loan ledger.'
  },
  {
    ...gallery[1], short:'Smart-X', title:['Smart-X','IoT Mesh'], field:'Connected devices',
    stack:['C#','.NET 10','Blazor','Docker'],
    summary:'A monitoring dashboard that helps operators trace device connections, investigate unusual sensor readings and prioritise alerts.',
    detail:'The system checks device relationships for loops before accepting a change. Statistical checks flag unusual readings so operators can investigate the affected device.'
  },
  {
    ...gallery[2], short:'HustleHub', title:['HustleHub','Platform'], field:'Services marketplace',
    stack:['Node.js','Express','MongoDB','JWT'],
    summary:'A marketplace that connects clients with service providers and tracks bookings from the first request through payment.',
    detail:'The API checks who can act on a booking and which changes are valid at each stage. A transaction history records how funds move through escrow.'
  },
  {
    ...gallery[3], short:'VaultQuest', title:['VaultQuest','Engine'], field:'Personal finance', mobile:true,
    stack:['C#','.NET MAUI','SQLite','MVVM'],
    summary:'A mobile budgeting app that turns everyday transactions into a forecast of how long the user’s balance will last.',
    detail:'The app records spending locally and updates account balances when transactions change. Forecast reports show how the current spending pace affects the budget.'
  },
  {
    ...gallery[4], short:'EcoLoop SA', title:['EcoLoop','SA'], field:'Recycling rewards', mobile:true,
    stack:['Kotlin','Jetpack Compose','Room','Retrofit'],
    summary:'An Android app that lets residents record recycling drop-offs and earn vouchers, even when connectivity is unreliable.',
    detail:'Location checks verify that users are near a collection depot. Room queues offline records until they can sync, and signed vouchers let users redeem rewards.'
  }
];
