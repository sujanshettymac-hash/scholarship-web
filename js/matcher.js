/**
 * Deterministic Eligibility Matching Engine for Scholarships & Welfare Schemes.
 * Evaluates a student profile against every scheme's structured criteria and
 * produces transparent criterion-by-criterion diagnostics.
 */

window.EligibilityMatcher = (function () {
  const LEVEL_LABELS = {
    class9_10: "Class 9–10 (Pre-Matric)",
    class11_12: "Class 11–12 (Higher Secondary)",
    diploma: "Diploma / ITI / Polytechnic",
    ug: "Undergraduate (UG)",
    pg: "Postgraduate (PG)",
    phd: "PhD / Doctoral Research"
  };

  const STREAM_LABELS = {
    any: "Any Stream",
    engineering: "Engineering & Technology",
    medical: "Medical & Allied Health",
    science: "Natural & Basic Sciences",
    arts: "Arts, Humanities & Commerce",
    vocational: "Vocational / Skill / ITI"
  };

  const CATEGORY_LABELS = {
    general: "General",
    obc: "OBC (NCL)",
    sc: "SC",
    st: "ST",
    ews: "EWS",
    minority: "Minority"
  };

  const INSTITUTION_LABELS = {
    govt: "Government / Aided",
    private: "Private / Unaided",
    premier: "Premier Institute (IIT/NIT/Central)"
  };

  function formatINR(amount) {
    if (amount >= 99999999) return "No Income Limit";
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function daysBetween(dateStr) {
    const target = new Date(dateStr + "T23:59:59");
    const now = new Date();
    const diff = target.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  function evaluateScheme(scheme, profile) {
    const c = scheme.criteria;
    const checks = [];
    let hardFailed = 0;
    let softMissed = 0;

    // 1. Education Level (Hard criterion)
    const levelMatch = c.levels.includes(profile.level);
    checks.push({
      label: "Education Level",
      passed: levelMatch,
      near: false,
      detail: levelMatch
        ? `${LEVEL_LABELS[profile.level]} is covered`
        : `Requires: ${c.levels.map((l) => LEVEL_LABELS[l]).join(", ")}`
    });
    if (!levelMatch) hardFailed++;

    // 2. Field / Stream
    const streamMatch = c.streams.includes("any") || c.streams.includes(profile.stream);
    checks.push({
      label: "Field of Study",
      passed: streamMatch,
      near: false,
      detail: streamMatch
        ? c.streams.includes("any")
          ? "Open to all academic streams"
          : `${STREAM_LABELS[profile.stream]} is eligible`
        : `Restricted to: ${c.streams.map((s) => STREAM_LABELS[s]).join(", ")}`
    });
    if (!streamMatch) hardFailed++;

    // 3. Annual Family Income
    const hasCap = c.maxIncome < 99999999;
    const incomePass = !hasCap || profile.income <= c.maxIncome;
    const incomeNear =
      !incomePass && hasCap && profile.income <= c.maxIncome * 1.15;
    checks.push({
      label: "Family Income",
      passed: incomePass,
      near: incomeNear,
      detail: !hasCap
        ? "No upper income ceiling"
        : incomePass
          ? `${formatINR(profile.income)} is within ${formatINR(c.maxIncome)} limit`
          : incomeNear
            ? `${formatINR(profile.income)} is slightly above ${formatINR(c.maxIncome)} cap`
            : `Exceeds ${formatINR(c.maxIncome)} annual cap`
    });
    if (!incomePass) {
      if (incomeNear) softMissed++;
      else hardFailed++;
    }

    // 4. Academic Marks (%)
    const marksPass = profile.marks >= c.minMarks;
    const marksNear = !marksPass && profile.marks >= c.minMarks - 5;
    checks.push({
      label: "Academic Score",
      passed: marksPass,
      near: marksNear,
      detail: marksPass
        ? `${profile.marks}% meets minimum ${c.minMarks}% requirement`
        : marksNear
          ? `${profile.marks}% is within 5% of ${c.minMarks}% cut-off`
          : `Requires at least ${c.minMarks}% (yours: ${profile.marks}%)`
    });
    if (!marksPass) {
      if (marksNear) softMissed++;
      else hardFailed++;
    }

    // 5. Social Category
    const categoryMatch = c.categories.includes(profile.category);
    checks.push({
      label: "Social Category",
      passed: categoryMatch,
      near: false,
      detail: categoryMatch
        ? `${CATEGORY_LABELS[profile.category]} category eligible`
        : `For: ${c.categories.map((cat) => CATEGORY_LABELS[cat]).join(", ")}`
    });
    if (!categoryMatch) hardFailed++;

    // 6. Gender
    const genderMatch =
      c.genders.includes("any") || c.genders.includes(profile.gender);
    checks.push({
      label: "Gender",
      passed: genderMatch,
      near: false,
      detail: genderMatch
        ? c.genders.includes("any")
          ? "Open to all genders"
          : `Dedicated for ${profile.gender} applicants`
        : `Reserved for ${c.genders.join(", ")} students`
    });
    if (!genderMatch) hardFailed++;

    // 7. State / Domicile
    const stateMatch =
      c.states.includes("all") ||
      profile.state === "All India" ||
      c.states.includes(profile.state);
    const stateNear =
      !c.states.includes("all") &&
      profile.state !== "All India" &&
      !c.states.includes(profile.state);
    checks.push({
      label: "State Domicile",
      passed: c.states.includes("all") || c.states.includes(profile.state),
      near: profile.state === "All India" && !c.states.includes("all"),
      detail: c.states.includes("all")
        ? "All-India Central / Pan-India eligibility"
        : c.states.includes(profile.state)
          ? `${profile.state} domicile matched`
          : profile.state === "All India"
            ? `Requires ${c.states.join(", ")} domicile`
            : `Only for ${c.states.join(", ")} residents`
    });
    if (!stateMatch) {
      hardFailed++;
    } else if (profile.state === "All India" && !c.states.includes("all")) {
      softMissed++;
    }

    // 8. Institution Type
    const instMatch = c.institutionTypes.includes(profile.institutionType);
    checks.push({
      label: "Institution Type",
      passed: instMatch,
      near: false,
      detail: instMatch
        ? `${INSTITUTION_LABELS[profile.institutionType]} covered`
        : `Requires: ${c.institutionTypes.map((i) => INSTITUTION_LABELS[i]).join(", ")}`
    });
    if (!instMatch) hardFailed++;

    // 9. Special Criteria (only add check row if scheme requires them)
    if (c.requirePwd) {
      checks.push({
        label: "Disability (PwD ≥40%)",
        passed: profile.isPwd,
        near: false,
        detail: profile.isPwd
          ? "PwD ≥40% criterion met"
          : "Requires ≥40% benchmark disability (UDID)"
      });
      if (!profile.isPwd) hardFailed++;
    }

    if (c.requireSingleGirl) {
      checks.push({
        label: "Single Girl Child",
        passed: profile.isSingleGirl,
        near: false,
        detail: profile.isSingleGirl
          ? "Single Girl Child status confirmed"
          : "Only for Single Girl Child"
      });
      if (!profile.isSingleGirl) hardFailed++;
    }

    if (c.requireFirstGen) {
      checks.push({
        label: "First-Gen Learner",
        passed: profile.isFirstGen,
        near: false,
        detail: profile.isFirstGen
          ? "First-Generation College Student matched"
          : "Requires First-Generation Graduate status"
      });
      if (!profile.isFirstGen) hardFailed++;
    }

    if (c.requireHosteller) {
      checks.push({
        label: "Hosteller Status",
        passed: profile.isHosteller,
        near: !profile.isHosteller,
        detail: profile.isHosteller
          ? "Hostel / Outstation residence matched"
          : "Requires staying in recognized Hostel / PG"
      });
      if (!profile.isHosteller) softMissed++;
    }

    if (c.requireWorkerParent) {
      checks.push({
        label: "Worker / Farmer Parent",
        passed: profile.isWorkerParent,
        near: false,
        detail: profile.isWorkerParent
          ? "Registered Labour / Farmer ward matched"
          : "Requires parent BOCW / e-Shram / Farmer ID"
      });
      if (!profile.isWorkerParent) hardFailed++;
    }

    const passedCount = checks.filter((ck) => ck.passed).length;
    const score = Math.round((passedCount / checks.length) * 100);

    let status = "ineligible";
    if (hardFailed === 0 && softMissed === 0) {
      status = "eligible";
    } else if (hardFailed === 0 && softMissed > 0) {
      status = "near";
    } else if (hardFailed === 1 && softMissed === 0 && checks.length >= 8) {
      // Allow single non-demographic gap like marks/income slight miss or stream mismatch?
      // Keep strict demographic/category rules ineligible to avoid misleading matches.
      const failedCheck = checks.find((ck) => !ck.passed && !ck.near);
      const strictLabels = [
        "Education Level",
        "Field of Study",
        "Social Category",
        "Gender",
        "Disability (PwD ≥40%)",
        "Single Girl Child",
        "Worker / Farmer Parent",
        "State Domicile"
      ];
      if (failedCheck && !strictLabels.includes(failedCheck.label)) {
        status = "near";
      }
    }

    return {
      scheme,
      status,
      score,
      checks,
      passedCount,
      totalChecks: checks.length,
      daysUntilDeadline: daysBetween(scheme.deadline)
    };
  }

  function evaluateAll(schemes, profile) {
    return schemes.map((scheme) => evaluateScheme(scheme, profile));
  }

  return {
    evaluateScheme,
    evaluateAll,
    formatINR,
    LEVEL_LABELS,
    STREAM_LABELS,
    CATEGORY_LABELS,
    INSTITUTION_LABELS
  };
})();
