// Statistics Workbench deployment bundle; generated, do not edit.
// TypeScript 5.8.3; readable, unminified; one factory per source module.
const factories = Object.create(null);
const dependencyMaps = Object.create(null);

// ===== core/profile.js =====
dependencyMaps["core/profile.js"] = {};
factories["core/profile.js"] = function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyProfile = applyProfile;
exports.validateProfile = validateProfile;
exports.mergeProfiles = mergeProfiles;
// Profiles are deployment preferences, not access controls. Unknown settings survive editing.
function applyProfile(features, p, config) { const order = Array.isArray(p.featureOrder) ? p.featureOrder : [], rank = new Map(order.map((id, i) => [id, i])); return features.map((f, i) => ({ ...f, prominence: (config.showSimulateMenu === false && f.menu === 'Simulate' || config.showResultsWorkspace === false && f.id.startsWith('results.') || config.showBootstrapIntervals === false && f.id === 'interval.multiple') ? 'hidden' : ['primary', 'additional', 'hidden'].includes(p.features?.[f.id]) ? p.features[f.id] : f.prominence, _order: rank.has(f.id) ? rank.get(f.id) : order.length + i })).sort((a, b) => a._order - b._order).map(({ _order, ...f }) => f); }
function validateProfile(p) { if (!p || typeof p !== 'object' || Array.isArray(p))
    throw Error('Expected a JSON object.'); for (const k of ['showResultsWorkspace', 'showSaveResultButtons', 'showDevelopmentDatasets', 'showBootstrapIntervals', 'showSimulateMenu'])
    if (k in p && typeof p[k] !== 'boolean')
        throw Error(k + ' must be true or false.'); for (const k of ['dataTools', 'help', 'hypothesisTests', 'exploration', 'features'])
    if (k in p && (!p[k] || typeof p[k] !== 'object' || Array.isArray(p[k])))
        throw Error(k + ' must be an object.'); for (const [k, v] of Object.entries(p.exploration || {}))
    if (['categoricalMatrix', 'mixedMatrix', 'cramersV', 'etaSquared', 'rocAuc', 'strengthBenchmarks', 'showAdvancedSummary', 'showVariableFilterControls'].includes(k) && typeof v !== 'boolean')
        throw Error(k + ' must be true or false.'); for (const [k, v] of Object.entries(p.features || {}))
    if (!['primary', 'additional', 'hidden'].includes(v))
        throw Error('Invalid prominence for ' + k); if ('featureOrder' in p && (!Array.isArray(p.featureOrder) || p.featureOrder.some(x => typeof x !== 'string') || new Set(p.featureOrder).size !== p.featureOrder.length))
    throw Error('featureOrder must contain unique feature IDs.'); if ('decimalPlaces' in p && (!Number.isInteger(p.decimalPlaces) || p.decimalPlaces < 1 || p.decimalPlaces > 10))
    throw Error('Decimal places must be 1–10.'); if ('pageSize' in p && (!Number.isInteger(p.pageSize) || p.pageSize < 10 || p.pageSize > 200))
    throw Error('Page size must be 10–200.'); for (const k of ['confidenceLevel', 'significanceLevel'])
    if (k in p && !(typeof p[k] === 'number' && p[k] > 0 && p[k] < 1))
        throw Error(k + ' must be between 0 and 1.'); for (const k of ["explorerVariableThreshold", "explorerRelationshipThreshold", "explorerPairThreshold"])
    if (k in p && (!Number.isInteger(p[k]) || p[k] < 0 || p[k] > 100))
        throw Error(k + " must be an integer from 0 to 100."); return p; }
// Merge explicit older profile preferences over the current release profile.
function mergeProfiles(current, previous) { validateProfile(current); validateProfile(previous); const merged = { ...current, ...previous }; for (const k of ['dataTools', 'help', 'hypothesisTests', 'exploration', 'features'])
    if (current[k] || previous[k])
        merged[k] = { ...current[k], ...previous[k] }; if (current.featureOrder || previous.featureOrder)
    merged.featureOrder = [...new Set([...(previous.featureOrder || []), ...(current.featureOrder || [])])]; return validateProfile(merged); }

};

