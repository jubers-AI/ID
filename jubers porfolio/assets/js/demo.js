/**
 * Interactive AI Threat Detection & SHAP Explainability Demo
 * Simulates real-time XGBoost inference and SHAP feature attribution from Safe Seva project
 */

(function () {
  const trafficSlider = document.getElementById('slider-traffic');
  const syscallsSlider = document.getElementById('slider-syscalls');
  const entropySlider = document.getElementById('slider-entropy');
  const reputationSlider = document.getElementById('slider-reputation');

  const trafficVal = document.getElementById('val-traffic');
  const syscallsVal = document.getElementById('val-syscalls');
  const entropyVal = document.getElementById('val-entropy');
  const reputationVal = document.getElementById('val-reputation');

  const scoreDisplay = document.getElementById('risk-score-val');
  const statusTag = document.getElementById('risk-status-tag');

  const shapTrafficBar = document.getElementById('shap-traffic');
  const shapSyscallsBar = document.getElementById('shap-syscalls');
  const shapEntropyBar = document.getElementById('shap-entropy');
  const shapReputationBar = document.getElementById('shap-reputation');

  const shapTrafficVal = document.getElementById('shap-traffic-val');
  const shapSyscallsVal = document.getElementById('shap-syscalls-val');
  const shapEntropyVal = document.getElementById('shap-entropy-val');
  const shapReputationVal = document.getElementById('shap-reputation-val');

  const presetBtns = document.querySelectorAll('.demo-preset-btn');

  if (!trafficSlider) return;

  function calculateInference() {
    const traffic = parseFloat(trafficSlider.value); // 0 - 1000
    const syscalls = parseFloat(syscallsSlider.value); // 0 - 50
    const entropy = parseFloat(entropySlider.value); // 0 - 10
    const reputation = parseFloat(reputationSlider.value); // 0 - 100

    // Feature weight approximations based on trained ensemble tree model
    const wTraffic = (traffic / 1000) * 0.32;
    const wSyscalls = (syscalls / 50) * 0.38;
    const wEntropy = (entropy / 10) * 0.22;
    const wReputation = ((100 - reputation) / 100) * 0.28;

    // Non-linear sigmoid risk probability
    const logit = (wTraffic + wSyscalls + wEntropy + wReputation - 0.45) * 4.5;
    let riskProb = 1 / (1 + Math.exp(-logit));
    riskProb = Math.min(Math.max(Math.round(riskProb * 100), 1), 99);

    // Update label values
    trafficVal.textContent = `${traffic} pkt/s`;
    syscallsVal.textContent = `${syscalls} calls`;
    entropyVal.textContent = entropy.toFixed(1);
    reputationVal.textContent = `${reputation}/100`;

    // Update risk score display
    scoreDisplay.textContent = `${riskProb}%`;

    // Status tag and colors
    if (riskProb < 35) {
      scoreDisplay.style.color = 'var(--accent-emerald)';
      statusTag.className = 'risk-status-tag status-safe';
      statusTag.textContent = '● Low Threat (Safe)';
    } else if (riskProb < 70) {
      scoreDisplay.style.color = 'var(--accent-amber)';
      statusTag.className = 'risk-status-tag status-suspicious';
      statusTag.textContent = '▲ Elevated Risk (Suspicious)';
    } else {
      scoreDisplay.style.color = 'var(--accent-danger)';
      statusTag.className = 'risk-status-tag status-critical';
      statusTag.textContent = '✖ Critical Threat (Malicious)';
    }

    // SHAP Explainability values (relative contribution %)
    const totalImpact = wTraffic + wSyscalls + wEntropy + wReputation + 0.001;
    const shapT = Math.round((wTraffic / totalImpact) * 100);
    const shapS = Math.round((wSyscalls / totalImpact) * 100);
    const shapE = Math.round((wEntropy / totalImpact) * 100);
    const shapR = Math.round((wReputation / totalImpact) * 100);

    shapTrafficBar.style.width = `${shapT}%`;
    shapTrafficBar.style.backgroundColor = shapT > 30 ? 'var(--accent-danger)' : 'var(--accent-blue)';
    shapTrafficVal.textContent = `+${shapT}% impact`;

    shapSyscallsBar.style.width = `${shapS}%`;
    shapSyscallsBar.style.backgroundColor = shapS > 30 ? 'var(--accent-danger)' : 'var(--accent-blue)';
    shapSyscallsVal.textContent = `+${shapS}% impact`;

    shapEntropyBar.style.width = `${shapE}%`;
    shapEntropyBar.style.backgroundColor = shapE > 25 ? 'var(--accent-amber)' : 'var(--accent-blue)';
    shapEntropyVal.textContent = `+${shapE}% impact`;

    shapReputationBar.style.width = `${shapR}%`;
    shapReputationBar.style.backgroundColor = reputation > 60 ? 'var(--accent-emerald)' : 'var(--accent-danger)';
    shapReputationVal.textContent = `${reputation > 60 ? '-' : '+'}${shapR}% impact`;
  }

  // Presets definition
  const presets = {
    clean: { traffic: 120, syscalls: 4, entropy: 2.1, reputation: 95 },
    spyware: { traffic: 680, syscalls: 28, entropy: 6.8, reputation: 35 },
    ransomware: { traffic: 920, syscalls: 48, entropy: 9.4, reputation: 10 }
  };

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const key = btn.dataset.preset;
      const data = presets[key];
      if (!data) return;

      trafficSlider.value = data.traffic;
      syscallsSlider.value = data.syscalls;
      entropySlider.value = data.entropy;
      reputationSlider.value = data.reputation;

      calculateInference();
    });
  });

  // Slider events
  [trafficSlider, syscallsSlider, entropySlider, reputationSlider].forEach((slider) => {
    slider.addEventListener('input', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      calculateInference();
    });
  });

  // Initial calculation
  calculateInference();
})();
