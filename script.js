// 1
    function toLowercaseAddress(address) {
        return (typeof address === 'string') ? address.toLowerCase() : address;
    }

    // 2
    function removeExtraSpaces(text) {
        if (typeof text !== 'string') return text;
        return text.replace(/\s+/g, ' ').trim();
    }

    // 3
    function discountForEvenItems(itemCount, evenDiscountPercent = 10) {
        if (!Number.isFinite(itemCount) || itemCount < 0) return { discount: 0, message: 'Invalid count' };
        const discount = (Math.floor(itemCount) % 2 === 0) ? evenDiscountPercent : 0;
        return { discount, message: discount ? `Discount ${discount}%` : 'No discount' };
    }

    // 4
    function categorizeTemperature(tempCelsius) {
        if (typeof tempCelsius !== 'number' || isNaN(tempCelsius)) return 'Invalid';
        if (tempCelsius < 19) return 'Cold';
        if (tempCelsius >= 20 && tempCelsius <= 28) return 'Warm';
        if (tempCelsius > 28) return 'Hot';
      return 'Uncategorized'; // for values between 19 and 20
    }

    // 5
    function calculateBMI(weightKg, heightMeters) {
        if (!Number.isFinite(weightKg) || !Number.isFinite(heightMeters) || heightMeters <= 0) {
        return { bmi: null, category: 'Invalid input' };
    }
      const bmi = +(weightKg / (heightMeters * heightMeters)).toFixed(1);
        let category = '';
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';
        return { bmi, category };
    }

    // 6
    function validateUsername(username) {
        return typeof username === 'string' && /^[A-Za-z0-9_]+$/.test(username);
    }

    // 7
    function luggageWeightCategory(weightKg) {
        if (typeof weightKg !== 'number' || isNaN(weightKg)) return 'Invalid';
        if (weightKg < 20) return 'Underweight';
        if (weightKg <= 30) return 'Allowed';
        return 'Overweight';
    }

    // 8
    function isOAUEmail(email) {
        return typeof email === 'string' && email.toLowerCase().endsWith('@oauife.edu.ng');
    }

    // 9
    function gradeFromScore(score) {
        if (typeof score !== 'number' || isNaN(score) || score < 0 || score > 100) return 'Invalid';
        if (score >= 70) return 'A';
        if (score >= 60) return 'B';
        if (score >= 50) return 'C';
        if (score >= 40) return 'D';
        return 'F';
    }

    // 10
    function finalPriceAfterDiscount(amount) {
        if (typeof amount !== 'number' || isNaN(amount) || amount < 0) return { final: null, discountPercent: 0 };
        let discountPercent = 0;
        if (amount < 5000) discountPercent = 0;
        else if (amount <= 10000) discountPercent = 5;
        else if (amount <= 20000) discountPercent = 10;
        else discountPercent = 15;
        const final = +(amount * (1 - discountPercent / 100)).toFixed(2);
        return { final, discountPercent };
    }

    // 11
    function jambEligibility(score, course) {
        if (typeof score !== 'number' || isNaN(score) || score < 0 || score > 400) return { eligible: false, reason: 'Invalid score' };
        const thresholds = { medicine: 280, engineering: 250, sciences: 220, arts: 200 };
        const key = ('' + course).trim().toLowerCase();
        if (!(key in thresholds)) return { eligible: false, reason: 'Unknown course' };
        return { eligible: score >= thresholds[key], required: thresholds[key] };
    }

    

    // 12
    function voterEligibility(birthYear, referenceYear = 2025) {
        if (!Number.isFinite(birthYear) || birthYear <= 0) {
        return { eligible: false, yearsUntil: null, message: 'Invalid birth year' };
    }
        const age = referenceYear - Math.floor(birthYear);
        if (age >= 18) return { eligible: true, yearsUntil: 0, message: `Eligible (age ${age})` };
        const yearsUntil = 18 - age;
        return { eligible: false, yearsUntil, message: `Not eligible — ${yearsUntil} year(s) until eligible (age ${age})` };
    }

    // UI wiring
    document.getElementById('addrForm').addEventListener('submit', e => {
      e.preventDefault();
      const v = document.getElementById('addrIn').value;
      document.getElementById('addrOut').textContent = toLowercaseAddress(v);
    });

    document.getElementById('spacesBtn').addEventListener('click', () => {
      const v = document.getElementById('spacesIn').value;
      document.getElementById('spacesOut').textContent = removeExtraSpaces(v);
    });

    document.getElementById('evenBtn').addEventListener('click', () => {
      const v = Number(document.getElementById('evenIn').value);
      const r = discountForEvenItems(v);
      document.getElementById('evenOut').textContent = r.message + (r.discount ? ` (${r.discount}%)` : '');
    });

    document.getElementById('tempBtn').addEventListener('click', () => {
      const v = Number(document.getElementById('tempIn').value);
      document.getElementById('tempOut').textContent = categorizeTemperature(v);
    });

    document.getElementById('bmiBtn').addEventListener('click', () => {
      const w = Number(document.getElementById('w').value);
      const h = Number(document.getElementById('h').value);
      const r = calculateBMI(w, h);
      document.getElementById('bmiOut').textContent = r.bmi ? `BMI ${r.bmi} — ${r.category}` : r.category;
    });

    document.getElementById('userBtn').addEventListener('click', () => {
        const v = document.getElementById('userIn').value;
        const ok = validateUsername(v);
        document.getElementById('userOut').textContent = ok ? 'Valid' : 'Invalid (use letters, numbers, underscores only)';
    });

    document.getElementById('lugBtn').addEventListener('click', () => {
        const v = Number(document.getElementById('lugIn').value);
        document.getElementById('lugOut').textContent = luggageWeightCategory(v);
    });

    document.getElementById('emailBtn').addEventListener('click', () => {
        const v = document.getElementById('emailIn').value;
        document.getElementById('emailOut').textContent = isOAUEmail(v) ? 'Allowed' : 'Not allowed';
    });

    document.getElementById('scoreBtn').addEventListener('click', () => {
        const v = Number(document.getElementById('scoreIn').value);
        document.getElementById('scoreOut').textContent = gradeFromScore(v);
    });

    document.getElementById('amtBtn').addEventListener('click', () => {
        const v = Number(document.getElementById('amtIn').value);
        const r = finalPriceAfterDiscount(v);
        if (r.final === null) document.getElementById('amtOut').textContent = 'Invalid amount';
        else document.getElementById('amtOut').textContent = `Final ₦${r.final} (${r.discountPercent}% off)`;
    });

    document.getElementById('jambBtn').addEventListener('click', () => {
        const s = Number(document.getElementById('jambScore').value);
        const c = document.getElementById('jambCourse').value;
        const r = jambEligibility(s, c);
        document.getElementById('jambOut').textContent = r.eligible ? `Eligible (required ${r.required})` : `Not eligible${r.reason ? ' — ' + r.reason : ' (required ' + r.required + ')'}`;
    });

    // UI wiring for INEC section
    const inecBtn = document.getElementById('inecBtn');
    if (inecBtn) {
    inecBtn.addEventListener('click', () => {
    const by = Number(document.getElementById('birthYear').value);
    const res = voterEligibility(by, 2025);
    document.getElementById('inecOut').textContent = res.message;
    });
}