// ===== core/fallback.js =====
dependencyMaps["core/fallback.js"] = {};
factories["core/fallback.js"] = function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fallbackFeatures = void 0;
exports.fallbackFeatures = [
    {
        "id": "file.new",
        "title": "New project",
        "menu": "File",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "file.openproject",
        "title": "Open project backup",
        "menu": "File",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "file.saveproject",
        "title": "Save project backup",
        "menu": "File",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "file.import",
        "title": "Import data (CSV / Excel / paste)",
        "menu": "File",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "file.save",
        "title": "Export active data (CSV)",
        "menu": "File",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "data.grid",
        "title": "Data View",
        "menu": "Data",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "data.variables",
        "title": "Variable View",
        "menu": "Data",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "data.library",
        "title": "Dataset library",
        "menu": "Data",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "data.generate",
        "title": "Generate Data",
        "menu": "Data",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "data.clear",
        "title": "Clear all data",
        "menu": "Data",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "explore.dataset",
        "title": "Dataset Explorer",
        "menu": "Explore",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "explore.variable",
        "title": "Variable Explorer",
        "menu": "Explore",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "explore.relationship",
        "title": "Response Explorer",
        "menu": "Explore",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "explore.normality",
        "title": "Assess Normality",
        "menu": "Explore",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "explore.randomness",
        "title": "Assess Randomness",
        "menu": "Explore",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "explore.quality",
        "title": "Assess Data Quality",
        "menu": "Explore",
        "status": "implemented",
        "prominence": "hidden"
    },
    {
        "id": "graph.histogram",
        "title": "Histogram",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.dotplot",
        "title": "Dotplot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.boxplot",
        "title": "Boxplot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.bar",
        "title": "Bar chart",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.pie",
        "title": "Pie chart",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.pareto",
        "title": "Pareto chart",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.stem",
        "title": "Stem-and-leaf plot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.polygon",
        "title": "Frequency polygon",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.ogive",
        "title": "Ogive",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.scatter",
        "title": "Scatterplot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.qq",
        "title": "Normal quantile (Q–Q) plot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.qqgeneral",
        "title": "General Q-Q plot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.residual",
        "title": "Residual plot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.paired",
        "title": "Paired-observation plot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "graph.time",
        "title": "Time-series plot",
        "menu": "Graphs",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.normal",
        "title": "Normal distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.t",
        "title": "Student t distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.chi",
        "title": "Chi-square distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.f",
        "title": "F distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.binomial",
        "title": "Binomial distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.poisson",
        "title": "Poisson distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.uniform",
        "title": "Continuous uniform distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.exponential",
        "title": "Exponential distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.discrete",
        "title": "Custom discrete distribution",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.drawn",
        "title": "Custom population",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "prob.library",
        "title": "Population Library",
        "menu": "Probability",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.proportion.one",
        "title": "One proportion (normal)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.proportion.two",
        "title": "Two independent proportions (normal)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.mean.one.t",
        "title": "One mean (t)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.mean.two.welch",
        "title": "Two independent means (Welch)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.mean.paired",
        "title": "Matched pairs (t)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.variance.one",
        "title": "Variance and standard deviation (chi-square)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "interval.multiple",
        "title": "Multiple statistics (bootstrap)",
        "menu": "Intervals",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.one.z",
        "title": "One-proportion z-test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.one.exact",
        "title": "Exact binomial test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.one.simulation",
        "title": "Binomial simulation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.two.z",
        "title": "Two-proportion z-test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.two.permutation",
        "title": "Permutation test for two independent proportions",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.paired.mcnemar",
        "title": "McNemar’s test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.paired.exact",
        "title": "Exact McNemar test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.proportion.paired.permutation",
        "title": "Paired permutation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.one.t",
        "title": "One mean (t)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.one.bootstrap",
        "title": "Bootstrap test for one mean",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.one.z",
        "title": "One-sample z-test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.median.one.sign",
        "title": "One-sample sign test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.median.one.signedrank",
        "title": "One-sample Wilcoxon signed-rank test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.two.welch",
        "title": "Welch’s t-test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.two.permutation",
        "title": "Permutation test for two independent means",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.two.bootstrap",
        "title": "Bootstrap test for two independent means",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.two.pooled",
        "title": "Pooled t-test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.median.two.ranksum",
        "title": "Mann–Whitney (Wilcoxon rank-sum) test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.paired.t",
        "title": "Paired t-test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.paired.permutation",
        "title": "Paired sign-flipping permutation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.mean.paired.bootstrap",
        "title": "Bootstrap test for a mean paired difference",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.median.paired.sign",
        "title": "Matched-pairs sign test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.median.paired.signedrank",
        "title": "Matched-pairs Wilcoxon signed-rank test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.gof.chi",
        "title": "Chi-square goodness-of-fit",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.gof.exact",
        "title": "Exact multinomial test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.gof.simulation",
        "title": "Multinomial simulation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.contingency.independence",
        "title": "Chi-square test of independence",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.contingency.homogeneity",
        "title": "Chi-square test of homogeneity",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.contingency.fisher",
        "title": "Fisher’s exact test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.contingency.permutation",
        "title": "Contingency table permutation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.contingency.independence.simulation",
        "title": "Contingency table independence simulation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.contingency.homogeneity.simulation",
        "title": "Contingency table homogeneity simulation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.correlation.pearson",
        "title": "Linear correlation test (Pearson)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.correlation.spearman",
        "title": "Spearman rank correlation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.correlation.kendall",
        "title": "Kendall rank correlation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.correlation.pearson.permutation",
        "title": "Pearson correlation permutation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.correlation.spearman.permutation",
        "title": "Spearman correlation permutation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.correlation.kendall.permutation",
        "title": "Kendall correlation permutation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.anova.one",
        "title": "One-way ANOVA",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.anova.welch",
        "title": "Welch one-way ANOVA",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "additional"
    },
    {
        "id": "test.anova.kruskal",
        "title": "Kruskal–Wallis test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.anova.permutation",
        "title": "Permutation ANOVA",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.anova.bootstrap",
        "title": "Bootstrap ANOVA (classical F)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.anova.bootstrap.welch",
        "title": "Bootstrap ANOVA (Welch F)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.variance.one",
        "title": "One variance or standard deviation (chi-square)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.variance.two",
        "title": "Two variances (F-test)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "simulate.lln",
        "title": "Law of Large Numbers",
        "menu": "Simulate",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "simulate.clt",
        "title": "Central Limit Theorem and sampling distributions",
        "menu": "Simulate",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "simulate.coverage",
        "title": "Confidence interval coverage",
        "menu": "Simulate",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "simulate.hypothesis",
        "title": "Hypothesis testing",
        "menu": "Simulate",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "simulate.robustness",
        "title": "Hypothesis test robustness",
        "menu": "Simulate",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "regression.multiple",
        "title": "Multiple regression",
        "menu": "More",
        "status": "planned",
        "prominence": "hidden"
    },
    {
        "id": "results.history",
        "title": "Saved Results",
        "menu": "View",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "results.clear",
        "title": "Clear Saved Results",
        "menu": "View",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "help.about",
        "title": "About Statistics Workbench",
        "menu": "View",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.normality.shapiro",
        "title": "Shapiro–Wilk normality test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.normality.anderson",
        "title": "Anderson–Darling normality test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.normality.dagostino",
        "title": "D’Agostino–Pearson normality test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.normality.qq",
        "title": "Q-Q plot correlation test (simulation)",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.spread.bartlett",
        "title": "Bartlett test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.spread.levene",
        "title": "Levene test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.spread.brown",
        "title": "Brown–Forsythe test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.spread.fligner",
        "title": "Fligner–Killeen test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.randomness.binary",
        "title": "Two-category runs test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.randomness.median",
        "title": "Runs for numerical data",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.randomness.updown",
        "title": "Up/down runs test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.randomness.turning",
        "title": "Turning points test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    },
    {
        "id": "test.randomness.serial",
        "title": "Lag-one serial correlation test",
        "menu": "Tests",
        "status": "implemented",
        "prominence": "primary"
    }
];

};

