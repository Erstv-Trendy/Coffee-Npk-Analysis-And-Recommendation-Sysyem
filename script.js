document.addEventListener("DOMContentLoaded", () => {
    // 1. Kuchagua Element za Sliders (Sliders/Inputs)
    const inputN = document.getElementById("input-n");
    const inputP = document.getElementById("input-p");
    const inputK = document.getElementById("input-k");

    // 2. Kuchagua Text Labels za kuonyesha thamani pembeni ya Sliders
    const labelN = document.getElementById("label-n-val");
    const labelP = document.getElementById("label-p-val");
    const labelK = document.getElementById("label-k-val");

    // 3. Kuchagua Path za SVG Gauges (Curves)
    const pathN = document.getElementById("gauge-n-path");
    const pathP = document.getElementById("gauge-p-path");
    const pathK = document.getElementById("gauge-k-path");

    // 4. Kuchagua Text za asilimia (%) na miligramu (mg/kg) katikati ya kila Gauge
    const pctN = document.getElementById("gauge-n-pct");
    const pctP = document.getElementById("gauge-p-pct");
    const pctK = document.getElementById("gauge-k-pct");

    const mgN = document.getElementById("gauge-n-mg");
    const mgP = document.getElementById("gauge-p-mg");
    const mgK = document.getElementById("gauge-k-mg");

    // 5. Kuchagua Element za Kadi ya Majibu (Diagnostic Output)
    const statusCard = document.getElementById("status-card");
    const statusIcon = document.getElementById("status-icon");
    const statusTitle = document.getElementById("status-title");
    const statusComment = document.getElementById("status-comment");

    // 6. Kuchagua Text za mapendekezo (Fertilizer Protocols)
    const recN = document.getElementById("rec-n-text");
    const recP = document.getElementById("rec-p-text");
    const recK = document.getElementById("rec-k-text");

    // Kazi maalum ya kusasisha arc/curve ya kila Gauge
    function updateGauge(pathElement, pctElement, mgElement, value, maxVal) {
        if (!pathElement || !pctElement || !mgElement) return;
        
        let percent = Math.min(Math.round((value / maxVal) * 100), 100);
        pctElement.textContent = `${percent}%`;
        mgElement.textContent = `${value} mg/kg`;
        
        // Mahesabu ya mzunguko wa kijiometri (220 ndio stroke-dasharray ya curve yetu)
        let offset = 220 - (220 * percent) / 100;
        pathElement.style.strokeDashoffset = offset;
    }

    // Mtambo mkuu wa uchambuzi na kutoa majibu (Inference Expert System Logic)
    function runInferenceEngine() {
        let n = parseInt(inputN?.value || 0);
        let p = parseInt(inputP?.value || 0);
        let k = parseInt(inputK?.value || 0);

        // Kusasisha namba pembeni ya sliders
        if (labelN) labelN.textContent = `${n} mg/kg`;
        if (labelP) labelP.textContent = `${p} mg/kg`;
        if (labelK) labelK.textContent = `${k} mg/kg`;

        // Kusasisha Gauges zenyewe kwa kutumia viwango vya juu vya kahawa (Max N:40, P:20, K:150)
        updateGauge(pathN, pctN, mgN, n, 40);
        updateGauge(pathP, pctP, mgP, p, 20);
        updateGauge(pathK, pctK, mgK, k, 150);

        // --- LOGIC YA MAPENDEKEZO YA MBALEA (AGRONOMIC RECOMMENDATIONS) ---
        
        // Uandishi wa Nitrogen
        if (n < 20) {
            recN.textContent = "Deficient. Apply Ammonium Sulphate or Urea to boost vegetative growth and leaf expansion.";
        } else if (n <= 40) {
            recN.textContent = "Optimal Balance. Maintains steady chlorophyll synthesis and healthy leaf canopy structure.";
        } else {
            recN.textContent = "Toxicity Level. Excessive Nitrogen. Risk of delayed cherry ripening. Suspend nitrate fertilization.";
        }

        // Uandishi wa Phosphorus
        if (p < 10) {
            recP.textContent = "Deficient. Apply TSP (Triple Superphosphate) or DAP to stimulate lateral root architecture formation.";
        } else if (p <= 20) {
            recP.textContent = "Optimal Balance. Ensuring strong cell division, root establishment, and efficient flower initiation.";
        } else {
            recP.textContent = "High Accumulation. Excessive phosphorus may inhibit the absorption of crucial micronutrients like Zinc.";
        }

        // Uandishi wa Potassium
        if (k < 80) {
            recK.textContent = "Deficient. Apply Muriate of Potash (MOP) to resolve marginal leaf necrosis and boost bean filling.";
        } else if (k <= 150) {
            recK.textContent = "Optimal Balance. Excellent osmotic potential. Maximizes drought resistance and cherry weight density.";
        } else {
            recK.textContent = "Excessive. High potassium competes with magnesium ions. Monitor for potential magnesium deficiency symptoms.";
        }

        // --- KUSASISHA KADI KUBWA YA HALI YA UDONGO (OVERALL MATRIX ASSESSMENT) ---
        if (statusCard) {
            if (n < 20 || p < 10 || k < 80) {
                // Hali ya upungufu (Critical Deficiency)
                statusCard.className = "p-4 rounded-xl mb-6 bg-red-50 border-red-200 text-red-800 border flex items-start gap-3 transition-colors duration-300";
                if (statusIcon) statusIcon.textContent = "⚠️";
                if (statusTitle) statusTitle.textContent = "SYSTEM DIAGNOSIS: NUTRIENT DEFICIENCY DETECTED";
                if (statusComment) statusComment.textContent = "The soil matrix displays severe macronutrient shortages. Target chemical corrections outlined below must be initiated to prevent immediate yield drops.";
            } else if (n > 40 || p > 20 || k > 150) {
                // Hali ya ziada (Nutrient Toxicity/Imbalance)
                statusCard.className = "p-4 rounded-xl mb-6 bg-amber-50 border-amber-200 text-amber-800 border flex items-start gap-3 transition-colors duration-300";
                if (statusIcon) statusIcon.textContent = "📈";
                if (statusTitle) statusTitle.textContent = "SYSTEM DIAGNOSIS: OVER-FERTILIZATION / TOXICITY WARNING";
                if (statusComment) statusComment.textContent = "Certain elemental metrics exceed standard requirements. High accumulation risks localized root toxicity. Adjust blend formulations immediately.";
            } else {
                // Hali Safi (Balanced Matrix)
                statusCard.className = "p-4 rounded-xl mb-6 bg-green-50 border-green-200 text-green-800 border flex items-start gap-3 transition-colors duration-300";
                if (statusIcon) statusIcon.textContent = "✅";
                if (statusTitle) statusTitle.textContent = "SYSTEM DIAGNOSIS: OPTIMAL SOIL HEALTH MATRIX";
                if (statusComment) statusComment.textContent = "All macronutrient concentrations reside securely within established coffee agronomic benchmarks. Soil properties are ideal for sustaining highly productive development.";
            }
        }
    }

    // 7. Kusikiliza mabadiliko ya Sliders wakati mtumiaji anavuta (Listeners)
    if (inputN) inputN.addEventListener("input", runInferenceEngine);
    if (inputP) inputP.addEventListener("input", runInferenceEngine);
    if (inputK) inputK.addEventListener("input", runInferenceEngine);

    // 8. Logic ya Vifungo vya Preset (Preset Buttons)
    document.getElementById("btn-low")?.addEventListener("click", () => {
        if (inputN) inputN.value = 8;
        if (inputP) inputP.value = 4;
        if (inputK) inputK.value = 45;
        runInferenceEngine();
    });

    document.getElementById("btn-optimal")?.addEventListener("click", () => {
        if (inputN) inputN.value = 30;
        if (inputP) inputP.value = 15;
        if (inputK) inputK.value = 115;
        runInferenceEngine();
    });

    document.getElementById("btn-high")?.addEventListener("click", () => {
        if (inputN) inputN.value = 55;
        if (inputP) inputP.value = 32;
        if (inputK) inputK.value = 210;
        runInferenceEngine();
    });

    // Run mfumo mara ya kwanza kabisa ukurasa unapofunguka
    runInferenceEngine();
});