/* Priscilla PhD — Local Biomedical Research Intelligence Platform
 * Strictly aligned to the ORIGINAL PhD topic & 7 Research Pillars.
 * Zero external CDN dependencies — works 100% offline.
 */

(function () {
  "use strict";

  const DATA = window.PHD_DATA || { meta: {}, papers: [] };
  const PAPERS = DATA.papers || [];

  const NAV_SECTIONS = [
    { group: "Overview", id: "dashboard", num: "01", label: "Dashboard" },
    { group: "Overview", id: "profile", num: "02", label: "Academic Profile & CV" },
    { group: "Overview", id: "topic", num: "03", label: "Original PhD Topic" },
    { group: "Overview", id: "objectives", num: "04", label: "Objectives & Questions" },
    { group: "Evidence Base", id: "library", num: "05", label: "Literature Library" },
    { group: "Evidence Base", id: "litreview", num: "06", label: "Literature Review" },
    { group: "Evidence Base", id: "geo", num: "07", label: "GEO Dataset Explorer" },
    { group: "Biological Intelligence", id: "genes", num: "08", label: "Host Gene Explorer" },
    { group: "Biological Intelligence", id: "immune", num: "09", label: "Immune-Response Analysis" },
    { group: "Biological Intelligence", id: "biomarkers", num: "10", label: "Biomarker Catalogue" },
    { group: "Biological Intelligence", id: "pathways", num: "11", label: "Pathway Analysis" },
    { group: "Biological Intelligence", id: "micro", num: "12", label: "Microbiological Research" },
    { group: "Methods & Strategy", id: "bioinfo", num: "13", label: "Bioinformatics Methodology" },
    { group: "Methods & Strategy", id: "ml", num: "14", label: "ML Methodology" },
    { group: "Methods & Strategy", id: "gaps", num: "15", label: "Research-Gap Analysis" },
    { group: "Methods & Strategy", id: "proposal", num: "16", label: "PhD Proposal" },
    { group: "Outputs", id: "refs", num: "17", label: "Publications & References" },
    { group: "Outputs", id: "tracker", num: "18", label: "Progress Tracker" },
    { group: "Project Operations", id: "ops", num: "19", label: "Operations Dashboard" },
    { group: "Project Operations", id: "sops", num: "20", label: "STANDARD OPERATING PROCEDURES" },
    { group: "Project Operations", id: "reflinks", num: "21", label: "Reference Links & Downloads" },
  ];

  const PILLARS = [
    { num: 1, title: "Host Gene-Expression Analysis in PTB", desc: "Whole-blood transcriptomic profiling of pulmonary tuberculosis versus healthy controls and mimicking lung conditions across Illumina microarray and RNA-seq cohorts." },
    { num: 2, title: "Host Immune Responses to M. tuberculosis", desc: "Dissecting Type I/II interferon signaling, neutrophil/monocyte activation, complement cascades, adaptive T/B/NK depletion, and cellular deconvolution." },
    { num: 3, title: "Active TB versus Latent TB", desc: "Evaluating robust transcriptional separation between active TB (ATB), latent TB infection (LTBI), and subclinical/incipient progression endotypes." },
    { num: 4, title: "Host–Microbiological Integration", desc: "Investigating compatible quantitative sputum bacterial-load metadata (MGIT TTP, Xpert Ct, culture conversion) — flagging absence in 5 core microarrays and adding GSE89403." },
    { num: 5, title: "Molecular Biomarkers & Gene Signatures", desc: "Standardizing and benchmarking parsimonious host-response signatures (Sweeney3, RISK4, RISK6, Zak16, Kaforou, Sambarey10, TRACE4, BATF2)." },
    { num: 6, title: "Bioinformatics, Pathway & Network Analysis", desc: "Reproducible QC, donor deduplication, normalization, limma/DESeq2 DGE, WGCNA/BTM modules, ORA/GSEA, and protein-protein interaction networks." },
    { num: 7, title: "Machine Learning & Explainability", desc: "Leakage-free LODO cross-validation, ElasticNet/RF/XGBoost/k-TSP classifiers, TreeSHAP interpretability, probability calibration, and Decision Curve Analysis." },
  ];

  const GEO_DATASETS = [
    { acc: "GSE19491", status: "Core Verified", platform: "GPL6947 (HT-12 V3.0)", profiles: 498, groups: "UK/SA TB, LTBI, BCG, Still's, SLE, Staph, Strep, HC", micro: "No (harmonized)", warn: "SuperSeries (6 SubSeries): includes longitudinal GSE19435 & sorted cells GSE19443. Deduplicate donors.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19491", ref: "Berry et al. 2010 (PMID: 20725040)" },
    { acc: "GSE37250", status: "Core Verified", platform: "GPL10558 (HT-12 V4.0)", profiles: 537, groups: "Cape Town (300) & Malawi (237): ATB, LTBI, OD; HIV+/-", micro: "No (harmonized)", warn: "Clean whole-blood cohort. Primary resource for HIV-confounder interaction modeling.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE37250", ref: "Kaforou et al. 2013 (PMID: 24167453)" },
    { acc: "GSE42834", status: "Core Verified", platform: "GPL10558 (HT-12 V4.0)", profiles: 356, groups: "TB, sarcoidosis, pneumonia, lung cancer", micro: "No (harmonized)", warn: "CRITICAL QC: Third-party GEO comment flags identical non-normalized profiles. Also repeat/sorted SubSeries.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE42834", ref: "Bloom et al. 2013 (PMID: 23940611)" },
    { acc: "GSE83456", status: "Core Verified", platform: "GPL10558 (HT-12 V4.0)", profiles: 202, groups: "HC (61), EPTB (47), PTB (45), sarcoidosis (49)", micro: "No (harmonized)", warn: "Well-balanced cohort for PTB vs EPTB and granulomatous specificity.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE83456", ref: "Blankley et al. 2016 (PMID: 27706152)" },
    { acc: "GSE144127", status: "Core Verified", platform: "GPL10558 (HT-12 V4.0)", profiles: 628, groups: "Prospective NHS IDEA/VANTDET: PTB, EPTB, OD ± LTBI", micro: "No (harmonized)", warn: "6–12 mo prospective follow-up. Reserved as LOCKED external clinical validation cohort.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE144127", ref: "Hoang et al. 2021 (PMID: 33508221)" },
    { acc: "GSE89403", status: "Supplementary (Pillar 4 Key)", platform: "GPL11154 (HiSeq 2000 RNA-seq)", profiles: 914, groups: "100 TB cases + 38 controls; DX, Day 7, Wk 4, Wk 24 (replicates)", micro: "YES (Subset: MGIT TTP n=58; culture conv n=76; Xpert Ct)", warn: "Top public candidate for genuine host-RNA + quantitative sputum bacterial load integration!", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE89403", ref: "Thompson et al. 2017 (PMID: 29050771)" },
    { acc: "GSE101705", status: "Supplementary (India)", platform: "GPL18573 (NextSeq RNA-seq)", profiles: 44, groups: "South India: 28 ATB, 16 LTBI", micro: "Sputum culture confirmed", warn: "Provides direct South Indian geographic validation context.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE101705", ref: "Leong et al. 2018 (PMID: 29559120)" },
    { acc: "GSE107994", status: "Supplementary (RNA-seq)", platform: "GPL20301 (HiSeq RNA-seq)", profiles: 107, groups: "UK: uninfected contacts, LTBI, ATB/progressors", micro: "Clinical/culture ref", warn: "Cross-platform RNA-seq transfer validation.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE107994", ref: "Singhania et al. 2018 (PMID: 29921861)" },
    { acc: "GSE79362", status: "Supplementary (Progression)", platform: "GPL11154 (HiSeq RNA-seq)", profiles: 107, groups: "South Africa adolescents: progressors vs non-progressors", micro: "Longitudinal TB incidence", warn: "Core progression validation cohort (Zak16).", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE79362", ref: "Zak et al. 2016 (PMID: 27017310)" },
    { acc: "GSE152218", status: "Supplementary (India)", platform: "RNA-seq", profiles: 48, groups: "India: ATB vs HC/LTBI", micro: "Sputum confirmed", warn: "Additional South Asian RNA-seq validation cohort.", url: "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE152218", ref: "Johnson et al. 2021" },
  ];

  const GENES = [
    ["GBP5", "Up in ATB", "Sweeney3, Xpert MTB-HR, Roe3", "Type I/II IFN & Inflammasome", "PMID: 26907218; 30919880"],
    ["DUSP3", "Up in ATB", "Sweeney3, Xpert MTB-HR", "MAPK Phosphatase / Innate Immunity", "PMID: 26907218"],
    ["KLF2", "Down in ATB", "Sweeney3, Xpert MTB-HR", "T-Cell Quiescence / Vascular Homeostasis", "PMID: 26907218"],
    ["BATF2", "Up in ATB", "Roe1, Roe3, Nakiboneka", "Type I IFN Transcription Factor", "PMID: 27734027; 30542107"],
    ["FCGR1A", "Up in ATB", "Long10, Nakiboneka (CD64)", "IgG Receptor / Myeloid Activation", "PMID: 34801869; 42419448"],
    ["FCGR1B", "Up in ATB", "Shan3, Maertzdorf4", "IgG Receptor / Neutrophil-Monocyte", "PMID: 39609541"],
    ["FCGR1C", "Up in ATB", "Krishnan4 (Male pediatric)", "IgG Receptor / Innate", "PMID: 39039071"],
    ["SERPING1", "Up in ATB", "Lubbers multi-cohort", "Complement C1-Inhibitor", "PMID: 32179338"],
    ["ANKRD22", "Up in ATB", "Shan3, TB Core", "IFN-Inducible Immune Response", "PMID: 39609541"],
    ["SCARF1", "Up in ATB", "Roe3", "Scavenger Receptor / Apoptotic Clearance", "PMID: 30919880"],
    ["GBP1", "Up in ATB", "Long10", "Guanylate Binding Protein / IFN", "PMID: 34801869"],
    ["GBP2", "Up in ATB", "Long10, Krishnan4", "Guanylate Binding Protein / IFN", "PMID: 34801869; 39039071"],
    ["GBP4", "Up in ATB", "Krishnan4 (Female pediatric)", "Guanylate Binding Protein / IFN", "PMID: 39039071"],
    ["GBP6", "Up in ATB", "Krishnan4 (Female pediatric)", "Guanylate Binding Protein / IFN", "PMID: 39039071"],
    ["CD274", "Up in ATB", "Long10, Xia3 (NETs)", "PD-L1 Immune Checkpoint", "PMID: 34801869; 40607433"],
    ["IRF1", "Up in ATB", "Xia3 (NETs)", "Interferon Regulatory Factor", "PMID: 40607433"],
    ["STAT1", "Up in ATB", "Zhu7 (PANoptosis)", "JAK-STAT Interferon Signaling", "PMID: 43166441"],
    ["CASP1", "Up in ATB", "Ren4 (Autophagy), Zhu7", "Inflammasome / Pyroptosis", "PMID: 40487315; 43166441"],
    ["CASP5", "Up in ATB", "Zhu7 (PANoptosis)", "Non-canonical Inflammasome", "PMID: 43166441"],
    ["AIM2", "Up in ATB", "Zhu7 (PANoptosis)", "Cytosolic DNA Sensor", "PMID: 43166441"],
    ["TNFSF10", "Up in ATB", "Zhu7, Badr (TB/RA)", "TRAIL / Apoptosis", "PMID: 30845171; 43166441"],
    ["TRIM5", "Up in ATB", "Ren4 (Autophagy)", "E3 Ubiquitin Ligase / Autophagy", "PMID: 40487315"],
    ["NPC2", "Up in ATB", "de Araujo (Single mRNA)", "Cholesterol Transport / Lysosome", "PMID: 34685683"],
    ["C1QB", "Up in ATB", "Nakiboneka, Classical TB", "Complement C1q Subunit", "PMID: 42419448"],
    ["RAB20", "Up in ATB/HIV", "Kulkarni2 (Adv HIV)", "Phagosome Maturation / TLR", "PMID: 33692804"],
    ["INSL3", "Diff in ATB/HIV", "Kulkarni2 (Adv HIV)", "Advanced HIV TB Classifier", "PMID: 33692804"],
    ["SLAMF8", "Up in ATB", "Krishnan4 (Male pediatric)", "Macrophage / ROS Regulation", "PMID: 39039071"],
    ["SLC26A8", "Up in ATB", "Shan3", "Immune-Related Anion Transporter", "PMID: 39609541"],
  ];

  const SIGNATURES = [
    ["Sweeney3", 3, "GBP5, DUSP3, KLF2", "Whole blood mRNA", "ATB vs HC/LTBI/OD;Basis of Xpert MTB-HR", "PMID: 26907218"],
    ["Xpert MTB-HR", 3, "GBP5, DUSP3, KLF2", "Fingerstick RT-qPCR", "AUC 0.94 vs Ultra (Sutherland); 0.814 tertiary (Wu)", "PMCID: PMC9258935; PMID: 37848021"],
    ["RISK4", 4, "GAS6, SEPT4, CD1C, BLK", "Whole blood RNA/qPCR", "Pan-African TB progression signature", "DOI: 10.1164/rccm.201711-2340OC"],
    ["RISK6", 6, "6-gene ratio score", "Whole blood RNA/qPCR", "ATB vs HD AUC 0.94; vs LTBI 0.93 (Bayaa)", "PMID: 32451443; 34211042"],
    ["Zak16", 16, "16 IFN-related transcripts", "Whole blood RNA-seq", "Prospective progression correlate of risk", "PMID: 27017310"],
    ["Roe1 (BATF2)", 1, "BATF2", "Whole blood mRNA", "AUC 0.93–0.99 (HIV-); 0.85 (HIV+)", "PMID: 27734027"],
    ["Roe3", 3, "BATF2, GBP5, SCARF1", "Whole blood RNA", "UK contacts: PPV 50%, NPV 99.3%", "PMID: 30919880"],
    ["Maertzdorf4", 4, "4-gene RT-PCR panel", "RT-qPCR", "Point-of-care TB classification", "PMID: 26682570"],
    ["Sambarey10", 10, "10-gene network panel", "Whole blood RNA", "India-validated network signature", "PMID: 28065665"],
    ["NANO6", 6, "6-gene NanoString panel", "NanoString nCounter", "Validated in South India & 10 datasets", "PMID: 35015839"],
    ["TRACE4", 4, "4-gene host panel", "NanoString", "Xpert Ultra very-low/trace (test AUC 0.88)", "PMID: 42086105"],
    ["Kaforou22/27", 27, "HIV-stratified signatures", "Microarray", "Derived in GSE37250 (SA & Malawi)", "PMID: 24167453"],
    ["Berry393", 393, "IFN/neutrophil modules", "Microarray", "Foundational discovery signature (GSE19491)", "PMID: 20725040"],
    ["PTBD", "TSP", "Top-scoring pair ML", "Whole blood (n=2,792)", "Test AUC 0.869; external AUC 0.909", "PMID: 41888771"],
    ["neu-TB", 4, "Neutrophil-derived 4-gene", "Neutrophil RNA-seq", "ATB vs ORD AUC 0.969", "PMID: 41817214"],
    ["HeptaTB Dx", 7, "MT1G, SCO2, CREB5, MGST1, PARP9, ATF3, MUC1", "GEO + RT-qPCR", "Val AUC 0.930; RT-qPCR AUC 0.778", "PMID: 41405396"],
    ["Autophagy4", 4, "CASP1, FAS, TRIM5, C5", "GEO + qPCR", "OD AUC 0.89–0.90; ATB vs LTBI 0.83–0.98", "PMID: 40487315"],
    ["PANoptosis7", 7, "AIM2, CASP1, CASP5, CHMP5, POLB, STAT1, TNFSF10", "8 GEO cohorts", "Mean RF AUC 0.898 + DCA", "PMID: 43166441"],
  ];

  const GAPS = [
    ["G01", "Pillar 1/5", "Specificity collapse vs. sarcoidosis, pneumonia & lung cancer", "High", "Critical"],
    ["G02", "Pillar 5", "Low gene overlap & variable replicability across 72+ TB signatures", "High", "Critical"],
    ["G03", "Pillar 7", "Prospective clinical drop-off vs. optimistic case-control estimates", "High", "Critical"],
    ["G04", "Pillar 2", "Transcriptional divergence & threshold drift in HIV+ vs. HIV- TB", "High", "Critical"],
    ["G05", "Pillar 6", "Donor overlap, GSE42834 duplicate profiles & pre-split ComBat leakage", "High", "Critical"],
    ["G06", "Pillar 6/7", "Microarray-to-RNA-seq scaling drift without rank-invariant normalization", "High", "High"],
    ["G07", "Pillar 7", "Absence of probability calibration, uncertainty & DCA net benefit", "High", "High"],
    ["G08", "Pillar 1", "Lower sensitivity of PTB signatures in extrapulmonary TB (EPTB)", "High", "High"],
    ["G09", "Pillar 2", "Bulk whole-blood leukocyte shifts vs. intrinsic transcriptional regulation", "High", "High"],
    ["G10", "Pillar 1/5", "Underrepresentation of South Asian cohorts in ORD benchmarks", "High", "High"],
    ["G11", "Pillar 3", "Weaker sensitivity in asymptomatic & incipient subclinical TB", "Moderate", "High"],
    ["G12", "Pillar 5", "Redundant pathway-filtered discovery without head-to-head benchmarks", "High", "High"],
    ["G13", "Pillar 2", "Underexplored biological sex bias in adult/pediatric TB RNA cutoffs", "Moderate", "Medium"],
    ["G14", "Pillar 1/3", "Scarcity of validated non-sputum signatures for childhood TB", "Moderate", "Medium"],
    ["G15", "Pillar 3/4", "Relapse-free cure vs. transient inflammation during anti-TB therapy", "Moderate", "Medium"],
    ["G16", "Pillar 2", "Type I IFN overlap with autoimmune, viral & metabolic comorbidities", "Low", "Medium"],
    ["G17", "Pillar 4", "Limited public paired host-RNA + quantitative sputum load datasets (GSE89403 bridges gap!)", "Moderate (GSE89403)", "High"],
    ["G18", "Pillar 4/5", "Scarcity of externally validated paired multi-modal cohorts", "Low", "Defer"],
  ];

  const DEFAULT_TASKS = [
    { id: "s1_1", stage: "Stage 1", text: "Create Priscilla_PhD folder architecture & initial Master_References.csv (120 PubMed papers)", done: true },
    { id: "s1_2", stage: "Stage 1", text: "Catalog 5 initial public GEO datasets in Verified_GEO_Datasets.csv", done: true },
    { id: "s2_1", stage: "Stage 2", text: "Audit all 120 Master_References.csv records (flag 2 missing abstracts, 2 duplicates, 13 off-target, DOI bug)", done: true },
    { id: "s2_2", stage: "Stage 2", text: "Collect 17 additional verified foundational & recent publications (2010–2025)", done: true },
    { id: "s2_3", stage: "Stage 2", text: "Verify 5 core GEO datasets + identify GSE89403 for Pillar 4 microbiological integration", done: true },
    { id: "s2_4", stage: "Stage 2", text: "Generate Stage 2 Word/Excel reports & Master_References_CLEANED.csv", done: true },
    { id: "s2_5", stage: "Stage 2", text: "Consolidate local research website (18 sections, offline SVG charts, real data)", done: true },
    { id: "s3_1", stage: "Stage 3", text: "Re-fetch untruncated abstracts & verified DOIs for all 120 Master_References.csv PMIDs", done: false },
    { id: "s3_2", stage: "Stage 3", text: "Completed 56-gene Master Catalogue, 20-signature benchmark, 10-cohort validation, Pathway & Microbiological reports in 07_Genes_Biomarkers_Pathways/ (7 deliverables)", done: true },
    { id: "s4_1", stage: "Stage 4", text: "Downloaded 10 official NCBI GEO datasets (3,757 GSMs w/ SHA-256 manifest), completed GSE89403 53/56-gene DGE, MGIT/Xpert/TGRV correlations & 4 figures", done: true },
    { id: "s4_2", stage: "Stage 4", text: "Run duplicate-array purge on GSE42834 & donor deduplication on GSE19491", done: false },
    { id: "s5_1", stage: "Stage 5", text: "Execute limma/DESeq2 DGE, pathway enrichment, CIBERSORTx deconvolution & GSE89403 bacterial-load correlation", done: false },
    { id: "s5_2", stage: "Stage 4B", text: "Harmonized 5 microarrays (15,812 common HGNC genes; 54/56 Stage 3), ran LODO ML (RF AUC=0.8534) & locked GSE144127 external test (RF AUC=0.8427, Spec@90=63.6%)", done: true },
    { id: "s6_1", stage: "Stage 5", text: "Completed 30-section PhD Proposal, Objectives/Hypotheses, 36-month Gantt, Evidence Register, Conceptual Framework, Publication Strategy & 4 Manuscript Outlines", done: true },
    { id: "s6_2", stage: "Stage 6", text: "Workstream A (M2): Locked GSE144127 (n=622, 301 ATB) calibration curves/intercept/slope, Brier score, Decision-Curve Analysis, dev-fixed thresholds & signature head-to-head (ML_Validation_Results.xlsx, Fig1–Fig3). No XGBoost/TreeSHAP (env conflict).", done: true },
    { id: "s6_3", stage: "Stage 6", text: "Workstream B (M1): GPL6947/GPL10558 alias audit (WARS->WARS1 resolved; 55/56 Stage 3 genes) & DerSimonian–Laird random-effects meta-analysis + I² (Confirmatory_DGE_and_Meta_Analysis.xlsx, Fig4). R/Bioconductor (limma, clusterProfiler) staged but not installed.", done: true },
    { id: "s6_4", stage: "Stage 6", text: "Workstream C (M3): GSE89403 paired Wilcoxon (DX vs day_7 n=88, week_4 n=86, week_24 n=87) & MGIT-adjusted Week-4 culture conversion logistic regression (n=63, Early_Wk4=12; Longitudinal_Microbiology_Analysis.xlsx). Baseline MGIT TTP OR 2.75–2.78/SD (p=0.015–0.018).", done: true },
    { id: "s6_5", stage: "Stage 6", text: "Workstream D (M4): Verified missing-abstract PMIDs 36193938 & 33641845 (both lack PubMed abstracts & off-target) + updated Literature_Verification_Report.xlsx & Publication_Readiness_Updated.xlsx.", done: true },
    { id: "s7_1", stage: "Stage 7", text: "Created Complete_Project_Standard_Operating_Procedures.docx (SOP 01–20), Complete_Project_Operations_Handbook.docx, Quick_SOP_Reference.xlsx, Project_Maintenance_Checklist.xlsx & integrated offline SOP Control Panel + Operations Dashboard into local website.", done: true },
  ];

  // Utility helpers
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  function svgBarChart(items, opts = {}) {
    const w = opts.width || 560;
    const rowH = opts.rowH || 28;
    const padL = opts.padL || 165;
    const padR = 52;
    const h = items.length * rowH + 24;
    const maxV = Math.max(...items.map((d) => d.value), 1);
    const barW = w - padL - padR;
    const bars = items.map((d, i) => {
      const y = 10 + i * rowH;
      const bw = Math.max(2, (d.value / maxV) * barW);
      const color = d.color || "#0e7c7b";
      return `
        <text x="${padL - 8}" y="${y + 16}" text-anchor="end" class="bar-label">${esc(d.label)}</text>
        <rect x="${padL}" y="${y + 4}" width="${bw.toFixed(1)}" height="16" rx="4" fill="${color}">
          <title>${esc(d.label)}: ${d.value}</title>
        </rect>
        <text x="${padL + bw + 6}" y="${y + 16}" class="bar-val">${d.value}</text>
      `;
    }).join("");
    return `<svg class="svg-chart" viewBox="0 0 ${w} ${h}" role="img">${bars}</svg>`;
  }

  function svgColChart(items, opts = {}) {
    const w = opts.width || 560;
    const h = opts.height || 220;
    const padB = 34;
    const padT = 22;
    const padL = 24;
    const padR = 16;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxV = Math.max(...items.map((d) => d.value), 1);
    const step = plotW / items.length;
    const bw = Math.max(10, step * 0.62);
    const cols = items.map((d, i) => {
      const x = padL + i * step + (step - bw) / 2;
      const bh = Math.max(2, (d.value / maxV) * plotH);
      const y = padT + plotH - bh;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${d.color || "#1b365d"}">
          <title>${esc(d.label)}: ${d.value}</title>
        </rect>
        <text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" class="bar-val">${d.value}</text>
        <text x="${(x + bw / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" class="bar-label">${esc(d.label)}</text>
      `;
    }).join("");
    return `<svg class="svg-chart" viewBox="0 0 ${w} ${h}" role="img">${cols}</svg>`;
  }

  // Renderers for all 18 sections
  function renderDashboard() {
    const catCounts = {};
    const yearCounts = {};
    PAPERS.forEach((p) => {
      catCounts[p.category] = (catCounts[p.category] || 0) + 1;
      if (p.year >= 2010 && p.year <= 2026) yearCounts[p.year] = (yearCounts[p.year] || 0) + 1;
    });
    const catItems = Object.entries(catCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({
      label: k.replace(/_/g, " "),
      value: v,
      color: k === "Stage2_Added_Verified" ? "#0e7c7b" : "#1b365d",
    }));
    const yearItems = Object.entries(yearCounts).sort((a, b) => Number(a[0]) - Number(b[0])).map(([k, v]) => ({
      label: k,
      value: v,
      color: Number(k) >= 2024 ? "#0e7c7b" : "#2e5b88",
    }));
    const geoItems = GEO_DATASETS.slice(0, 7).map((g) => ({
      label: g.acc,
      value: g.profiles,
      color: g.acc === "GSE89403" ? "#b45309" : (g.acc === "GSE144127" ? "#0e7c7b" : "#1b365d"),
    }));

    return `
      <div class="hero-banner">
        <div class="eyebrow">Original &amp; Final PhD Research Topic</div>
        <h2>Integrative Analysis of Host Gene Expression and Microbiological Data for Understanding Pulmonary Tuberculosis Using Bioinformatics and Machine Learning</h2>
        <p>Central local research intelligence platform uniting Priscilla's 7 research pillars, 137 curated scientific publications, 10 GEO datasets (5 core + 5 supplementary including <strong>GSE89403</strong> for Pillar 4 bacterial-load integration), 18 research gaps, and end-to-end R/Python pipelines.</p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Master Literature DB</div><div class="kpi-value">120</div><div class="kpi-sub">118 abstracts | 2 missing flagged</div></div>
        <div class="kpi-card"><div class="kpi-label">Added Verified Studies</div><div class="kpi-value">17</div><div class="kpi-sub">Foundational &amp; 2020–2025 benchmarks</div></div>
        <div class="kpi-card"><div class="kpi-label">Core GEO Profiles</div><div class="kpi-value">2,221</div><div class="kpi-sub">5 verified sets (not unique donors)</div></div>
        <div class="kpi-card"><div class="kpi-label">Pillar 4 Dataset</div><div class="kpi-value">GSE89403</div><div class="kpi-sub">914 RNA-seq | MGIT TTP &amp; Xpert Ct</div></div>
        <div class="kpi-card"><div class="kpi-label">Research Gaps</div><div class="kpi-value">18</div><div class="kpi-sub">Evidence-supported across 7 pillars</div></div>
      </div>

      <div class="grid-2">
        <div class="card"><h3>Literature Library by Category (${PAPERS.length} total entries)</h3><div class="chart-box">${svgBarChart(catItems, { padL: 175 })}</div></div>
        <div class="card"><h3>Publications by Year (2010–2026)</h3><div class="chart-box">${svgColChart(yearItems)}</div></div>
      </div>

      <div class="grid-2">
        <div class="card"><h3>GEO Dataset Sample Profiles (Core + Key Supplementary)</h3><div class="chart-box">${svgBarChart(geoItems, { padL: 100 })}</div><p style="font-size:12px;color:var(--text-muted);margin-top:6px;">Amber = <strong>GSE89403</strong> (paired microbiological load subset); Teal = <strong>GSE144127</strong> (locked prospective test).</p></div>
        <div class="card">
          <h3>Quick Audit Alerts &amp; Integrity Status</h3>
          <div class="callout"><strong>DOI Extraction Bug Found &amp; Quarantined:</strong> <code>collect_research.py</code> overwrote DOIs/PMCIDs with cited references. Original <code>Master_References.csv</code> is preserved; use <code>Master_References_CLEANED.csv</code> for corrected entries and PubMed verification flags.</div>
          <div class="callout rose"><strong>GSE42834 Quality Warning:</strong> Third-party GEO annotation flags identical non-normalized expression profiles. Run automated duplicate purging before modeling.</div>
          <div class="callout teal"><strong>Pillar 4 Microbiological Finding:</strong> The 5 core microarray cohorts lack harmonized quantitative bacterial load. <strong>GSE89403</strong> (RNA-seq) supplies MGIT TTP &amp; Xpert Ct metadata for a genuine integrative aim.</div>
        </div>
      </div>
    `;
  }

  function renderProfile() {
    return `
      <div class="card">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;align-items:flex-start;">
          <div>
            <h3 style="font-size:21px;margin-bottom:4px;">Priscilla — PhD Candidate Profile &amp; Academic CV</h3>
            <p style="color:var(--text-muted);margin:0;">Biotechnology &amp; Computational Tuberculosis Research | Host Transcriptomics, Bioinformatics &amp; Medical Coding</p>
          </div>
          <span class="badge b-teal">PhD Research Hub</span>
        </div>
        <hr style="border:none;border-top:1px solid var(--border);margin:16px 0;" />
        <h4>Education &amp; Academic Honors</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Degree / Award</th><th>Institution</th><th>Academic Standing</th><th>Year / Note</th></tr></thead>
          <tbody>
            <tr><td><strong>M.Sc. Biotechnology</strong></td><td>Vikrama Simhapuri University</td><td><strong>CGPA 9.92 / 10</strong></td><td><span class="badge b-green">University Gold Medal</span></td></tr>
            <tr><td><strong>Foundation Gold Medal</strong></td><td>Sri Pratap Bhimareddy Foundation</td><td>Academic Excellence Award</td><td>2024</td></tr>
            <tr><td><strong>B.Sc. Biotechnology</strong></td><td>DRW Women's College, Gudur</td><td><strong>CGPA 9.06 / 10</strong></td><td>2019</td></tr>
          </tbody>
        </table></div>
        <h4>Professional Experience &amp; Certification</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Role / Credential</th><th>Organization</th><th>Tenure / Status</th><th>Verification Note</th></tr></thead>
          <tbody>
            <tr><td><strong>Senior Medical Coder</strong></td><td>Optum / UnitedHealth Group</td><td>Reported from 2022</td><td><span class="badge b-amber">Verify current employment details</span></td></tr>
            <tr><td><strong>Medical Coding Certification</strong></td><td>Rise Training Institution</td><td>Certified</td><td>Clinical terminology &amp; ICD/CPT coding grounding</td></tr>
          </tbody>
        </table></div>
        <h4>Alignment With PhD Topic</h4>
        <p>Priscilla's biotechnology training (9.92/10 M.Sc. gold-medalist) paired with clinical healthcare coding experience at Optum uniquely equips her to execute rigorous host-gene expression bioinformatics, interpret clinical/microbiological TB classifications, and translate biomarker findings toward real-world diagnostic standards.</p>
      </div>
    `;
  }

  function renderTopic() {
    return `
      <div class="hero-banner">
        <div class="eyebrow">Preserved Original &amp; Final Working Title</div>
        <h2>Integrative Analysis of Host Gene Expression and Microbiological Data for Understanding Pulmonary Tuberculosis Using Bioinformatics and Machine Learning</h2>
        <p>All literature reviews, research gaps, GEO analyses, biomarker catalogues, methodology pipelines, and proposals in this workspace are anchored strictly to this central topic and its seven research pillars.</p>
      </div>
      <div class="grid-3">
        ${PILLARS.map((p) => `<div class="pillar-card"><div class="pillar-num">Pillar ${p.num}</div><h4>${esc(p.title)}</h4><p>${esc(p.desc)}</p></div>`).join("")}
      </div>
      <div class="card">
        <h3>Central Scientific Direction &amp; Stage 2 Alignment Note</h3>
        <p>Stage 2 confirmed that the five original microarray datasets (<code>GSE19491</code>, <code>GSE37250</code>, <code>GSE42834</code>, <code>GSE83456</code>, <code>GSE144127</code>) excel at host-response classification, HIV stratification, PTB vs. EPTB comparison, and specificity testing against other respiratory diseases, but do <strong>not</strong> include harmonized quantitative sputum bacterial-load variables. Rather than replacing the original PhD topic, we resolve this rigorously within the original scope by:</p>
        <ul>
          <li>Using the 5 verified core microarray cohorts for multi-cohort host transcriptomics, immune profiling, ATB vs. LTBI vs. ORD benchmarking, and locked prospective validation (<code>GSE144127</code>).</li>
          <li>Adding <strong><code>GSE89403</code></strong> (RNA-seq longitudinal cohort with MGIT TTP, Xpert Ct, and week-4 culture conversion subset) specifically to execute <strong>Pillar 4</strong> host–microbiological integration honestly using real public data.</li>
          <li>Treating confounder-awareness, donor deduplication, and explainable ML (SHAP) from Stage 2 as <em>methodological upgrades inside</em> the original research question—never as a replacement topic.</li>
        </ul>
      </div>
    `;
  }

  function renderObjectives() {
    const objs = [
      ["O1", "Pillar 1", "Characterize conserved host whole-blood transcriptional signatures of pulmonary TB across multi-country microarray and RNA-seq cohorts.", "How reproducibly do host DEGs distinguish PTB from HC and mimicking respiratory diseases across cohorts?"],
      ["O2", "Pillar 2", "Dissect innate and adaptive immune-response alterations to M. tuberculosis, accounting for HIV co-infection and circulating leukocyte composition.", "Which host pathways reflect intrinsic cellular activation versus bulk neutrophil/monocyte-to-lymphocyte shifts?"],
      ["O3", "Pillar 3", "Differentiate active pulmonary TB from latent TB infection and explore molecular endotypes of subclinical/incipient progression.", "Which minimal transcript panels maintain stable ATB vs. LTBI discrimination across diverse endemic populations?"],
      ["O4", "Pillar 4", "Integrate host gene-expression profiles with compatible quantitative microbiological indicators (MGIT TTP, Xpert Ct, culture conversion) in verified cohorts (GSE89403).", "Do host-transcriptomic risk scores correlate with baseline bacterial burden and predict early sputum culture conversion beyond microbiology alone?"],
      ["O5", "Pillar 5", "Curate and benchmark existing parsimonious TB gene signatures (Sweeney3, RISK4, RISK6, Zak16, Kaforou, Sambarey10, TRACE4) against WHO triage TPPs.", "Do newer pathway-restricted signatures outperform established 3–6 gene benchmarks under identical validation?"],
      ["O6", "Pillar 6", "Execute reproducible bioinformatics preprocessing, batch/confounder audits, GSE42834 duplicate purging, pathway enrichment (ORA/GSEA), and PPI/WGCNA network analysis.", "How strongly do donor overlap, duplicate arrays, and cross-platform scaling distort pathway and biomarker discovery?"],
      ["O7", "Pillar 7", "Develop, calibrate, and interpret leakage-free machine learning models (ElasticNet, RF, XGBoost, k-TSP + TreeSHAP) validated via LODO CV and locked GSE144127 testing.", "Can calibrated, explainable host ML models improve specificity against ORD while flagging uncertain borderline cases?"],
    ];
    return `
      <div class="card">
        <h3>Seven Research Objectives &amp; Core Questions</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Pillar</th><th>Research Objective</th><th>Primary Research Question</th></tr></thead>
          <tbody>
            ${objs.map((o) => `<tr><td><strong>${o[0]}</strong></td><td><span class="badge b-teal">${o[1]}</span></td><td>${o[2]}</td><td>${o[3]}</td></tr>`).join("")}
          </tbody>
        </table></div>
      </div>
    `;
  }

  function renderLibrary() {
    const cats = [...new Set(PAPERS.map((p) => p.category))];
    return `
      <div class="card">
        <h3>Searchable Literature Library (${PAPERS.length} Papers: 120 Master + 17 Added Verified)</h3>
        <div class="filter-bar">
          <input class="input" id="litSearch" type="text" placeholder="Search title, authors, PMID, journal, gene, or abstract..." />
          <select class="select" id="litCat"><option value="">All Categories</option>${cats.map((c) => `<option value="${esc(c)}">${esc(c.replace(/_/g, " "))}</option>`).join("")}</select>
          <select class="select" id="litStatus">
            <option value="">All Statuses</option>
            <option value="Core TB">Core TB</option>
            <option value="Added Verified">Added Verified</option>
            <option value="Missing Abstract">Missing Abstract</option>
            <option value="Duplicate Pair">Duplicate Pair</option>
            <option value="Off-Target">Off-Target</option>
          </select>
          <span class="badge b-slate" id="litCount">${PAPERS.length} shown</span>
        </div>
        <div class="table-wrap" style="max-height:640px;">
          <table>
            <thead><tr><th>Year</th><th>PMID / ID</th><th>Title &amp; Authors</th><th>Category</th><th>Status</th><th>Links</th></tr></thead>
            <tbody id="litBody"></tbody>
          </table>
        </div>
      </div>
    `;
  }

  function wireLibrary() {
    const sEl = document.getElementById("litSearch");
    const cEl = document.getElementById("litCat");
    const stEl = document.getElementById("litStatus");
    const body = document.getElementById("litBody");
    const count = document.getElementById("litCount");
    if (!body) return;

    function draw() {
      const q = (sEl.value || "").toLowerCase().trim();
      const cat = cEl.value;
      const st = stEl.value;
      const filtered = PAPERS.filter((p) => {
        if (cat && p.category !== cat) return false;
        if (st && p.status !== st) return false;
        if (!q) return true;
        return (`${p.title} ${p.authors} ${p.pmid} ${p.journal} ${p.doi} ${p.abstract} ${p.category}`).toLowerCase().includes(q);
      });
      count.textContent = `${filtered.length} shown`;
      body.innerHTML = filtered.map((p, idx) => {
        const badgeCls = p.status === "Added Verified" ? "b-green" : p.status === "Off-Target" ? "b-rose" : (p.status === "Missing Abstract" || p.status === "Duplicate Pair") ? "b-amber" : "b-teal";
        const links = [
          p.pubmedUrl ? `<a href="${esc(p.pubmedUrl)}" target="_blank" rel="noopener">PubMed</a>` : "",
          p.doiUrl ? `<a href="${esc(p.doiUrl)}" target="_blank" rel="noopener">DOI</a>` : "",
          p.localPdf ? `<a href="../${esc(p.localPdf)}" target="_blank">PDF</a>` : `<span style="color:var(--text-muted);font-size:11px;">No local PDF</span>`,
        ].filter(Boolean).join(" &middot; ");
        return `
          <tr data-idx="${idx}" style="cursor:pointer;">
            <td>${p.year || "—"}</td>
            <td><code>${esc(p.pmid || p.id)}</code></td>
            <td><strong>${esc(p.title)}</strong><div style="font-size:11.5px;color:var(--text-muted);">${esc(p.authors)} — <em>${esc(p.journal)}</em></div></td>
            <td><span class="badge b-slate">${esc(p.category.replace(/_/g, " "))}</span></td>
            <td><span class="badge ${badgeCls}">${esc(p.status)}</span></td>
            <td style="white-space:nowrap;">${links}</td>
          </tr>
          <tr class="row-detail" style="display:none;"><td colspan="6">
            <strong>Abstract / Note:</strong> ${esc(p.abstract)}
            <div style="margin-top:6px;font-size:11.5px;color:var(--text-muted);">
              <strong>DOI Status:</strong> ${esc(p.doiStatus)} ${p.doi ? `(<code>${esc(p.doi)}</code>)` : ""} |
              <strong>PMCID:</strong> ${esc(p.pmcid || "—")} |
              <strong>Flags:</strong> ${esc(p.flags.join(", ") || "None")}
            </div>
          </td></tr>
        `;
      }).join("");

      body.querySelectorAll("tr[data-idx]").forEach((tr) => {
        tr.addEventListener("click", (e) => {
          if (e.target.tagName === "A") return;
          const next = tr.nextElementSibling;
          if (next) next.style.display = next.style.display === "none" ? "table-row" : "none";
        });
      });
    }
    sEl.addEventListener("input", draw);
    cEl.addEventListener("change", draw);
    stEl.addEventListener("change", draw);
    draw();
  }

  function renderLitReview() {
    return `
      <div class="card">
        <h3>Integrated Literature Review Synthesis (120 Master + 17 Added Verified Studies)</h3>
        <p>Full academic report saved at: <a href="../04_Literature_Review/Comprehensive_Literature_Review.docx">Comprehensive_Literature_Review.docx</a></p>
        <h4>1. Host Gene Expression &amp; Longitudinal Dynamics (n = 25)</h4>
        <p>Establishes Type I/II interferon induction, myeloid activation, and T/B-cell suppression across whole blood. Prospective clinical evidence (Hoang et al., 2021, <code>GSE144127</code>) shows lower accuracy in unselected suspected-TB cohorts than retrospective case-control studies, and Mulenga et al. (2021) reported &gt;70% spontaneous reversion of RISK11+ HIV-negative adults within 3 months.</p>
        <h4>2. Active vs. Latent TB &amp; Saturation of Pathway-Only Discovery (n = 25)</h4>
        <p>Benchmarks (Warsinske et al., 2019; Wang et al., 2025 <code>curatedTBData</code>) show 19/72 signatures reach AUC &ge;0.90 for ATB vs. HC, yet only 7/72 reach &ge;0.90 for ATB vs. LTBI. Recent 2024–2026 pathway-filtered signatures (ferroptosis, autophagy, NETs, cuproptosis, PANoptosis) rarely benchmark directly against <code>Sweeney3</code> or <code>RISK6</code>.</p>
        <h4>3. Specificity Against Mimicking Respiratory Diseases (n = 15)</h4>
        <p>Active sarcoidosis, bacterial pneumonia, and lung cancer drive major false positives. In an African multicohort study of 579 symptomatic adults (Muwanga et al., 2024), 9 top signatures achieved only 44–54% specificity at 90% sensitivity against ORD.</p>
        <h4>4. Microbiological &amp; Multi-Modal Integration (Molecular &amp; Systematic Reviews)</h4>
        <p>Emerging studies (Dupnik et al., 2018; Lopez et al., 2026 <code>TRACE4</code>; Nakiboneka et al., 2026) confirm blood host transcripts track quantitative sputum bacterial load (Xpert Ct, MGIT TTP, TB-MBLA). Crucially, <strong>GSE89403</strong> provides open RNA-seq paired with quantitative microbiological covariates for Pillar 4 integration.</p>
        <h4>5. Machine Learning &amp; Explainability (n = 24)</h4>
        <p>Adopts LASSO, RF, XGBoost, SVM-RFE, Boruta, k-TSP (Wu et al., 2026), and SHAP, but lacks rigorous probability calibration, conformal uncertainty quantification, and leakage-free LODO validation.</p>
      </div>
    `;
  }

  function renderGeo() {
    return `
      <div class="card">
        <h3>GEO Dataset Explorer (5 Verified Core + 5 Supplementary Cohorts)</h3>
        <div class="callout"><strong>Important Sample Count Warning:</strong> The 5 core cohorts total <strong>2,221 sample profiles</strong> — NOT 2,221 unique untreated whole-blood patients (longitudinal repeats &amp; sorted cells exist in <code>GSE19491</code> and <code>GSE42834</code>).</div>
        <div class="table-wrap"><table>
          <thead><tr><th>Accession</th><th>Status</th><th>Platform</th><th>Profiles</th><th>Groups / Sites</th><th>Microbiological Data</th><th>QC / Overlap Note</th><th>Source</th></tr></thead>
          <tbody>
            ${GEO_DATASETS.map((g) => `
              <tr>
                <td><strong><code>${g.acc}</code></strong><div style="font-size:11px;color:var(--text-muted);">${esc(g.ref)}</div></td>
                <td><span class="badge ${g.status.includes("Core") ? "b-teal" : g.acc === "GSE89403" ? "b-amber" : "b-slate"}">${esc(g.status)}</span></td>
                <td>${esc(g.platform)}</td>
                <td><strong>${g.profiles}</strong></td>
                <td>${esc(g.groups)}</td>
                <td>${esc(g.micro)}</td>
                <td>${esc(g.warn)}</td>
                <td><a href="${g.url}" target="_blank" rel="noopener">NCBI GEO</a></td>
              </tr>`).join("")}
          </tbody>
        </table></div>
      </div>
    `;
  }

  function renderGenes() {
    return `
      <div class="card">
        <h3>Host Gene-Expression Explorer (${GENES.length} Verified TB Core Genes)</h3>
        <div class="filter-bar">
          <input class="input" id="geneSearch" type="text" placeholder="Filter by gene symbol, signature, pathway, or PMID..." />
          <select class="select" id="geneDir"><option value="">All Directions</option><option value="Up">Up in ATB</option><option value="Down">Down in ATB</option></select>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Gene</th><th>Direction in ATB</th><th>Signatures</th><th>Primary Pathway / Role</th><th>Source</th></tr></thead>
          <tbody id="geneBody"></tbody>
        </table></div>
      </div>
    `;
  }

  function wireGenes() {
    const s = document.getElementById("geneSearch");
    const d = document.getElementById("geneDir");
    const body = document.getElementById("geneBody");
    if (!body) return;
    function draw() {
      const q = (s.value || "").toLowerCase();
      const dir = d.value;
      const rows = GENES.filter((g) => {
        if (dir && !g[1].includes(dir)) return false;
        return !q || g.join(" ").toLowerCase().includes(q);
      });
      body.innerHTML = rows.map((g) => `
        <tr>
          <td><strong><code>${g[0]}</code></strong></td>
          <td><span class="badge ${g[1].includes("Up") ? "b-rose" : "b-teal"}">${g[1]}</span></td>
          <td>${esc(g[2])}</td>
          <td>${esc(g[3])}</td>
          <td>${esc(g[4])}</td>
        </tr>`).join("");
    }
    s.addEventListener("input", draw);
    d.addEventListener("change", draw);
    draw();
  }

  function renderImmune() {
    const items = [
      { label: "Type I/II Interferon Axis", value: 95, color: "#be123c" },
      { label: "Neutrophil / Myeloid Degranulation", value: 88, color: "#b45309" },
      { label: "Complement & Coagulation", value: 72, color: "#0e7c7b" },
      { label: "Inflammasome / Pyroptosis", value: 68, color: "#1b365d" },
      { label: "T / B / NK Adaptive Suppression", value: 80, color: "#2e5b88" },
      { label: "Iron & Lipid Metabolism", value: 54, color: "#55657d" },
    ];
    return `
      <div class="grid-2">
        <div class="card"><h3>Dominant Host Immune Axes Reported in TB Literature</h3>${svgBarChart(items, { padL: 210 })}<p style="font-size:12px;color:var(--text-muted);margin-top:8px;">Qualitative prevalence index across reviewed TB transcriptomic studies (not quantitative meta-analysis p-values).</p></div>
        <div class="card">
          <h3>Key Mechanistic Insights (Verified)</h3>
          <ul>
            <li><strong>IFN Paradox:</strong> Blood leukocyte ISG mRNA is strongly upregulated in active TB, yet plasma IFN-alpha/beta protein levels do not mirror mRNA elevation (Llibre et al., 2019).</li>
            <li><strong>Cell Composition Shift:</strong> Active TB elevates neutrophils/monocytes while depleting circulating T, B, and NK cells (Roy Chowdhury et al., 2018; Deffur et al., 2015).</li>
            <li><strong>HIV Compartment Divergence:</strong> 93% of HIV-induced DEGs differ between peripheral blood and bronchoalveolar lavage cells (Muema et al., 2020).</li>
            <li><strong>Molecular Endotypes:</strong> Individual patients cluster into IFN-rich (more severe lung pathology) vs. IFN-low TB endotypes (Domaszewska et al., 2021).</li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderBiomarkers() {
    return `
      <div class="card">
        <h3>Stage 3 Verified Deliverables (<code>07_Genes_Biomarkers_Pathways/</code>)</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">Complete 56-gene Master Catalogue, 20-signature comparison matrix, 10-cohort compatibility/validation table, and evidence reports. Note: research biomarkers and prototypes (e.g., Xpert MTB-HR) are kept strictly separate from WHO-endorsed clinical tests.</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <a class="btn" href="../07_Genes_Biomarkers_Pathways/Master_Gene_Catalogue.xlsx">Master_Gene_Catalogue.xlsx (56 Genes)</a>
          <a class="btn" href="../07_Genes_Biomarkers_Pathways/Transcriptomic_Signature_Comparison.xlsx">Transcriptomic_Signature_Comparison.xlsx (20 Signatures)</a>
          <a class="btn" href="../07_Genes_Biomarkers_Pathways/Cross_Cohort_Gene_Validation.xlsx">Cross_Cohort_Gene_Validation.xlsx (10 Cohorts)</a>
          <a class="btn" href="../07_Genes_Biomarkers_Pathways/TB_Biomarker_Evidence_Report.docx">TB_Biomarker_Evidence_Report.docx</a>
          <a class="btn" href="../07_Genes_Biomarkers_Pathways/Candidate_Biomarker_Priority_List.docx">Candidate_Biomarker_Priority_List.docx</a>
        </div>
      </div>
      <div class="card">
        <h3>Published TB Biomarker &amp; Gene-Signature Catalogue (${SIGNATURES.length} Core Panels Summarized)</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>Signature</th><th>Size</th><th>Genes / Format</th><th>Assay / Modality</th><th>Key Reported Performance</th><th>Citation</th></tr></thead>
          <tbody>
            ${SIGNATURES.map((s) => `<tr><td><strong>${esc(s[0])}</strong></td><td>${s[1]}</td><td>${esc(s[2])}</td><td>${esc(s[3])}</td><td>${esc(s[4])}</td><td>${esc(s[5])}</td></tr>`).join("")}
          </tbody>
        </table></div>
      </div>
    `;
  }

  function renderPathways() {
    const pw = [
      ["Interferon Signaling (Type I & II)", "MSigDB Hallmark / Reactome", "GBP5, GBP1/2/4/6, BATF2, IRF1, STAT1, ANKRD22", "Core host defense driver; overlaps with viral/SLE/HIV"],
      ["Neutrophil Degranulation & NETosis", "Reactome / GO-BP", "CD274, IRF1, HPSE, FCGR1A/B", "Linked to lung pathology & disease severity"],
      ["Complement & Coagulation Cascades", "KEGG", "SERPING1 (C1-INH), C1QB, C5", "Consistently elevated in ATB vs LTBI & OD"],
      ["Inflammasome / PANoptosis / Autophagy", "KEGG / GO-BP", "AIM2, CASP1, CASP5, TRIM5, TNFSF10", "Intracellular Mtb killing & cell death balance"],
      ["T / B / NK Cell Receptor Signaling", "KEGG / BTM", "KLF2, CD247, LAG3", "Downregulated in ATB; recovers during cure"],
      ["Iron, Lipid & Cholesterol Metabolism", "KEGG / Reactome", "NPC2, CD36, MT1G, ACSL4", "Host-pathogen nutrient competition & oxidative stress"],
    ];
    return `
      <div class="card">
        <h3>Enriched Biological Pathways (Stage 3 Verified)</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">Full pathway synthesis covering Type I/II IFN, JAK-STAT, NF-kB, cytokine/chemokine signaling, innate &amp; adaptive immunity, macrophage activation, T-cell response, antigen presentation, and complement/inflammation: <a href="../07_Genes_Biomarkers_Pathways/Pathway_Analysis_Report.docx"><strong>Pathway_Analysis_Report.docx</strong></a></p>
        <div class="table-wrap"><table>
          <thead><tr><th>Pathway</th><th>Database</th><th>Representative Genes</th><th>Biological Role in PTB</th></tr></thead>
          <tbody>${pw.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td><code>${r[2]}</code></td><td>${r[3]}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    `;
  }

  function renderMicro() {
    return `
      <div class="hero-banner">
        <div class="eyebrow">Pillar 4 — Honest Feasibility Audit &amp; Integration Plan</div>
        <h2>Host Transcriptomic &amp; Microbiological Data Integration</h2>
        <p>Before claiming integration is feasible, Stage 2 verified metadata availability across every GEO cohort. Below is the exact evidence boundary separating verified public microbiological linkage from unavailable fields.</p>
      </div>
      <div class="grid-2">
        <div class="card">
          <h3>Status Across the 5 Core Microarray Cohorts</h3>
          <div class="callout rose"><strong>Not Harmonized in Core 5 GEO:</strong> <code>GSE19491</code>, <code>GSE37250</code>, <code>GSE42834</code>, <code>GSE83456</code>, and <code>GSE144127</code> provide clinical/diagnostic group labels (ATB, LTBI, OD, PTB, EPTB) but do <strong>not</strong> expose harmonized, sample-level quantitative sputum bacterial-load variables (MGIT TTP, Xpert Ct, TB-MBLA eCFU/mL).</div>
          <p><strong>Safe Use:</strong> Use categorical confirmed-TB vs. non-TB/LTBI/ORD labels for cross-cohort diagnostic classification.</p>
        </div>
        <div class="card">
          <h3>Stage 4 Verified Results: <code>GSE89403</code> (RNA-seq)</h3>
          <div class="callout teal"><strong>Direct Series Matrix Microbiology Verified:</strong> 914 GSMs collapsed to <strong>450 unique Subject &times; Timepoint profiles</strong> (100 TB, 21 HC; 91 DX TB; 86 paired DX+Wk4). Verified baseline DX TB non-missing counts: <strong>MGIT TTP (n=68)</strong>, <strong>Xpert Ct (n=80)</strong>, <strong>PET-CT TGRV (n=90)</strong>.</div>
          <ul>
            <li><strong>PET-CT TGRV (n=90):</strong> Sweeney3 &rho;=<strong>+0.614</strong> (FDR=6.79e-9), RISK4 &rho;=<strong>+0.576</strong> (FDR=4.68e-8), RISK6 &rho;=<strong>+0.516</strong> (FDR=7.22e-7).</li>
            <li><strong>MGIT TTP (n=68):</strong> GBP5 &rho;=<strong>&minus;0.356</strong> (p=0.0029, FDR=0.104), ANKRD22 &rho;=<strong>&minus;0.328</strong>, Sweeney3 &rho;=<strong>&minus;0.326</strong>, BLK &rho;=<strong>+0.307</strong>.</li>
            <li><strong>Xpert Ct (n=80):</strong> Weaker correlations (BLK &rho;=+0.269, p=0.016, FDR=0.428; RISK4 &rho;=&minus;0.205, FDR=0.428).</li>
          </ul>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
            <a class="btn" href="../06_Public_Datasets/GSE89403_Microbiology_Mapping.xlsx">GSE89403_Microbiology_Mapping.xlsx</a>
            <a class="btn" href="../15_Computational_Analysis/Microbiological_Correlation_Analysis.docx">Microbiological_Correlation_Analysis.docx</a>
            <a class="btn" href="../15_Computational_Analysis/Figures/Fig3_GSE89403_Microbiology_Correlations.png">Fig 3 Heatmap</a>
            <a class="btn" href="../15_Computational_Analysis/Figures/Fig4_GSE89403_Signature_Trajectories.png">Fig 4 Trajectories</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderBioinfo() {
    const steps = [
      ["1. Acquisition & Audit", "R GEOquery, Biobase, SHA-256", "Fetch raw/non-normalized matrices for 5 core sets + GSE89403/GSE101705/GSE107994."],
      ["2. QC & Deduplication", "arrayQualityMetrics, Python numpy", "Purge identical profiles in GSE42834 (r > 0.9999); restrict GSE19491 to baseline unique donors."],
      ["3. Normalization", "limma::neqc, edgeR::filterByExpr, DESeq2::vst", "Background correction + quantile normalization (microarray); TMM/voom (RNA-seq)."],
      ["4. Batch & Confounders", "sva::ComBat, PCA, variancePartition", "Training-only ComBat vs. distribution-free rank/k-TSP scaling; zero test leakage."],
      ["5. DGE & Meta-Analysis", "limma, DESeq2, metafor", "ATB vs HC, ATB vs LTBI, ATB vs ORD, PTB vs EPTB, TB×HIV interactions (BH FDR < 0.05)."],
      ["6. Pathways & Deconvolution", "clusterProfiler, fgsea, CIBERSORTx/xCell", "GO/KEGG/Reactome/BTM enrichment & leukocyte subset adjustment."],
    ];
    return `
      <div class="card">
        <h3>Stage 4 Verified Computational Deliverables (<code>15_Computational_Analysis/</code>)</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:8px;">Actual empirical results on downloaded NCBI GEO data (3,757 GSM profiles across 10 cohorts; 53/56 Stage 3 genes mapped in <code>GSE89403</code>). Primary R/Bioconductor scripts &amp; Python ML benchmarks are staged for full cross-cohort execution.</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          <a class="btn" href="../06_Public_Datasets/Complete_Dataset_Audit.xlsx">Complete_Dataset_Audit.xlsx</a>
          <a class="btn" href="../06_Public_Datasets/Sample_Level_Metadata_Audit.xlsx">Sample_Level_Metadata_Audit.xlsx</a>
          <a class="btn" href="../15_Computational_Analysis/Differential_Expression_Analysis.docx">Differential_Expression_Analysis.docx</a>
          <a class="btn" href="../15_Computational_Analysis/Cross_Cohort_Analysis.docx">Cross_Cohort_Analysis.docx</a>
          <a class="btn" href="../15_Computational_Analysis/Pathway_Analysis_Results.docx">Pathway_Analysis_Results.docx</a>
          <a class="btn" href="../15_Computational_Analysis/Machine_Learning_Analysis_Plan.docx">Machine_Learning_Analysis_Plan.docx</a>
        </div>
        <div class="grid-2" style="margin-top:8px;">
          <img src="../15_Computational_Analysis/Figures/Fig1_Stage4_Dataset_Audit.png" alt="Stage 4 Dataset Audit" style="width:100%;border-radius:8px;border:1px solid var(--border);" />
          <img src="../15_Computational_Analysis/Figures/Fig2_GSE89403_56Gene_Volcano.png" alt="GSE89403 Volcano" style="width:100%;border-radius:8px;border:1px solid var(--border);" />
        </div>
      </div>
      <div class="card">
        <h3>Bioinformatics Pipeline (Stages 1–6)</h3>
        <p>Full specification saved at: <a href="../08_Research_Methodology/Detailed_Bioinformatics_Methodology.docx">Detailed_Bioinformatics_Methodology.docx</a></p>
        <div class="table-wrap"><table>
          <thead><tr><th>Stage</th><th>Primary R / Python Tools</th><th>Core Operation &amp; Safeguard</th></tr></thead>
          <tbody>${steps.map((s) => `<tr><td><strong>${s[0]}</strong></td><td><code>${s[1]}</code></td><td>${s[2]}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    `;
  }

  function renderML() {
    return `
      <div class="card">
        <h3>Stage 4B Verified Results: LODO ML &amp; Locked External Test (<code>GSE144127</code>)</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">5 Illumina microarrays harmonized via official GPL6947/GPL10558 annotations (<strong>15,812 common HGNC genes; 54/56 Stage 3 genes</strong>). Strictly within-cohort z-score standardization; zero tuning/selection on locked <code>GSE144127</code> (n=622, 301 Active TB).</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Model</th><th>Mean LODO AUC (4 Dev)</th><th>Ext AUC GSE144127 (95% CI)</th><th>Ext PR-AUC</th><th>Ext Spec @ 90% Sens</th><th>Ext Brier</th></tr></thead>
          <tbody>
            <tr><td><strong>RandomForest</strong></td><td><strong>0.8534</strong></td><td><strong>0.8427</strong> (0.8126–0.8732)</td><td><strong>0.8386</strong></td><td><strong>63.55%</strong></td><td><strong>0.1881</strong></td></tr>
            <tr><td>GradBoost (sklearn)</td><td>0.8445</td><td>0.8348 (0.8066–0.8650)</td><td>0.8238</td><td>58.57%</td><td>0.2276</td></tr>
            <tr><td>SVM (RBF)</td><td>0.8442</td><td>0.8141 (0.7799–0.8485)</td><td>0.8127</td><td>44.86%</td><td>0.2309</td></tr>
            <tr><td>LogReg (L2)</td><td>0.8428</td><td>0.8107 (0.7787–0.8464)</td><td>0.7974</td><td>47.04%</td><td>0.1927</td></tr>
          </tbody>
        </table></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;">
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/Probe_to_HGNC_Annotation.xlsx">Probe_to_HGNC_Annotation.xlsx</a>
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/Cross_Cohort_Differential_Expression.xlsx">Cross_Cohort_Differential_Expression.xlsx</a>
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/Reproducible_Gene_Validation.xlsx">Reproducible_Gene_Validation.xlsx</a>
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/Complete_Statistical_Results.xlsx">Complete_Statistical_Results.xlsx</a>
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/LODO_ML_Benchmark_Report.docx">LODO_ML_Benchmark_Report.docx</a>
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/External_Validation_Report.docx">External_Validation_Report.docx</a>
          <a class="btn" href="../15_Computational_Analysis/Stage4B_ML_Validation/SHAP_Explainability_Report.docx">SHAP_Explainability_Report.docx</a>
        </div>
        <div class="grid-2" style="margin-top:8px;">
          <img src="../15_Computational_Analysis/Stage4B_ML_Validation/Figures/Fig2_LODO_ROC_Curves.png" alt="LODO ROC Curves" style="width:100%;border-radius:8px;border:1px solid var(--border);" />
          <img src="../15_Computational_Analysis/Stage4B_ML_Validation/Figures/Fig3_Locked_GSE144127_External_ROC.png" alt="Locked GSE144127 External ROC" style="width:100%;border-radius:8px;border:1px solid var(--border);" />
        </div>
      </div>
      <div class="card">
        <h3>Machine Learning, Explainability &amp; Validation Pipeline (Reference Design)</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>Component</th><th>Algorithms / Tools</th><th>Leakage-Free Safeguard &amp; Metric</th></tr></thead>
          <tbody>
            <tr><td><strong>Validation Split</strong></td><td>Leave-One-Dataset-Out (LODO) + Locked <code>GSE144127</code></td><td>Zero feature selection, tuning, or scaling on held-out or locked test cohort.</td></tr>
            <tr><td><strong>Feature Selection</strong></td><td>Stability Lasso, ElasticNet, SVM-RFE, Boruta</td><td>Strictly inside inner 5-fold CV training splits; target 3–10 genes.</td></tr>
            <tr><td><strong>Classifiers</strong></td><td>Logistic/ElasticNet, SVM, RF, XGBoost, LightGBM, k-TSP</td><td>Class weights + PR-AUC (never pre-split SMOTE); compare vs. Sweeney3/RISK6.</td></tr>
            <tr><td><strong>Explainability</strong></td><td>TreeSHAP / KernelSHAP</td><td>Global beeswarm, interaction plots (e.g., GBP5 × HIV), local error waterfall plots.</td></tr>
            <tr><td><strong>Uncertainty &amp; Utility</strong></td><td>MAPIE conformal prediction, Platt/isotonic, DCA</td><td>Brier score, calibration slope, net benefit vs. WHO TPP (90% sens / 70% spec).</td></tr>
            <tr><td><strong>Micro Integration</strong></td><td>Spearman rho, Cox/Logistic regression (<code>GSE89403</code>)</td><td>Test added value of host RNA score adjusted for baseline MGIT TTP / Xpert Ct.</td></tr>
          </tbody>
        </table></div>
      </div>
    `;
  }

  function renderGaps() {
    return `
      <div class="card">
        <h3>18 Evidence-Supported Research Gaps Mapped to the 7 Pillars</h3>
        <p>Full report: <a href="../05_Research_Gap_Analysis/Research_Gap_Analysis.docx">Research_Gap_Analysis.docx</a> | Matrix: <a href="../05_Research_Gap_Analysis/Research_Gap_Matrix.xlsx">Research_Gap_Matrix.xlsx</a></p>
        <div class="filter-bar">
          <select class="select" id="gapPrio"><option value="">All Priorities</option><option value="Critical">Critical</option><option value="High">High</option><option value="Medium">Medium</option><option value="Defer">Defer</option></select>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Pillar</th><th>Research Gap Title</th><th>Feasibility</th><th>Priority</th></tr></thead>
          <tbody id="gapBody"></tbody>
        </table></div>
      </div>
    `;
  }

  function wireGaps() {
    const pEl = document.getElementById("gapPrio");
    const body = document.getElementById("gapBody");
    if (!body) return;
    function draw() {
      const pr = pEl.value;
      const rows = GAPS.filter((g) => !pr || g[4] === pr);
      body.innerHTML = rows.map((g) => `
        <tr>
          <td><strong>${g[0]}</strong></td>
          <td><span class="badge b-slate">${g[1]}</span></td>
          <td>${esc(g[2])}</td>
          <td><span class="badge ${g[3].includes("High") ? "b-green" : g[3].includes("Moderate") ? "b-amber" : "b-rose"}">${g[3]}</span></td>
          <td><span class="badge ${g[4] === "Critical" ? "b-rose" : g[4] === "High" ? "b-amber" : "b-slate"}">${g[4]}</span></td>
        </tr>`).join("");
    }
    pEl.addEventListener("change", draw);
    draw();
  }

  function renderProposal() {
    const timeline = [
      { label: "Yr 1 Q1–Q2: Lit Audit & Curation", value: 100, color: "#0e7c7b" },
      { label: "Yr 1 Q3–Q4: GEO QC & DGE/Pathways", value: 85, color: "#1b365d" },
      { label: "Yr 2 Q1–Q2: GSE89403 Micro Integration", value: 75, color: "#b45309" },
      { label: "Yr 2 Q3–Q4: ML, SHAP & LODO Benchmarks", value: 90, color: "#2e5b88" },
      { label: "Yr 3 Q1–Q2: Locked GSE144127 & DCA", value: 80, color: "#0e7c7b" },
      { label: "Yr 3 Q3–Q4: Publications & Thesis", value: 100, color: "#166534" },
    ];
    return `
      <div class="card">
        <h3>Stage 5 PhD Research Proposal &amp; Deliverables (<code>09_Research_Proposal/</code>)</h3>
        <p><strong>Locked Title:</strong> <em>Integrative Analysis of Host Gene Expression and Microbiological Data for Understanding Pulmonary Tuberculosis Using Bioinformatics and Machine Learning</em></p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;">
          <a class="btn" href="../09_Research_Proposal/Complete_PhD_Research_Proposal.docx">Complete_PhD_Research_Proposal.docx</a>
          <a class="btn" href="../09_Research_Proposal/Research_Objectives_and_Hypotheses.xlsx">Research_Objectives_and_Hypotheses.xlsx</a>
          <a class="btn" href="../09_Research_Proposal/Three_Year_PhD_Gantt_Chart.xlsx">Three_Year_PhD_Gantt_Chart.xlsx</a>
          <a class="btn" href="../09_Research_Proposal/Evidence_and_Claim_Register.xlsx">Evidence_and_Claim_Register.xlsx</a>
          <a class="btn" href="../09_Research_Proposal/Proposal_References.csv">Proposal_References.csv (137 refs)</a>
        </div>
        <img src="../09_Research_Proposal/Conceptual_Framework.png" alt="PhD Conceptual Framework" style="width:100%;border-radius:8px;border:1px solid var(--border);margin:10px 0;" />
        ${svgBarChart(timeline, { padL: 245 })}
      </div>
      <div class="card">
        <h3>Stage 5 Publication Manuscript Strategy (<code>10_Publication_Strategy/</code>)</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;">
          <a class="btn" href="../10_Publication_Strategy/Publication_Strategy_Report.docx">Publication_Strategy_Report.docx</a>
          <a class="btn" href="../10_Publication_Strategy/Journal_Shortlist.xlsx">Journal_Shortlist.xlsx</a>
          <a class="btn" href="../10_Publication_Strategy/Publication_Readiness_Matrix.xlsx">Publication_Readiness_Matrix.xlsx</a>
          <a class="btn" href="../10_Publication_Strategy/Manuscript_1_Outline.docx">Manuscript_1_Outline.docx</a>
          <a class="btn" href="../10_Publication_Strategy/Manuscript_2_Outline.docx">Manuscript_2_Outline.docx</a>
          <a class="btn" href="../10_Publication_Strategy/Manuscript_3_Outline.docx">Manuscript_3_Outline.docx</a>
          <a class="btn" href="../10_Publication_Strategy/Manuscript_4_Outline.docx">Manuscript_4_Outline.docx</a>
        </div>
        <p style="font-size:12.5px;color:var(--text-muted);">All four outlines are explicitly labeled as preliminary pre-submission structures; pending R/Bioconductor, XGBoost/SHAP, and longitudinal analyses are flagged honestly.</p>
      </div>
    `;
  }

  function renderRefs() {
    const added = PAPERS.filter((p) => p.status === "Added Verified");
    return `
      <div class="card">
        <h3>Project Deliverables &amp; Local Document Access</h3>
        <ul>
          <li><a href="../04_Literature_Review/Comprehensive_Literature_Review.docx">04_Literature_Review / Comprehensive_Literature_Review.docx</a></li>
          <li><a href="../05_Research_Gap_Analysis/Research_Gap_Analysis.docx">05_Research_Gap_Analysis / Research_Gap_Analysis.docx</a></li>
          <li><a href="../05_Research_Gap_Analysis/Research_Gap_Matrix.xlsx">05_Research_Gap_Analysis / Research_Gap_Matrix.xlsx</a></li>
          <li><a href="../05_Research_Gap_Analysis/Research_Direction_Comparison.docx">05_Research_Gap_Analysis / Research_Direction_Comparison.docx</a></li>
          <li><a href="../08_Research_Methodology/Detailed_Bioinformatics_Methodology.docx">08_Research_Methodology / Detailed_Bioinformatics_Methodology.docx</a></li>
          <li><a href="../02_PhD_Research_Direction/Recommended_PhD_Research_Topic.docx">02_PhD_Research_Direction / Recommended_PhD_Research_Topic.docx</a></li>
          <li><a href="../11_References_and_Citations/Master_References_CLEANED.csv">11_References_and_Citations / Master_References_CLEANED.csv</a> (Cleaned copy — original untouched)</li>
          <li><a href="../11_References_and_Citations/Additional_Verified_References_Stage2.csv">11_References_and_Citations / Additional_Verified_References_Stage2.csv</a></li>
        </ul>
      </div>
      <div class="card">
        <h3>17 Verified Landmark &amp; Recent Studies Added in Stage 2</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Authors (Year)</th><th>Title &amp; Journal</th><th>Identifiers</th></tr></thead>
          <tbody>${added.map((p) => `<tr><td><strong>${esc(p.id)}</strong></td><td>${esc(p.authors)} (${p.year})</td><td>${esc(p.title)}<div style="font-size:11.5px;color:var(--text-muted);"><em>${esc(p.journal)}</em></div></td><td>${p.pmid ? `<a href="${esc(p.pubmedUrl)}" target="_blank">PMID:${p.pmid}</a> ` : ""}${p.doi ? `<a href="${esc(p.doiUrl)}" target="_blank">DOI</a>` : ""}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    `;
  }

  function renderTracker() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("priscilla_phd_tasks") || "{}"); } catch (_) {}
    const tasks = DEFAULT_TASKS.map((t) => ({ ...t, done: saved[t.id] !== undefined ? saved[t.id] : t.done }));
    const doneCnt = tasks.filter((t) => t.done).length;
    const pct = Math.round((doneCnt / tasks.length) * 100);
    return `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h3 style="margin:0;">Interactive Research Progress Tracker</h3>
          <div>
            <span class="badge b-teal" id="trkStat">${doneCnt} / ${tasks.length} complete (${pct}%)</span>
            <button class="pill-btn" id="trkExport" type="button" style="margin-left:8px;">Export JSON</button>
          </div>
        </div>
        <div class="progress-bar-bg"><div class="progress-bar-fill" id="trkBar" style="width:${pct}%"></div></div>
        <div id="trkList">
          ${tasks.map((t) => `
            <div class="task-row ${t.done ? "done" : ""}">
              <input type="checkbox" id="cb_${t.id}" data-tid="${t.id}" ${t.done ? "checked" : ""} />
              <label for="cb_${t.id}"><span class="badge b-slate" style="margin-right:6px;">${t.stage}</span>${esc(t.text)}</label>
            </div>`).join("")}
        </div>
      </div>
    `;
  }

  function wireTracker() {
    const list = document.getElementById("trkList");
    if (!list) return;
    function saveAndUpdate() {
      const state = {};
      const cbs = list.querySelectorAll("input[type=checkbox]");
      let done = 0;
      cbs.forEach((cb) => {
        state[cb.dataset.tid] = cb.checked;
        if (cb.checked) done++;
        cb.closest(".task-row").classList.toggle("done", cb.checked);
      });
      try { localStorage.setItem("priscilla_phd_tasks", JSON.stringify(state)); } catch (_) {}
      const pct = Math.round((done / cbs.length) * 100);
      document.getElementById("trkBar").style.width = pct + "%";
      document.getElementById("trkStat").textContent = `${done} / ${cbs.length} complete (${pct}%)`;
    }
    list.querySelectorAll("input[type=checkbox]").forEach((cb) => cb.addEventListener("change", saveAndUpdate));
    document.getElementById("trkExport").addEventListener("click", () => {
      const blob = new Blob([localStorage.getItem("priscilla_phd_tasks") || "{}"], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Priscilla_PhD_Progress.json";
      a.click();
    });
  }

  /* Stage 7 — Operations Dashboard & Searchable SOP Control Panel */
  function renderOpsDashboard() {
    const SD = window.PROJECT_SOPS || { categories: [], sops: [], folders: [], maintenance: [] };
    const saved = (() => { try { return JSON.parse(localStorage.getItem("priscilla_phd_tasks") || "{}"); } catch (_) { return {}; } })();
    const tasks = DEFAULT_TASKS.map((t) => ({ ...t, done: saved[t.id] !== undefined ? saved[t.id] : t.done }));
    const pending = tasks.filter((t) => !t.done);
    const doneCnt = tasks.length - pending.length;
    return `
      <div class="hero-banner">
        <div class="eyebrow">Central Control Panel &bull; Offline Operations</div>
        <h2>Project Operations Dashboard</h2>
        <p>${esc(SD.currentStage || "Stage 7")} &bull; Last verified update: <strong>${esc(SD.lastVerified || "2026-12-22")}</strong> &bull; Root: <code>${esc(SD.projectRoot || "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\")}</code></p>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Current Stage</div><div class="kpi-value">Stage 7</div><div class="kpi-sub">SOPs, Handbook &amp; Control Panel</div></div>
        <div class="kpi-card"><div class="kpi-label">Completed Stages</div><div class="kpi-value">${(SD.completedStages || []).length}</div><div class="kpi-sub">${esc((SD.completedStages || []).join(", "))}</div></div>
        <div class="kpi-card"><div class="kpi-label">SOP Library</div><div class="kpi-value">${(SD.sops || []).length}</div><div class="kpi-sub">Across ${(SD.categories || []).length} operational categories</div></div>
        <div class="kpi-card"><div class="kpi-label">Tracker Status</div><div class="kpi-value">${doneCnt}/${tasks.length}</div><div class="kpi-sub">${pending.length} pending item(s)</div></div>
      </div>
      <div class="callout">
        <strong>Backup Status (Honest Verification):</strong> ${esc(SD.backupStatus || "Not Verified — Create a manual dated external backup copy.")}
      </div>
      <div class="grid-2">
        <div class="card">
          <h3>Latest Deliverables &amp; SOP Access</h3>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px;">
            <button type="button" class="pill-btn primary" id="opsOpenSopsBtn">Open STANDARD OPERATING PROCEDURES</button>
          </div>
          <ul>
            <li><a href="../14_Project_SOPs/Complete_Project_Standard_Operating_Procedures.docx">14_Project_SOPs / Complete_Project_Standard_Operating_Procedures.docx</a></li>
            <li><a href="../14_Project_SOPs/Complete_Project_Operations_Handbook.docx">14_Project_SOPs / Complete_Project_Operations_Handbook.docx</a></li>
            <li><a href="../14_Project_SOPs/Quick_SOP_Reference.xlsx">14_Project_SOPs / Quick_SOP_Reference.xlsx</a></li>
            <li><a href="../14_Project_SOPs/Project_Maintenance_Checklist.xlsx">14_Project_SOPs / Project_Maintenance_Checklist.xlsx</a></li>
            <li><a href="../11_Final_Validation/Final_Validation_Summary.docx">11_Final_Validation / Final_Validation_Summary.docx</a></li>
            <li><a href="../11_Final_Validation/ML_Calibration_and_Decision_Curve_Report.docx">11_Final_Validation / ML_Calibration_and_Decision_Curve_Report.docx</a></li>
            <li><a href="../11_Final_Validation/ML_Validation_Results.xlsx">11_Final_Validation / ML_Validation_Results.xlsx</a></li>
            <li><a href="../11_Final_Validation/Confirmatory_DGE_and_Meta_Analysis.xlsx">11_Final_Validation / Confirmatory_DGE_and_Meta_Analysis.xlsx</a></li>
            <li><a href="../11_Final_Validation/Longitudinal_Microbiology_Analysis.xlsx">11_Final_Validation / Longitudinal_Microbiology_Analysis.xlsx</a></li>
          </ul>
        </div>
        <div class="card">
          <h3>Pending Tasks &amp; Website Maintenance</h3>
          <ul>${pending.length ? pending.map((t) => `<li><span class="badge b-amber">${esc(t.stage)}</span> ${esc(t.text)}</li>`).join("") : "<li>All tracked items marked complete.</li>"}</ul>
          <h4>Quick Website Launch &amp; Maintenance</h4>
          <p style="font-size:12.6px;">Double-click <code>13_Local_Research_Website\\index.html</code> for offline use, or run the local server from the project root so all <code>../</code> links resolve cleanly:</p>
          <div class="sop-code">cd "C:\\Users\\drfra\\Desktop\\Priscilla_PhD"
python -m http.server 8000</div>
          <p style="font-size:12.2px;color:var(--text-muted);margin-top:6px;">Then visit <code>http://localhost:8000/13_Local_Research_Website/</code>. Back up <code>app.js</code> before any edit (SOP 03).</p>
        </div>
      </div>
      <div class="card">
        <h3>Main Project Folders</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>Folder</th><th>Operational Role</th></tr></thead>
          <tbody>${(SD.folders || []).map((f) => `<tr><td><code>${esc(f[0])}/</code></td><td>${esc(f[1])}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    `;
  }

  function wireOpsDashboard() {
    const b = document.getElementById("opsOpenSopsBtn");
    if (b) b.addEventListener("click", () => navigate("sops"));
  }

  function renderSOPs() {
    const SD = window.PROJECT_SOPS || { categories: [], sops: [] };
    return `
      <div class="hero-banner">
        <div class="eyebrow">Stage 7 &bull; Complete Operational Manual (100% Offline)</div>
        <h2>STANDARD OPERATING PROCEDURES</h2>
        <p>Searchable library of ${(SD.sops || []).length} operational SOPs across ${(SD.categories || []).length} categories. Preserves all Stage 1–6 scientific research in its existing sections.</p>
      </div>
      <div class="card">
        <h3>Direct Links to SOP &amp; Handbook Files (<code>14_Project_SOPs/</code>)</h3>
        <div>
          <a class="btn-link" href="../14_Project_SOPs/Complete_Project_Standard_Operating_Procedures.docx">&#128196; Complete SOP Manual (.docx)</a>
          <a class="btn-link" href="../14_Project_SOPs/Complete_Project_Operations_Handbook.docx">&#128216; Operations Handbook (.docx)</a>
          <a class="btn-link" href="../14_Project_SOPs/Quick_SOP_Reference.xlsx">&#128202; Quick SOP Reference (.xlsx)</a>
          <a class="btn-link" href="../14_Project_SOPs/Project_Maintenance_Checklist.xlsx">&#9989; Maintenance Checklist (.xlsx)</a>
        </div>
      </div>
      <h3 style="margin:14px 0 8px;color:var(--navy);">SOP Categories &mdash; Quick Access</h3>
      <div class="sop-cat-grid" id="sopCatGrid">
        <button type="button" class="sop-cat-card selected" data-cat="ALL"><div>&#128218;</div><h4>All SOPs (${(SD.sops || []).length})</h4><p>Show complete operational library</p></button>
        ${(SD.categories || []).map((c) => {
          const cnt = (SD.sops || []).filter((s) => s.category === c.id).length;
          return `<button type="button" class="sop-cat-card" data-cat="${esc(c.id)}"><div>${c.icon}</div><h4>${esc(c.id)} (${cnt})</h4><p>${esc(c.desc)}</p></button>`;
        }).join("")}
      </div>
      <div class="filter-bar">
        <input type="search" class="input" id="sopSearch" placeholder="Search SOP titles, numbers, paths, commands, or troubleshooting..." />
        <span class="badge b-teal" id="sopCount">${(SD.sops || []).length} shown</span>
        <button type="button" class="pill-btn" id="sopExpandAll">Expand All</button>
        <button type="button" class="pill-btn" id="sopCollapseAll">Collapse All</button>
      </div>
      <div id="sopList"></div>
    `;
  }

  function wireSOPs() {
    const SD = window.PROJECT_SOPS || { sops: [] };
    let activeCat = "ALL";
    const searchEl = document.getElementById("sopSearch");
    const listEl = document.getElementById("sopList");
    const countEl = document.getElementById("sopCount");

    function renderCards() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const filtered = (SD.sops || []).filter((s) => {
        if (activeCat !== "ALL" && s.category !== activeCat) return false;
        if (!q) return true;
        const blob = [s.num, s.title, s.category, s.purpose, s.folder, s.tools, ...(s.steps || []), ...(s.commands || []), ...(s.troubleshooting || [])].join(" ").toLowerCase();
        return blob.includes(q);
      });
      countEl.textContent = `${filtered.length} shown`;
      listEl.innerHTML = filtered.length ? filtered.map((s) => `
        <div class="sop-card" data-sop="${esc(s.num)}">
          <button type="button" class="sop-card-head">
            <div><span class="badge b-teal" style="margin-right:8px;">${esc(s.num)}</span><strong>${esc(s.title)}</strong> <span class="badge b-slate" style="margin-left:6px;">${esc(s.category)}</span></div>
            <span style="font-size:12px;color:var(--text-muted);">View &#9662;</span>
          </button>
          <div class="sop-card-body">
            <p><strong>1. Purpose:</strong> ${esc(s.purpose)}</p>
            <p><strong>2. Scope:</strong> ${esc(s.scope)} &nbsp;|&nbsp; <strong>3. Responsible:</strong> ${esc(s.responsible)}</p>
            <p><strong>4. Prerequisites:</strong> ${esc(s.prerequisites)} &nbsp;|&nbsp; <strong>5. Tools:</strong> ${esc(s.tools)}</p>
            <h4>6. Step-by-Step Instructions</h4>
            <ol>${(s.steps || []).map((st) => `<li>${esc(st)}</li>`).join("")}</ol>
            <h4>7. Project Folder Paths</h4>
            <ul>${(s.paths || []).map((p) => `<li><code>${esc(p)}</code></li>`).join("")}</ul>
            <h4>8. Commands</h4>
            ${(s.commands && s.commands.length) ? s.commands.map((c) => `<div class="sop-code">${esc(c)}</div>`).join("") : `<p style="color:var(--text-muted);font-style:italic;">No terminal command required.</p>`}
            <p style="margin-top:8px;"><strong>9. Expected Outputs:</strong> ${esc(s.outputs)}</p>
            <h4>10. Verification Checklist</h4>
            <ul>${(s.checklist || []).map((c) => `<li>&#9744; ${esc(c)}</li>`).join("")}</ul>
            <h4>11. Common Errors &amp; Troubleshooting</h4>
            <ul>${(s.troubleshooting || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <p><strong>12. Backup &amp; Recovery:</strong> ${esc(s.backup)}</p>
            <p><strong>13. Completion Criteria:</strong> ${esc(s.completion)}</p>
          </div>
        </div>
      `).join("") : `<div class="callout">No SOP matched your search. Clear the filter or choose All SOPs.</div>`;

      listEl.querySelectorAll(".sop-card-head").forEach((btn) => {
        btn.addEventListener("click", () => btn.closest(".sop-card").classList.toggle("open"));
      });
    }

    document.querySelectorAll("#sopCatGrid .sop-cat-card").forEach((card) => {
      card.addEventListener("click", () => {
        document.querySelectorAll("#sopCatGrid .sop-cat-card").forEach((c) => c.classList.remove("selected"));
        card.classList.add("selected");
        activeCat = card.dataset.cat;
        renderCards();
      });
    });
    searchEl.addEventListener("input", renderCards);
    document.getElementById("sopExpandAll").addEventListener("click", () => listEl.querySelectorAll(".sop-card").forEach((c) => c.classList.add("open")));
    document.getElementById("sopCollapseAll").addEventListener("click", () => listEl.querySelectorAll(".sop-card").forEach((c) => c.classList.remove("open")));
    renderCards();
  }

  /* Reference Paper Links & PDF Downloads Hub (137 refs + local PDFs) */
  function renderRefLinks() {
    const RD = window.REF_LINKS_DATA || { refs: [], unmatchedPdfs: [], totalRefs: 0, pubmedCount: 0, pmcCount: 0, doiCount: 0, localPdfTotalOnDisk: 0, localPdfMatched: 0 };
    return `
      <div class="hero-banner">
        <div class="eyebrow">All Verified Reference Sources &bull; Direct Click &amp; Download Hub</div>
        <h2>Reference Paper Links &amp; Downloads</h2>
        <p>Every collected reference from <code>Master_References.csv</code> (120) and <code>Additional_Verified_References_Stage2.csv</code> (17) with direct clickable PubMed, PMC Free Full-Text, Europe PMC, DOI, and matched local PDF links.</p>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total References</div><div class="kpi-value">${RD.totalRefs}</div><div class="kpi-sub">Master 120 + Stage 2 Added 17</div></div>
        <div class="kpi-card"><div class="kpi-label">PubMed Links</div><div class="kpi-value">${RD.pubmedCount}</div><div class="kpi-sub">Direct NCBI PubMed pages</div></div>
        <div class="kpi-card"><div class="kpi-label">PMC Free Full Text</div><div class="kpi-value">${RD.pmcCount}</div><div class="kpi-sub">Open-access PMC &amp; Europe PMC</div></div>
        <div class="kpi-card"><div class="kpi-label">DOI / Publisher</div><div class="kpi-value">${RD.doiCount}</div><div class="kpi-sub">Official journal DOI links</div></div>
        <div class="kpi-card"><div class="kpi-label">Local PDFs Matched</div><div class="kpi-value">${RD.localPdfMatched}</div><div class="kpi-sub">${RD.localPdfTotalOnDisk} PDFs in 03_Research_Papers/</div></div>
      </div>
      <div class="card">
        <h3>One-Click Bulk Download &amp; Copy All Links</h3>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <button type="button" class="pill-btn primary" id="rlCopyPubmed">Copy All PubMed Links</button>
          <button type="button" class="pill-btn" id="rlCopyPmc">Copy All PMC Free Links</button>
          <button type="button" class="pill-btn" id="rlCopyDoi">Copy All DOI Links</button>
          <button type="button" class="pill-btn" id="rlDownloadTxt">Download Links (.txt)</button>
          <button type="button" class="pill-btn" id="rlDownloadCsv">Export Table (.csv)</button>
          <a class="btn-link" href="../11_References_and_Citations/All_Reference_Links_and_Downloads.xlsx">&#128202; Open Excel Link Hub (.xlsx)</a>
          <a class="btn-link" href="../11_References_and_Citations/All_Reference_Links.txt">&#128196; Open Raw Links (.txt)</a>
        </div>
        <div id="rlToast" style="font-size:12.5px;color:var(--teal);min-height:18px;"></div>
      </div>
      <div class="filter-bar">
        <input type="search" class="input" id="rlSearch" placeholder="Search title, author, journal, PMID, PMCID, or DOI..." />
        <select class="select" id="rlFilter">
          <option value="ALL">All References (${RD.totalRefs})</option>
          <option value="LOCAL_PDF">Has Matched Local PDF (${RD.localPdfMatched})</option>
          <option value="PMC">Has PMC Free Full Text (${RD.pmcCount})</option>
          <option value="DOI">Has DOI Link (${RD.doiCount})</option>
          <option value="MASTER">Master_References.csv (120)</option>
          <option value="STAGE2">Stage 2 Added Verified (17)</option>
          <option value="NO_PDF">No Local PDF Yet (${RD.totalRefs - RD.localPdfMatched})</option>
        </select>
        <span class="badge b-teal" id="rlCount">${RD.totalRefs} shown</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID / Year</th>
              <th>Title, Authors &amp; Journal</th>
              <th>Identifiers</th>
              <th>Direct Links &amp; Downloads</th>
            </tr>
          </thead>
          <tbody id="rlBody"></tbody>
        </table>
      </div>
      ${(RD.unmatchedPdfs && RD.unmatchedPdfs.length) ? `
      <div class="card" style="margin-top:16px;">
        <h3>Unmatched Local PDF Files in <code>03_Research_Papers/</code></h3>
        <ul>${RD.unmatchedPdfs.map((u) => `<li><a href="${esc(u.relWeb)}" target="_blank">${esc(u.relRoot)}</a> (${u.sizeKB} KB)</li>`).join("")}</ul>
      </div>` : ""}
    `;
  }

  function wireRefLinks() {
    const RD = window.REF_LINKS_DATA || { refs: [] };
    const refs = RD.refs || [];
    const searchEl = document.getElementById("rlSearch");
    const filterEl = document.getElementById("rlFilter");
    const bodyEl = document.getElementById("rlBody");
    const countEl = document.getElementById("rlCount");
    const toastEl = document.getElementById("rlToast");

    function showToast(msg) {
      toastEl.textContent = msg;
      setTimeout(() => { if (toastEl.textContent === msg) toastEl.textContent = ""; }, 4000);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => {
          const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); showToast(label);
        });
      } else {
        const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); showToast(label);
      }
    }

    function draw() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const f = filterEl.value;
      const rows = refs.filter((r) => {
        if (f === "LOCAL_PDF" && !r.localPdfWeb) return false;
        if (f === "PMC" && !r.pmcUrl) return false;
        if (f === "DOI" && !r.doiUrl) return false;
        if (f === "MASTER" && r.source !== "Master_References.csv") return false;
        if (f === "STAGE2" && r.source !== "Additional_Verified_References_Stage2.csv") return false;
        if (f === "NO_PDF" && r.localPdfWeb) return false;
        if (!q) return true;
        return [r.id, r.pmid, r.pmcid, r.doi, r.title, r.authors, r.journal, r.category, r.year].join(" ").toLowerCase().includes(q);
      });
      countEl.textContent = `${rows.length} shown`;
      bodyEl.innerHTML = rows.map((r) => {
        const btns = [];
        if (r.localPdfWeb) btns.push(`<a class="btn-link" href="${esc(r.localPdfWeb)}" target="_blank" style="background:var(--green-soft);color:var(--green);border-color:var(--green);">&#128196; Open PDF (${r.localPdfSizeKB} KB)</a>`);
        if (r.pubmedUrl) btns.push(`<a class="btn-link" href="${esc(r.pubmedUrl)}" target="_blank">PubMed</a>`);
        if (r.pmcUrl) btns.push(`<a class="btn-link" href="${esc(r.pmcUrl)}" target="_blank">PMC Free</a>`);
        if (r.epmcUrl) btns.push(`<a class="btn-link" href="${esc(r.epmcUrl)}" target="_blank">Europe PMC</a>`);
        if (r.doiUrl) btns.push(`<a class="btn-link" href="${esc(r.doiUrl)}" target="_blank">DOI</a>`);
        return `
          <tr>
            <td style="white-space:nowrap;"><strong>${esc(r.id)}</strong><div style="font-size:11.5px;color:var(--text-muted);">${esc(r.year)}</div></td>
            <td><strong>${esc(r.title)}</strong><div style="font-size:11.5px;color:var(--text-muted);">${esc(r.authors)} &bull; <em>${esc(r.journal)}</em></div></td>
            <td style="font-size:11.5px;white-space:nowrap;">
              ${r.pmid ? `<div>PMID: <code>${esc(r.pmid)}</code></div>` : ""}
              ${r.pmcid ? `<div>PMC: <code>${esc(r.pmcid)}</code></div>` : ""}
              ${r.doi ? `<div>DOI: <code>${esc(r.doi.slice(0, 26))}${r.doi.length > 26 ? "…" : ""}</code></div>` : ""}
            </td>
            <td style="min-width:230px;">${btns.join("")}</td>
          </tr>`;
      }).join("");
    }

    document.getElementById("rlCopyPubmed").addEventListener("click", () => {
      const list = refs.map((r) => r.pubmedUrl).filter(Boolean).join("\n");
      copyText(list, `Copied ${refs.filter((r) => r.pubmedUrl).length} PubMed links to clipboard!`);
    });
    document.getElementById("rlCopyPmc").addEventListener("click", () => {
      const list = refs.map((r) => r.pmcUrl).filter(Boolean).join("\n");
      copyText(list, `Copied ${refs.filter((r) => r.pmcUrl).length} PMC Free Full-Text links to clipboard!`);
    });
    document.getElementById("rlCopyDoi").addEventListener("click", () => {
      const list = refs.map((r) => r.doiUrl).filter(Boolean).join("\n");
      copyText(list, `Copied ${refs.filter((r) => r.doiUrl).length} DOI links to clipboard!`);
    });
    document.getElementById("rlDownloadTxt").addEventListener("click", () => {
      const lines = refs.map((r) => `[${r.id}] (${r.year}) ${r.title}\n  PubMed: ${r.pubmedUrl}\n  PMC: ${r.pmcUrl}\n  DOI: ${r.doiUrl}\n  Local PDF: ${r.localPdfRoot}`).join("\n\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([lines], { type: "text/plain" }));
      a.download = "Priscilla_PhD_All_Reference_Links.txt";
      a.click();
      showToast("Downloaded Priscilla_PhD_All_Reference_Links.txt");
    });
    document.getElementById("rlDownloadCsv").addEventListener("click", () => {
      const csvEsc = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
      const hdr = ["ID","Source","Year","Authors","Title","Journal","PMID","PMCID","DOI","PubMed_URL","PMC_URL","EuropePMC_URL","DOI_URL","Local_PDF_Path"].join(",");
      const rows = refs.map((r) => [r.id,r.source,r.year,r.authors,r.title,r.journal,r.pmid,r.pmcid,r.doi,r.pubmedUrl,r.pmcUrl,r.epmcUrl,r.doiUrl,r.localPdfRoot].map(csvEsc).join(","));
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([[hdr, ...rows].join("\n")], { type: "text/csv" }));
      a.download = "Priscilla_PhD_All_Reference_Links.csv";
      a.click();
      showToast("Exported Priscilla_PhD_All_Reference_Links.csv");
    });

    searchEl.addEventListener("input", draw);
    filterEl.addEventListener("change", draw);
    draw();
  }

  const RENDERERS = {
    dashboard: [renderDashboard],
    profile: [renderProfile],
    topic: [renderTopic],
    objectives: [renderObjectives],
    library: [renderLibrary, wireLibrary],
    litreview: [renderLitReview],
    geo: [renderGeo],
    genes: [renderGenes, wireGenes],
    immune: [renderImmune],
    biomarkers: [renderBiomarkers],
    pathways: [renderPathways],
    micro: [renderMicro],
    bioinfo: [renderBioinfo],
    ml: [renderML],
    gaps: [renderGaps, wireGaps],
    proposal: [renderProposal],
    refs: [renderRefs],
    tracker: [renderTracker, wireTracker],
    ops: [renderOpsDashboard, wireOpsDashboard],
    sops: [renderSOPs, wireSOPs],
    reflinks: [renderRefLinks, wireRefLinks],
  };

  function buildNav() {
    const nav = document.getElementById("navList");
    let lastGroup = "";
    const cta = `<div class="sop-cta-wrap" style="display:flex;flex-direction:column;gap:6px;"><button type="button" class="sop-cta-btn" id="navSopProminent" data-id="sops"><span>&#128218;</span><span>Standard Operating Procedures</span></button><button type="button" class="sop-cta-btn" id="navRefLinksProminent" data-id="reflinks" style="background:linear-gradient(135deg,#1b365d 0%,#2e5b88 100%);color:#fff;border-color:rgba(127,179,240,0.6);"><span>&#128279;</span><span>Reference Links &amp; PDFs</span></button></div>`;
    nav.innerHTML = cta + NAV_SECTIONS.map((s) => {
      const hdr = s.group !== lastGroup ? `<div class="nav-group-label">${esc(s.group)}</div>` : "";
      lastGroup = s.group;
      return `${hdr}<button type="button" class="nav-btn" data-id="${s.id}"><span class="nav-num">${s.num}</span><span>${esc(s.label)}</span></button>`;
    }).join("");
    nav.querySelectorAll(".nav-btn, #navSopProminent, #navRefLinksProminent").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate(btn.dataset.id);
        document.getElementById("sidebar").classList.remove("open");
      });
    });
  }

  function navigate(id) {
    const sec = NAV_SECTIONS.find((s) => s.id === id) || NAV_SECTIONS[0];
    document.getElementById("pageTitle").textContent = `${sec.num}. ${sec.label}`;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.id === sec.id));
    const ctaBtn = document.getElementById("navSopProminent");
    if (ctaBtn) ctaBtn.classList.toggle("active", sec.id === "sops");
    const rlBtn = document.getElementById("navRefLinksProminent");
    if (rlBtn) rlBtn.classList.toggle("active", sec.id === "reflinks");
    const [renderFn, wireFn] = RENDERERS[sec.id] || RENDERERS.dashboard;
    document.getElementById("mainContent").innerHTML = `<div class="section-view active">${renderFn()}</div>`;
    if (wireFn) wireFn();
    window.scrollTo({ top: 0, behavior: "instant" });
    try { history.replaceState(null, "", "#" + sec.id); } catch (_) {}
  }

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("themeToggle").addEventListener("click", (e) => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    e.target.textContent = isDark ? "Dark Mode" : "Light Mode";
  });

  buildNav();
  const initial = (location.hash || "#dashboard").replace("#", "");
  navigate(RENDERERS[initial] ? initial : "dashboard");
})();