// ===== core/config.js =====
dependencyMaps["core/config.js"] = {"./profile.js":"core/profile.js","./fallback.js":"core/fallback.js"};
factories["core/config.js"] = function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.json = json;
exports.loadConfig = loadConfig;
const profile_js_1 = require("./profile.js");
const fallback_js_1 = require("./fallback.js");
async function json(path) { const r = await fetch(path); if (!r.ok)
    throw Error('Cannot load ' + path); return r.json(); }
async function loadConfig() {
    const warnings = [];
    async function read(path, fallback, valid) { try {
        const x = await json(path);
        if (!valid(x))
            throw Error('Invalid format');
        return x;
    }
    catch (e) {
        warnings.push(path + ': ' + e.message);
        return fallback;
    } }
    const object = x => x && typeof x === 'object' && !Array.isArray(x);
    const defaults = await read('config/defaults.json', {}, object);
    const menus = await read('config/menus.json', ['File', 'Data', 'Explore', 'Graphs', 'Probability', 'Intervals', 'Tests', 'Simulate', 'More', 'View'], x => Array.isArray(x) && x.every(y => typeof y === 'string'));
    const features = await read('config/features.json', fallback_js_1.fallbackFeatures, x => Array.isArray(x) && x.every(y => y && typeof y.id === 'string' && typeof y.title === 'string' && typeof y.menu === 'string' && ['primary', 'additional', 'hidden'].includes(y.prominence)));
    let profile = new URLSearchParams(location.search).get('profile') || 'elementary';
    if (!['elementary', 'full', 'assessment'].includes(profile)) {
        warnings.push('Unknown profile; using elementary.');
        profile = 'elementary';
    }
    const p = await read('config/profiles/' + profile + '.json', {}, x => { (0, profile_js_1.validateProfile)(x); return true; });
    const config = { showResultsWorkspace: true, showSaveResultButtons: true, showBootstrapIntervals: true, showSimulateMenu: true, ...defaults, ...p, dataTools: { compute: true, filter: true, ...defaults.dataTools, ...p.dataTools }, hypothesisTests: { showEffectSizes: true, showAssumptionChecks: true, showMethodComparisons: true, ...defaults.hypothesisTests, ...p.hypothesisTests }, exploration: { categoricalMatrix: true, mixedMatrix: true, cramersV: true, etaSquared: true, rocAuc: true, strengthBenchmarks: true, showAdvancedSummary: true, showVariableFilterControls: true, ...defaults.exploration, ...p.exploration }, help: { showInfoIcons: true, enableHoverHelp: true, ...defaults.help, ...p.help } };
    if (!Number.isInteger(config.pageSize) || config.pageSize < 10 || config.pageSize > 200)
        config.pageSize = 50;
    if (!Number.isInteger(config.decimalPlaces) || config.decimalPlaces < 1 || config.decimalPlaces > 10)
        config.decimalPlaces = 4;
    for (const [k, v] of [['confidenceLevel', .95], ['significanceLevel', .05]])
        if (!(typeof config[k] === 'number' && config[k] > 0 && config[k] < 1)) {
            if (config[k] !== undefined)
                warnings.push(k + ': invalid; using ' + v);
            config[k] = v;
        }
    for (const k of ["explorerVariableThreshold", "explorerRelationshipThreshold", "explorerPairThreshold"])
        if (!Number.isInteger(config[k]) || config[k] < 0 || config[k] > 100)
            config[k] = 8;
    return { config, menus, features: (0, profile_js_1.applyProfile)(features, p, config), profile, warnings };
}

};

