console.log('client.js loaded');

const form = document.getElementById('riskForm');
const resultEl = document.getElementById('result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  if (!name) {
    resultEl.textContent = 'Please enter a name.';
    return;
  }

  resultEl.textContent = 'Checking...';

  try {
    const res = await fetch('/api/risk-score', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });

    if (!res.ok) {
      const text = await res.text();
      resultEl.textContent = `Server error (${res.status}): ${text}`;
      return;
    }

    const data = await res.json();
    resultEl.textContent = `Risk score: ${data.riskScore}\nReason: ${data.reason}\nRequest ID: ${data.requestId}`;
  } catch (err) {
    resultEl.textContent = `Network error: ${err.message}`;
  }
});
