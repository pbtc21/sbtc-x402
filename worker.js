/**
 * sBTC x402 - Accept Bitcoin Payments in Minutes
 * Marketing site for Solana/ETH/Base developers
 */

export default {
  async fetch(request, env) {
    return new Response(html(), {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
};

function html() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>sBTC x402 - Accept Bitcoin Payments in Minutes</title>
  <meta name="description" content="Add Bitcoin payments to your API in 5 minutes. Works with Solana, Ethereum, Base, or any chain.">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    :root {
      --btc: #F7931A;
      --btc-dark: #E8820D;
      --dark: #0D1117;
      --darker: #010409;
      --gray: #8B949E;
      --light: #C9D1D9;
      --green: #3FB950;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
      background: var(--darker);
      color: var(--light);
      line-height: 1.6;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* Hero */
    .hero {
      min-height: 90vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      padding: 80px 24px;
    }

    .badge {
      display: inline-block;
      background: rgba(247, 147, 26, 0.1);
      color: var(--btc);
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 24px;
      border: 1px solid rgba(247, 147, 26, 0.3);
    }

    h1 {
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: 800;
      margin-bottom: 24px;
      letter-spacing: -0.02em;
    }

    h1 span {
      background: linear-gradient(135deg, var(--btc) 0%, #FFCC00 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      font-size: clamp(1.1rem, 2.5vw, 1.4rem);
      color: var(--gray);
      max-width: 700px;
      margin: 0 auto 40px;
    }

    .timer {
      font-size: 5rem;
      font-weight: 800;
      color: var(--btc);
      margin: 20px 0;
      font-variant-numeric: tabular-nums;
    }

    .timer-label {
      font-size: 1.2rem;
      color: var(--gray);
      margin-bottom: 40px;
    }

    .cta-group {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 16px 32px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      cursor: pointer;
      border: none;
    }

    .btn-primary {
      background: var(--btc);
      color: #000;
    }

    .btn-primary:hover {
      background: var(--btc-dark);
      transform: translateY(-2px);
    }

    .btn-secondary {
      background: transparent;
      color: var(--light);
      border: 1px solid var(--gray);
    }

    .btn-secondary:hover {
      border-color: var(--btc);
      color: var(--btc);
    }

    /* Code Demo */
    .demo {
      background: var(--dark);
      padding: 80px 24px;
    }

    .demo h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 48px;
    }

    .code-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .code-block {
      background: var(--darker);
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #30363D;
    }

    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: #161B22;
      border-bottom: 1px solid #30363D;
    }

    .code-lang {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--gray);
    }

    .code-lang .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .dot-sol { background: #9945FF; }
    .dot-eth { background: #627EEA; }
    .dot-base { background: #0052FF; }
    .dot-btc { background: var(--btc); }

    .code-time {
      font-size: 12px;
      color: var(--green);
      font-weight: 600;
    }

    pre {
      padding: 16px;
      font-family: 'SF Mono', Monaco, 'Courier New', monospace;
      font-size: 13px;
      overflow-x: auto;
      line-height: 1.5;
    }

    .comment { color: #8B949E; }
    .keyword { color: #FF7B72; }
    .string { color: #A5D6FF; }
    .function { color: #D2A8FF; }
    .btc-highlight { color: var(--btc); font-weight: 600; }

    /* Why Section */
    .why {
      padding: 80px 24px;
    }

    .why h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 48px;
    }

    .why-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .why-card {
      background: var(--dark);
      border: 1px solid #30363D;
      border-radius: 12px;
      padding: 24px;
    }

    .why-card h3 {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1.1rem;
      margin-bottom: 12px;
    }

    .why-card p {
      color: var(--gray);
      font-size: 14px;
    }

    .icon {
      font-size: 24px;
    }

    /* Chains */
    .chains {
      background: var(--dark);
      padding: 80px 24px;
      text-align: center;
    }

    .chains h2 {
      font-size: 1.5rem;
      margin-bottom: 32px;
      color: var(--gray);
    }

    .chain-logos {
      display: flex;
      justify-content: center;
      gap: 48px;
      flex-wrap: wrap;
      opacity: 0.6;
      font-size: 24px;
      font-weight: 700;
    }

    .chain-logos span {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* CTA */
    .final-cta {
      padding: 100px 24px;
      text-align: center;
    }

    .final-cta h2 {
      font-size: 2.5rem;
      margin-bottom: 24px;
    }

    .final-cta p {
      color: var(--gray);
      margin-bottom: 32px;
      font-size: 1.1rem;
    }

    /* Footer */
    footer {
      border-top: 1px solid #30363D;
      padding: 40px 24px;
      text-align: center;
      color: var(--gray);
      font-size: 14px;
    }

    footer a {
      color: var(--btc);
      text-decoration: none;
    }

    /* Responsive */
    @media (max-width: 600px) {
      .timer { font-size: 3.5rem; }
      .cta-group { flex-direction: column; }
      .btn { width: 100%; justify-content: center; }
    }
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <div class="container">
        <div class="badge">x402 + sBTC</div>
        <h1>Accept <span>Bitcoin</span> Payments<br>in Your API</h1>
        <p class="subtitle">
          You built on Solana, ETH, or Base. Now accept the world's hardest money
          without switching chains. 5 lines of code. Real Bitcoin.
        </p>
        <div class="timer">5:00</div>
        <p class="timer-label">Average integration time</p>
        <div class="cta-group">
          <a href="#demo" class="btn btn-primary">See the Code</a>
          <a href="https://docs.stacks.co/concepts/sbtc" class="btn btn-secondary">What is sBTC?</a>
        </div>
      </div>
    </section>

    <section class="demo" id="demo">
      <div class="container">
        <h2>Your existing API + Bitcoin payments</h2>
        <div class="code-grid">
          <div class="code-block">
            <div class="code-header">
              <span class="code-lang"><span class="dot dot-sol"></span> Your Solana API</span>
              <span class="code-time">Before</span>
            </div>
            <pre><span class="keyword">export async function</span> <span class="function">GET</span>(req) {
  <span class="comment">// Your existing paywall...</span>
  <span class="keyword">const</span> paid = <span class="keyword">await</span> checkSOLPayment(req);
  <span class="keyword">if</span> (!paid) <span class="keyword">return</span> <span class="function">Response</span>(<span class="string">"Pay SOL"</span>, 402);

  <span class="keyword">return</span> yourData();
}</pre>
          </div>

          <div class="code-block">
            <div class="code-header">
              <span class="code-lang"><span class="dot dot-btc"></span> + sBTC Option</span>
              <span class="code-time">+5 lines</span>
            </div>
            <pre><span class="keyword">export async function</span> <span class="function">GET</span>(req) {
  <span class="comment">// Add Bitcoin option</span>
  <span class="keyword">const</span> token = req.headers[<span class="string">'X-sBTC-Token'</span>];
  <span class="keyword">if</span> (token && <span class="keyword">await</span> <span class="btc-highlight">verifySBTC</span>(token)) {
    <span class="keyword">return</span> yourData(); <span class="comment">// Paid in BTC!</span>
  }

  <span class="comment">// Fallback to existing SOL payment</span>
  <span class="keyword">const</span> paid = <span class="keyword">await</span> checkSOLPayment(req);
  <span class="keyword">if</span> (!paid) <span class="keyword">return</span> <span class="function">Response</span>(<span class="string">"402"</span>, {
    <span class="btc-highlight">sBTC</span>: <span class="string">"100 sats"</span>,
    SOL: <span class="string">"0.01"</span>
  });

  <span class="keyword">return</span> yourData();
}</pre>
          </div>
        </div>
      </div>
    </section>

    <section class="why">
      <div class="container">
        <h2>Why add Bitcoin?</h2>
        <div class="why-grid">
          <div class="why-card">
            <h3><span class="icon">&#8383;</span> Bitcoin holders are buyers</h3>
            <p>$1.9T market cap. These aren't speculators - they're holders looking to use their BTC without selling.</p>
          </div>
          <div class="why-card">
            <h3><span class="icon">&#9889;</span> No bridge, no swap</h3>
            <p>sBTC is 1:1 Bitcoin on Stacks L2. Users deposit BTC, get sBTC, pay you instantly. You get real sats.</p>
          </div>
          <div class="why-card">
            <h3><span class="icon">&#128176;</span> Premium pricing</h3>
            <p>BTC users expect to pay more. Charge 2-3x your SOL/ETH price. They'll pay it.</p>
          </div>
          <div class="why-card">
            <h3><span class="icon">&#128274;</span> Keep your stack</h3>
            <p>Don't migrate. Don't rewrite. Add 5 lines to your existing x402 flow. Ship today.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="chains">
      <div class="container">
        <h2>Works with your existing chain</h2>
        <div class="chain-logos">
          <span><span class="dot dot-sol" style="width:16px;height:16px;display:inline-block;border-radius:50%;"></span> Solana</span>
          <span><span class="dot dot-eth" style="width:16px;height:16px;display:inline-block;border-radius:50%;"></span> Ethereum</span>
          <span><span class="dot dot-base" style="width:16px;height:16px;display:inline-block;border-radius:50%;"></span> Base</span>
          <span><span class="dot" style="width:16px;height:16px;display:inline-block;border-radius:50%;background:#14F195;"></span> Any Chain</span>
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="container">
        <h2>Start accepting Bitcoin today</h2>
        <p>100 sats = ~$0.10. Real Bitcoin. Real revenue.</p>
        <div class="cta-group">
          <a href="https://github.com/stacks-sbtc/sbtc" class="btn btn-primary">View Integration Guide</a>
          <a href="https://stacks-intel.p-d07.workers.dev/payment-info" class="btn btn-secondary">See Live Example</a>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <p>Built on <a href="https://www.stacks.co/sbtc">sBTC</a> - Bitcoin's programmable layer</p>
  </footer>

  <script>
    // Countdown timer effect
    let time = 300;
    const timer = document.querySelector('.timer');
    setInterval(() => {
      if (time > 0) time--;
      const m = Math.floor(time / 60);
      const s = time % 60;
      timer.textContent = m + ':' + s.toString().padStart(2, '0');
    }, 1000);
  </script>
</body>
</html>`;
}