// ===== interface/dom.js =====
dependencyMaps["interface/dom.js"] = {};
factories["interface/dom.js"] = function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulationUpdateMs = exports.simulationRates = exports.button = void 0;
exports.el = el;
exports.select = select;
exports.table = table;
exports.panel = panel;
exports.download = download;
exports.simulationSpeed = simulationSpeed;
function el(tag, props = {}, ...children) { const x = document.createElement(tag); for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on'))
        x.addEventListener(k.slice(2), v);
    else if (k === 'class')
        x.className = v;
    else if (k === 'text')
        x.textContent = v;
    else if (k in x && k !== 'role')
        x[k] = v;
    else
        x.setAttribute(k, v);
} for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined)
        continue;
    x.append(c instanceof Node ? c : document.createTextNode(String(c)));
} return x; }
const button = (text, fn, cls = '') => el('button', { type: 'button', class: cls + (text === 'New random seed' ? ' seed-action' : ''), onclick: fn }, text);
exports.button = button;
function select(options, selected) { const s = el('select'); for (const o of options) {
    const v = typeof o === 'string' ? [o, o] : o;
    s.append(el('option', { value: v[0] }, v[1]));
} if (selected !== undefined)
    s.value = selected; return s; }
function table(headers, rows) { const t = el('table', {}, el('thead', {}, el('tr', {}, headers.map(h => el('th', {}, h)))), el('tbody', {}, rows.map(r => el('tr', {}, r.map(v => el('td', {}, v)))))); const wrapper = el('div', { class: 'scroll-table', tabIndex: 0, ariaLabel: 'Table; scroll horizontally if needed' }, t); return wrapper; }
function panel(title, ...content) { return el('div', { class: 'panel' }, el('h2', {}, title), ...content); }
function download(name, content, type) { const url = URL.createObjectURL(new Blob([content], { type })); const a = el('a', { href: url, download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
exports.simulationRates = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
exports.simulationUpdateMs = 200;
// Continuous-mode rate control. Changing the rate never touches the experiment or its timer.
function simulationSpeed(rates, initial, unit = 'samples') {
    let index = rates.indexOf(initial);
    if (index < 0)
        throw Error('Invalid initial simulation speed');
    const display = el('span', { class: 'simulation-speed-value', 'aria-live': 'polite', 'aria-atomic': 'true' });
    const slower = (0, exports.button)('−', () => change(-1), 'simulation-speed-step'), faster = (0, exports.button)('+', () => change(1), 'simulation-speed-step');
    slower.setAttribute('aria-label', 'Decrease continuous speed');
    slower.title = 'Decrease continuous speed';
    faster.setAttribute('aria-label', 'Increase continuous speed');
    faster.title = 'Increase continuous speed';
    const control = el('div', { class: 'simulation-speed', role: 'group', 'aria-label': 'Continuous speed' }, el('span', { class: 'simulation-speed-label' }, 'Continuous speed'), el('div', { class: 'simulation-speed-buttons' }, slower, display, faster));
    function update() { const count = rates[index]; display.textContent = count.toLocaleString('en-US') + ' / update'; display.title = count + ' ' + unit + ' per update'; control.setAttribute('data-speed', String(count)); slower.disabled = index === 0; faster.disabled = index === rates.length - 1; }
    function change(delta) { index = Math.max(0, Math.min(rates.length - 1, index + delta)); update(); }
    update();
    return { control, get value() { return rates[index]; } };
}

};

// ===== configure.js =====
dependencyMaps["configure.js"] = {"./core/config.js":"core/config.js","./core/profile.js":"core/profile.js","./interface/dom.js":"interface/dom.js"};
factories["configure.js"] = async function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_js_1 = require("./core/config.js");
const profile_js_1 = require("./core/profile.js");
const dom_js_1 = require("./interface/dom.js");
const root = document.getElementById('configuration');
try {
    const [defaults, features, menus] = await Promise.all(['defaults', 'features', 'menus'].map(x => (0, config_js_1.json)('config/' + x + '.json')));
    let profile = {}, name = 'elementary';
    const status = (0, dom_js_1.el)('p', { role: 'status' }), editor = (0, dom_js_1.el)('div'), which = (0, dom_js_1.select)(['elementary', 'full', 'assessment']);
    function set(path, value) { let o = profile; for (const k of path.slice(0, -1))
        o = o[k] ??= {}; o[path.at(-1)] = value; }
    function get(path) { return path.reduce((o, k) => o?.[k], profile) ?? path.reduce((o, k) => o?.[k], defaults); }
    function checkbox(label, path) { const i = (0, dom_js_1.el)('input', { type: 'checkbox', checked: get(path) !== false, onchange: () => set(path, i.checked) }); return (0, dom_js_1.el)('label', { class: 'candidate' }, i, ' ' + label); }
    function numeric(label, key) { const i = (0, dom_js_1.el)('input', { type: 'number', value: String(get([key]) ?? ''), onchange: () => set([key], Number(i.value)) }); return (0, dom_js_1.el)('label', { class: 'field' }, label, i); }
    function ordered() { const ids = profile.featureOrder || [], rank = new Map(ids.map((id, i) => [id, i])); return features.slice().sort((a, b) => (rank.get(a.id) ?? ids.length + features.indexOf(a)) - (rank.get(b.id) ?? ids.length + features.indexOf(b))); }
    function render() { editor.replaceChildren((0, dom_js_1.panel)('General', checkbox('Show Results workspace', ['showResultsWorkspace']), checkbox('Show Save Result buttons (requires Results workspace)', ['showSaveResultButtons']), checkbox('Show bootstrap confidence intervals', ['showBootstrapIntervals']), checkbox('Show Simulate menu', ['showSimulateMenu']), checkbox('Show development and verification datasets', ['showDevelopmentDatasets']), numeric('Decimal places', 'decimalPlaces'), numeric('Default confidence level', 'confidenceLevel'), numeric('Default significance level', 'significanceLevel'), numeric('Spreadsheet page size', 'pageSize')), (0, dom_js_1.panel)('Explorer defaults', (0, dom_js_1.el)('p', {}, 'Select all automatically at or below these limits. Above a limit, start with no selections. Zero always requires a manual selection.'), numeric('Variables per dataset', 'explorerVariableThreshold'), numeric('Response relationship details', 'explorerRelationshipThreshold'), numeric('Dataset association details per section', 'explorerPairThreshold')), (0, dom_js_1.panel)('Exploration options', (0, dom_js_1.el)('p', {}, 'All procedures remain available unless you explicitly hide them. The elementary profile starts with advanced association estimates collapsed.'), ...Object.entries({ categoricalMatrix: 'Show categorical association matrix', mixedMatrix: 'Show mixed-variable association matrix', cramersV: 'Allow Cramér’s V', etaSquared: 'Allow eta squared', rocAuc: 'Allow ROC AUC', strengthBenchmarks: 'Show explorer association-strength explanations', showAdvancedSummary: 'Show advanced association estimates in summary by default', showVariableFilterControls: 'Show Variable Explorer filter and grouping buttons by default' }).map(([k, label]) => checkbox(label, ['exploration', k]))), (0, dom_js_1.panel)('Help and analysis options', ...Object.keys(defaults.help || {}).map(k => checkbox(k.replace(/([A-Z])/g, ' $1'), ['help', k])), ...Object.keys(defaults.hypothesisTests || {}).map(k => checkbox(k.replace(/([A-Z])/g, ' $1'), ['hypothesisTests', k])), ...Object.keys(defaults.dataTools || {}).map(k => checkbox('Data: ' + k.replace(/([A-Z])/g, ' $1'), ['dataTools', k])))); for (const menu of menus) {
        const rows = ordered().filter(f => f.menu === menu);
        if (!rows.length)
            continue;
        const section = (0, dom_js_1.el)('details', { class: 'panel' }, (0, dom_js_1.el)('summary', {}, menu));
        for (const [i, f] of rows.entries()) {
            const mode = (0, dom_js_1.select)([['primary', 'Primary'], ['additional', 'Additional'], ['hidden', 'Hidden']], profile.features?.[f.id] ?? f.prominence);
            mode.onchange = () => set(['features', f.id], mode.value);
            function move(delta) { const next = ordered().map(x => x.id), a = next.indexOf(f.id), b = next.indexOf(rows[i + delta].id); [next[a], next[b]] = [next[b], next[a]]; profile.featureOrder = next; render(); for (const d of editor.querySelectorAll('details'))
                if (d.querySelector('summary').textContent === menu)
                    d.open = true; }
            const up = (0, dom_js_1.button)('↑', () => move(-1)), down = (0, dom_js_1.button)('↓', () => move(1));
            up.disabled = i === 0;
            down.disabled = i === rows.length - 1;
            up.setAttribute('aria-label', 'Move ' + f.title + ' up');
            down.setAttribute('aria-label', 'Move ' + f.title + ' down');
            section.append((0, dom_js_1.el)('div', { class: 'toolbar' }, (0, dom_js_1.el)('span', {}, f.title + (f.status === 'planned' ? ' (planned)' : '')), mode, up, down));
        }
        editor.append(section);
    } }
    async function load() { try {
        name = which.value;
        profile = (0, profile_js_1.validateProfile)(await (0, config_js_1.json)('config/profiles/' + name + '.json'));
        render();
        status.textContent = 'Loaded ' + name + ' profile.';
    }
    catch (e) {
        status.textContent = e.message;
    } }
    const merge = (0, dom_js_1.el)('input', { type: 'checkbox', checked: true });
    const file = (0, dom_js_1.el)('input', { type: 'file', accept: '.json,application/json', onchange: async () => { try {
            const next = (0, profile_js_1.validateProfile)(JSON.parse(await file.files[0].text()));
            profile = merge.checked ? (0, profile_js_1.mergeProfiles)((0, profile_js_1.validateProfile)(await (0, config_js_1.json)('config/profiles/' + which.value + '.json')), next) : next;
            name = which.value;
            render();
            status.textContent = merge.checked ? 'Merged previous settings with the selected release profile. Export to save changes.' : 'Imported profile. Export to save changes.';
        }
        catch (e) {
            status.textContent = e.message;
        } } });
    root.replaceChildren((0, dom_js_1.panel)('Configuration utility', (0, dom_js_1.el)('p', {}, 'Select a deployed profile or open a previously exported profile. Change settings and menu order, then export a JSON file and replace config/profiles/' + name + '.json on your website. No student data is included. Planned procedures cannot be enabled until implemented. Primary items appear before additional items.'), (0, dom_js_1.el)('div', { class: 'toolbar' }, which, (0, dom_js_1.button)('Load deployed profile', load), (0, dom_js_1.el)('label', { class: 'candidate' }, merge, ' Merge imported profile with selected release profile'), file, (0, dom_js_1.button)('Export configuration', () => { try {
        (0, profile_js_1.validateProfile)(profile);
        (0, dom_js_1.download)(which.value + '.json', JSON.stringify(profile, null, 2) + '\n', 'application/json');
        status.textContent = 'Exported ' + which.value + '.json; replace config/profiles/' + which.value + '.json to deploy.';
    }
    catch (e) {
        status.textContent = e.message;
    } })), status), editor);
    await load();
}
catch (e) {
    root.textContent = 'Unable to load configuration: ' + e.message;
}

};

const cache = Object.create(null);
function prepare(id) {
    const module = {exports: {}};
    cache[id] = module;
    for (const dep of Object.values(dependencyMaps[id])) load(dep);
    return module;
}
function localRequire(id) { return spec => {
    if (!Object.hasOwn(dependencyMaps[id],spec)) throw new Error('Unknown module '+spec+' in '+id);
    return load(dependencyMaps[id][spec]);
}; }
function load(id) {
    if (Object.hasOwn(cache,id)) return cache[id].exports;
    const module = prepare(id);
    factories[id](localRequire(id),module.exports,module);
    return module.exports;
}
const entry = "configure.js";
const module = prepare(entry);
await factories[entry](localRequire(entry),module.exports,module);
