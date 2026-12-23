/* ==========================================================================
   ALDER & CO. — Financial Calculators Engine (Pure JS)
   INR Currency Formatting + 9 Interactive Advisory Models
   ========================================================================== */

window.ALDER_CALC = {
  formatINR(num) {
    if (!isFinite(num)) return "₹0";
    const abs = Math.abs(num);
    const sign = num < 0 ? "-" : "";
    if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
    if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
    return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
  },

  formatExactINR(num) {
    return `₹${Math.round(Number(num) || 0).toLocaleString("en-IN")}`;
  },

  /* 1. Retirement Corpus Model */
  retirement({ currentAge, retireAge, lifeExpectancy, monthlyExpense, inflationRate, preReturn, postReturn, existingCorpus }) {
    const yearsToRetire = Math.max(1, retireAge - currentAge);
    const retireYears = Math.max(5, lifeExpectancy - retireAge);
    const inf = inflationRate / 100;
    const rPre = preReturn / 100;
    const rPost = postReturn / 100;

    // Expense at retirement age
    const monthlyAtRetire = monthlyExpense * Math.pow(1 + inf, yearsToRetire);
    const annualAtRetire = monthlyAtRetire * 12;

    // Real rate post-retirement
    const realPost = (1 + rPost) / (1 + inf) - 1;
    let corpusNeeded;
    if (Math.abs(realPost) < 0.0001) {
      corpusNeeded = annualAtRetire * retireYears;
    } else {
      corpusNeeded = annualAtRetire * ((1 - Math.pow(1 + realPost, -retireYears)) / realPost) * (1 + realPost);
    }

    // Future value of existing corpus
    const fvExisting = existingCorpus * Math.pow(1 + rPre, yearsToRetire);
    const shortfall = Math.max(0, corpusNeeded - fvExisting);

    // Monthly SIP needed
    const monthlyRate = rPre / 12;
    const months = yearsToRetire * 12;
    const sipFactor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate * (1 + monthlyRate);
    const monthlySIP = shortfall > 0 ? shortfall / sipFactor : 0;

    // Build trajectory points for SVG curve
    const points = [];
    let running = existingCorpus;
    for (let age = currentAge; age <= lifeExpectancy; age++) {
      points.push({ age, corpus: Math.max(0, running) });
      if (age < retireAge) {
        running = running * (1 + rPre) + monthlySIP * 12;
      } else {
        const yrsInRet = age - retireAge;
        const draw = annualAtRetire * Math.pow(1 + inf, yrsInRet);
        running = (running - draw) * (1 + rPost);
      }
    }

    return {
      corpusNeeded,
      monthlyAtRetire,
      fvExisting,
      shortfall,
      monthlySIP,
      yearsToRetire,
      retireYears,
      points
    };
  },

  /* 2. Loan Prepayment vs Invest Model */
  loanPrepay({ principal, rate, tenureYears, extraMonthly, expectedInvestReturn }) {
    const r = rate / 100 / 12;
    const n = tenureYears * 12;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    // Baseline interest
    const totalBaseInterest = emi * n - principal;

    // Accelerated payoff simulation
    let bal = principal;
    let monthsPrepay = 0;
    let interestPrepay = 0;
    while (bal > 1 && monthsPrepay < n) {
      const intM = bal * r;
      const pay = Math.min(bal + intM, emi + extraMonthly);
      interestPrepay += intM;
      bal = bal + intM - pay;
      monthsPrepay++;
    }

    const monthsSaved = Math.max(0, n - monthsPrepay);
    const interestSaved = Math.max(0, totalBaseInterest - interestPrepay);

    // Alternative: invest extraMonthly at expectedInvestReturn over same monthsPrepay + invested EMI savings?
    // Compare over full original tenure n:
    // Option A (Prepay): Pay emi+extra for monthsPrepay, then invest (emi+extra) for remaining monthsSaved
    const rInv = expectedInvestReturn / 100 / 12;
    let prepayAndInvestFV = 0;
    for (let m = 0; m < monthsSaved; m++) {
      prepayAndInvestFV = (prepayAndInvestFV + emi + extraMonthly) * (1 + rInv);
    }

    // Option B (Keep loan & invest extraMonthly for all n months)
    let keepLoanInvestFV = 0;
    for (let m = 0; m < n; m++) {
      keepLoanInvestFV = (keepLoanInvestFV + extraMonthly) * (1 + rInv);
    }

    return {
      emi,
      totalBaseInterest,
      interestSaved,
      monthsSaved,
      prepayAndInvestFV,
      keepLoanInvestFV,
      winner: keepLoanInvestFV > prepayAndInvestFV ? "Investing Surplus Wins" : "Loan Prepayment Wins"
    };
  },

  /* 3. Old vs New Tax Regime (FY 25-26/26-27 India Slabs) */
  taxRegime({ annualIncome, ded80C, ded80D, hraOrHomeLoan, npsExtra }) {
    const stdNew = 75000;
    const stdOld = 50000;

    // New Regime slabs (0-4L:0, 4-8L:5%, 8-12L:10%, 12-16L:15%, 16-20L:20%, 20-24L:25%, >24L:30%)
    const taxableNew = Math.max(0, annualIncome - stdNew);
    let taxNew = 0;
    const newSlabs = [
      [400000, 0],
      [400000, 0.05],
      [400000, 0.10],
      [400000, 0.15],
      [400000, 0.20],
      [400000, 0.25],
      [Infinity, 0.30]
    ];
    let rem = taxableNew;
    for (const [band, rate] of newSlabs) {
      if (rem <= 0) break;
      const slice = Math.min(rem, band);
      taxNew += slice * rate;
      rem -= slice;
    }
    if (taxableNew <= 1200000) taxNew = 0; // Rebate u/s 87A
    taxNew *= 1.04; // 4% cess

    // Old Regime slabs (0-2.5L:0, 2.5-5L:5%, 5-10L:20%, >10L:30%)
    const totalOldDed = stdOld + Math.min(150000, ded80C) + Math.min(75000, ded80D) + hraOrHomeLoan + Math.min(50000, npsExtra);
    const taxableOld = Math.max(0, annualIncome - totalOldDed);
    let taxOld = 0;
    if (taxableOld > 250000) {
      taxOld += Math.min(250000, taxableOld - 250000) * 0.05;
    }
    if (taxableOld > 500000) {
      taxOld += Math.min(500000, taxableOld - 500000) * 0.20;
    }
    if (taxableOld > 1000000) {
      taxOld += (taxableOld - 1000000) * 0.30;
    }
    if (taxableOld <= 500000) taxOld = 0;
    taxOld *= 1.04;

    const savings = Math.abs(taxOld - taxNew);
    const better = taxNew <= taxOld ? "New Tax Regime" : "Old Tax Regime";

    return { taxableNew, taxNew, taxableOld, taxOld, savings, better, totalOldDed };
  },

  /* 4. Direct vs Regular Mutual Fund Commission Calculator */
  mfCommission({ lumpSum, monthlySIP, years, grossReturn, regularTER, directTER }) {
    const rDirect = (grossReturn - directTER) / 100 / 12;
    const rRegular = (grossReturn - regularTER) / 100 / 12;
    const m = years * 12;

    const fvDirect = lumpSum * Math.pow(1 + rDirect, m) + monthlySIP * ((Math.pow(1 + rDirect, m) - 1) / rDirect) * (1 + rDirect);
    const fvRegular = lumpSum * Math.pow(1 + rRegular, m) + monthlySIP * ((Math.pow(1 + rRegular, m) - 1) / rRegular) * (1 + rRegular);
    const commissionLost = Math.max(0, fvDirect - fvRegular);

    return { fvDirect, fvRegular, commissionLost };
  },

  /* 5. NPS vs EPF vs Mutual Fund */
  npsVsEpfVsMf({ monthlyContrib, years, taxBracket }) {
    const m = years * 12;
    const calcSIP = (annualRate) => {
      const r = annualRate / 100 / 12;
      return monthlyContrib * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
    };
    const epfGross = calcSIP(8.25);
    const npsGross = calcSIP(10.5);
    const mfGross = calcSIP(12.2);

    // Post-tax estimate: EPF exempt (assuming under limit), NPS 60% lump free + 40% annuity (~6% taxable), MF 12.5% LTCG on gains
    const totalInvested = monthlyContrib * m;
    const mfNet = mfGross - Math.max(0, mfGross - totalInvested - 125000) * 0.125;
    const npsLump = npsGross * 0.6;
    const npsAnnuityMonthly = (npsGross * 0.4 * 0.062) / 12 * (1 - taxBracket / 100);

    return { totalInvested, epfGross, npsGross, npsLump, npsAnnuityMonthly, mfGross, mfNet };
  },

  /* 6. Tax Harvesting Calculator */
  taxHarvest({ unrealizedLTCG, otherLTCG }) {
    const exemption = 125000;
    const remainingLimit = Math.max(0, exemption - otherLTCG);
    const harvestable = Math.min(unrealizedLTCG, remainingLimit);
    const taxSaved = harvestable * 0.125;
    return { exemption, remainingLimit, harvestable, taxSaved };
  },

  /* 7. Gratuity Calculator */
  gratuity({ basicPlusDA, yearsService }) {
    const eligible = yearsService >= 5;
    const roundedYears = Math.round(yearsService);
    const payout = eligible ? (15 * basicPlusDA * roundedYears) / 26 : 0;
    const exemptLimit = 2000000;
    return { eligible, payout, taxable: Math.max(0, payout - exemptLimit) };
  },

  /* 8. Advance Tax Schedule */
  advanceTax({ estimatedTaxLiability, tdsDeducted }) {
    const netPayable = Math.max(0, estimatedTaxLiability - tdsDeducted);
    return {
      netPayable,
      q1: netPayable * 0.15,
      q2: netPayable * 0.45,
      q3: netPayable * 0.75,
      q4: netPayable
    };
  },

  /* 9. Floating Interest Rate Impact */
  floatingRate({ outstanding, currentRate, newRate, remainingYears }) {
    const calcEMI = (rate) => {
      const r = rate / 100 / 12;
      const n = remainingYears * 12;
      return (outstanding * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    };
    const emiNow = calcEMI(currentRate);
    const emiNew = calcEMI(newRate);
    return { emiNow, emiNew, deltaMonthly: emiNew - emiNow, deltaAnnual: (emiNew - emiNow) * 12 };
  }
};
