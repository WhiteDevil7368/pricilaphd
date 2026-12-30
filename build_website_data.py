import csv
import json
import os
import re

BASE = r"C:\Users\drfra\Desktop\Priscilla_PhD"
MASTER_CSV = os.path.join(BASE, "11_References_and_Citations", "Master_References.csv")
ADD_CSV = os.path.join(BASE, "11_References_and_Citations", "Additional_Verified_References_Stage2.csv")
CLEAN_CSV = os.path.join(BASE, "11_References_and_Citations", "Master_References_CLEANED.csv")
OUT_JS = os.path.join(BASE, "13_Local_Research_Website", "data.js")

DUPLICATE_PAIRS = {
    "41279209": "Duplicate preprint of PMID 42649201 (Awany et al., 2026 Nat Commun)",
    "40093068": "Duplicate preprint of PMID 41052208 (Yabaji et al., 2025 PLoS Pathog)",
}
OFF_TARGET = {
    "36193938", "27865402", "39364045", "37153579", "31527123", "38242945",
    "41448369", "30519950", "38645645", "41881026", "42305536", "35306876", "42000979"
}
VERIFIED_DOI_FIXES = {
    "27706152": "10.1371/journal.pone.0162220",
    "33508221": "10.1016/S1473-3099(20)30928-2",
    "30333612": "10.1038/s41590-018-0225-9",
    "30135583": "10.1038/s41586-018-0439-x",
    "37597512": "10.1016/j.medj.2023.06.007",
    "37956107": "10.1093/infdis/jiad482",
    "41046860": "10.1016/j.lanmic.2025.101186",
    "42419448": "10.1016/j.ijid.2026.108952",
    "41888771": "10.1186/s12933-025-02865-8",
    "43166441": "10.1016/j.diagmicrobio.2026.117806",
    "29050771": "10.1016/j.tube.2017.08.004",
    "34801869": "10.1016/j.tube.2021.102138",
    "29559120": "10.1016/j.tube.2018.01.002",
    "32179338": "10.1016/j.molimm.2020.02.006",
    "32330522": "10.1016/j.jinf.2020.03.066",
    "38309308": "10.1016/j.jinf.2024.01.014",
}

def extract_year(y_str):
    m = re.search(r"(19|20)\d{2}", str(y_str))
    return int(m.group(0)) if m else 0

papers = []
cleaned_rows = []

with open(MASTER_CSV, newline="", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    for row in reader:
        pmid = (row.get("PMID") or "").strip()
        pmcid = (row.get("PMCID") or "").strip()
        doi = (row.get("DOI") or "").strip()
        abstract = (row.get("Abstract") or "").strip()
        local_pdf = (row.get("Local_PDF") or "").strip()
        cat = (row.get("Category") or "").strip()
        year = extract_year(row.get("Year", ""))

        pmcid_clean = pmcid
        pmcid_status = "Original"
        if pmcid and not pmcid.startswith("PMC") and pmcid.isdigit():
            pmcid_clean = "PMC" + pmcid
            pmcid_status = "Fixed_Missing_PMC_Prefix"

        doi_clean = doi
        doi_status = "Unverified_Script_Bug_Flag"
        if pmid in VERIFIED_DOI_FIXES:
            doi_clean = VERIFIED_DOI_FIXES[pmid]
            doi_status = "Verified_Corrected"

        flags = []
        if not abstract:
            flags.append("Missing Abstract")
        elif len(abstract) >= 1490:
            flags.append("Truncated (1,500 ch)")
        if pmid in DUPLICATE_PAIRS:
            flags.append("Duplicate Preprint")
        if pmid in OFF_TARGET:
            flags.append("Off-Target")
        if not flags or flags == ["Truncated (1,500 ch)"]:
            status = "Core TB"
        elif "Off-Target" in flags:
            status = "Off-Target"
        elif "Duplicate Preprint" in flags:
            status = "Duplicate Pair"
        elif "Missing Abstract" in flags:
            status = "Missing Abstract"
        else:
            status = "Core TB"

        clean_rec = dict(row)
        clean_rec["PMCID_Cleaned"] = pmcid_clean
        clean_rec["PMCID_Status"] = pmcid_status
        clean_rec["DOI_Cleaned"] = doi_clean
        clean_rec["DOI_Status"] = doi_status
        clean_rec["Audit_Flags"] = "; ".join(flags) if flags else "OK"
        cleaned_rows.append(clean_rec)

        papers.append({
            "source": "Master_References.csv",
            "id": pmid,
            "pmid": pmid,
            "pmcid": pmcid_clean,
            "doi": doi_clean,
            "doiStatus": doi_status,
            "year": year,
            "category": cat,
            "journal": (row.get("Journal") or "").strip(),
            "title": (row.get("Title") or "").strip(),
            "authors": (row.get("Authors") or "").strip(),
            "pubmedUrl": (row.get("PubMed_URL") or f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/").strip(),
            "doiUrl": f"https://doi.org/{doi_clean}" if doi_clean else "",
            "localPdf": local_pdf,
            "abstract": abstract if abstract else "No abstract available in Master_References.csv — flagged for full-text retrieval.",
            "flags": flags,
            "status": status,
        })

with open(ADD_CSV, newline="", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    for row in reader:
        pmid = (row.get("PMID") or "").strip()
        doi = (row.get("DOI") or "").strip()
        papers.append({
            "source": "Additional_Verified_References_Stage2.csv",
            "id": (row.get("ID") or "").strip(),
            "pmid": pmid,
            "pmcid": (row.get("PMCID") or "").strip(),
            "doi": doi,
            "doiStatus": "Verified_Stage2",
            "year": extract_year(row.get("Year", "")),
            "category": "Stage2_Added_Verified",
            "journal": (row.get("Journal") or "").strip(),
            "title": (row.get("Title") or "").strip(),
            "authors": (row.get("Authors") or "").strip(),
            "pubmedUrl": f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/" if pmid else (row.get("Source_URL") or "").strip(),
            "doiUrl": f"https://doi.org/{doi}" if doi else "",
            "localPdf": "",
            "abstract": f"Stage 2 verified foundational/recent study. Focus: {(row.get('Topic_Focus') or '').strip()}.",
            "flags": ["Added Verified"],
            "status": "Added Verified",
        })

if cleaned_rows:
    fieldnames = list(cleaned_rows[0].keys())
    with open(CLEAN_CSV, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(cleaned_rows)

data_payload = {
    "meta": {
        "projectTitle": "Integrative Analysis of Host Gene Expression and Microbiological Data for Understanding Pulmonary Tuberculosis Using Bioinformatics and Machine Learning",
        "generatedDate": "2026-12-21",
        "masterCount": 120,
        "addedCount": 17,
        "totalEntries": len(papers),
        "uniqueMasterStudies": 118,
        "missingAbstracts": 2,
        "offTargetCount": len(OFF_TARGET),
        "duplicatePairs": 2,
        "geoCoreProfiles": 2221,
    },
    "papers": papers,
}

with open(OUT_JS, "w", encoding="utf-8") as f:
    f.write("window.PHD_DATA = ")
    json.dump(data_payload, f, ensure_ascii=False, indent=2)
    f.write(";\n")

print(f"Wrote CLEAN CSV: {CLEAN_CSV} ({len(cleaned_rows)} rows)")
print(f"Wrote data.js: {OUT_JS} ({len(papers)} total paper entries)")
