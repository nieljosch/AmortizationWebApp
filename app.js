
function calculate() {
  const P = parseFloat(document.getElementById("amount").value);
  const annualRate = parseFloat(document.getElementById("rate").value) / 100;
  const years = parseInt(document.getElementById("term").value);

  const n = years * 12;                 // number of payments
  const r = annualRate / 12;           // monthly rate
  const payment = (P * r) / (1 - Math.pow(1 + r, -n));

  let balance = P;
  let html = `<h3>Monthly Payment: ${payment.toFixed(2)}</h3>`;
  html += `<table><tr><th>Month</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr>`;

  for (let i = 1; i <= n; i++) {
    let interest = balance * r;
    let principal = payment - interest;
    balance -= principal;

    html += `<tr>
      <td>${i}</td>
      <td>${payment.toFixed(2)}</td>
      <td>${principal.toFixed(2)}</td>
      <td>${interest.toFixed(2)}</td>
      <td>${Math.max(balance,0).toFixed(2)}</td>
    </tr>`;
  }
  html += `</table>`;
  document.getElementById("result").innerHTML = html;
}
