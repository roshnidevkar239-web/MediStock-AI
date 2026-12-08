/* ==========================================================================
   MediStock AI — Simulated Medicine Supply Dashboard Logic
   All inventory records, facility metrics, and historical movement logs
   below are simulated for UI demonstration purposes.
   ========================================================================== */

(function () {
  "use strict";

  const NEAR_EXPIRY_DAYS = 60;

  // Helper to generate ISO date strings relative to today so expiry demos stay current
  function daysFromToday(offsetDays) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split("T")[0];
  }

  // Simulated healthcare facilities
  const facilities = [
    {
      id: "metro-general",
      name: "Metro General Hospital",
      type: "Acute Care • 420 Beds",
      region: "Central District"
    },
    {
      id: "st-jude",
      name: "St. Jude Regional Clinic",
      type: "Outpatient & Urgent • 140 Beds",
      region: "North Metro"
    },
    {
      id: "harborview",
      name: "Harborview Medical Center",
      type: "Trauma & ICU • 310 Beds",
      region: "East Waterfront"
    },
    {
      id: "oakridge",
      name: "Oakridge Community Pharmacy",
      type: "Regional Dispensing Hub",
      region: "West Valley"
    }
  ];

  // Simulated medicine inventory dataset (18 realistic items)
  let inventory = [
    {
      id: 1,
      name: "Amoxicillin 500mg Capsules",
      sku: "MED-1042",
      batch: "BCH-2409A",
      category: "Antibiotics",
      facilityId: "metro-general",
      stock: 420,
      reorderLevel: 180,
      unit: "boxes",
      expiryDate: daysFromToday(210),
      dailyUsageHistory: [16, 18, 17, 15, 19, 17, 17]
    },
    {
      id: 2,
      name: "Insulin Glargine 100U/mL Pen",
      sku: "MED-2018",
      batch: "BCH-2411C",
      category: "Endocrine",
      facilityId: "metro-general",
      stock: 32,
      reorderLevel: 90,
      unit: "packs",
      expiryDate: daysFromToday(24),
      dailyUsageHistory: [11, 12, 11, 13, 12, 11, 12]
    },
    {
      id: 3,
      name: "Epinephrine 1mg/mL Injection",
      sku: "MED-3091",
      batch: "BCH-2407E",
      category: "Emergency / ICU",
      facilityId: "harborview",
      stock: 18,
      reorderLevel: 75,
      unit: "vials",
      expiryDate: daysFromToday(115),
      dailyUsageHistory: [7, 8, 6, 8, 7, 9, 7]
    },
    {
      id: 4,
      name: "Ceftriaxone 1g IV Vial",
      sku: "MED-1088",
      batch: "BCH-2408B",
      category: "Antibiotics",
      facilityId: "harborview",
      stock: 64,
      reorderLevel: 120,
      unit: "vials",
      expiryDate: daysFromToday(41),
      dailyUsageHistory: [10, 11, 12, 10, 11, 12, 11]
    },
    {
      id: 5,
      name: "Normal Saline 0.9% 1000mL",
      sku: "MED-5004",
      batch: "BCH-2412N",
      category: "IV Fluids",
      facilityId: "metro-general",
      stock: 680,
      reorderLevel: 250,
      unit: "bags",
      expiryDate: daysFromToday(320),
      dailyUsageHistory: [28, 32, 30, 29, 31, 30, 30]
    },
    {
      id: 6,
      name: "Heparin Sodium 5000U/mL",
      sku: "MED-4012",
      batch: "BCH-2405H",
      category: "Cardiovascular",
      facilityId: "harborview",
      stock: 145,
      reorderLevel: 100,
      unit: "vials",
      expiryDate: daysFromToday(19),
      dailyUsageHistory: [12, 11, 13, 12, 10, 12, 11]
    },
    {
      id: 7,
      name: "Metformin HCl 850mg Tablets",
      sku: "MED-2055",
      batch: "BCH-2410M",
      category: "Endocrine",
      facilityId: "oakridge",
      stock: 510,
      reorderLevel: 200,
      unit: "bottles",
      expiryDate: daysFromToday(275),
      dailyUsageHistory: [20, 22, 19, 21, 20, 22, 21]
    },
    {
      id: 8,
      name: "Atorvastatin 20mg Tablets",
      sku: "MED-4039",
      batch: "BCH-2409T",
      category: "Cardiovascular",
      facilityId: "st-jude",
      stock: 95,
      reorderLevel: 110,
      unit: "boxes",
      expiryDate: daysFromToday(165),
      dailyUsageHistory: [15, 14, 16, 15, 14, 15, 16]
    },
    {
      id: 9,
      name: "Vancomycin 1g Powder for IV",
      sku: "MED-1102",
      batch: "BCH-2406V",
      category: "Antibiotics",
      facilityId: "metro-general",
      stock: 0,
      reorderLevel: 60,
      unit: "vials",
      expiryDate: daysFromToday(92),
      dailyUsageHistory: [8, 9, 7, 8, 9, 8, 7]
    },
    {
      id: 10,
      name: "Paracetamol 10mg/mL IV Infusion",
      sku: "MED-6011",
      batch: "BCH-2411P",
      category: "Analgesics",
      facilityId: "st-jude",
      stock: 210,
      reorderLevel: 120,
      unit: "bottles",
      expiryDate: daysFromToday(52),
      dailyUsageHistory: [16, 17, 15, 18, 16, 17, 16]
    },
    {
      id: 11,
      name: "Norepinephrine Bitartrate 4mg/4mL",
      sku: "MED-3110",
      batch: "BCH-2408R",
      category: "Emergency / ICU",
      facilityId: "harborview",
      stock: 28,
      reorderLevel: 65,
      unit: "ampoules",
      expiryDate: daysFromToday(142),
      dailyUsageHistory: [5, 6, 5, 5, 6, 5, 5]
    },
    {
      id: 12,
      name: "Azithromycin 250mg Pack",
      sku: "MED-1067",
      batch: "BCH-2407Z",
      category: "Antibiotics",
      facilityId: "oakridge",
      stock: 72,
      reorderLevel: 95,
      unit: "packs",
      expiryDate: daysFromToday(29),
      dailyUsageHistory: [14, 15, 13, 14, 15, 14, 13]
    },
    {
      id: 13,
      name: "Ringer's Lactate 500mL",
      sku: "MED-5019",
      batch: "BCH-2412L",
      category: "IV Fluids",
      facilityId: "st-jude",
      stock: 340,
      reorderLevel: 150,
      unit: "bags",
      expiryDate: daysFromToday(290),
      dailyUsageHistory: [16, 15, 17, 16, 15, 16, 17]
    },
    {
      id: 14,
      name: "Morphine Sulfate 10mg/mL",
      sku: "MED-6044",
      batch: "BCH-2406S",
      category: "Analgesics",
      facilityId: "harborview",
      stock: 112,
      reorderLevel: 80,
      unit: "ampoules",
      expiryDate: daysFromToday(48),
      dailyUsageHistory: [9, 10, 9, 8, 10, 9, 9]
    },
    {
      id: 15,
      name: "Enoxaparin Sodium 40mg Syringe",
      sku: "MED-4081",
      batch: "BCH-2410X",
      category: "Cardiovascular",
      facilityId: "oakridge",
      stock: 36,
      reorderLevel: 85,
      unit: "boxes",
      expiryDate: daysFromToday(130),
      dailyUsageHistory: [12, 13, 11, 13, 12, 12, 13]
    },
    {
      id: 16,
      name: "Ondansetron 4mg/2mL Injection",
      sku: "MED-3049",
      batch: "BCH-2409Q",
      category: "Emergency / ICU",
      facilityId: "st-jude",
      stock: 195,
      reorderLevel: 90,
      unit: "vials",
      expiryDate: daysFromToday(188),
      dailyUsageHistory: [10, 9, 11, 10, 9, 10, 11]
    },
    {
      id: 17,
      name: "Dextrose 5% in Water 1000mL",
      sku: "MED-5033",
      batch: "BCH-2408D",
      category: "IV Fluids",
      facilityId: "oakridge",
      stock: 260,
      reorderLevel: 140,
      unit: "bags",
      expiryDate: daysFromToday(11),
      dailyUsageHistory: [21, 20, 22, 19, 21, 20, 21]
    },
    {
      id: 18,
      name: "Ketorolac Tromethamine 30mg/mL",
      sku: "MED-6080",
      batch: "BCH-2411K",
      category: "Analgesics",
      facilityId: "metro-general",
      stock: 164,
      reorderLevel: 100,
      unit: "vials",
      expiryDate: daysFromToday(220),
      dailyUsageHistory: [8, 9, 8, 7, 8, 9, 8]
    },
    {
      id: 19,
      name: "Insulin Glargine 100U/mL Pen",
      sku: "MED-2018-O",
      batch: "BCH-2412G",
      category: "Endocrine",
      facilityId: "oakridge",
      stock: 280,
      reorderLevel: 80,
      unit: "packs",
      expiryDate: daysFromToday(190),
      dailyUsageHistory: [8, 7, 9, 8, 8, 7, 8]
    },
    {
      id: 20,
      name: "Epinephrine 1mg/mL Injection",
      sku: "MED-3091-M",
      batch: "BCH-2409E",
      category: "Emergency / ICU",
      facilityId: "metro-general",
      stock: 210,
      reorderLevel: 65,
      unit: "vials",
      expiryDate: daysFromToday(28),
      dailyUsageHistory: [6, 5, 6, 7, 6, 5, 6]
    },
    {
      id: 21,
      name: "Vancomycin 1g Powder for IV",
      sku: "MED-1102-S",
      batch: "BCH-2410V",
      category: "Antibiotics",
      facilityId: "st-jude",
      stock: 155,
      reorderLevel: 50,
      unit: "vials",
      expiryDate: daysFromToday(150),
      dailyUsageHistory: [4, 5, 4, 4, 5, 4, 4]
    },
    {
      id: 22,
      name: "Azithromycin 250mg Pack",
      sku: "MED-1067-S",
      batch: "BCH-2411Z",
      category: "Antibiotics",
      facilityId: "st-jude",
      stock: 240,
      reorderLevel: 70,
      unit: "packs",
      expiryDate: daysFromToday(175),
      dailyUsageHistory: [6, 7, 6, 6, 7, 6, 6]
    },
    {
      id: 23,
      name: "Ceftriaxone 1g IV Vial",
      sku: "MED-1088-O",
      batch: "BCH-2408C",
      category: "Antibiotics",
      facilityId: "oakridge",
      stock: 290,
      reorderLevel: 90,
      unit: "vials",
      expiryDate: daysFromToday(38),
      dailyUsageHistory: [7, 8, 7, 8, 7, 8, 7]
    },
    {
      id: 24,
      name: "Enoxaparin Sodium 40mg Syringe",
      sku: "MED-4081-M",
      batch: "BCH-2411X",
      category: "Cardiovascular",
      facilityId: "metro-general",
      stock: 225,
      reorderLevel: 75,
      unit: "boxes",
      expiryDate: daysFromToday(210),
      dailyUsageHistory: [7, 6, 7, 7, 6, 7, 6]
    }
  ];

  // Simulated supplier lead times (days) by therapeutic category
  const categoryLeadTimeDays = {
    Antibiotics: 3,
    "IV Fluids": 3,
    "Emergency / ICU": 4,
    Endocrine: 5,
    Analgesics: 5,
    Cardiovascular: 6
  };

  // Simulated inter-facility transportation lead time matrix (hours)
  const transitHoursMatrix = {
    "metro-general": { "metro-general": 0, harborview: 4, "st-jude": 6, oakridge: 10 },
    harborview: { "metro-general": 4, harborview: 0, "st-jude": 8, oakridge: 14 },
    "st-jude": { "metro-general": 6, harborview: 8, "st-jude": 0, oakridge: 9 },
    oakridge: { "metro-general": 10, harborview: 14, "st-jude": 9, oakridge: 0 }
  };

  // Track human authorization status for transfer proposals (never auto-executed)
  const proposalStatuses = {};

  // Historical simulated 6-month movement log (no AI forecasting)
  const historicalMovementLog = [
    { month: "Jul", dispensed: 2480, restocked: 2650 },
    { month: "Aug", dispensed: 2710, restocked: 2540 },
    { month: "Sep", dispensed: 2590, restocked: 2820 },
    { month: "Oct", dispensed: 2940, restocked: 2790 },
    { month: "Nov", dispensed: 3120, restocked: 3250 },
    { month: "Dec", dispensed: 2890, restocked: 2980 }
  ];

  // Application State
  const state = {
    view: "overview",
    chartMode: "category",
    search: "",
    facility: "all",
    category: "all",
    status: "all",
    sort: "status-priority",
    alertSeverity: "all",
    predFacility: "all",
    predRisk: "all",
    decisionFacility: "all",
    decisionType: "all",
    redistFacility: "all",
    redistPriority: "all",
    procFacility: "all",
    procPriority: "all",
    expiryFacility: "all",
    expiryWindow: "90"
  };

  // DOM References
  const el = {
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    closeSidebarBtn: document.getElementById("close-sidebar-btn"),
    navItems: document.querySelectorAll(".nav-item[data-view]"),
    navPredictiveBadge: document.getElementById("nav-predictive-badge"),
    navDecisionsBadge: document.getElementById("nav-decisions-badge"),
    navRedistributionBadge: document.getElementById("nav-redistribution-badge"),
    navProcurementBadge: document.getElementById("nav-procurement-badge"),
    viewTitle: document.getElementById("view-title"),
    viewSubtitle: document.getElementById("view-subtitle"),
    globalSearch: document.getElementById("global-search"),
    facilityFilter: document.getElementById("facility-filter"),
    activeFilterBar: document.getElementById("active-filter-bar"),
    activeFilterText: document.getElementById("active-filter-text"),
    clearFacilityFilterBtn: document.getElementById("clear-facility-filter-btn"),
    exportCsvBtn: document.getElementById("export-csv-btn"),
    addItemBtn: document.getElementById("add-item-btn"),
    kpiSection: document.getElementById("kpi-section"),
    kpiTotalMedicines: document.getElementById("kpi-total-medicines"),
    kpiTotalUnits: document.getElementById("kpi-total-units"),
    kpiLowStock: document.getElementById("kpi-low-stock"),
    kpiLowStockSub: document.getElementById("kpi-low-stock-sub"),
    kpiNearExpiry: document.getElementById("kpi-near-expiry"),
    kpiNearExpirySub: document.getElementById("kpi-near-expiry-sub"),
    kpiCriticalAlerts: document.getElementById("kpi-critical-alerts"),
    kpiFacilitiesActive: document.getElementById("kpi-facilities-active"),
    analyticsAlertsSection: document.getElementById("analytics-alerts-section"),
    chartsCard: document.getElementById("charts-card"),
    alertsCard: document.getElementById("alerts-card"),
    chartTabBtns: document.querySelectorAll(".seg-btn[data-chart]"),
    chartContainer: document.getElementById("chart-container"),
    chartLegend: document.getElementById("chart-legend"),
    chartTooltip: document.getElementById("chart-tooltip"),
    alertSeverityFilter: document.getElementById("alert-severity-filter"),
    stockoutAlertList: document.getElementById("stockout-alert-list"),
    predictiveSection: document.getElementById("predictive-section"),
    predFacilityFilter: document.getElementById("pred-facility-filter"),
    predRiskFilter: document.getElementById("pred-risk-filter"),
    predWithin7Banner: document.getElementById("pred-within-7-banner"),
    predRiskCounts: document.getElementById("pred-risk-counts"),
    predFacilitySummary: document.getElementById("pred-facility-summary"),
    predictiveTableBody: document.getElementById("predictive-table-body"),
    predictiveEmptyState: document.getElementById("predictive-empty-state"),
    predResetFiltersBtn: document.getElementById("pred-reset-filters-btn"),
    decisionSection: document.getElementById("decision-section"),
    decisionFacilityFilter: document.getElementById("decision-facility-filter"),
    decisionTypeFilter: document.getElementById("decision-type-filter"),
    decisionCardsGrid: document.getElementById("decision-cards-grid"),
    decisionEmptyState: document.getElementById("decision-empty-state"),
    redistributionSection: document.getElementById("redistribution-section"),
    redistFacilityFilter: document.getElementById("redist-facility-filter"),
    redistPriorityFilter: document.getElementById("redist-priority-filter"),
    redistributionSummaryStrip: document.getElementById("redistribution-summary-strip"),
    redistributionTableBody: document.getElementById("redistribution-table-body"),
    redistributionEmptyState: document.getElementById("redistribution-empty-state"),
    procurementSection: document.getElementById("procurement-section"),
    procFacilityFilter: document.getElementById("proc-facility-filter"),
    procPriorityFilter: document.getElementById("proc-priority-filter"),
    procurementSummaryStrip: document.getElementById("procurement-summary-strip"),
    procurementTableBody: document.getElementById("procurement-table-body"),
    procurementEmptyState: document.getElementById("procurement-empty-state"),
    facilitiesSection: document.getElementById("facilities-section"),
    facilityCardsGrid: document.getElementById("facility-cards-grid"),
    expirySection: document.getElementById("expiry-section"),
    expiryFacilityFilter: document.getElementById("expiry-facility-filter"),
    expiryWindowFilter: document.getElementById("expiry-window-filter"),
    expiryFacilitySummary: document.getElementById("expiry-facility-summary"),
    expiryBucketsGrid: document.getElementById("expiry-buckets-grid"),
    expiryTableBody: document.getElementById("expiry-table-body"),
    inventorySection: document.getElementById("inventory-section"),
    inventoryCountBadge: document.getElementById("inventory-count-badge"),
    categoryFilter: document.getElementById("category-filter"),
    statusFilter: document.getElementById("status-filter"),
    sortSelect: document.getElementById("sort-select"),
    inventoryTableBody: document.getElementById("inventory-table-body"),
    inventoryEmptyState: document.getElementById("inventory-empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    navAlertBadge: document.getElementById("nav-alert-badge"),
    navExpiryBadge: document.getElementById("nav-expiry-badge"),
    modal: document.getElementById("item-modal"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    toastContainer: document.getElementById("toast-container")
  };

  // ========================================================================
  // Pure Helpers & Calculations
  // ========================================================================

  function getFacilityById(id) {
    return facilities.find((f) => f.id === id) || { name: id, type: "" };
  }

  function getDaysUntilExpiry(isoDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(isoDate + "T00:00:00");
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function getStockStatus(item) {
    const { riskLevel } = getPrediction(item);
    if (riskLevel === "Critical") return "Critical";
    if (riskLevel === "High" || riskLevel === "Moderate") return "Low Stock";
    return "Optimal";
  }

  function isNearExpiry(item) {
    return getDaysUntilExpiry(item.expiryDate) <= NEAR_EXPIRY_DAYS;
  }

  // ========================================================================
  // Unified Restock & Predictive Stockout Calculations (Simulated Data)
  // ========================================================================

  function getAverageDailyConsumption(item) {
    const history = Array.isArray(item.dailyUsageHistory) && item.dailyUsageHistory.length > 0
      ? item.dailyUsageHistory
      : [Math.max(1, Math.round(item.reorderLevel / 10))];
    const total = history.reduce((sum, val) => sum + val, 0);
    return total / history.length;
  }

  function getRecommendedRestockQty(item, avgDaily = getAverageDailyConsumption(item)) {
    return Math.max(0, Math.ceil(avgDaily * 21 - item.stock));
  }

  function getPrediction(item) {
    const avgDaily = getAverageDailyConsumption(item);
    const daysRemaining = avgDaily > 0 ? item.stock / avgDaily : 999;

    let riskLevel = "Safe";
    let riskRank = 3;
    let badgeClass = "badge-optimal";

    if (item.stock === 0 || daysRemaining <= 3) {
      riskLevel = "Critical";
      riskRank = 0;
      badgeClass = "badge-critical";
    } else if (daysRemaining <= 7) {
      riskLevel = "High";
      riskRank = 1;
      badgeClass = "badge-high";
    } else if (daysRemaining <= 15) {
      riskLevel = "Moderate";
      riskRank = 2;
      badgeClass = "badge-moderate";
    }

    const offsetDays = Math.max(0, Math.round(daysRemaining));
    const stockoutDateIso = daysFromToday(offsetDays);
    const stockoutLabel = item.stock === 0 ? "Depleted Today" : formatDate(stockoutDateIso);

    // Shared 21-day target buffer formula across all modules
    const recommendedOrder = getRecommendedRestockQty(item, avgDaily);

    let recommendation = `Adequate buffer (>15 days). Maintain routine weekly review.`;
    if (riskLevel === "Critical") {
      recommendation = `Urgent (0–3d): Restock +${recommendedOrder} ${item.unit} to restore 21-day target buffer, or transfer surplus immediately.`;
    } else if (riskLevel === "High") {
      recommendation = `High Risk (4–7d): Schedule +${recommendedOrder} ${item.unit} within 48 hours to restore 21-day target buffer.`;
    } else if (riskLevel === "Moderate") {
      recommendation = `Moderate (8–15d): Queue +${recommendedOrder} ${item.unit} in next procurement cycle for 21-day target buffer.`;
    }

    return {
      avgDaily,
      daysRemaining,
      daysLabel: item.stock === 0 ? "0.0 days" : `${daysRemaining.toFixed(1)} days`,
      stockoutDateIso,
      stockoutLabel,
      within7Days: daysRemaining <= 7,
      riskLevel,
      riskRank,
      badgeClass,
      recommendedOrder,
      recommendation
    };
  }

  function getConsumptionTrendPct(item) {
    const history = Array.isArray(item.dailyUsageHistory) ? item.dailyUsageHistory : [];
    if (history.length < 4) return 0;
    const split = Math.floor(history.length / 2);
    const early = history.slice(0, split);
    const recent = history.slice(split);
    const earlyAvg = early.reduce((s, v) => s + v, 0) / early.length;
    const recentAvg = recent.reduce((s, v) => s + v, 0) / recent.length;
    if (earlyAvg === 0) return 0;
    return ((recentAvg - earlyAvg) / earlyAvg) * 100;
  }

  function getSupplierLeadTimeDays(item) {
    return item.supplierLeadTimeDays || categoryLeadTimeDays[item.category] || 4;
  }

  function getTransitHours(fromFacId, toFacId) {
    if (transitHoursMatrix[fromFacId] && typeof transitHoursMatrix[fromFacId][toFacId] === "number") {
      return transitHoursMatrix[fromFacId][toFacId];
    }
    return 12;
  }

  // ========================================================================
  // Smart Resource Redistribution Engine (Proposal-Only, Never Auto-Executed)
  // ========================================================================

  function generateRedistributionProposals() {
    const proposals = [];

    const shortages = inventory
      .map((item) => ({ item, pred: getPrediction(item) }))
      .filter(({ pred }) => pred.daysRemaining <= 15)
      .sort((a, b) => a.pred.daysRemaining - b.pred.daysRemaining);

    const surplusPool = inventory
      .map((item) => {
        const pred = getPrediction(item);
        const daysToExpiry = getDaysUntilExpiry(item.expiryDate);
        const safetyReserve = Math.ceil(pred.avgDaily * 15);
        const availableSurplus = Math.max(0, item.stock - safetyReserve);
        return {
          item,
          pred,
          daysToExpiry,
          availableSurplus,
          remainingPool: availableSurplus
        };
      })
      .filter((s) => s.pred.daysRemaining > 18 && s.availableSurplus >= 10 && s.daysToExpiry > 15);

    shortages.forEach(({ item: target, pred: targetPred }) => {
      const targetNeed = Math.max(1, Math.ceil(targetPred.avgDaily * 14 - target.stock));
      let remainingNeed = targetNeed;

      const candidates = surplusPool
        .filter((s) =>
          s.item.name.toLowerCase() === target.name.toLowerCase() &&
          s.item.facilityId !== target.facilityId &&
          s.remainingPool >= 10
        )
        .map((s) => {
          const transitHours = getTransitHours(s.item.facilityId, target.facilityId);
          const transitDays = transitHours / 24;
          const usableShelfLife = s.daysToExpiry - transitDays;
          const isExpirySaving = s.daysToExpiry <= NEAR_EXPIRY_DAYS;
          return { s, transitHours, transitDays, usableShelfLife, isExpirySaving };
        })
        .filter((c) => c.usableShelfLife > 7)
        .sort((a, b) => {
          // Prioritize near-expiry batches first (FEFO), then fastest transit
          if (a.isExpirySaving !== b.isExpirySaving) return a.isExpirySaving ? -1 : 1;
          return a.transitHours - b.transitHours;
        });

      candidates.forEach((c) => {
        if (remainingNeed <= 0 || c.s.remainingPool < 10) return;
        const transferQty = Math.min(remainingNeed, c.s.remainingPool);
        c.s.remainingPool -= transferQty;
        remainingNeed -= transferQty;

        const proposalId = `prop-${c.s.item.id}-to-${target.id}`;
        if (!proposalStatuses[proposalId]) {
          proposalStatuses[proposalId] = "Pending Authorization";
        }

        const arrivesBeforeStockout = c.transitDays < Math.max(0.1, targetPred.daysRemaining);
        proposals.push({
          id: proposalId,
          medicineName: target.name,
          category: target.category,
          unit: target.unit,
          sourceItem: c.s.item,
          targetItem: target,
          sourceFacility: getFacilityById(c.s.item.facilityId),
          targetFacility: getFacilityById(target.facilityId),
          targetRisk: targetPred.riskLevel,
          targetDaysRemaining: targetPred.daysRemaining,
          transferQty,
          transitHours: c.transitHours,
          transitDays: c.transitDays,
          sourceExpiryDays: c.s.daysToExpiry,
          isExpirySaving: c.isExpirySaving,
          arrivesBeforeStockout,
          status: proposalStatuses[proposalId]
        });
      });
    });

    return proposals;
  }

  // ========================================================================
  // Intelligent Procurement Planning Engine
  // ========================================================================

  function generateProcurementPlan(proposals) {
    const inboundByTargetId = {};
    proposals.forEach((p) => {
      if (p.status !== "Declined") {
        inboundByTargetId[p.targetItem.id] = (inboundByTargetId[p.targetItem.id] || 0) + p.transferQty;
      }
    });

    const plan = [];
    inventory.forEach((item) => {
      const pred = getPrediction(item);
      const leadTimeDays = getSupplierLeadTimeDays(item);
      const trendPct = getConsumptionTrendPct(item);
      const reorderTrigger = pred.avgDaily * leadTimeDays + item.reorderLevel * 0.5;

      if (pred.daysRemaining > 15 && pred.recommendedOrder === 0) {
        return;
      }

      const planningHorizonDays = 21;
      const baseRecommendedQty = pred.recommendedOrder; // Shared 21-day target buffer formula
      const leadTimeBufferUnits = Math.ceil(pred.avgDaily * leadTimeDays);
      const expectedDemand = Math.ceil(pred.avgDaily * (planningHorizonDays + leadTimeDays));
      const inboundTransferQty = inboundByTargetId[item.id] || 0;
      const adjustedVendorOrderQty = Math.max(0, baseRecommendedQty + leadTimeBufferUnits - inboundTransferQty);

      if (baseRecommendedQty <= 0 && pred.daysRemaining > 7) {
        return;
      }

      const isExpedite = pred.daysRemaining <= leadTimeDays && inboundTransferQty === 0;
      const priority = isExpedite ? "Expedite" : "Standard Reorder";
      const trendText = trendPct >= 3
        ? `+${trendPct.toFixed(1)}% rising`
        : trendPct <= -3
        ? `${trendPct.toFixed(1)}% easing`
        : "steady";

      let reason = `21-day target buffer needs +${baseRecommendedQty} ${item.unit} (${item.stock} on hand, ${pred.daysLabel} at ${pred.avgDaily.toFixed(1)}/day, ${trendText} trend).`;
      reason += ` Supplier lead-time adjustment (+${leadTimeDays}d): +${leadTimeBufferUnits} ${item.unit}.`;
      if (inboundTransferQty > 0) {
        reason += ` Pending redistribution offset: -${inboundTransferQty} ${item.unit}. Net adjusted vendor PO: +${adjustedVendorOrderQty} ${item.unit}.`;
      } else if (isExpedite) {
        reason += ` Runway is shorter than vendor lead time with no partner surplus — expedite net vendor PO of +${adjustedVendorOrderQty} ${item.unit}.`;
      } else {
        reason += ` Net adjusted vendor PO: +${adjustedVendorOrderQty} ${item.unit}.`;
      }

      plan.push({
        item,
        facility: getFacilityById(item.facilityId),
        pred,
        leadTimeDays,
        leadTimeBufferUnits,
        trendPct,
        trendText,
        expectedDemand,
        inboundTransferQty,
        recommendedQty: baseRecommendedQty,
        adjustedVendorOrderQty,
        priority,
        reason
      });
    });

    return plan.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority === "Expedite" ? -1 : 1;
      return a.pred.daysRemaining - b.pred.daysRemaining;
    });
  }

  // ========================================================================
  // Medicine Expiry Intelligence Analysis
  // ========================================================================

  function getExpiryAnalysis(item, proposals) {
    const daysToExpiry = getDaysUntilExpiry(item.expiryDate);
    const pred = getPrediction(item);
    const projectedConsumed = Math.floor(pred.avgDaily * Math.max(0, daysToExpiry));
    const wastageRiskUnits = Math.max(0, item.stock - projectedConsumed);
    const matchedTransfer = proposals.find((p) => p.sourceItem.id === item.id && p.status !== "Declined");

    let urgency = "Safe";
    if (daysToExpiry <= 30) urgency = "Urgent";
    else if (daysToExpiry <= 60) urgency = "Warning";
    else if (daysToExpiry <= 90) urgency = "Watch";

    let action = "Standard FEFO shelf rotation; projected to dispense before expiry.";
    if (matchedTransfer) {
      action = `Redistribute ${matchedTransfer.transferQty} ${item.unit} to ${matchedTransfer.targetFacility.name} before expiry (FEFO match).`;
    } else if (wastageRiskUnits > 0) {
      action = `Prioritize FEFO dispensing & reallocate ~${wastageRiskUnits} excess ${item.unit} via regional exchange or vendor return.`;
    } else if (daysToExpiry <= 30) {
      action = "Urgent FEFO check: inspect batch integrity and prioritize front-of-shelf dispensing.";
    }

    return {
      item,
      daysToExpiry,
      urgency,
      wastageRiskUnits,
      matchedTransfer,
      action
    };
  }

  // ========================================================================
  // AI Decision Intelligence Synthesis
  // ========================================================================

  function generateDecisionInsights(proposals, procurementPlan) {
    const decisions = [];

    inventory.forEach((item) => {
      const pred = getPrediction(item);
      const expiry = getExpiryAnalysis(item, proposals);
      const leadTimeDays = getSupplierLeadTimeDays(item);
      const trendPct = getConsumptionTrendPct(item);
      const fac = getFacilityById(item.facilityId);
      const inbound = proposals.filter((p) => p.targetItem.id === item.id && p.status !== "Declined");
      const outbound = proposals.find((p) => p.sourceItem.id === item.id && p.status !== "Declined");
      const poItem = procurementPlan.find((p) => p.item.id === item.id);

      const hasShortageRisk = pred.daysRemaining <= 15;
      const hasExpiryRisk = expiry.daysToExpiry <= NEAR_EXPIRY_DAYS && (expiry.wastageRiskUnits > 0 || Boolean(outbound));

      if (!hasShortageRisk && !hasExpiryRisk) return;

      let decisionType = "Procure";
      let badgeClass = "badge-navy";
      let whyCause = "";
      let recommendation = "";
      let affectedText = fac.name;
      let actionTarget = { kind: "inspect", id: item.id, label: "Inspect Batch" };

      if (inbound.length > 0) {
        const primary = inbound[0];
        decisionType = "Redistribute";
        badgeClass = "badge-teal";
        affectedText = `${fac.name} (Shortage) &larr; ${primary.sourceFacility.name} (Surplus)`;
        whyCause = `${fac.name} has ${item.stock} ${item.unit} (${pred.daysLabel}) at ${pred.avgDaily.toFixed(1)}/day demand, shorter than the ${leadTimeDays}-day vendor lead time.`;
        const poExtra = poItem
          ? ` (with +${poItem.leadTimeBufferUnits} ${item.unit} ${leadTimeDays}d lead-time allowance &minus; ${poItem.inboundTransferQty} transfer = +${poItem.adjustedVendorOrderQty} net vendor PO)`
          : "";
        recommendation = `21-day target buffer requires +${pred.recommendedOrder} ${item.unit}. Propose transfer of ${primary.transferQty} ${item.unit} from ${primary.sourceFacility.name} (${primary.transitHours}h simulated transit${primary.isExpirySaving ? `, saving near-expiry stock in ${primary.sourceExpiryDays}d` : ""})${poExtra}.`;
        actionTarget = { kind: "proposal", id: primary.id, label: "Review Transfer Proposal" };
      } else if (hasExpiryRisk && !hasShortageRisk) {
        decisionType = "Expiry Action";
        badgeClass = "badge-expiry";
        affectedText = outbound ? `${fac.name} (Surplus) &rarr; ${outbound.targetFacility.name}` : fac.name;
        whyCause = `Batch ${item.batch} expires in ${expiry.daysToExpiry} days with ${item.stock} ${item.unit} on hand; ~${expiry.wastageRiskUnits} ${item.unit} exceed projected local consumption.`;
        recommendation = expiry.action;
        if (outbound) {
          actionTarget = { kind: "proposal", id: outbound.id, label: "Review Expiry Transfer" };
        }
      } else if (poItem) {
        decisionType = "Procure";
        badgeClass = pred.riskLevel === "Critical" ? "badge-critical" : "badge-high";
        const trendNote = trendPct >= 3 ? ` with a +${trendPct.toFixed(1)}% rising 3-day consumption trend` : "";
        whyCause = `Stock is at ${item.stock} ${item.unit} (${pred.daysLabel} remaining)${trendNote}; no partner facility currently holds transferable surplus.`;
        recommendation = `21-day target buffer requires +${pred.recommendedOrder} ${item.unit}. Issue ${poItem.priority} vendor PO (net +${poItem.adjustedVendorOrderQty} ${item.unit} including +${poItem.leadTimeBufferUnits} ${item.unit} for ${leadTimeDays}d supplier lead time).`;
        actionTarget = { kind: "po", id: item.id, label: "Review Draft PO" };
      } else {
        return;
      }

      decisions.push({
        id: `dec-${item.id}`,
        item,
        facilityId: item.facilityId,
        decisionType,
        badgeClass,
        urgencyRank: pred.riskRank,
        daysRemaining: pred.daysRemaining,
        affectedText,
        whyCause,
        recommendation,
        actionTarget
      });
    });

    return decisions.sort((a, b) => a.urgencyRank - b.urgencyRank || a.daysRemaining - b.daysRemaining);
  }

  function formatDate(isoDate) {
    const d = new Date(isoDate + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFacilityScopedItems() {
    if (state.facility === "all") return inventory;
    return inventory.filter((item) => item.facilityId === state.facility);
  }

  function getFilteredInventory() {
    const query = state.search.trim().toLowerCase();
    const list = getFacilityScopedItems().filter((item) => {
      if (state.category !== "all" && item.category !== state.category) {
        return false;
      }
      if (state.status !== "all") {
        if (state.status === "near-expiry") {
          if (!isNearExpiry(item)) return false;
        } else if (getStockStatus(item) !== state.status) {
          return false;
        }
      }
      if (query) {
        const facilityName = getFacilityById(item.facilityId).name.toLowerCase();
        const matches =
          item.name.toLowerCase().includes(query) ||
          item.sku.toLowerCase().includes(query) ||
          item.batch.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          facilityName.toLowerCase().includes(query);
        if (!matches) return false;
      }
      return true;
    });

    const statusRank = { Critical: 0, "Low Stock": 1, Optimal: 2 };
    return list.slice().sort((a, b) => {
      if (state.sort === "name-asc") return a.name.localeCompare(b.name);
      if (state.sort === "stock-asc") return a.stock - b.stock;
      if (state.sort === "expiry-asc") {
        return getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate);
      }
      const rankDiff = statusRank[getStockStatus(a)] - statusRank[getStockStatus(b)];
      if (rankDiff !== 0) return rankDiff;
      return a.stock / Math.max(a.reorderLevel, 1) - b.stock / Math.max(b.reorderLevel, 1);
    });
  }

  // ========================================================================
  // Dropdown Population & View Switching
  // ========================================================================

  function populateSelectors() {
    const facilityDropdowns = [
      { elem: el.facilityFilter, defaultLabel: "All Facilities", val: state.facility },
      { elem: el.predFacilityFilter, defaultLabel: "All 4 Facilities", val: state.predFacility },
      { elem: el.decisionFacilityFilter, defaultLabel: "All 4 Facilities", val: state.decisionFacility },
      { elem: el.redistFacilityFilter, defaultLabel: "All Facilities", val: state.redistFacility },
      { elem: el.procFacilityFilter, defaultLabel: "All Facilities", val: state.procFacility },
      { elem: el.expiryFacilityFilter, defaultLabel: "All 4 Facilities", val: state.expiryFacility }
    ];

    facilityDropdowns.forEach(({ elem, defaultLabel, val }) => {
      if (!elem) return;
      elem.innerHTML = `<option value="all">${defaultLabel}</option>`;
      facilities.forEach((f) => {
        const opt = document.createElement("option");
        opt.value = f.id;
        opt.textContent = f.name;
        elem.appendChild(opt);
      });
      elem.value = val;
    });

    const categories = Array.from(new Set(inventory.map((i) => i.category))).sort();
    const prevCat = state.category;
    el.categoryFilter.innerHTML = '<option value="all">All Categories</option>';
    categories.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      el.categoryFilter.appendChild(opt);
    });
    el.categoryFilter.value = categories.includes(prevCat) ? prevCat : "all";
    state.category = el.categoryFilter.value;
  }

  function applyViewVisibility() {
    const viewMeta = {
      overview: {
        title: "Supply Overview",
        subtitle: "Consolidated medicine inventory across simulated healthcare facilities"
      },
      predictive: {
        title: "Predictive Stockout Intelligence",
        subtitle: "Estimated days remaining and stockout dates from simulated daily consumption"
      },
      decisions: {
        title: "AI Decision Intelligence",
        subtitle: "Explainable root-cause reasoning and action recommendations across simulated facilities"
      },
      redistribution: {
        title: "Smart Resource Redistribution",
        subtitle: "Surplus-to-shortage transfer proposals requiring authorized personnel sign-off"
      },
      procurement: {
        title: "Intelligent Procurement Planning",
        subtitle: "Purchase recommendations computed from trends, demand, stock, and supplier lead times"
      },
      inventory: {
        title: "Medicine Inventory",
        subtitle: "Searchable batch catalog, reorder thresholds, and manual stock adjustments"
      },
      alerts: {
        title: "Stockout Alerts",
        subtitle: "Medicines currently below reorder threshold or critically depleted"
      },
      facilities: {
        title: "Hospital Facilities",
        subtitle: "Facility-level supply health and simulated SKU distribution"
      },
      expiry: {
        title: "Medicine Expiry Intelligence",
        subtitle: "Approaching batch expirations, wastage risk estimates, and FEFO action guidance"
      }
    };

    const meta = viewMeta[state.view] || viewMeta.overview;
    el.viewTitle.textContent = meta.title;
    el.viewSubtitle.textContent = meta.subtitle;

    el.navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    const isOverview = state.view === "overview";
    el.kpiSection.hidden = !(isOverview || state.view === "inventory" || state.view === "alerts" || state.view === "predictive");
    el.analyticsAlertsSection.hidden = !(isOverview || state.view === "alerts");
    el.chartsCard.hidden = !isOverview;
    el.alertsCard.hidden = !(isOverview || state.view === "alerts");
    el.alertsCard.classList.toggle("expanded", state.view === "alerts");
    el.analyticsAlertsSection.classList.toggle("single-col", state.view === "alerts");
    el.predictiveSection.hidden = !(isOverview || state.view === "predictive");
    el.decisionSection.hidden = !(isOverview || state.view === "decisions");
    el.redistributionSection.hidden = !(isOverview || state.view === "redistribution");
    el.procurementSection.hidden = !(isOverview || state.view === "procurement");
    el.facilitiesSection.hidden = !(isOverview || state.view === "facilities");
    el.expirySection.hidden = !(isOverview || state.view === "expiry");
    el.inventorySection.hidden = !(isOverview || state.view === "inventory");

    // Active facility filter bar
    if (state.facility === "all") {
      el.activeFilterBar.hidden = true;
    } else {
      el.activeFilterBar.hidden = false;
      el.activeFilterText.textContent = `Showing simulated supply data for ${getFacilityById(state.facility).name}`;
    }
  }

  // ========================================================================
  // Render Functions
  // ========================================================================

  function renderKPIs(proposals, procurementPlan, decisions) {
    const scoped = getFacilityScopedItems();
    const totalUnits = scoped.reduce((sum, item) => sum + item.stock, 0);
    const lowStockItems = scoped.filter((item) => {
      const s = getStockStatus(item);
      return s === "Low Stock" || s === "Critical";
    });
    const criticalItems = scoped.filter((item) => getStockStatus(item) === "Critical");
    const nearExpiryItems = scoped.filter((item) => isNearExpiry(item));

    el.kpiTotalMedicines.textContent = scoped.length;
    el.kpiTotalUnits.textContent = `${totalUnits.toLocaleString()} total units on hand`;

    el.kpiLowStock.textContent = lowStockItems.length;
    const lowOnlyCount = lowStockItems.length - criticalItems.length;
    el.kpiLowStockSub.textContent = `${criticalItems.length} Critical (0–3d) • ${lowOnlyCount} High/Mod (4–15d)`;

    el.kpiNearExpiry.textContent = nearExpiryItems.length;
    el.kpiNearExpirySub.textContent = `Expiring within ${NEAR_EXPIRY_DAYS} days`;

    el.kpiCriticalAlerts.textContent = criticalItems.length;
    const facLabel =
      state.facility === "all"
        ? `Across ${facilities.length} simulated facilities`
        : getFacilityById(state.facility).name;
    el.kpiFacilitiesActive.textContent = `${criticalItems.length} Critical (0–3d) • ${facLabel}`;

    // Update global sidebar badges from full dataset
    const allAlerts = inventory.filter((i) => getStockStatus(i) !== "Optimal").length;
    const allExpiry = inventory.filter((i) => isNearExpiry(i)).length;
    const allWithin7 = inventory.filter((i) => getPrediction(i).within7Days).length;
    const pendingProposals = proposals.filter((p) => p.status === "Pending Authorization").length;

    el.navAlertBadge.textContent = allAlerts;
    el.navExpiryBadge.textContent = allExpiry;
    el.navPredictiveBadge.textContent = allWithin7;
    el.navDecisionsBadge.textContent = decisions.length;
    el.navRedistributionBadge.textContent = pendingProposals;
    el.navProcurementBadge.textContent = procurementPlan.length;
  }

  function renderChart() {
    hideTooltip();
    if (state.chartMode === "category") {
      renderCategoryChart();
    } else {
      renderMovementChart();
    }
  }

  function renderCategoryChart() {
    const scoped = getFacilityScopedItems();
    const categories = Array.from(new Set(scoped.map((i) => i.category))).sort();

    if (categories.length === 0) {
      el.chartContainer.innerHTML = '<p class="alert-empty">No data available for this selection.</p>';
      el.chartLegend.innerHTML = "";
      return;
    }

    const rows = categories.map((cat) => {
      const items = scoped.filter((i) => i.category === cat);
      return {
        category: cat,
        optimal: items.filter((i) => getStockStatus(i) === "Optimal").length,
        low: items.filter((i) => getStockStatus(i) === "Low Stock").length,
        critical: items.filter((i) => getStockStatus(i) === "Critical").length,
        total: items.length
      };
    });

    const maxTotal = Math.max(...rows.map((r) => r.total), 1);
    const svgW = 580;
    const rowH = 40;
    const topPad = 14;
    const labelW = 135;
    const barAreaW = svgW - labelW - 55;
    const svgH = topPad + rows.length * rowH + 10;

    let barsSvg = "";
    rows.forEach((r, idx) => {
      const y = topPad + idx * rowH;
      const barY = y + 6;
      const barH = 20;
      const optW = (r.optimal / maxTotal) * barAreaW;
      const lowW = (r.low / maxTotal) * barAreaW;
      const critW = (r.critical / maxTotal) * barAreaW;
      const tip = `${r.category}: ${r.optimal} Optimal, ${r.low} Low Stock, ${r.critical} Critical`;

      barsSvg += `
        <g class="chart-bar-interactive" data-tooltip="${escapeHtml(tip)}">
          <text x="0" y="${y + 20}" fill="#334155" font-size="12" font-weight="600">${escapeHtml(r.category)}</text>
          <rect x="${labelW}" y="${barY}" width="${barAreaW}" height="${barH}" rx="5" fill="#f1f5f9"></rect>
          ${optW > 0 ? `<rect x="${labelW}" y="${barY}" width="${optW}" height="${barH}" rx="4" fill="#0d9488"></rect>` : ""}
          ${lowW > 0 ? `<rect x="${labelW + optW}" y="${barY}" width="${lowW}" height="${barH}" fill="#d97706"></rect>` : ""}
          ${critW > 0 ? `<rect x="${labelW + optW + lowW}" y="${barY}" width="${critW}" height="${barH}" rx="3" fill="#dc2626"></rect>` : ""}
          <text x="${labelW + barAreaW + 12}" y="${y + 20}" fill="#0b1f3a" font-size="12" font-weight="700">${r.total} SKUs</text>
        </g>
      `;
    });

    el.chartContainer.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Stock status breakdown by therapeutic category">
        ${barsSvg}
      </svg>
    `;

    el.chartLegend.innerHTML = `
      <span class="legend-item"><span class="legend-swatch" style="background:#0d9488"></span>Optimal Stock</span>
      <span class="legend-item"><span class="legend-swatch" style="background:#d97706"></span>Low Stock</span>
      <span class="legend-item"><span class="legend-swatch" style="background:#dc2626"></span>Critical / Stockout</span>
    `;

    bindChartTooltips();
  }

  function renderMovementChart() {
    const svgW = 580;
    const svgH = 250;
    const padL = 48;
    const padR = 16;
    const padT = 20;
    const padB = 34;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;

    const maxVal = 3600;
    const groupW = plotW / historicalMovementLog.length;

    let gridSvg = "";
    [0, 900, 1800, 2700, 3600].forEach((val) => {
      const y = padT + plotH - (val / maxVal) * plotH;
      gridSvg += `
        <line x1="${padL}" y1="${y}" x2="${svgW - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11">${val}</text>
      `;
    });

    let barsSvg = "";
    historicalMovementLog.forEach((row, idx) => {
      const cx = padL + idx * groupW + groupW / 2;
      const barW = 18;
      const dispH = (row.dispensed / maxVal) * plotH;
      const restH = (row.restocked / maxVal) * plotH;
      const dispY = padT + plotH - dispH;
      const restY = padT + plotH - restH;

      const tipDisp = `${row.month} (Simulated Log): ${row.dispensed.toLocaleString()} units dispensed`;
      const tipRest = `${row.month} (Simulated Log): ${row.restocked.toLocaleString()} units restocked`;

      barsSvg += `
        <g>
          <rect class="chart-bar-interactive" data-tooltip="${escapeHtml(tipDisp)}"
            x="${cx - barW - 3}" y="${dispY}" width="${barW}" height="${dispH}" rx="4" fill="#123154" />
          <rect class="chart-bar-interactive" data-tooltip="${escapeHtml(tipRest)}"
            x="${cx + 3}" y="${restY}" width="${barW}" height="${restH}" rx="4" fill="#0d9488" />
          <text x="${cx}" y="${svgH - 10}" text-anchor="middle" fill="#475569" font-size="11" font-weight="600">${row.month}</text>
        </g>
      `;
    });

    el.chartContainer.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Simulated 6-month dispensed versus restocked units">
        ${gridSvg}
        ${barsSvg}
      </svg>
    `;

    el.chartLegend.innerHTML = `
      <span class="legend-item"><span class="legend-swatch" style="background:#123154"></span>Simulated Units Dispensed</span>
      <span class="legend-item"><span class="legend-swatch" style="background:#0d9488"></span>Simulated Units Restocked</span>
      <span style="margin-left:auto;color:#64748b;">Historical sample log (no predictive forecast)</span>
    `;

    bindChartTooltips();
  }

  function bindChartTooltips() {
    const items = el.chartContainer.querySelectorAll("[data-tooltip]");
    items.forEach((node) => {
      node.addEventListener("mouseenter", (e) => {
        el.chartTooltip.textContent = node.getAttribute("data-tooltip");
        el.chartTooltip.hidden = false;
        positionTooltip(e);
      });
      node.addEventListener("mousemove", positionTooltip);
      node.addEventListener("mouseleave", hideTooltip);
    });
  }

  function positionTooltip(e) {
    const x = Math.min(e.clientX + 12, window.innerWidth - 255);
    const y = Math.max(e.clientY - 38, 8);
    el.chartTooltip.style.left = `${x}px`;
    el.chartTooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    el.chartTooltip.hidden = true;
  }

  function renderAlerts() {
    const scoped = getFacilityScopedItems()
      .map((item) => ({ item, status: getStockStatus(item) }))
      .filter(({ status }) => {
        if (state.alertSeverity === "critical") return status === "Critical";
        if (state.alertSeverity === "low") return status === "Low Stock";
        return status === "Critical" || status === "Low Stock";
      })
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === "Critical" ? -1 : 1;
        return a.item.stock - b.item.stock;
      });

    if (scoped.length === 0) {
      el.stockoutAlertList.innerHTML =
        '<div class="alert-empty">No active stockout or low-stock alerts for the current filter.</div>';
      return;
    }

    el.stockoutAlertList.innerHTML = scoped
      .map(({ item, status }) => {
        const isCritical = status === "Critical";
        const facility = getFacilityById(item.facilityId);
        const pred = getPrediction(item);
        const restockQty = pred.recommendedOrder > 0 ? pred.recommendedOrder : 50;
        return `
          <div class="alert-item ${isCritical ? "severity-critical" : "severity-low"}">
            <div class="alert-info">
              <div class="alert-title-row">
                <span class="alert-name">${escapeHtml(item.name)}</span>
                <span class="status-badge ${isCritical ? "badge-critical" : "badge-low"}">${status}</span>
              </div>
              <p class="alert-meta">
                ${escapeHtml(facility.name)} &bull; <strong>${item.stock}</strong> ${escapeHtml(item.unit)} (${escapeHtml(pred.daysLabel)}) &bull; 21d buffer: +${pred.recommendedOrder}
              </p>
            </div>
            <button
              class="btn btn-sm btn-teal-outline"
              type="button"
              data-action="restock-amount"
              data-amount="${restockQty}"
              data-id="${item.id}"
            >
              Restock +${restockQty}
            </button>
          </div>
        `;
      })
      .join("");
  }

  function renderFacilities() {
    el.facilityCardsGrid.innerHTML = facilities
      .map((fac) => {
        const items = inventory.filter((i) => i.facilityId === fac.id);
        const optimalCount = items.filter((i) => getStockStatus(i) === "Optimal").length;
        const lowCount = items.filter((i) => getStockStatus(i) !== "Optimal").length;
        const nearExpCount = items.filter((i) => isNearExpiry(i)).length;
        const healthPct = items.length ? Math.round((optimalCount / items.length) * 100) : 100;

        let healthClass = "health-good";
        let barColor = "#0d9488";
        if (healthPct < 55) {
          healthClass = "health-crit";
          barColor = "#dc2626";
        } else if (healthPct < 80) {
          healthClass = "health-warn";
          barColor = "#d97706";
        }

        const isSelected = state.facility === fac.id;
        return `
          <button
            type="button"
            class="facility-card ${isSelected ? "selected" : ""}"
            data-facility-card="${fac.id}"
            aria-pressed="${isSelected}"
          >
            <div class="facility-header">
              <div>
                <h3 class="facility-name">${escapeHtml(fac.name)}</h3>
                <p class="facility-type">${escapeHtml(fac.type)}</p>
              </div>
              <span class="health-chip ${healthClass}">${healthPct}% Healthy</span>
            </div>

            <div class="facility-progress">
              <div class="progress-track">
                <div class="progress-fill" style="width:${healthPct}%;background:${barColor}"></div>
              </div>
            </div>

            <div class="facility-stats">
              <div>
                <span class="facility-stat-val">${items.length}</span>
                <span class="facility-stat-lbl">Tracked SKUs</span>
              </div>
              <div>
                <span class="facility-stat-val">${lowCount}</span>
                <span class="facility-stat-lbl">Low / Critical</span>
              </div>
              <div>
                <span class="facility-stat-val">${nearExpCount}</span>
                <span class="facility-stat-lbl">Near Expiry</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderExpiryMonitor(proposals) {
    const windowDays = parseInt(state.expiryWindow, 10) || 90;

    // 4-facility expiry summary strip (always shows all 4 facilities)
    el.expiryFacilitySummary.innerHTML = facilities
      .map((fac) => {
        const facAnalyses = inventory
          .filter((i) => i.facilityId === fac.id)
          .map((i) => getExpiryAnalysis(i, proposals));
        const nearExp = facAnalyses.filter((a) => a.daysToExpiry <= NEAR_EXPIRY_DAYS);
        const unitsExpiring = nearExp.reduce((s, a) => s + a.item.stock, 0);
        const wastageUnits = nearExp.reduce((s, a) => s + a.wastageRiskUnits, 0);
        const isSelected = state.expiryFacility === fac.id;

        return `
          <button
            type="button"
            class="pred-facility-card ${isSelected ? "selected" : ""}"
            data-expiry-facility-card="${fac.id}"
            aria-pressed="${isSelected}"
          >
            <h3 class="pred-fac-name">${escapeHtml(fac.name)}</h3>
            <p class="pred-fac-meta">${unitsExpiring.toLocaleString()} units expiring &le;60d</p>
            <div class="pred-fac-badges">
              <span class="status-badge ${nearExp.length > 0 ? "badge-low" : "badge-optimal"}">${nearExp.length} Near Expiry</span>
              <span class="status-badge ${wastageUnits > 0 ? "badge-critical" : "badge-optimal"}">${wastageUnits} Wastage Risk</span>
            </div>
          </button>
        `;
      })
      .join("");

    const facilityScoped = state.expiryFacility === "all"
      ? inventory
      : inventory.filter((i) => i.facilityId === state.expiryFacility);

    const analyses = facilityScoped
      .map((item) => getExpiryAnalysis(item, proposals))
      .filter((a) => a.daysToExpiry <= windowDays)
      .sort((a, b) => a.daysToExpiry - b.daysToExpiry);

    const buckets = [
      {
        title: "≤ 30 Days (Urgent)",
        items: analyses.filter((a) => a.daysToExpiry <= 30)
      },
      {
        title: "31–60 Days (Warning)",
        items: analyses.filter((a) => a.daysToExpiry > 30 && a.daysToExpiry <= 60)
      },
      {
        title: "61–90 Days (Watch)",
        items: analyses.filter((a) => a.daysToExpiry > 60 && a.daysToExpiry <= 90)
      }
    ];

    el.expiryBucketsGrid.innerHTML = buckets
      .map((bucket) => {
        const listHtml =
          bucket.items.length === 0
            ? '<p class="card-subtitle">No batches in this window.</p>'
            : bucket.items
                .map(({ item, daysToExpiry }) => {
                  const fac = getFacilityById(item.facilityId).name;
                  return `
                    <div class="expiry-mini-item">
                      <strong>${escapeHtml(item.name)} (${item.stock} ${escapeHtml(item.unit)})</strong>
                      <span>${escapeHtml(fac)} &bull; Batch ${escapeHtml(item.batch)} &bull; ${daysToExpiry}d left (${formatDate(item.expiryDate)})</span>
                    </div>
                  `;
                })
                .join("");

        return `
          <div class="expiry-bucket">
            <h3 class="expiry-bucket-title">
              <span>${bucket.title}</span>
              <span class="count-pill">${bucket.items.length}</span>
            </h3>
            <div class="expiry-mini-list">${listHtml}</div>
          </div>
        `;
      })
      .join("");

    if (analyses.length === 0) {
      el.expiryTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center;color:#64748b;padding:1.6rem;">
            No batches expiring within ${windowDays} days for the selected facility.
          </td>
        </tr>
      `;
      return;
    }

    el.expiryTableBody.innerHTML = analyses
      .map((a) => {
        const fac = getFacilityById(a.item.facilityId);
        const badgeCls =
          a.urgency === "Urgent"
            ? "badge-critical"
            : a.urgency === "Warning"
            ? "badge-high"
            : "badge-moderate";

        return `
          <tr>
            <td>
              <span class="med-name">${escapeHtml(a.item.name)}</span>
              <span class="med-sku">${escapeHtml(a.item.sku)} &bull; Batch ${escapeHtml(a.item.batch)}</span>
            </td>
            <td>${escapeHtml(fac.name)}</td>
            <td><strong>${a.item.stock}</strong> ${escapeHtml(a.item.unit)}</td>
            <td>
              <span class="expiry-date-main">${formatDate(a.item.expiryDate)}</span>
              <span class="expiry-days ${a.daysToExpiry <= 30 ? "urgent" : "soon"}">
                ${a.daysToExpiry}d left &bull; <span class="status-badge ${badgeCls}">${a.urgency}</span>
              </span>
            </td>
            <td>
              <strong>${a.wastageRiskUnits}</strong> ${escapeHtml(a.item.unit)}
              <span class="days-sub">${a.wastageRiskUnits > 0 ? "Projected unused" : "Full shelf consumption"}</span>
            </td>
            <td class="rec-cell">
              <p class="rec-text">${escapeHtml(a.action)}</p>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderTable() {
    const rows = getFilteredInventory();
    el.inventoryCountBadge.textContent = `${rows.length} ${rows.length === 1 ? "item" : "items"}`;

    if (rows.length === 0) {
      el.inventoryTableBody.innerHTML = "";
      el.inventoryEmptyState.hidden = false;
      return;
    }

    el.inventoryEmptyState.hidden = true;
    el.inventoryTableBody.innerHTML = rows
      .map((item) => {
        const status = getStockStatus(item);
        const nearExp = isNearExpiry(item);
        const daysLeft = getDaysUntilExpiry(item.expiryDate);
        const facility = getFacilityById(item.facilityId);
        const pred = getPrediction(item);
        const invRestockAmt = pred.recommendedOrder > 0 ? pred.recommendedOrder : 50;
        const ratio = Math.min(100, Math.round((item.stock / Math.max(item.reorderLevel * 2, 1)) * 100));

        let barColor = "#0d9488";
        let badgeClass = "badge-optimal";
        if (status === "Critical") {
          barColor = "#dc2626";
          badgeClass = "badge-critical";
        } else if (status === "Low Stock") {
          barColor = "#d97706";
          badgeClass = "badge-low";
        }

        const daysLabel =
          daysLeft < 0
            ? "Expired"
            : daysLeft === 0
            ? "Expires today"
            : `${daysLeft} days left`;

        const daysClass = daysLeft <= 30 ? "urgent" : nearExp ? "soon" : "";

        return `
          <tr>
            <td>
              <span class="med-name">${escapeHtml(item.name)}</span>
              <span class="med-sku">${escapeHtml(item.sku)} &bull; Batch ${escapeHtml(item.batch)}</span>
            </td>
            <td>${escapeHtml(item.category)}</td>
            <td>${escapeHtml(facility.name)}</td>
            <td class="stock-cell">
              <div class="stock-numbers">
                <strong>${item.stock} ${escapeHtml(item.unit)}</strong>
                <span>Min ${item.reorderLevel}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${ratio}%;background:${barColor}"></div>
              </div>
            </td>
            <td>
              <span class="expiry-date-main">${formatDate(item.expiryDate)}</span>
              <span class="expiry-days ${daysClass}">${daysLabel}</span>
            </td>
            <td>
              <div class="badge-group">
                <span class="status-badge ${badgeClass}">${status}</span>
                ${nearExp ? '<span class="status-badge badge-expiry">Near Expiry</span>' : ""}
              </div>
            </td>
            <td class="text-right">
              <div class="row-actions">
                <button
                  class="btn btn-sm btn-teal-outline"
                  type="button"
                  data-action="restock-amount"
                  data-amount="${invRestockAmt}"
                  data-id="${item.id}"
                >
                  +${invRestockAmt}
                </button>
                <button
                  class="btn btn-sm btn-secondary"
                  type="button"
                  data-action="inspect"
                  data-id="${item.id}"
                >
                  Details
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderPredictiveIntelligence() {
    const allWithPredictions = inventory.map((item) => ({
      item,
      pred: getPrediction(item)
    }));

    // Facility-scoped pool for risk summary counts
    const facilityPool = state.predFacility === "all"
      ? allWithPredictions
      : allWithPredictions.filter((entry) => entry.item.facilityId === state.predFacility);

    const counts = {
      Critical: facilityPool.filter((e) => e.pred.riskLevel === "Critical").length,
      High: facilityPool.filter((e) => e.pred.riskLevel === "High").length,
      Moderate: facilityPool.filter((e) => e.pred.riskLevel === "Moderate").length,
      Safe: facilityPool.filter((e) => e.pred.riskLevel === "Safe").length
    };
    const within7Count = counts.Critical + counts.High;

    const scopeLabel = state.predFacility === "all"
      ? "across all 4 facilities"
      : `at ${getFacilityById(state.predFacility).name}`;

    el.predWithin7Banner.innerHTML = `
      <span class="within-7-count ${within7Count === 0 ? "clear" : ""}">
        ${within7Count} ${within7Count === 1 ? "Medicine" : "Medicines"} &le; 7 Days
      </span>
      <span>
        ${
          within7Count > 0
            ? `Projected to run out within 7 days ${escapeHtml(scopeLabel)} (${counts.Critical} Critical 0–3d, ${counts.High} High 4–7d).`
            : `No medicines projected to run out within 7 days ${escapeHtml(scopeLabel)}.`
        }
      </span>
    `;

    const riskFilters = [
      { key: "all", label: `All (${facilityPool.length})`, dot: "" },
      { key: "Critical", label: `Critical 0–3d (${counts.Critical})`, dot: "risk-dot-critical" },
      { key: "High", label: `High 4–7d (${counts.High})`, dot: "risk-dot-high" },
      { key: "Moderate", label: `Moderate 8–15d (${counts.Moderate})`, dot: "risk-dot-moderate" },
      { key: "Safe", label: `Safe >15d (${counts.Safe})`, dot: "risk-dot-safe" }
    ];

    el.predRiskCounts.innerHTML = riskFilters
      .map((rf) => `
        <button
          type="button"
          class="risk-chip-btn ${state.predRisk === rf.key ? "active" : ""}"
          data-pred-risk-chip="${rf.key}"
        >
          ${rf.dot ? `<span class="risk-dot ${rf.dot}"></span>` : ""}
          <span>${rf.label}</span>
        </button>
      `)
      .join("");

    // Render 4-facility prediction summary cards (always shows all 4 healthcare facilities)
    el.predFacilitySummary.innerHTML = facilities
      .map((fac) => {
        const facEntries = allWithPredictions
          .filter((e) => e.item.facilityId === fac.id)
          .sort((a, b) => a.pred.daysRemaining - b.pred.daysRemaining);
        const crit = facEntries.filter((e) => e.pred.riskLevel === "Critical").length;
        const high = facEntries.filter((e) => e.pred.riskLevel === "High").length;
        const atRisk7 = crit + high;
        const soonest = facEntries[0];
        const isSelected = state.predFacility === fac.id;

        return `
          <button
            type="button"
            class="pred-facility-card ${isSelected ? "selected" : ""}"
            data-pred-facility-card="${fac.id}"
            aria-pressed="${isSelected}"
          >
            <h3 class="pred-fac-name">${escapeHtml(fac.name)}</h3>
            <p class="pred-fac-meta">
              ${
                soonest
                  ? `Shortest runway: <strong>${escapeHtml(soonest.pred.daysLabel)}</strong> (${escapeHtml(soonest.item.name.split(" ")[0])})`
                  : "No tracked SKUs"
              }
            </p>
            <div class="pred-fac-badges">
              <span class="status-badge ${crit > 0 ? "badge-critical" : "badge-optimal"}">${crit} Critical</span>
              <span class="status-badge ${high > 0 ? "badge-high" : "badge-optimal"}">${high} High</span>
              <span class="count-pill">${atRisk7} &le;7d</span>
            </div>
          </button>
        `;
      })
      .join("");

    // Filter & sort table rows
    const query = state.search.trim().toLowerCase();
    const filtered = facilityPool
      .filter(({ item, pred }) => {
        if (state.predRisk === "within-7" && !pred.within7Days) return false;
        if (state.predRisk !== "all" && state.predRisk !== "within-7" && pred.riskLevel !== state.predRisk) {
          return false;
        }
        if (query) {
          const facName = getFacilityById(item.facilityId).name.toLowerCase();
          return (
            item.name.toLowerCase().includes(query) ||
            item.sku.toLowerCase().includes(query) ||
            facName.toLowerCase().includes(query)
          );
        }
        return true;
      })
      .sort((a, b) => a.pred.daysRemaining - b.pred.daysRemaining);

    if (filtered.length === 0) {
      el.predictiveTableBody.innerHTML = "";
      el.predictiveEmptyState.hidden = false;
      return;
    }

    el.predictiveEmptyState.hidden = true;
    el.predictiveTableBody.innerHTML = filtered
      .map(({ item, pred }) => {
        const fac = getFacilityById(item.facilityId);
        const showOrderBtn = pred.riskLevel === "Critical" || pred.riskLevel === "High";
        const orderAmt = pred.recommendedOrder;

        return `
          <tr>
            <td>
              <span class="med-name">${escapeHtml(item.name)}</span>
              <span class="med-sku">${escapeHtml(item.sku)} &bull; ${escapeHtml(item.category)}</span>
            </td>
            <td>${escapeHtml(fac.name)}</td>
            <td><strong>${item.stock}</strong> ${escapeHtml(item.unit)}</td>
            <td>
              <strong>${pred.avgDaily.toFixed(1)}</strong> ${escapeHtml(item.unit)}/day
              <span class="days-sub">7-day simulated avg</span>
            </td>
            <td>
              <span class="days-main">${pred.daysLabel}</span>
              <span class="days-sub">${pred.within7Days ? "Within 7-day window" : "Buffer > 7 days"}</span>
            </td>
            <td>${escapeHtml(pred.stockoutLabel)}</td>
            <td><span class="status-badge ${pred.badgeClass}">${pred.riskLevel}</span></td>
            <td class="rec-cell">
              <p class="rec-text">${escapeHtml(pred.recommendation)}</p>
              ${
                showOrderBtn
                  ? `<button class="btn btn-sm btn-teal-outline" type="button" data-action="restock-amount" data-amount="${orderAmt}" data-id="${item.id}">Restock +${orderAmt}</button>`
                  : ""
              }
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderDecisionIntelligence(decisions) {
    const filtered = decisions.filter((d) => {
      if (state.decisionFacility !== "all") {
        const matchesFac = d.facilityId === state.decisionFacility || d.affectedText.includes(getFacilityById(state.decisionFacility).name);
        if (!matchesFac) return false;
      }
      if (state.decisionType !== "all" && d.decisionType !== state.decisionType) {
        return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      el.decisionCardsGrid.innerHTML = "";
      el.decisionEmptyState.hidden = false;
      return;
    }

    el.decisionEmptyState.hidden = true;
    el.decisionCardsGrid.innerHTML = filtered
      .map((d) => {
        const actAttr =
          d.actionTarget.kind === "proposal"
            ? `data-action="review-proposal" data-proposal-id="${escapeHtml(d.actionTarget.id)}"`
            : d.actionTarget.kind === "po"
            ? `data-action="review-po" data-id="${d.actionTarget.id}"`
            : `data-action="inspect" data-id="${d.actionTarget.id}"`;

        return `
          <article class="decision-card">
            <div class="decision-card-header">
              <div>
                <h3 class="decision-title">${escapeHtml(d.item.name)}</h3>
                <p class="decision-facilities">${d.affectedText}</p>
              </div>
              <span class="status-badge ${d.badgeClass}">${escapeHtml(d.decisionType)}</span>
            </div>

            <div class="decision-block">
              <strong>Why Risk May Occur</strong>
              ${escapeHtml(d.whyCause)}
            </div>

            <div class="decision-block">
              <strong>Recommended Action</strong>
              ${escapeHtml(d.recommendation)}
            </div>

            <div class="decision-footer">
              <span class="days-sub">Simulated decision reasoning &bull; ${escapeHtml(d.item.sku)}</span>
              <button class="btn btn-sm btn-teal-outline" type="button" ${actAttr}>
                ${escapeHtml(d.actionTarget.label)}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderRedistribution(proposals) {
    const totalQty = proposals
      .filter((p) => p.status !== "Declined")
      .reduce((s, p) => s + p.transferQty, 0);
    const expirySavingCount = proposals.filter((p) => p.isExpirySaving && p.status !== "Declined").length;
    const authorizedCount = proposals.filter((p) => p.status === "Authorized").length;

    el.redistributionSummaryStrip.innerHTML = `
      <div class="module-stat-pill"><strong>${proposals.length}</strong><span>Matched Proposals</span></div>
      <div class="module-stat-pill"><strong>${totalQty.toLocaleString()}</strong><span>Proposed Units to Rebalance</span></div>
      <div class="module-stat-pill"><strong>${expirySavingCount}</strong><span>Near-Expiry Transfers (&le;60d)</span></div>
      <div class="module-stat-pill"><strong>${authorizedCount}</strong><span>Authorized by Personnel</span></div>
    `;

    const filtered = proposals.filter((p) => {
      if (
        state.redistFacility !== "all" &&
        p.sourceItem.facilityId !== state.redistFacility &&
        p.targetItem.facilityId !== state.redistFacility
      ) {
        return false;
      }
      if (state.redistPriority === "urgent") {
        return p.targetRisk === "Critical" || p.targetRisk === "High";
      }
      if (state.redistPriority === "expiry-saving") {
        return p.isExpirySaving;
      }
      if (state.redistPriority !== "all") {
        return p.status === state.redistPriority;
      }
      return true;
    });

    if (filtered.length === 0) {
      el.redistributionTableBody.innerHTML = "";
      el.redistributionEmptyState.hidden = false;
      return;
    }

    el.redistributionEmptyState.hidden = true;
    el.redistributionTableBody.innerHTML = filtered
      .map((p) => {
        const statusCls =
          p.status === "Authorized"
            ? "badge-authorized"
            : p.status === "Declined"
            ? "badge-critical"
            : "badge-pending";

        return `
          <tr>
            <td>
              <span class="med-name">${escapeHtml(p.medicineName)}</span>
              <span class="med-sku">Source Batch ${escapeHtml(p.sourceItem.batch)} &bull; Target Risk: ${escapeHtml(p.targetRisk)}</span>
            </td>
            <td>
              <div class="route-flow">
                <span class="route-from">From: ${escapeHtml(p.sourceFacility.name)} (${p.sourceItem.stock} on hand)</span>
                <span class="route-to">To: ${escapeHtml(p.targetFacility.name)} (${p.targetItem.stock} on hand)</span>
              </div>
            </td>
            <td><strong>${p.transferQty} ${escapeHtml(p.unit)}</strong></td>
            <td>
              <span class="expiry-date-main">${p.transitHours}h simulated transit</span>
              <span class="expiry-days ${p.isExpirySaving ? "soon" : ""}">
                Source exp: ${p.sourceExpiryDays}d &bull; ${p.arrivesBeforeStockout ? "Arrives before stockout" : "Immediate dispatch needed"}
              </span>
            </td>
            <td><span class="status-badge ${statusCls}">${escapeHtml(p.status)}</span></td>
            <td class="text-right">
              <button
                class="btn btn-sm btn-teal-outline"
                type="button"
                data-action="review-proposal"
                data-proposal-id="${escapeHtml(p.id)}"
              >
                Review Proposal
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderProcurement(plan) {
    const totalOrderUnits = plan.reduce((s, p) => s + p.recommendedQty, 0);
    const totalNetUnits = plan.reduce((s, p) => s + p.adjustedVendorOrderQty, 0);
    const expediteCount = plan.filter((p) => p.priority === "Expedite").length;
    const offsetCount = plan.filter((p) => p.inboundTransferQty > 0).length;

    el.procurementSummaryStrip.innerHTML = `
      <div class="module-stat-pill"><strong>${plan.length}</strong><span>SKUs Recommended</span></div>
      <div class="module-stat-pill"><strong>${totalOrderUnits.toLocaleString()}</strong><span>21-Day Buffer Units</span></div>
      <div class="module-stat-pill"><strong>${totalNetUnits.toLocaleString()}</strong><span>Net Adjusted PO Units</span></div>
      <div class="module-stat-pill"><strong>${expediteCount}</strong><span>Expedite Orders (Lead-Time Risk)</span></div>
      <div class="module-stat-pill"><strong>${offsetCount}</strong><span>Offset by Transfers</span></div>
    `;

    const filtered = plan.filter((p) => {
      if (state.procFacility !== "all" && p.item.facilityId !== state.procFacility) return false;
      if (state.procPriority !== "all" && p.priority !== state.procPriority) return false;
      return true;
    });

    if (filtered.length === 0) {
      el.procurementTableBody.innerHTML = "";
      el.procurementEmptyState.hidden = false;
      return;
    }

    el.procurementEmptyState.hidden = true;
    el.procurementTableBody.innerHTML = filtered
      .map((p) => {
        const prioCls = p.priority === "Expedite" ? "badge-critical" : "badge-navy";
        const trendCls = p.trendPct >= 3 ? "trend-up" : "trend-flat";

        return `
          <tr>
            <td>
              <span class="med-name">${escapeHtml(p.item.name)}</span>
              <span class="med-sku">${escapeHtml(p.facility.name)} &bull; ${escapeHtml(p.item.sku)}</span>
            </td>
            <td>
              <strong>${p.item.stock} ${escapeHtml(p.item.unit)}</strong> (${escapeHtml(p.pred.daysLabel)})
              <span class="days-sub">Supplier lead time: ${p.leadTimeDays} days</span>
            </td>
            <td>
              <span class="${trendCls}">${escapeHtml(p.trendText)}</span> (${p.pred.avgDaily.toFixed(1)}/day)
              <span class="days-sub">Expected demand: ${p.expectedDemand} ${escapeHtml(p.item.unit)}</span>
            </td>
            <td>
              <span class="days-main">+${p.recommendedQty} ${escapeHtml(p.item.unit)}</span>
              <span class="days-sub" style="display:block;margin-bottom:0.25rem;">
                21d buffer target &bull; Net PO: +${p.adjustedVendorOrderQty} ${escapeHtml(p.item.unit)}
              </span>
              <span class="status-badge ${prioCls}">${escapeHtml(p.priority)}</span>
            </td>
            <td class="rec-cell">
              <p class="rec-text">${escapeHtml(p.reason)}</p>
            </td>
            <td class="text-right">
              <button
                class="btn btn-sm btn-secondary"
                type="button"
                data-action="review-po"
                data-id="${p.item.id}"
              >
                Draft PO
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderAll() {
    const proposals = generateRedistributionProposals();
    const procurementPlan = generateProcurementPlan(proposals);
    const decisions = generateDecisionInsights(proposals, procurementPlan);

    applyViewVisibility();
    renderKPIs(proposals, procurementPlan, decisions);
    renderChart();
    renderAlerts();
    renderPredictiveIntelligence();
    renderDecisionIntelligence(decisions);
    renderRedistribution(proposals);
    renderProcurement(procurementPlan);
    renderFacilities();
    renderExpiryMonitor(proposals);
    renderTable();
  }

  // ========================================================================
  // Actions, Modals & Export
  // ========================================================================

  function restockItem(id, amount) {
    const item = inventory.find((i) => i.id === id);
    if (!item) return;
    const safeAmount = Number(amount);
    if (!Number.isSafeInteger(safeAmount) || safeAmount <= 0 || safeAmount > 50000) {
      showToast("Enter a valid restock quantity between 1 and 50,000.");
      return;
    }
    item.stock = Math.min(1000000, item.stock + safeAmount);
    renderAll();
    showToast(`Added +${amount} ${item.unit} to ${item.name} (Simulated).`);
  }

  function openInspectModal(id) {
    const item = inventory.find((i) => i.id === id);
    if (!item) return;

    const status = getStockStatus(item);
    const fac = getFacilityById(item.facilityId);
    const daysLeft = getDaysUntilExpiry(item.expiryDate);
    const pred = getPrediction(item);
    const historyText = (item.dailyUsageHistory || []).join(", ");

    el.modalTitle.textContent = item.name;
    el.modalBody.innerHTML = `
      <div class="detail-grid">
        <div class="detail-field">
          <span>SKU / Batch</span>
          <strong>${escapeHtml(item.sku)} &bull; ${escapeHtml(item.batch)}</strong>
        </div>
        <div class="detail-field">
          <span>Facility</span>
          <strong>${escapeHtml(fac.name)}</strong>
        </div>
        <div class="detail-field">
          <span>Category</span>
          <strong>${escapeHtml(item.category)}</strong>
        </div>
        <div class="detail-field">
          <span>Inventory Status</span>
          <strong>${status}${isNearExpiry(item) ? " (Near Expiry)" : ""}</strong>
        </div>
        <div class="detail-field">
          <span>Current Stock</span>
          <strong>${item.stock} ${escapeHtml(item.unit)} (Min: ${item.reorderLevel})</strong>
        </div>
        <div class="detail-field">
          <span>Expiration Date</span>
          <strong>${formatDate(item.expiryDate)} (${daysLeft}d left)</strong>
        </div>
        <div class="detail-field">
          <span>Simulated Daily Usage</span>
          <strong>${pred.avgDaily.toFixed(1)} ${escapeHtml(item.unit)}/day</strong>
        </div>
        <div class="detail-field">
          <span>Predicted Stockout (${escapeHtml(pred.riskLevel)})</span>
          <strong>${escapeHtml(pred.daysLabel)} &bull; ${escapeHtml(pred.stockoutLabel)}</strong>
        </div>
      </div>

      <p class="rec-text" style="margin-bottom:0.85rem;">
        <strong>7-Day Simulated Usage Log:</strong> [${escapeHtml(historyText)}] ${escapeHtml(item.unit)}/day<br />
        <strong>Recommendation:</strong> ${escapeHtml(pred.recommendation)}
      </p>

      <form id="adjust-stock-form">
        <div class="form-group">
          <label for="adjust-stock-input">Update Simulated Quantity (${escapeHtml(item.unit)})</label>
          <input id="adjust-stock-input" type="number" min="0" max="50000" value="${item.stock}" required />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" id="modal-cancel-btn">Close</button>
          <button type="submit" class="btn btn-primary">Save Quantity</button>
        </div>
      </form>
    `;

    el.modal.hidden = false;
    document.getElementById("modal-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("adjust-stock-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = parseInt(document.getElementById("adjust-stock-input").value, 10);
      if (!Number.isNaN(val) && val >= 0) {
        item.stock = val;
        closeModal();
        renderAll();
        showToast(`Updated ${item.name} quantity to ${val} ${item.unit}.`);
      }
    });
  }

  function openAddModal() {
    el.modalTitle.textContent = "Add Simulated Medicine";
    const facOptions = facilities
      .map((f) => `<option value="${f.id}">${escapeHtml(f.name)}</option>`)
      .join("");

    el.modalBody.innerHTML = `
      <form id="add-medicine-form">
        <div class="form-grid">
          <div class="form-group full">
            <label for="new-name">Medicine Name &amp; Strength</label>
            <input id="new-name" type="text" placeholder="e.g. Lisinopril 10mg Tablets" required />
          </div>
          <div class="form-group">
            <label for="new-sku">SKU Code</label>
            <input id="new-sku" type="text" value="MED-${Math.floor(7000 + Math.random() * 2000)}" required />
          </div>
          <div class="form-group">
            <label for="new-batch">Batch ID</label>
            <input id="new-batch" type="text" value="BCH-2501A" required />
          </div>
          <div class="form-group">
            <label for="new-category">Category</label>
            <select id="new-category">
              <option>Antibiotics</option>
              <option>Analgesics</option>
              <option>Cardiovascular</option>
              <option>Emergency / ICU</option>
              <option>Endocrine</option>
              <option>IV Fluids</option>
            </select>
          </div>
          <div class="form-group">
            <label for="new-facility">Facility</label>
            <select id="new-facility">${facOptions}</select>
          </div>
          <div class="form-group">
            <label for="new-stock">Current Stock</label>
            <input id="new-stock" type="number" min="0" value="120" required />
          </div>
          <div class="form-group">
            <label for="new-reorder">Reorder Threshold</label>
            <input id="new-reorder" type="number" min="1" value="80" required />
          </div>
          <div class="form-group">
            <label for="new-unit">Unit</label>
            <input id="new-unit" type="text" value="boxes" required />
          </div>
          <div class="form-group">
            <label for="new-expiry">Expiry Date</label>
            <input id="new-expiry" type="date" value="${daysFromToday(90)}" required />
          </div>
          <div class="form-group full">
            <label for="new-daily-usage">Simulated Avg Daily Consumption (units/day)</label>
            <input id="new-daily-usage" type="number" min="1" value="12" required />
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" id="modal-cancel-btn">Cancel</button>
          <button type="submit" class="btn btn-primary">Add to Simulated Inventory</button>
        </div>
      </form>
    `;

    if (state.facility !== "all") {
      document.getElementById("new-facility").value = state.facility;
    }

    el.modal.hidden = false;
    document.getElementById("modal-cancel-btn").addEventListener("click", closeModal);
    document.getElementById("add-medicine-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("new-name");
      const skuInput = document.getElementById("new-sku");
      const batchInput = document.getElementById("new-batch");
      const stockInput = document.getElementById("new-stock");
      const reorderInput = document.getElementById("new-reorder");
      const dailyInput = document.getElementById("new-daily-usage");
      const expiryInput = document.getElementById("new-expiry");
      const name = nameInput.value.trim();
      const sku = skuInput.value.trim();
      const batch = batchInput.value.trim();
      const stockValue = Number(stockInput.value);
      const reorderValue = Number(reorderInput.value);
      const dailyValue = Number(dailyInput.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const expiryDate = new Date(`${expiryInput.value}T00:00:00`);
      if (!name || name.length > 100 || !sku || sku.length > 40 || !batch || batch.length > 40) {
        showToast("Enter valid medicine, SKU and batch details (maximum 100/40/40 characters).");
        return;
      }
      if (inventory.some((item) => item.sku.toLowerCase() === sku.toLowerCase())) {
        showToast("That SKU already exists. Please use a unique SKU.");
        skuInput.focus();
        return;
      }
      if (!Number.isInteger(stockValue) || stockValue < 0 || stockValue > 50000 ||
          !Number.isInteger(reorderValue) || reorderValue < 1 || reorderValue > 50000 ||
          !Number.isInteger(dailyValue) || dailyValue < 1 || dailyValue > 50000) {
        showToast("Stock, reorder level and daily usage must be whole numbers between the allowed limits.");
        return;
      }
      if (!expiryInput.value || Number.isNaN(expiryDate.getTime()) || expiryDate < today) {
        showToast("Choose a valid expiry date that is today or later.");
        expiryInput.focus();
        return;
      }
      const nextId = inventory.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const dailyAvg = dailyValue;
      const newItem = {
        id: nextId,
        name,
        sku,
        batch,
        category: document.getElementById("new-category").value,
        facilityId: document.getElementById("new-facility").value,
        stock: stockValue,
        reorderLevel: reorderValue,
        unit: document.getElementById("new-unit").value.trim() || "units",
        expiryDate: expiryInput.value,
        dailyUsageHistory: [
          Math.max(1, dailyAvg - 1),
          dailyAvg,
          dailyAvg + 1,
          dailyAvg,
          Math.max(1, dailyAvg - 1),
          dailyAvg + 1,
          dailyAvg
        ]
      };

      inventory.unshift(newItem);
      populateSelectors();
      closeModal();
      renderAll();
      showToast(`Added ${newItem.name} to simulated inventory.`);
    });
  }

  function closeModal() {
    el.modal.hidden = true;
    el.modalBody.innerHTML = "";
  }

  function openProposalModal(proposalId) {
    const proposals = generateRedistributionProposals();
    const p = proposals.find((item) => item.id === proposalId);
    if (!p) return;

    el.modalTitle.textContent = `Transfer Proposal: ${p.medicineName}`;
    el.modalBody.innerHTML = `
      <div class="proposal-notice">
        <strong>Human Authorization Required:</strong> MediStock AI never executes stock transfers automatically. Confirming authorization logs approval for pharmacy &amp; logistics personnel while leaving simulated balances unchanged until physical dispatch.
      </div>
      <div class="detail-grid">
        <div class="detail-field">
          <span>Source Facility (Surplus)</span>
          <strong>${escapeHtml(p.sourceFacility.name)} (${p.sourceItem.stock} ${escapeHtml(p.unit)})</strong>
        </div>
        <div class="detail-field">
          <span>Target Facility (Shortage)</span>
          <strong>${escapeHtml(p.targetFacility.name)} (${p.targetItem.stock} ${escapeHtml(p.unit)})</strong>
        </div>
        <div class="detail-field">
          <span>Proposed Transfer Qty</span>
          <strong>${p.transferQty} ${escapeHtml(p.unit)}</strong>
        </div>
        <div class="detail-field">
          <span>Simulated Transit Lead Time</span>
          <strong>${p.transitHours} hours (${p.arrivesBeforeStockout ? "Before stockout" : "Urgent"})</strong>
        </div>
        <div class="detail-field">
          <span>Source Batch &amp; Expiry</span>
          <strong>${escapeHtml(p.sourceItem.batch)} &bull; ${p.sourceExpiryDays}d left</strong>
        </div>
        <div class="detail-field">
          <span>Proposal Status</span>
          <strong>${escapeHtml(p.status)}</strong>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="proposal-decline-btn">Decline Proposal</button>
        <button type="button" class="btn btn-primary" id="proposal-authorize-btn">Authorize for Dispatch</button>
      </div>
    `;

    el.modal.hidden = false;
    const authorizeBtn = document.getElementById("proposal-authorize-btn");
    const declineBtn = document.getElementById("proposal-decline-btn");
    const isPending = p.status === "Pending Authorization";
    authorizeBtn.disabled = !isPending;
    declineBtn.disabled = !isPending;
    if (!isPending) {
      authorizeBtn.title = "This proposal has already been reviewed.";
      declineBtn.title = "This proposal has already been reviewed.";
    }
    authorizeBtn.addEventListener("click", () => {
      if (proposalStatuses[p.id] && proposalStatuses[p.id] !== "Pending Authorization") return;
      proposalStatuses[p.id] = "Authorized";
      closeModal();
      renderAll();
      showToast(`Authorized transfer proposal (${p.transferQty} ${p.unit} to ${p.targetFacility.name}).`);
    });
    declineBtn.addEventListener("click", () => {
      if (proposalStatuses[p.id] && proposalStatuses[p.id] !== "Pending Authorization") return;
      proposalStatuses[p.id] = "Declined";
      closeModal();
      renderAll();
      showToast(`Declined transfer proposal for ${p.medicineName}.`);
    });
  }

  function openPurchaseOrderModal(itemId) {
    const proposals = generateRedistributionProposals();
    const plan = generateProcurementPlan(proposals);
    const po = plan.find((entry) => entry.item.id === itemId);
    if (!po) return;

    el.modalTitle.textContent = `Simulated Draft PO: ${po.item.name}`;
    el.modalBody.innerHTML = `
      <div class="proposal-notice">
        <strong>Simulated Procurement Draft:</strong> Generated from simulated consumption trends and vendor lead times for procurement team review.
      </div>
      <div class="detail-grid">
        <div class="detail-field">
          <span>Receiving Facility</span>
          <strong>${escapeHtml(po.facility.name)}</strong>
        </div>
        <div class="detail-field">
          <span>Priority</span>
          <strong>${escapeHtml(po.priority)}</strong>
        </div>
        <div class="detail-field">
          <span>Recommended Qty (21d Buffer)</span>
          <strong>+${po.recommendedQty} ${escapeHtml(po.item.unit)}</strong>
        </div>
        <div class="detail-field">
          <span>Vendor Lead Time (+${po.leadTimeDays}d)</span>
          <strong>+${po.leadTimeBufferUnits} ${escapeHtml(po.item.unit)} allowance</strong>
        </div>
        <div class="detail-field">
          <span>Pending Transfer Offset</span>
          <strong>-${po.inboundTransferQty} ${escapeHtml(po.item.unit)}</strong>
        </div>
        <div class="detail-field">
          <span>Net Adjusted Vendor PO</span>
          <strong>+${po.adjustedVendorOrderQty} ${escapeHtml(po.item.unit)}</strong>
        </div>
      </div>
      <p class="rec-text"><strong>Justification:</strong> ${escapeHtml(po.reason)}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="modal-cancel-btn">Close</button>
      </div>
    `;

    el.modal.hidden = false;
    document.getElementById("modal-cancel-btn").addEventListener("click", closeModal);
  }

  function exportCsv() {
    const rows = getFilteredInventory();
    const header = ["SKU", "Batch", "Medicine", "Category", "Facility", "Stock", "Unit", "ReorderLevel", "ExpiryDate", "Status"];
    const lines = [header.join(",")];

    rows.forEach((item) => {
      const facName = getFacilityById(item.facilityId).name;
      const status = getStockStatus(item);
      const values = [
        item.sku,
        item.batch,
        item.name,
        item.category,
        facName,
        item.stock,
        item.unit,
        item.reorderLevel,
        item.expiryDate,
        isNearExpiry(item) ? `${status} (Near Expiry)` : status
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`);
      lines.push(values.join(","));
    });

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "medistock-simulated-inventory.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} simulated inventory records to CSV.`);
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function toggleMobileSidebar(open) {
    el.sidebar.classList.toggle("open", open);
    el.sidebarBackdrop.hidden = !open;
  }

  // ========================================================================
  // Event Wiring
  // ========================================================================

  function bindEvents() {
    el.mobileMenuBtn.addEventListener("click", () => toggleMobileSidebar(true));
    el.closeSidebarBtn.addEventListener("click", () => toggleMobileSidebar(false));
    el.sidebarBackdrop.addEventListener("click", () => toggleMobileSidebar(false));

    el.navItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        toggleMobileSidebar(false);
        renderAll();
      });
    });

    el.globalSearch.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderTable();
      renderPredictiveIntelligence();
    });

    el.facilityFilter.addEventListener("change", (e) => {
      state.facility = e.target.value;
      state.predFacility = state.facility;
      state.decisionFacility = state.facility;
      state.redistFacility = state.facility;
      state.procFacility = state.facility;
      state.expiryFacility = state.facility;
      populateSelectors();
      renderAll();
    });

    el.clearFacilityFilterBtn.addEventListener("click", () => {
      state.facility = "all";
      state.predFacility = "all";
      state.decisionFacility = "all";
      state.redistFacility = "all";
      state.procFacility = "all";
      state.expiryFacility = "all";
      populateSelectors();
      renderAll();
    });

    el.decisionFacilityFilter.addEventListener("change", (e) => {
      state.decisionFacility = e.target.value;
      renderAll();
    });

    el.decisionTypeFilter.addEventListener("change", (e) => {
      state.decisionType = e.target.value;
      renderAll();
    });

    el.redistFacilityFilter.addEventListener("change", (e) => {
      state.redistFacility = e.target.value;
      renderAll();
    });

    el.redistPriorityFilter.addEventListener("change", (e) => {
      state.redistPriority = e.target.value;
      renderAll();
    });

    el.procFacilityFilter.addEventListener("change", (e) => {
      state.procFacility = e.target.value;
      renderAll();
    });

    el.procPriorityFilter.addEventListener("change", (e) => {
      state.procPriority = e.target.value;
      renderAll();
    });

    el.expiryFacilityFilter.addEventListener("change", (e) => {
      state.expiryFacility = e.target.value;
      renderAll();
    });

    el.expiryWindowFilter.addEventListener("change", (e) => {
      state.expiryWindow = e.target.value;
      renderAll();
    });

    el.expiryFacilitySummary.addEventListener("click", (e) => {
      const card = e.target.closest("[data-expiry-facility-card]");
      if (!card) return;
      const facId = card.getAttribute("data-expiry-facility-card");
      state.expiryFacility = state.expiryFacility === facId ? "all" : facId;
      el.expiryFacilityFilter.value = state.expiryFacility;
      renderAll();
    });

    el.predFacilityFilter.addEventListener("change", (e) => {
      state.predFacility = e.target.value;
      renderPredictiveIntelligence();
    });

    el.predRiskFilter.addEventListener("change", (e) => {
      state.predRisk = e.target.value;
      renderPredictiveIntelligence();
    });

    el.predResetFiltersBtn.addEventListener("click", () => {
      state.predFacility = "all";
      state.predRisk = "all";
      el.predFacilityFilter.value = "all";
      el.predRiskFilter.value = "all";
      renderPredictiveIntelligence();
    });

    el.predRiskCounts.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-pred-risk-chip]");
      if (!chip) return;
      state.predRisk = chip.getAttribute("data-pred-risk-chip");
      el.predRiskFilter.value = state.predRisk;
      renderPredictiveIntelligence();
    });

    el.predFacilitySummary.addEventListener("click", (e) => {
      const card = e.target.closest("[data-pred-facility-card]");
      if (!card) return;
      const facId = card.getAttribute("data-pred-facility-card");
      state.predFacility = state.predFacility === facId ? "all" : facId;
      el.predFacilityFilter.value = state.predFacility;
      renderPredictiveIntelligence();
    });

    el.chartTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.chartMode = btn.dataset.chart;
        el.chartTabBtns.forEach((b) => {
          const active = b.dataset.chart === state.chartMode;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderChart();
      });
    });

    el.alertSeverityFilter.addEventListener("change", (e) => {
      state.alertSeverity = e.target.value;
      renderAlerts();
    });

    el.categoryFilter.addEventListener("change", (e) => {
      state.category = e.target.value;
      renderTable();
    });

    el.statusFilter.addEventListener("change", (e) => {
      state.status = e.target.value;
      renderTable();
    });

    el.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderTable();
    });

    el.resetFiltersBtn.addEventListener("click", () => {
      state.search = "";
      state.facility = "all";
      state.category = "all";
      state.status = "all";
      el.globalSearch.value = "";
      el.facilityFilter.value = "all";
      el.categoryFilter.value = "all";
      el.statusFilter.value = "all";
      renderAll();
    });

    el.facilityCardsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-facility-card]");
      if (!card) return;
      const facId = card.getAttribute("data-facility-card");
      state.facility = state.facility === facId ? "all" : facId;
      state.predFacility = state.facility;
      state.decisionFacility = state.facility;
      state.redistFacility = state.facility;
      state.procFacility = state.facility;
      state.expiryFacility = state.facility;
      populateSelectors();
      renderAll();
    });

    document.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      const action = actionBtn.getAttribute("data-action");
      const id = parseInt(actionBtn.getAttribute("data-id"), 10);
      if (action === "restock") restockItem(id, 50);
      if (action === "restock-amount") {
        const amt = parseInt(actionBtn.getAttribute("data-amount"), 10) || 50;
        restockItem(id, amt);
      }
      if (action === "inspect") openInspectModal(id);
      if (action === "review-proposal") {
        openProposalModal(actionBtn.getAttribute("data-proposal-id"));
      }
      if (action === "review-po") openPurchaseOrderModal(id);
    });

    el.exportCsvBtn.addEventListener("click", exportCsv);
    el.addItemBtn.addEventListener("click", openAddModal);
    el.modalCloseBtn.addEventListener("click", closeModal);
    el.modal.addEventListener("click", (e) => {
      if (e.target === el.modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.modal.hidden) closeModal();
    });
  }

  // Initialize Dashboard
  populateSelectors();
  bindEvents();
  renderAll();
})();
