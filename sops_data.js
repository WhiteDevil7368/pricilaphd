/* Auto-generated offline SOP & Operations data by 14_Project_SOPs/build_stage7_sops.py */
window.PROJECT_SOPS = {
  "lastVerified": "2026-12-22",
  "currentStage": "Stage 7 — Operational SOPs, Handbook & Website Control Panel",
  "completedStages": [
    "Stage 1",
    "Stage 2",
    "Stage 3",
    "Stage 4",
    "Stage 4B",
    "Stage 5",
    "Stage 6",
    "Stage 7"
  ],
  "backupStatus": "Not Verified — No automated external backup detected; manual dated external backup recommended (SOP 05).",
  "projectRoot": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
  "categories": [
    {
      "id": "Project Management",
      "icon": "📋",
      "desc": "Folder governance, new stage onboarding, milestone tracking, and stage closure."
    },
    {
      "id": "Website Operations",
      "icon": "🌐",
      "desc": "Launching, maintaining, and safely updating the offline local control panel."
    },
    {
      "id": "File and Folder Management",
      "icon": "🗂️",
      "desc": "Naming conventions, versioning, read-only archives, and backup discipline."
    },
    {
      "id": "Software and Technical Operations",
      "icon": "⚙️",
      "desc": "Running Python scripts safely, isolated environments, and installing software without breakage."
    },
    {
      "id": "Data and Documentation Management",
      "icon": "📊",
      "desc": "Reference libraries, dataset downloads, checksums, reports, and visual assets."
    },
    {
      "id": "Publication and Academic Administration",
      "icon": "🎓",
      "desc": "Manuscript preparation, submission tracking, and contributor handover."
    },
    {
      "id": "Quality Control and Backup",
      "icon": "✅",
      "desc": "Independent verification, integrity checks, and backup maintenance."
    },
    {
      "id": "Troubleshooting and Recovery",
      "icon": "🛠️",
      "desc": "Diagnosing common errors and restoring the project from verified backups."
    }
  ],
  "sops": [
    {
      "num": "SOP 01",
      "title": "Project Folder Structure and Organization",
      "category": "File and Folder Management",
      "purpose": "Maintain a standardized, predictable top-level directory hierarchy so every file has one authoritative home and completed stage outputs remain easy to locate.",
      "scope": "All folders and files inside C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\.",
      "responsible": "Project Lead / PhD Researcher / Authorized Collaborator",
      "prerequisites": "Read/write access to C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\.",
      "tools": "Windows File Explorer, PowerShell.",
      "when_to_use": "Before creating any new folder, saving deliverables, or onboarding a collaborator.",
      "inputs": "New deliverable, script, dataset, or stage plan.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
      "related_files": "01_Academic_Profile/ through 15_Computational_Analysis/, 14_Project_SOPs/",
      "steps": [
        "Open the project root C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\ and inspect existing numbered folders before creating anything new.",
        "Place files strictly inside their designated stage folder (e.g., literature in 04_Literature_Review\\, datasets in 06_Public_Datasets\\, Stage 6 validation in 11_Final_Validation\\, SOPs in 14_Project_SOPs\\).",
        "Do NOT rename, merge, or delete existing numbered folders (note: 11_Final_Validation and 11_References_and_Citations both exist; 14_Progress_Reports and 14_Project_SOPs both exist — keep them separate).",
        "Store reproducible scripts inside each stage's Reproducible_Scripts\\ subfolder and charts inside its Figures\\ subfolder.",
        "Keep root-level files restricted to legacy project scripts (collect_research.py, download_pdfs.py); place all new work inside numbered folders."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\01_Academic_Profile\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\Raw_GEO_Files\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\09_Research_Proposal\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\10_Publication_Strategy\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_References_and_Citations\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Progress_Reports\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\15_Computational_Analysis\\"
      ],
      "commands": [
        "Get-ChildItem \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\" -Directory | Select-Object Name"
      ],
      "outputs": "Clean, consistent directory tree with zero misplaced files or duplicate project roots.",
      "checklist": [
        "Confirmed destination folder already exists (or justified new numbered folder).",
        "No existing Stage 1–6 folder renamed or deleted.",
        "Scripts placed inside Reproducible_Scripts\\ and images inside Figures\\."
      ],
      "troubleshooting": [
        "Duplicate numbered prefixes (11_ and 14_): Intentional historical separation; do not merge them or website relative links will break.",
        "Missing folder error in scripts: Check working directory (Cwd) is set to C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\."
      ],
      "backup": "Mirror the entire Priscilla_PhD root folder without flattening subfolders so relative links remain intact.",
      "completion": "Every new file resides inside its designated folder and passes the directory listing check."
    },
    {
      "num": "SOP 02",
      "title": "Starting and Operating the Local Research Website",
      "category": "Website Operations",
      "purpose": "Launch and navigate the offline local research website as the central control panel for all PhD materials, trackers, and SOPs.",
      "scope": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\.",
      "responsible": "Project Lead / PhD Researcher / Authorized Viewer",
      "prerequisites": "Modern web browser (Chrome, Edge, or Firefox). Optional: Python 3 for local HTTP server.",
      "tools": "Chrome/Edge/Firefox, PowerShell (optional).",
      "when_to_use": "Whenever reviewing project progress, deliverables, datasets, references, or SOPs.",
      "inputs": "index.html, styles.css, data.js, sops_data.js, app.js.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\",
      "related_files": "index.html, README_LAUNCH.txt, styles.css, app.js, data.js, sops_data.js",
      "steps": [
        "Navigate to C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\.",
        "Option A (Direct Offline Open): Double-click index.html to open directly in your default browser.",
        "Option B (Local HTTP Server — recommended for clean URLs & relative file links): Open PowerShell inside 13_Local_Research_Website\\ and run python -m http.server 8000, then open http://localhost:8000.",
        "Wait for the sidebar navigation to render; click any section (Dashboard, SOP button, Operations Dashboard, Progress Tracker).",
        "To toggle Light/Dark mode, click the 'Dark Mode' / 'Light Mode' button in the top-right header.",
        "To stop the optional local server when finished, return to PowerShell and press Ctrl + C."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\index.html",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\README_LAUNCH.txt"
      ],
      "commands": [
        "cd \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\"",
        "python -m http.server 8000"
      ],
      "outputs": "Responsive offline website displaying all research sections, SVG charts, Operations Dashboard, and SOP Control Panel.",
      "checklist": [
        "Sidebar navigation displays all sections plus the STANDARD OPERATING PROCEDURES button.",
        "Dark/Light mode toggle switches theme cleanly.",
        "No broken images or external network requests required.",
        "Relative links to ../14_Project_SOPs/ and ../11_Final_Validation/ open local files."
      ],
      "troubleshooting": [
        "Blank page or missing SOPs: Confirm data.js, sops_data.js, and app.js all exist in the same folder as index.html.",
        "Port 8000 already in use: Run python -m http.server 8080 and open http://localhost:8080.",
        "Browser blocks local file preview: Use Option B (http.server) from the project root C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\ so parent ../ links resolve cleanly."
      ],
      "backup": "Copy 13_Local_Research_Website\\ before editing any JS, CSS, or HTML file.",
      "completion": "Website loads locally with zero console errors and all navigation buttons function."
    },
    {
      "num": "SOP 03",
      "title": "Updating Website Content Without Breaking Existing Sections",
      "category": "Website Operations",
      "purpose": "Safely add new links, stage cards, tracker items, or SOP entries to the local website without overwriting or breaking Stage 1–6 content.",
      "scope": "index.html, styles.css, app.js, data.js, sops_data.js.",
      "responsible": "Project Maintainer / Technical Lead",
      "prerequisites": "Backup copy of 13_Local_Research_Website\\ created before editing.",
      "tools": "VS Code / Notepad++, Python 3 (optional syntax check), web browser.",
      "when_to_use": "When adding a new stage, deliverable link, chart, or SOP update.",
      "inputs": "Verified deliverable path, updated summary text, or regenerated data.js/sops_data.js.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\",
      "related_files": "app.js, styles.css, index.html, data.js, sops_data.js",
      "steps": [
        "Create a dated backup copy of app.js and styles.css before editing (e.g., app.js.bak_YYYY-MM-DD).",
        "Append new entries strictly to existing arrays (NAV_SECTIONS, DEFAULT_TASKS, RENDERERS) — never delete prior Stage 1–6 entries.",
        "Do NOT add external CDN links (<link href='https://...'> or <script src='https://...'>); keep all styling and JS 100% local.",
        "Use relative paths (../folder/file.ext) for all links to project deliverables so the site works across drives and backups.",
        "Validate JS syntax (node --check app.js if Node is installed) or open index.html and inspect browser DevTools Console (F12).",
        "Click through Dashboard, Library, Proposal, Tracker, Operations Dashboard, and SOP sections to verify zero regressions."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\app.js",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\sops_data.js"
      ],
      "commands": [
        "Copy-Item \"13_Local_Research_Website\\app.js\" \"13_Local_Research_Website\\app.js.bak_$(Get-Date -Format yyyy-MM-dd)\""
      ],
      "outputs": "Updated local website retaining 100% of prior sections, charts, theme styling, and saved task states.",
      "checklist": [
        "Dated backup created prior to editing.",
        "Zero external CDN dependencies added.",
        "Browser DevTools console shows zero JavaScript errors.",
        "All Stage 1–6 links and charts still render."
      ],
      "troubleshooting": [
        "Entire page goes blank after edit: A trailing comma, missing quote, or unclosed brace in app.js — restore from .bak file and re-apply carefully.",
        "New link gives 404: Verify relative ../ path matches exact filename spelling and capitalization."
      ],
      "backup": "Always retain at least the most recent .bak snapshot until full click-through verification passes.",
      "completion": "New content displays cleanly, existing Stage 1–6 sections pass regression checks, and zero errors appear in console."
    },
    {
      "num": "SOP 04",
      "title": "Adding New Research Stages and Deliverables",
      "category": "Project Management",
      "purpose": "Standardize how Stage 8 and future phases are initialized, documented, linked, and tracked without disrupting completed stages.",
      "scope": "New stage folders, deliverables, tracker entries, and website updates.",
      "responsible": "Project Lead / PhD Researcher",
      "prerequisites": "Prior stage closure verified (SOP 20) and locked topic confirmed unchanged.",
      "tools": "File Explorer, Excel, Word, local website.",
      "when_to_use": "At the start of any new project stage or major workstream.",
      "inputs": "Stage objectives, expected deliverables, target folder name.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
      "related_files": "14_Project_SOPs/Project_Maintenance_Checklist.xlsx, 13_Local_Research_Website/app.js",
      "steps": [
        "Confirm the new stage aligns with the locked PhD topic and does not duplicate an existing folder.",
        "Create a dedicated folder with Reproducible_Scripts\\ and Figures\\ subfolders if computational outputs will be produced.",
        "Document the stage scope, inputs, and completion criteria before running analyses or generating files.",
        "Keep raw inputs untouched; write all generated outputs inside the new stage folder.",
        "Register completed deliverables in the website Progress Tracker (DEFAULT_TASKS) and Operations Dashboard.",
        "Run QC verification (SOP 16) before closing the stage."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\"
      ],
      "commands": [
        "New-Item -ItemType Directory -Force -Path \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\16_New_Stage\\Reproducible_Scripts\", \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\16_New_Stage\\Figures\""
      ],
      "outputs": "Structured new stage directory linked in the Operations Dashboard and Progress Tracker.",
      "checklist": [
        "New stage aligns with locked PhD topic.",
        "Subfolders created cleanly without modifying Stage 1–7 folders.",
        "Stage milestones added to tracker."
      ],
      "troubleshooting": [
        "Folder number collision: Inspect existing root directories first and pick the next unused integer prefix."
      ],
      "backup": "Take a full project backup at the start and end of every major stage.",
      "completion": "Stage folder exists, objectives are recorded, and website links reflect actual verified files."
    },
    {
      "num": "SOP 05",
      "title": "File Naming, Version Control and Backup",
      "category": "File and Folder Management",
      "purpose": "Prevent accidental overwrites, ambiguous 'final_final' duplicates, and unrecoverable data loss.",
      "scope": "All documents, spreadsheets, figures, datasets, and scripts across the project.",
      "responsible": "All Project Contributors",
      "prerequisites": "Understanding of read-only vs. working copies.",
      "tools": "File Explorer, PowerShell, external drive / approved private cloud backup.",
      "when_to_use": "Every time a file is created, revised, exported, or archived.",
      "inputs": "Working file to save, version, or back up.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
      "related_files": "Master_References.csv (NEVER OVERWRITE), download_manifest.csv",
      "steps": [
        "Use descriptive names with underscores, no spaces, and ISO dates for snapshots: e.g., Report_Name_2026-12-22.docx or Script_v1_0.py.",
        "Treat raw downloaded files (06_Public_Datasets\\Raw_GEO_Files\\) and Master_References.csv as strictly READ-ONLY.",
        "Save cleaned or updated versions as new files (e.g., Master_References_CLEANED.csv) rather than overwriting originals.",
        "Maintain dated backups outside the working folder (e.g., external USB drive or private encrypted archive) after every stage.",
        "Verify backup integrity by confirming file count and total size match the source directory."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_References_and_Citations\\Master_References.csv",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\download_manifest.csv"
      ],
      "commands": [
        "Get-ChildItem \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\" -Recurse -File | Measure-Object -Property Length -Sum"
      ],
      "outputs": "Unambiguous file versions and verified offline backup copies.",
      "checklist": [
        "No spaces or special characters in newly created script/data filenames.",
        "Original Stage 1–6 and master files untouched.",
        "External backup date and verification recorded (never assume a backup exists unless verified)."
      ],
      "troubleshooting": [
        "Permission denied on overwrite: File is likely open in Word or Excel — close the app before saving.",
        "Unsure which version is latest: Check LastWriteTime and verify against the Operations Dashboard / Stage summary report."
      ],
      "backup": "Follow the 3-2-1 rule where feasible: working copy on PC + external drive copy + approved private archive.",
      "completion": "Versions are clearly labeled, originals remain protected, and backup status is verified and logged."
    },
    {
      "num": "SOP 06",
      "title": "Literature Collection, Reference Management and Verification",
      "category": "Data and Documentation Management",
      "purpose": "Collect, verify, clean, and store bibliographic records reproducibly without corrupting the original Master_References.csv.",
      "scope": "11_References_and_Citations\\, 03_Research_Papers\\, 04_Literature_Review\\, 11_Final_Validation\\.",
      "responsible": "PhD Researcher / Literature Reviewer",
      "prerequisites": "Access to PubMed, Europe PMC, or publisher metadata pages.",
      "tools": "Web browser, Excel / pandas, CSV viewer.",
      "when_to_use": "When adding new papers, auditing abstracts/DOIs, or preparing manuscript bibliographies.",
      "inputs": "PubMed PMIDs, DOIs, full citation metadata, PDFs (where legally accessible).",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_References_and_Citations\\",
      "related_files": "Master_References.csv, Master_References_CLEANED.csv, Additional_Verified_References_Stage2.csv, Literature_Verification_Report.xlsx",
      "steps": [
        "NEVER overwrite Master_References.csv; make all corrections inside Master_References_CLEANED.csv or stage-specific CSVs.",
        "Verify every PMID and DOI directly on PubMed/publisher pages before citing in proposals or manuscripts.",
        "Flag duplicate records, missing abstracts (e.g., PMID 36193938, 33641845), and off-target articles explicitly in audit tables.",
        "Separate peer-reviewed original research, reviews, preprints, and editorial notes.",
        "After updating cleaned reference CSVs, re-run 13_Local_Research_Website\\build_website_data.py only if updating the website library."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_References_and_Citations\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Literature_Verification_Report.xlsx"
      ],
      "commands": [
        "python -s \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\build_website_data.py\""
      ],
      "outputs": "Verified, deduplicated reference tables and updated literature audit Excel workbook.",
      "checklist": [
        "Original Master_References.csv preserved untouched.",
        "Every newly cited identifier (PMID/DOI) checked against primary source.",
        "Missing abstracts and off-target items flagged explicitly."
      ],
      "troubleshooting": [
        "Encoding garble (UTF-8 vs. Windows-1252) in Excel: Open via Data -> From Text/CSV with UTF-8 selected."
      ],
      "backup": "Back up 11_References_and_Citations\\ immediately after any batch curation session.",
      "completion": "All active citations verified with zero unflagged duplicates or broken identifiers."
    },
    {
      "num": "SOP 07",
      "title": "Dataset Download, Integrity Checks and Metadata Management",
      "category": "Data and Documentation Management",
      "purpose": "Ensure all downloaded public datasets remain intact, traceable, checksum-verified, and free of duplicate-sample errors.",
      "scope": "06_Public_Datasets\\ and 06_Public_Datasets\\Raw_GEO_Files\\.",
      "responsible": "Bioinformatics Analyst / PhD Researcher",
      "prerequisites": "Official source URLs and sufficient free disk space.",
      "tools": "PowerShell (Get-FileHash), Python 3 / pandas, official GEO repository.",
      "when_to_use": "When downloading new datasets, verifying existing archives, or auditing sample metadata.",
      "inputs": "Official dataset accession, download URL, expected file size.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\",
      "related_files": "download_manifest.csv, Complete_Dataset_Audit.xlsx, Sample_Level_Metadata_Audit.xlsx, GSE89403_Microbiology_Mapping.xlsx",
      "steps": [
        "Download datasets only from official primary repositories (e.g., NCBI GEO) directly into 06_Public_Datasets\\Raw_GEO_Files\\.",
        "Immediately compute SHA-256 checksums for each downloaded file using PowerShell Get-FileHash.",
        "Record accession, filename, source URL, download date, file size, and SHA-256 checksum in download_manifest.csv.",
        "Never modify raw .gz or series matrix files in place; write cleaned/harmonized outputs to separate analysis folders.",
        "Document sample counts vs. unique donor/subject counts, technical replicates, missing metadata, and platform annotations in Excel audit tables."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\Raw_GEO_Files\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\download_manifest.csv"
      ],
      "commands": [
        "Get-FileHash \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\Raw_GEO_Files\\*\" -Algorithm SHA256 | Select-Object Hash, Path"
      ],
      "outputs": "Verified raw files, updated download_manifest.csv, and documented sample metadata audit.",
      "checklist": [
        "Source URL and download date recorded.",
        "SHA-256 hash matches download_manifest.csv.",
        "Raw archive untouched; unique subjects vs. total profiles clearly distinguished."
      ],
      "troubleshooting": [
        "Corrupted .gz download: Compare hash/size against manifest and re-download only the corrupted file.",
        "File > 200 MB: Record skip rationale explicitly in download notes rather than crashing disk space."
      ],
      "backup": "Archive download_manifest.csv and Raw_GEO_Files\\ on secondary storage.",
      "completion": "Checksum verification passes and sample-level audit table matches the raw metadata."
    },
    {
      "num": "SOP 08",
      "title": "Running Python Scripts and Managing Dependencies",
      "category": "Software and Technical Operations",
      "purpose": "Execute project Python scripts reproducibly without triggering the known global vs. user-site NumPy version conflict.",
      "scope": "All Python scripts in 11_Final_Validation\\, 15_Computational_Analysis\\, 13_Local_Research_Website\\, and 14_Project_SOPs\\.",
      "responsible": "Technical Lead / Bioinformatics Analyst",
      "prerequisites": "Python 3.11 installed on the Windows workstation.",
      "tools": "PowerShell, Python 3.11 (`python -s`).",
      "when_to_use": "Whenever running ML, statistical, plotting, or report-generation scripts.",
      "inputs": "Target .py script path and verified input data files.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\",
      "related_files": "run_stage6_validation.py, build_stage6_docx_reports.py, build_stage7_sops.py",
      "steps": [
        "Always launch analysis and plotting scripts with the isolated-user flag: python -s (this bypasses user-site NumPy 2.0.2 and uses clean global NumPy 1.26.4 / scikit-learn 1.3.0 / matplotlib 3.7.2).",
        "For scripts that need both matplotlib/pandas AND user-site python-docx, append user site-packages inside the command: python -s -c \"import sys, site, runpy; sys.path.append(site.getusersitepackages()); runpy.run_path('SCRIPT.py', run_name='__main__')\".",
        "Before running a script, verify all input paths inside the script match existing project folders.",
        "Capture stdout/stderr and review exit code 0 before trusting outputs.",
        "Do NOT run bare pip install --upgrade numpy/scikit-learn into the global Python environment."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\run_stage6_validation.py",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\build_stage6_docx_reports.py"
      ],
      "commands": [
        "python -s \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\run_stage6_validation.py\"",
        "python -s -c \"import numpy, sklearn, matplotlib, pandas; print(numpy.__version__, sklearn.__version__, matplotlib.__version__, pandas.__version__)\""
      ],
      "outputs": "Clean script execution (exit code 0) with updated CSV/XLSX/PNG/DOCX outputs.",
      "checklist": [
        "Used python -s flag to avoid NumPy 2.0.2 mismatch.",
        "Exit code 0 confirmed.",
        "Output file sizes and timestamps updated as expected."
      ],
      "troubleshooting": [
        "ImportError / _ARRAY_API NumPy 2.x crash: You forgot -s; re-run using python -s.",
        "ModuleNotFoundError: docx: Use the site.getusersitepackages() wrapper command above or install inside an isolated venv (SOP 09)."
      ],
      "backup": "Never overwrite existing outputs until a test run succeeds cleanly.",
      "completion": "Script finishes with exit code 0 and every generated output opens properly."
    },
    {
      "num": "SOP 09",
      "title": "Managing Isolated Python Environments",
      "category": "Software and Technical Operations",
      "purpose": "Create, activate, freeze, and retire isolated virtual environments (e.g., for XGBoost/SHAP) without altering global Python.",
      "scope": "Optional future project virtual environments (e.g., .venv_stage6_ml\\ or external env folder).",
      "responsible": "Technical Lead / Systems Administrator",
      "prerequisites": "Python 3.11 available; explicit user approval before large package downloads.",
      "tools": "PowerShell, Python venv module, pip.",
      "when_to_use": "When a package version (e.g., xgboost, shap, statsmodels) conflicts with the global Python installation.",
      "inputs": "Target package list and compatibility constraints.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\ (recommended: keep venv outside backup archives or add to ignore list).",
      "related_files": "requirements.txt (create per venv via pip freeze).",
      "steps": [
        "Confirm whether an isolated venv is actually needed before creating one.",
        "Create a fresh venv with python -m venv <env_path> (do NOT pass --system-site-packages).",
        "Activate it in PowerShell: <env_path>\\Scripts\\Activate.ps1.",
        "Install strictly pinned compatible versions (e.g., numpy<2.0).",
        "Export exact versions with pip freeze > requirements.txt and store requirements.txt in the relevant Reproducible_Scripts\\ folder.",
        "Deactivate with deactivate when finished; exclude large venv directories from manual document backups."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\"
      ],
      "commands": [
        "python -m venv C:\\venvs\\priscilla_ml",
        "C:\\venvs\\priscilla_ml\\Scripts\\Activate.ps1",
        "python -m pip freeze > requirements.txt",
        "deactivate"
      ],
      "outputs": "Self-contained Python environment with documented requirements.txt.",
      "checklist": [
        "Global Python installation untouched.",
        "requirements.txt saved with exact pinned versions.",
        "Smoke test imports pass inside the activated environment."
      ],
      "troubleshooting": [
        "PowerShell blocks Activate.ps1: Run the venv python directly using C:\\venvs\\priscilla_ml\\Scripts\\python.exe script.py instead of changing global ExecutionPolicy."
      ],
      "backup": "Back up requirements.txt (small text file) rather than copying gigabytes of venv binaries.",
      "completion": "Isolated environment runs target scripts cleanly and requirements.txt is archived."
    },
    {
      "num": "SOP 10",
      "title": "Installing New Software Without Damaging Existing Environments",
      "category": "Software and Technical Operations",
      "purpose": "Prevent new software installs (such as R/Bioconductor, Git, or Python libraries) from breaking existing working pipelines.",
      "scope": "Windows workstation hosting Priscilla_PhD.",
      "responsible": "Workstation Owner / Authorized Administrator",
      "prerequisites": "Explicit user approval before any system-wide installation.",
      "tools": "Official installers, PowerShell, Winget (optional).",
      "when_to_use": "Before installing R/Bioconductor, upgrading Python, or adding new CLI tools.",
      "inputs": "Official download URL, required version, disk space estimate.",
      "folder": "System installation folders outside Priscilla_PhD\\.",
      "related_files": "15_Computational_Analysis\\Reproducible_R_Analysis_Scripts\\ (staged R scripts awaiting optional R install).",
      "steps": [
        "Record current working versions (python --version, pip list) before installing anything.",
        "Obtain explicit approval from the project owner before any system-wide software install (e.g., R/Bioconductor).",
        "Download installers only from official vendor websites.",
        "Avoid overwriting existing Python 3.11 paths or selecting 'upgrade existing environment' blindly.",
        "After installation, verify both the new tool AND existing python -s sanity check still pass."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\15_Computational_Analysis\\Reproducible_R_Analysis_Scripts\\"
      ],
      "commands": [
        "python -s --version",
        "python -s -m pip list > pre_install_packages.txt"
      ],
      "outputs": "New software installed safely with zero regressions to existing Python scripts.",
      "checklist": [
        "User approval obtained before system-wide install.",
        "Pre-install package list saved.",
        "Post-install smoke test passes for both new and existing tools."
      ],
      "troubleshooting": [
        "PATH collision after install: Invoke the exact interpreter path explicitly rather than editing system PATH globally."
      ],
      "backup": "Back up project scripts and pre_install_packages.txt before major workstation upgrades.",
      "completion": "Software functions properly and existing project pipelines remain intact."
    },
    {
      "num": "SOP 11",
      "title": "Running Analysis Pipelines and Checking Outputs",
      "category": "Software and Technical Operations",
      "purpose": "Execute multi-step computational scripts systematically and verify that every output file is complete, non-empty, and internally consistent.",
      "scope": "Stage 4, 4B, 6, and future analysis scripts.",
      "responsible": "Bioinformatics Analyst / Project Lead",
      "prerequisites": "Input files verified (SOP 07) and Python environment verified (SOP 08).",
      "tools": "PowerShell, Python -s, Excel, Word.",
      "when_to_use": "Whenever executing or re-running an analytical stage.",
      "inputs": "Reproducible pipeline script and source datasets.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\",
      "related_files": "run_stage6_validation.py, build_stage6_docx_reports.py",
      "steps": [
        "Inspect the script's INPUT/OUTPUT path constants before running.",
        "Execute with $env:PYTHONUNBUFFERED='1' and python -s so progress logs stream immediately.",
        "Check that exit code is 0 and inspect console warnings for NaN/zero-match bugs (e.g., float vs. int ID mismatches).",
        "List all generated files and verify non-zero byte sizes and updated timestamps.",
        "Open at least one Excel sheet and check row counts, column headers, and sample summary values against console logs."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\"
      ],
      "commands": [
        "$env:PYTHONUNBUFFERED=\"1\"; python -s \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Reproducible_Scripts\\run_stage6_validation.py\"",
        "Get-ChildItem \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\" | Select-Object Name, Length, LastWriteTime"
      ],
      "outputs": "Verified Excel tables, figures, and execution logs with zero silent failures.",
      "checklist": [
        "Zero matched rows = 0 warnings checked.",
        "All expected output files present with non-zero byte size.",
        "Exact console summary values match saved Excel sheets."
      ],
      "troubleshooting": [
        "All p-values or counts are NaN/0: Check join keys for float-vs-string mismatches (e.g., '100.0' vs '100') or whitespace.",
        "Missing optional library (e.g., statsmodels): Document honestly or switch to verified SciPy/venv implementation."
      ],
      "backup": "Never delete prior stage outputs when running a new validation script; write to a new subfolder if testing changes.",
      "completion": "Pipeline exits cleanly, all expected files are verified on disk, and key totals match logs."
    },
    {
      "num": "SOP 12",
      "title": "Generating Word, Excel and PDF Reports",
      "category": "Data and Documentation Management",
      "purpose": "Produce consistent, polished, print-ready Word (.docx), Excel (.xlsx), and PDF reports directly from verified data sources.",
      "scope": "All report builders across Stages 1–7.",
      "responsible": "Project Lead / Report Author",
      "prerequisites": "Verified Excel/CSV source files and PNG figures ready on disk.",
      "tools": "Python (`python-docx`, `openpyxl`, `pandas`), Microsoft Word/Excel (for visual inspection).",
      "when_to_use": "Whenever compiling stage summaries, SOP manuals, handbooks, or comparison workbooks.",
      "inputs": "Verified data tables and finalized figure PNGs.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\",
      "related_files": "build_stage6_docx_reports.py, build_stage7_sops.py",
      "steps": [
        "Read metrics programmatically from Excel/CSV files rather than hand-typing numbers into Word documents.",
        "Use the project visual palette: Navy (#0F223D / #1B365D), Teal (#0E7C7B), Slate (#475569), alternating row shading (#F8FAFC).",
        "Embed PNG figures with centered alignment and clear figure captions.",
        "Include locked topic block and execution honesty notes where applicable.",
        "Reopen every generated .docx and .xlsx file after saving to verify formatting, tables, embedded images, and zero corruption."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\Complete_Project_Standard_Operating_Procedures.docx",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\Complete_Project_Operations_Handbook.docx"
      ],
      "commands": [
        "python -s -c \"import sys, site, runpy; sys.path.append(site.getusersitepackages()); runpy.run_path('14_Project_SOPs/build_stage7_sops.py', run_name='__main__')\""
      ],
      "outputs": "Clean, readable, programmatically grounded .docx and .xlsx deliverables.",
      "checklist": [
        "File opens without repair warnings in Word/Excel.",
        "All tables fit within page margins.",
        "Numbers match verified source tables exactly.",
        "Zero placeholder tokens (e.g., [TBD], [Insert Date])."
      ],
      "troubleshooting": [
        "PermissionError writing .docx/.xlsx: Close the file if currently open in Microsoft Word or Excel.",
        "Embedded image missing: Verify path inside script matches exact PNG filename."
      ],
      "backup": "Keep the generator .py script alongside outputs so any report can be regenerated cleanly.",
      "completion": "Every report opens cleanly, visually passes inspection, and traces directly to source files."
    },
    {
      "num": "SOP 13",
      "title": "Managing Figures, Charts and Visual Assets",
      "category": "Data and Documentation Management",
      "purpose": "Organize publication-quality figures, consistent naming, DPI standards, and offline website SVG charts.",
      "scope": "All Figures\\ folders, 12_Research_Visualizations\\, and website SVG renderers.",
      "responsible": "Analyst / Report Author",
      "prerequisites": "Verified plot data and clean matplotlib (`python -s`).",
      "tools": "Python matplotlib (`Agg` backend), PNG viewer, browser (for SVGs).",
      "when_to_use": "Whenever creating, updating, or archiving plots and diagrams.",
      "inputs": "Verified data tables or SVG chart configurations.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Figures\\",
      "related_files": "Fig1_Stage6_Calibration_Curves.png through Fig4_Stage6_Meta_Analysis_Forest.png, Conceptual_Framework.png",
      "steps": [
        "Save generated figures inside the owning stage's Figures\\ subfolder with descriptive names (FigN_StageX_Description.png).",
        "Export PNGs at publication-ready DPI (>= 180–300 DPI) using tight_layout() to prevent clipped axis labels.",
        "Use colorblind-considerate Navy/Teal/Amber/Rose project colors consistently.",
        "Do not delete prior stage figures; create a new versioned filename when revising plots.",
        "For the local website, prefer crisp inline SVG charts in app.js or relative PNG paths inside the project folder."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Figures\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\09_Research_Proposal\\Conceptual_Framework.png"
      ],
      "commands": [
        "Get-ChildItem \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\" -Recurse -Filter \"*.png\" | Select-Object FullName, Length"
      ],
      "outputs": "Organized, readable, high-DPI figure assets linked cleanly into reports and website.",
      "checklist": [
        "No clipped titles, legends, or axis labels.",
        "Filename matches report caption and website link.",
        "Source script preserved so figure can be regenerated."
      ],
      "troubleshooting": [
        "matplotlib fails with NumPy 2.x error: Run with python -s.",
        "Image broken in website: Check relative ../ path and exact spelling."
      ],
      "backup": "Include all Figures\\ subfolders in project backups.",
      "completion": "Every figure opens clearly and links accurately from its owning document."
    },
    {
      "num": "SOP 14",
      "title": "Research Progress Tracking and Milestone Updates",
      "category": "Project Management",
      "purpose": "Keep stage status, completed deliverables, and pending items synchronized across the Excel maintenance tracker and offline website.",
      "scope": "13_Local_Research_Website\\app.js, 14_Progress_Reports\\, and 14_Project_SOPs\\Project_Maintenance_Checklist.xlsx.",
      "responsible": "Project Lead / PhD Researcher",
      "prerequisites": "Verified completion evidence (files on disk or test outputs).",
      "tools": "Local research website, Excel, text editor.",
      "when_to_use": "At the end of every work session or completed milestone.",
      "inputs": "Completed deliverable filenames, dates, pending blockers.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Progress_Reports\\",
      "related_files": "13_Local_Research_Website/app.js, 14_Project_SOPs/Project_Maintenance_Checklist.xlsx",
      "steps": [
        "Only mark a task complete AFTER confirming its output file exists on disk and passes basic inspection.",
        "Record exact dates and honest notes for partial/pending items (e.g., R/Bioconductor not installed, XGBoost/SHAP not run).",
        "Update DEFAULT_TASKS in app.js (preserve all historical items) and optionally click 'Export JSON' in the website tracker to save a dated snapshot.",
        "Sync major milestone dates with Three_Year_PhD_Gantt_Chart.xlsx in 09_Research_Proposal\\ if timelines shift."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Progress_Reports\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\09_Research_Proposal\\Three_Year_PhD_Gantt_Chart.xlsx"
      ],
      "commands": [],
      "outputs": "Accurate, auditable tracker synchronized between Excel and website.",
      "checklist": [
        "Every 'done' item maps to a real verified file or output.",
        "No fabricated completion or backup status.",
        "Optional JSON snapshot exported from website tracker."
      ],
      "troubleshooting": [
        "Website checkbox state doesn't reflect new code default: Clear site localStorage key priscilla_phd_tasks in DevTools (note: export JSON first if you have manual checks)."
      ],
      "backup": "Save exported Priscilla_PhD_Progress.json files inside 14_Progress_Reports\\.",
      "completion": "Website tracker, Operations Dashboard, and Excel checklist agree on current status."
    },
    {
      "num": "SOP 15",
      "title": "Manuscript Preparation and Publication Tracking",
      "category": "Publication and Academic Administration",
      "purpose": "Coordinate manuscript outlines, target journals, evidence registers, and readiness status from drafting through submission.",
      "scope": "10_Publication_Strategy\\ and 11_Final_Validation\\Publication_Readiness_Updated.xlsx.",
      "responsible": "PhD Researcher / Lead Author / Supervisor",
      "prerequisites": "Verified analysis outputs and audited reference lists.",
      "tools": "Word, Excel, verified journal author guidelines.",
      "when_to_use": "When drafting, revising, or preparing any of Manuscripts M1–M4 for submission.",
      "inputs": "Manuscript outlines, journal shortlist, readiness matrix, verified figures/tables.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\10_Publication_Strategy\\",
      "related_files": "Publication_Strategy_Report.docx, Journal_Shortlist.xlsx, Publication_Readiness_Matrix.xlsx, Manuscript_1–4_Outline.docx",
      "steps": [
        "Check Publication_Readiness_Updated.xlsx in 11_Final_Validation\\ to confirm which analyses are complete vs. pending before drafting.",
        "Verify every numeric claim in the manuscript against Evidence_and_Claim_Register.xlsx and source Excel sheets.",
        "Verify journal submission guidelines directly on the publisher website before formatting (never rely on unverified IF/APC figures).",
        "Save dated manuscript drafts (e.g., M2_Draft_v0.2_2026-12-22.docx) rather than overwriting prior versions.",
        "Log co-author review dates, submission date, manuscript ID, and reviewer responses inside 10_Publication_Strategy\\."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\10_Publication_Strategy\\",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\11_Final_Validation\\Publication_Readiness_Updated.xlsx"
      ],
      "commands": [],
      "outputs": "Submission-ready manuscript drafts with traceable evidence and verified journal status.",
      "checklist": [
        "All figures/tables match verified Stage 4B/6 outputs.",
        "No unsupported clinical or WHO TPP compliance claims.",
        "References cross-checked against verified PMIDs/DOIs.",
        "Supervisor approval recorded before submission."
      ],
      "troubleshooting": [
        "Missing analysis blocking submission: Flag explicitly in Limitations or run in isolated env (SOP 09) before submitting."
      ],
      "backup": "Archive every submitted manuscript version, cover letter, and supplementary table set permanently.",
      "completion": "Manuscript draft passes internal QC and matches journal requirements."
    },
    {
      "num": "SOP 16",
      "title": "Quality Control and Independent Verification",
      "category": "Quality Control and Backup",
      "purpose": "Verify data accuracy, file integrity, link validity, and honest reporting before closing any stage or sharing deliverables.",
      "scope": "All completed deliverables across Stages 1–7 and future stages.",
      "responsible": "Project Lead / Independent Reviewer",
      "prerequisites": "Draft deliverables completed and scripts finished.",
      "tools": "Word, Excel, PowerShell, web browser.",
      "when_to_use": "Before declaring any stage complete or sending files to supervisors/journals.",
      "inputs": "Completed Word/Excel/PNG/HTML/JS deliverables.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
      "related_files": "11_Final_Validation/Final_Validation_Summary.docx, 14_Project_SOPs/Project_Maintenance_Checklist.xlsx",
      "steps": [
        "Reopen every generated .docx and .xlsx file to confirm zero corruption or broken tables.",
        "Spot-check at least 3–5 headline numbers in each report directly against the underlying Excel/CSV source.",
        "Verify every hyperlink in the local website opens the intended file.",
        "Confirm zero placeholder text ([TBD], [XX], [Insert Date]) and zero fabricated metrics.",
        "Confirm all limitations (e.g., unexecuted tools, missing external validation, observational design) are stated plainly."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\"
      ],
      "commands": [
        "Get-ChildItem \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\" | Select-Object Name, Length, LastWriteTime"
      ],
      "outputs": "Sign-off confirmation that deliverables are accurate, complete, and preserved.",
      "checklist": [
        "All newly created files reopened and verified.",
        "Existing Stage 1–6 files confirmed untouched.",
        "Website links and offline launch verified.",
        "Limitations and unexecuted tasks disclosed transparently."
      ],
      "troubleshooting": [
        "Discrepancy between report and Excel: Treat the verified script output / Excel source as authoritative and regenerate the Word report."
      ],
      "backup": "Take a clean snapshot immediately after passing QC.",
      "completion": "Zero unresolved critical QC issues remain."
    },
    {
      "num": "SOP 17",
      "title": "Troubleshooting Common Project and Website Problems",
      "category": "Troubleshooting and Recovery",
      "purpose": "Provide fast, repeatable fixes for the most common operational, Python, Excel, Word, and browser issues encountered in this project.",
      "scope": "Local website, Python scripts, Office documents, and Windows paths.",
      "responsible": "Project Operator / Technical Support",
      "prerequisites": "Exact error message or symptom recorded.",
      "tools": "PowerShell, browser DevTools (F12), Task Manager.",
      "when_to_use": "Whenever a script fails, a page renders blank, or a file refuses to save.",
      "inputs": "Error message text, failing command, or affected file path.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
      "related_files": "13_Local_Research_Website/app.js, 11_Final_Validation/Reproducible_Scripts/",
      "steps": [
        "Blank website / broken navigation: Open DevTools (F12 -> Console), check for SyntaxError or missing sops_data.js / data.js, and restore from .bak if needed.",
        "NumPy 2.x / scikit-learn / matplotlib crash: Re-run using python -s (bypasses user-site NumPy 2.0.2).",
        "ModuleNotFoundError: docx: Run with the site.getusersitepackages() wrapper from SOP 08.",
        "PermissionError writing Excel/Word: Close open Microsoft Word/Excel windows locking the file.",
        "Local file link blocked in browser: Launch python -m http.server 8000 from C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\ and visit http://localhost:8000/13_Local_Research_Website/."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\"
      ],
      "commands": [
        "Get-Process python -ErrorAction SilentlyContinue | Select-Object Id, CPU",
        "python -s -c \"import numpy; print(numpy.__version__)\""
      ],
      "outputs": "Resolved issue with root cause briefly noted.",
      "checklist": [
        "Original error captured verbatim.",
        "Minimal targeted fix applied (no destructive resets).",
        "Affected workflow re-tested after fix."
      ],
      "troubleshooting": [
        "Persistent unresolvable error: Stop retrying destructive commands, back up current state, and check SOP 18 (Recovery)."
      ],
      "backup": "Never delete project files during troubleshooting without a verified backup copy.",
      "completion": "Error resolved and normal operation verified."
    },
    {
      "num": "SOP 18",
      "title": "Recovering and Restoring the Project from Backup",
      "category": "Troubleshooting and Recovery",
      "purpose": "Restore missing, corrupted, or accidentally overwritten project files safely without losing newer good work.",
      "scope": "Entire Priscilla_PhD\\ workspace and backup archives.",
      "responsible": "Project Lead / Authorized Administrator",
      "prerequisites": "Verified external or archive backup copy.",
      "tools": "File Explorer, PowerShell (Get-FileHash, Copy-Item).",
      "when_to_use": "After accidental deletion, file corruption, or hardware failure.",
      "inputs": "Dated backup archive and list of affected files/folders.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\",
      "related_files": "download_manifest.csv, backup archive folder.",
      "steps": [
        "Stop any running Python/server processes touching the affected folder.",
        "Do NOT overwrite the live folder immediately — restore the backup to a temporary folder first (e.g., Priscilla_PhD_RESTORE_TEST\\).",
        "Compare file counts, sizes, and timestamps between the live folder and backup copy.",
        "Copy only the missing or corrupted files into the live project folder.",
        "Verify SHA-256 hashes for any restored raw datasets against 06_Public_Datasets\\download_manifest.csv.",
        "Launch the local website and reopen key Word/Excel files to confirm recovery."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\"
      ],
      "commands": [
        "Get-FileHash \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\06_Public_Datasets\\Raw_GEO_Files\\*\" -Algorithm SHA256"
      ],
      "outputs": "Fully restored, integrity-verified project files with zero collateral loss.",
      "checklist": [
        "Restored into test folder before overwriting live files.",
        "Dataset checksums verified against download_manifest.csv.",
        "Website and reports open cleanly."
      ],
      "troubleshooting": [
        "No external backup available: Check Windows Previous Versions / Recycle Bin immediately and establish a real backup right after recovery."
      ],
      "backup": "Document the recovery event and immediately create a fresh verified backup.",
      "completion": "All affected files restored, verified, and operational."
    },
    {
      "num": "SOP 19",
      "title": "Adding New Contributors and Handing Over Project Work",
      "category": "Publication and Academic Administration",
      "purpose": "Onboard a new student, collaborator, or reviewer safely using documented files rather than undocumented chat history.",
      "scope": "Entire project system, SOP library, website, and operations handbook.",
      "responsible": "Project Lead / PhD Researcher / Supervisor",
      "prerequisites": "Completed Complete_Project_Operations_Handbook.docx and verified SOP library.",
      "tools": "Operations Handbook, Quick SOP Reference, local website.",
      "when_to_use": "Whenever adding a co-author, analyst, or supervisor, or handing over the project.",
      "inputs": "Contributor role, scope of access, confidentiality expectations.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\",
      "related_files": "Complete_Project_Operations_Handbook.docx, Quick_SOP_Reference.xlsx",
      "steps": [
        "Share a clean read-only orientation package first: Complete_Project_Operations_Handbook.docx, Quick_SOP_Reference.xlsx, and the local website.",
        "Brief the contributor explicitly on what MUST never be overwritten (Master_References.csv, Raw_GEO_Files\\, Stage 1–6 outputs, locked PhD topic).",
        "Assign a scoped working folder for new contributor drafts rather than editing master files directly.",
        "Clarify approval requirements before changing the topic, installing system software, deleting files, or submitting manuscripts.",
        "Record handover date, contributor name/role, and pending task list in 14_Progress_Reports\\."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\Complete_Project_Operations_Handbook.docx",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\Quick_SOP_Reference.xlsx"
      ],
      "commands": [],
      "outputs": "Onboarded contributor able to operate and continue the project independently.",
      "checklist": [
        "Contributor reviewed Operations Handbook and preservation warnings.",
        "Access limited to needed folders/branches.",
        "Handover notes recorded with exact pending items."
      ],
      "troubleshooting": [
        "Contributor cannot run Python scripts: Direct them to SOP 08 (python -s) and SOP 09 (isolated venv)."
      ],
      "backup": "Take a full project backup BEFORE granting write access to any new contributor.",
      "completion": "Contributor confirms understanding of folder structure, SOPs, and preservation rules."
    },
    {
      "num": "SOP 20",
      "title": "Future Project Continuation and Stage Closure",
      "category": "Project Management",
      "purpose": "Close completed stages cleanly with verified outputs, honest gap documentation, backups, and clear next-stage triggers.",
      "scope": "End of every stage from Stage 7 onward.",
      "responsible": "Project Lead / PhD Researcher",
      "prerequisites": "All stage deliverables generated and SOP 16 QC completed.",
      "tools": "Maintenance Checklist, Operations Dashboard, backup storage.",
      "when_to_use": "At the completion of any major stage before starting the next phase.",
      "inputs": "Final file list, QC results, list of open/deferred items.",
      "folder": "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\",
      "related_files": "Project_Maintenance_Checklist.xlsx, Complete_Project_Operations_Handbook.docx, 13_Local_Research_Website/app.js",
      "steps": [
        "Compile an exact list of created/updated files and verify each exists on disk with non-zero size.",
        "Confirm zero previous stage deliverables were accidentally overwritten or deleted.",
        "Update website tracker, Operations Dashboard 'Last Verified Update' date, and pending tasks list honestly.",
        "Document any deferred items explicitly (e.g., R/Bioconductor, XGBoost/TreeSHAP) rather than marking them complete.",
        "Complete the Stage-Completion tab in Project_Maintenance_Checklist.xlsx and create a dated external backup."
      ],
      "paths": [
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\14_Project_SOPs\\Project_Maintenance_Checklist.xlsx",
        "C:\\Users\\drfra\\Desktop\\Priscilla_PhD\\13_Local_Research_Website\\"
      ],
      "commands": [
        "Get-ChildItem \"C:\\Users\\drfra\\Desktop\\Priscilla_PhD\" -Directory | Select-Object Name, LastWriteTime"
      ],
      "outputs": "Closed stage record, synchronized website, and clean handoff state for the next stage.",
      "checklist": [
        "All deliverables verified on disk.",
        "Open/deferred items documented honestly.",
        "Website updated and tested locally.",
        "Backup status verified and recorded (or flagged 'Not Verified')."
      ],
      "troubleshooting": [
        "Stage blocked by missing software/approval: Record partial completion honestly and list the exact unblocking step."
      ],
      "backup": "Create and verify a full dated snapshot at every stage closure.",
      "completion": "Stage closure signed off with verified file inventory and updated tracker."
    }
  ],
  "maintenance": [
    {
      "freq": "Daily",
      "activity": "Confirm working files saved inside designated stage folder (SOP 01)",
      "timing": "Before ending session",
      "owner": "PhD Researcher",
      "verify": "No stray files on Desktop/root"
    },
    {
      "freq": "Daily",
      "activity": "Verify open Excel/Word reports closed cleanly without lock files",
      "timing": "End of work session",
      "owner": "PhD Researcher",
      "verify": "Zero ~$ temp lock files left behind"
    },
    {
      "freq": "Daily",
      "activity": "Note any errors, skipped steps, or pending items in session log",
      "timing": "End of work session",
      "owner": "PhD Researcher",
      "verify": "Clear next-step note saved"
    },
    {
      "freq": "Weekly",
      "activity": "Launch local research website and click through Dashboard, Tracker, and SOPs",
      "timing": "Weekly",
      "owner": "Project Lead",
      "verify": "Zero JS console errors, all links resolve"
    },
    {
      "freq": "Weekly",
      "activity": "Export Progress Tracker JSON backup from website into 14_Progress_Reports/",
      "timing": "Weekly",
      "owner": "Project Lead",
      "verify": "Dated JSON file archived"
    },
    {
      "freq": "Weekly",
      "activity": "Review pending/deferred tasks and verify none are silently stalled",
      "timing": "Weekly",
      "owner": "Project Lead",
      "verify": "Updated tracker notes"
    },
    {
      "freq": "Weekly",
      "activity": "Copy modified project folders to external backup drive (if connected)",
      "timing": "Weekly",
      "owner": "Project Lead",
      "verify": "Backup date & size logged"
    },
    {
      "freq": "Monthly",
      "activity": "Check disk space and run directory size/count inventory via PowerShell",
      "timing": "Monthly",
      "owner": "Systems / Lead",
      "verify": "Inventory recorded; no runaway temp files"
    },
    {
      "freq": "Monthly",
      "activity": "Verify raw GEO dataset checksums against download_manifest.csv (spot check or full)",
      "timing": "Monthly",
      "owner": "Bioinformatics Analyst",
      "verify": "SHA-256 matches manifest"
    },
    {
      "freq": "Monthly",
      "activity": "Audit Master_References_CLEANED.csv for any newly cited unverified PMIDs/DOIs",
      "timing": "Monthly",
      "owner": "PhD Researcher",
      "verify": "All active citations verified"
    },
    {
      "freq": "Monthly",
      "activity": "Check Python environment health with python -s version check",
      "timing": "Monthly",
      "owner": "Technical Lead",
      "verify": "Clean NumPy 1.26.4 / sklearn 1.3.0 intact"
    },
    {
      "freq": "Stage Completion",
      "activity": "Run full SOP 16 QC check across all new Word, Excel, PNG, and script files",
      "timing": "End of each stage",
      "owner": "Project Lead",
      "verify": "All files reopened and spot-checked"
    },
    {
      "freq": "Stage Completion",
      "activity": "Verify Stage 1–6 protected files untouched (Master_References.csv, Raw_GEO_Files)",
      "timing": "End of each stage",
      "owner": "Project Lead",
      "verify": "Timestamps/hashes confirmed unchanged"
    },
    {
      "freq": "Stage Completion",
      "activity": "Update website Operations Dashboard, Progress Tracker, and SOP links",
      "timing": "End of each stage",
      "owner": "Web Maintainer",
      "verify": "Website tested offline end-to-end"
    },
    {
      "freq": "Stage Completion",
      "activity": "Create full dated external backup snapshot of Priscilla_PhD\\",
      "timing": "End of each stage",
      "owner": "Project Lead",
      "verify": "Backup file count & total size match source"
    },
    {
      "freq": "Stage Completion",
      "activity": "Complete SOP 20 stage closure summary listing verified vs. deferred items",
      "timing": "End of each stage",
      "owner": "Project Lead",
      "verify": "Stage closure signed off"
    }
  ],
  "folders": [
    [
      "01_Academic_Profile",
      "CV & academic profile"
    ],
    [
      "02_PhD_Research_Direction",
      "Locked topic documentation"
    ],
    [
      "03_Research_Papers",
      "Collected reference PDFs"
    ],
    [
      "04_Literature_Review",
      "Stage 2 literature review reports"
    ],
    [
      "05_Research_Gap_Analysis",
      "Gap matrix & comparison reports"
    ],
    [
      "06_Public_Datasets",
      "10 GEO archives, checksums & metadata audits"
    ],
    [
      "07_Genes_Biomarkers_Pathways",
      "Stage 3 56-gene & 20-signature deliverables"
    ],
    [
      "08_Research_Methodology",
      "Detailed bioinformatics methodology"
    ],
    [
      "09_Research_Proposal",
      "Stage 5 PhD proposal, Gantt & framework"
    ],
    [
      "10_Publication_Strategy",
      "Manuscript outlines M1–M4 & journal shortlist"
    ],
    [
      "11_Final_Validation",
      "Stage 6 validation Excel/Word/PNG deliverables"
    ],
    [
      "11_References_and_Citations",
      "Protected Master_References.csv & cleaned copies"
    ],
    [
      "12_Research_Visualizations",
      "Cross-stage figures"
    ],
    [
      "13_Local_Research_Website",
      "Offline project control panel"
    ],
    [
      "14_Progress_Reports",
      "Stage progress logs & exported snapshots"
    ],
    [
      "14_Project_SOPs",
      "SOP Manual, Handbook, Quick Reference & Maintenance"
    ],
    [
      "15_Computational_Analysis",
      "Stage 4/4B scripts, harmonized data & staged R"
    ]
  ]
};
