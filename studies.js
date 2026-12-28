const skills = {
 ai:["Machine Learning & AI","DenseNet121 transfer learning, multimodal figure extraction and clinical risk modeling.","Python · PyTorch · R · Transformers"],
 bio:["Biostatistics & Clinical Research","Survival analysis, longitudinal models, and causal mediation in observational research.","R · SAS · statsmodels"],
 data:["Clinical Data Analytics","Cohort construction, record linkage, and quality checks for incomplete follow-up.","SQL · pandas · R Markdown"]
};
const studies = {
 km:{
 slug:"survival-curves",title:"LLM-Assisted Reconstruction of Kaplan–Meier Survival Curves",short:"Survival curve extraction",
 type:"Weill Cornell Medicine, Cornell University · Methods prototype",date:"Spring 2026",field:"Survival analysis",
 compact:"WCM · Methods prototype",tiny:"WCM · Prototype",
 skills:{
  "Python": "A Python service parses model responses, validates time and event fields, and recomputes survival estimates after edits.",
  "Multimodal LLMs": "The extraction prompt pairs a plot with instructions to read axes, study groups, step changes, and censoring marks using the OpenAI Responses API.",
  "JSON Schema": "A strict schema gives each group a list of records with numeric times and binary event indicators.",
  "Kaplan–Meier": "The reconstruction updates the survival estimate at each event time using the number of observations still at risk.",
  "Log-rank test": "Observed and expected events are compared at each event time. Correcting a record updates the statistic and p-value."
},
 summary:"A multimodal model estimates event and censoring times from Kaplan–Meier plots. Researchers can inspect each estimate and see how a correction changes the survival curves and log-rank test.",
 question:"How much information can a model recover from a published survival plot?",
 why:"A paper may show a Kaplan–Meier curve without providing event times. A step down suggests an event, while a tick usually marks censoring. Misreading one mark can change the risk set for every later comparison.",
 data:"The Python prototype takes a two-group survival plot as input. This browser demo runs entirely on synthetic records without an API key. This walkthrough uses a synthetic example with eight observations per group and a deliberately introduced reading error.",
 method:"The prompt directs the model to read axis units, group labels, step changes, censoring marks, and any numbers at risk. A strict JSON schema keeps the two groups separate and pairs each estimated time with a binary event indicator.",
 build:"The Python app parses the response, flags invalid records, and accepts edits before rebuilding the two step functions. At each event time it compares observed and expected counts and sums the variance for a two-sided log-rank test.",
 role:"Designed the multimodal extraction prompt and JSON schema. Built the Python service and browser interface, including record editing, curve reconstruction, and log-rank calculations.",
 finding:"In the synthetic example, treating one tick as a death lowers group B’s estimated survival at time 5 from 72.9% to 58.3%. Correcting that single entry restores the reference curve. The site recomputes both groups after each edit.",
 limit:"Different event histories can produce the same figure. A log-rank p-value compares groups and cannot measure extraction accuracy. The project has no benchmark against known patient records.",
 next:"Generate plots from known event histories, vary the resolution and overlap, then compare survival error and risk-set counts before and after independent review.",
 lab:"Review a curve extraction",caption:"Illustrative demo · Synthetic data",source:"Python prototype, sample extraction and statistical routines",
 url:"https://github.com/TongW1029/Kaplan-Meier-Curve-LLM-extraction-Log-rank-Analysis"
 },
 virta:{
 slug:"kidney-outcomes",title:"Longitudinal Analysis of Kidney Outcomes in Digital Diabetes Care",short:"Kidney outcomes",field:"Real-world evidence",
 type:"Virta Health · Digital health capstone",date:"May – Oct 2026",
 compact:"Virta Health · Capstone",tiny:"Virta Health",
 skills:{
  "R": "The R workflow turns daily ketone readings into exposure measures and fits longitudinal models for repeated kidney measurements.",
  "Cohort design": "Eligibility combines type 2 diabetes, stage 3a–4 chronic kidney disease, and a baseline eGFR measurement. The time window for ketones starts at the first recorded reading.",
  "Linear mixed-effects models": "Random-intercept models in lme4 account for repeated observations. Numeric and categorical time distinguish the annual slope from changes at each visit.",
  "Sensitivity analysis": "Comparing annual slopes under different recording requirements shows how the estimates change as the available sample shrinks.",
  "Project management": "Coordinated project milestones with Virta Health collaborators, documented meetings, and combined both analysts’ results for the report and presentation."
},
 summary:"Across 2,872 kidney function measurements in remote diabetes care, most of the estimated improvement occurred in year one. A separate analysis examined whether early ketone readings tracked with later changes in kidney function.",
 question:"Did kidney function change at a steady rate over two years?",
 why:"A single annual slope can hide a change in direction. The study examined kidney function over time and asked a separate question about early blood ketone measurements and later kidney outcomes.",
 data:"The Virta Health study used de-identified routine-care data from adults with type 2 diabetes and stage 3a–4 chronic kidney disease. The fully adjusted model used 2,872 estimated glomerular filtration rate (eGFR) measurements from 1,318 adults.",
 method:"Separate random-intercept models represented time as a continuous variable or as visit categories. Both adjusted for age, BMI, gender, HbA1c, CKD group, and five baseline medication indicators. Separate paired-change regressions related early beta-hydroxybutyrate (BHB) exposure to eGFR change at each follow-up.",
 build:"The 180-day window starts at the first BHB reading. Measured zeros count as observations, while days without a reading stay out of the denominator. Residual checks and sensitivity analyses addressed model fit and variation in recording frequency.",
 role:"I led a two-person team working with Virta Health clinicians and researchers. I defined the cohort, constructed ketone exposure measures from irregular home readings and fitted linear mixed-effects models in R. I tested how monitoring frequency affected the estimates and combined both analysts’ findings in the final report and presentation.",
 award:"Virta Health · Best Capstone Presentation Award — Gold",
 finding:"The adjusted annual slope was +3.38 mL/min/1.73 m² (95% CI 2.96 to 3.81). The visit model estimated a rise of 6.60 in year one and a change of −0.79 in year two. The second interval included zero.",
 limit:"There was no untreated comparison group. Recording frequency and follow-up may reflect health status. Only 264 participants had paired baseline and two-year urine albumin-to-creatinine ratios.",
 next:"Examine missing follow-up more closely and compare trajectories against an appropriate external cohort before attributing changes to care.",
 lab:"Follow the cohort through two years",caption:"Capstone · Aggregate estimates",source:"Final capstone report, Figure 2, Tables 2 and 3B, Supplement S1. Partner data and internal materials are restricted."
 },
 covid:{
 slug:"covid-risk",title:"Machine Learning for Clinical Risk Prediction in COVID-19",short:"COVID-19 risk prediction",type:"Weill Cornell Medicine, Cornell University · Retrospective classification",date:"Fall 2026",field:"Retrospective classification · Simulated data",
 compact:"WCM · Retrospective classification",tiny:"WCM · Classification",
 skills:{
  "R": "The analysis linked simulated admissions to time-stamped results and used the same patient splits for each model.",
  "Feature engineering": "Five vital signs contributed six summaries each. Two threshold-based features captured low oxygen saturation and rapid breathing.",
  "Logistic regression": "The baseline specification achieved the lowest validation Brier score across six candidate specifications.",
  "Random forests": "Validation error guided the number of candidate variables considered at each split in forests of 300 trees.",
  "Model validation": "A separate test set of 269 simulated admissions supported comparison of probability errors and discrimination after model selection."
},
 summary:"I compared six models for classifying intubation or death in 1,345 simulated COVID-19 hospitalizations. In this retrospective analysis, baseline logistic regression had the lowest validation Brier score.",
 question:"Did the available vital signs improve estimates of intubation or death?",
 why:"A model can rank patients correctly and still overestimate absolute risk. The analysis compares both ranking and probability errors, paying particular attention to gaps in vital sign reporting.",
 data:"The simulated cohort contained 645 composite events among 1,345 admissions. Outcome-stratified sampling assigned 807 patients to training, 269 to validation, and 269 to testing. The test set contained 129 events.",
 method:"Logistic regression, classification trees, and 300-tree random forests each used two input sets. The first contained 25 baseline variables. The second added 32 vital sign features. Validation Brier score determined the preferred specification before refitting on the development set.",
 build:"The observation window started at each patient’s first recorded lab result or vital sign. The R pipeline removed duplicate rows, flagged impossible oxygen readings, and took the median of simultaneous readings. Imputation medians came from training data for validation and from the combined development set for testing.",
 role:"I linked 708,106 laboratory and vital sign records to 1,345 simulated hospitalizations in R, engineered 32 features and compared six model specifications. I selected the model using the validation Brier score before evaluating it on the held-out test set.",
 finding:"Baseline logistic regression had the lowest validation error (0.1917). Its test Brier score was 0.1938 and its AUROC was 0.769. Adding vital signs raised its test error to 0.2059. Only about a quarter of the cohort had each vital sign.",
 limit:"Admission and event times were unavailable. Some measurements may have followed intubation or clinical deterioration, so the analysis cannot establish how well the models would predict risk at admission. The results come from a single split of simulated data.",
 next:"Define a prediction time, exclude post-event observations, and evaluate discrimination and calibration on independent data.",
 lab:"Compare prediction models",caption:"Internal validation · Synthetic data",source:"Original prediction report, Table 1 and Figures 1–3. Follow-up analyses use the same split and recomputed logistic predictions."
 },
 mediation:{
 slug:"night-shift",title:"Causal Mediation Analysis of Night Shift Work and Thyroid Nodules",short:"Night shifts and nodules",type:"Occupational health · Research collaboration",date:"Observational study",field:"Causal mediation",
 compact:"Occupational health · Collaboration",tiny:"Shift work · Collaboration",
 skills:{
  "Python": "The Python workflow used NumPy and statsmodels for the mediator and outcome models, with ultrasound coding checked against the source grades.",
  "Mediation analysis": "The analysis paired a linear oxidative stress model with a logistic outcome model to estimate direct and indirect probability differences.",
  "Bootstrapping": "Each of 2,000 resamples used the same workers for both models. Intervals for the main adjusted analysis use 1,995 successful fits.",
  "Sensitivity analysis": "The extended adjustment set and the shift-by-oxidative-stress interaction tested dependence on modeling assumptions.",
  "Overlap assessment": "For 33 of 110 night workers, the oxidative stress index fell outside the range observed among day workers. Estimating the day-shift comparison for those values required extrapolation."
},
 summary:"In 309 workers, the study examined whether oxidative stress could help explain differences in thyroid nodule grade between shifts. The manuscript is in preparation. Limited overlap between groups complicates that interpretation.",
 question:"How sensitive is the estimated indirect pathway to modeling choices?",
 why:"Oxidative stress could link shift schedules to ultrasound findings. Estimating that pathway requires careful outcome coding, comparable exposure groups, and explicit assumptions about timing.",
 data:"The 309 workers included 110 on night shifts and 199 on day shifts. The outcome contrasted ultrasound grades II–III (116 workers) with grade I. This outcome describes benign nodule grade.",
 method:"The analysis paired a linear model for the oxidative stress index (OSI) with a logistic outcome model. The main specification adjusted for age, sex, BMI, marital status, and alcohol use.",
 build:"The Python workflow used 24-point Gauss–Hermite quadrature and resampled workers 2,000 times. Percentile intervals use 1,995 successful fits for each adjusted specification. A sensitivity analysis examined a shift-by-OSI interaction.",
 role:"As first author, I am writing the manuscript. I checked the ultrasound grades with the study team, contributed Python code for the mediation models, verified the results and prepared figures and an R Markdown report.",
 finding:"The main model estimated an indirect difference of 9.29 percentage points (95% interval 3.87 to 14.68). The total difference was 10.26 points (−0.95 to 21.81). The data leave considerable uncertainty about the overall contrast.",
 limit:"Measurement order is uncertain and unmeasured confounding is plausible. For 33 of 110 night workers, OSI fell outside the observed day-worker range. The pathway estimates depend on extrapolation.",
 next:"Use repeated measurements to establish temporal order and assess the pathway in workers with overlapping OSI values.",
 lab:"Explore the proposed pathways",caption:"Observational study · Model-based differences",source:"November 5 analysis, Python mediation and sensitivity tables. Only group-level summaries are shown."
 },
 thyroid:{
 slug:"thyroid-genomics",title:"Single-Cell and Bulk Transcriptomic Analysis of GAS6–AXL Signaling in Thyroid Cancer",short:"Thyroid cancer genomics",type:"Hangzhou First People’s Hospital · Westlake University",date:"Feb 2023 – Oct 2024",field:"Cancer genomics",
 partner:"Affiliated Hangzhou First People’s Hospital, Westlake University School of Medicine",
 affiliation:"Wenzhou University",authorship:"Third author",
 compact:"Hangzhou First People’s Hospital · Westlake University",tiny:"Hangzhou First People’s Hospital",
 skills:{
  "Transcriptomic analysis": "I contributed to the computational analysis of papillary thyroid cancer. Single-cell profiles identified which cell types expressed each gene, while bulk RNA sequencing measured expression across whole tissue samples.",
  "Survival analysis": "I helped interpret the survival findings. The team compared Kaplan–Meier curves for high and low expression of each of eight genes. With eight comparisons, the AXL result warrants independent validation.",
  "Scientific writing": "As third author, I helped interpret the findings with collaborators and revised the manuscript. The laboratory team performed the experiments and analyzed the wet-lab data."
 },
 summary:"In collaboration with Affiliated Hangzhou First People’s Hospital, Westlake University School of Medicine, the study examined GAS6–AXL signaling in papillary thyroid cancer using single-cell profiles, bulk RNA sequencing and survival data.",
 question:"How does AXL expression relate to survival in papillary thyroid cancer?",
 why:"A tumor sample contains many cell types. The study used single-cell data to identify which cells expressed GAS6 and AXL, then examined whether the same genes showed higher expression in tumors and whether expression tracked with overall survival.",
 data:"After quality control, 111,952 cells from seven tumors and six adjacent tissue specimens remained for analysis. A separate bulk RNA sequencing dataset from The Cancer Genome Atlas (TCGA) included 505 tumor and 59 normal tissue samples.",
 method:"The team used Seurat to annotate seven cell populations and CellPhoneDB to identify candidate ligand–receptor pairs. We compared genes implicated in fibroblast–tumor cell communication with genes that DESeq2 identified as more highly expressed in tumors.",
 build:"Eight genes appeared in both lists. For each gene, the team split patients at the median expression level, plotted Kaplan–Meier curves and used a log-rank test to compare overall survival.",
 role:"As third author, I contributed to the computational analysis of gene expression data, helped interpret the single-cell and bulk RNA sequencing results alongside the survival findings, and revised the manuscript. The laboratory team conducted the experiments and analyzed the wet-lab data.",
 finding:"The single-cell data suggested that fibroblasts expressing GAS6 could signal to tumor cells expressing AXL. Both genes showed higher expression in tumor tissue than in normal tissue. Patients with higher AXL expression had poorer overall survival in the exploratory analysis.",
 limit:"Dichotomizing expression at the median loses information. Testing eight genes increases the chance of a false positive. The survival comparison alone cannot establish whether AXL adds prognostic information beyond clinical factors.",
 next:"Evaluate AXL as a continuous predictor alongside age and tumor stage, then test its prognostic value in an independent cohort.",
 lab:"From gene expression to survival",caption:"Papillary thyroid cancer · Study results",source:"Collaborative manuscript, Figures 1–3 and Supplementary Figure 2. Only aggregate findings are shown."
 },
 glottic:{
 slug:"glottic-survival",title:"Survival and Prognostic Modeling in Glottic Cancer",short:"Glottic cancer survival",type:"Weill Cornell Medicine, Cornell University · Oncology analysis",date:"2026",field:"Survival analysis",
 compact:"WCM · Oncology analysis",tiny:"WCM · Oncology",
 skills:{
  "R": "The survival package handles follow-up in months, counts deaths from any cause as events, and treats last contact as censoring.",
  "Kaplan–Meier": "Stratified survival curves compare follow-up across tumor stage, race, and treatment groups.",
  "Cox regression": "The multivariable model estimates stage contrasts while adjusting for age at diagnosis, sex, race, and treatment.",
  "R Markdown": "The report combines event coding, survival plots, and a formatted table of adjusted hazard ratios with 95% confidence intervals."
},
 summary:"Among 4,285 people with glottic cancer, the adjusted mortality hazard varied by tumor stage. A follow-up analysis tested whether a single hazard ratio adequately described the stage contrast over time.",
 question:"How does tumor stage relate to mortality after adjustment?",
 why:"A stage comparison can change as people leave the risk set. Stratified Kaplan–Meier curves and an adjusted Cox model offer complementary views of survival. A subsequent diagnostic analysis examined the assumption that the hazard ratio stays constant.",
 data:"After excluding 137 incomplete records, the Cox model included 4,285 people and 619 deaths. Follow-up was measured in months.",
 method:"Deaths from any cause counted as events. The reference group combined T1a with T1 not otherwise specified. The Cox model included tumor stage, sex, age at diagnosis, race, and treatment.",
 build:"The R survival package handled event coding and Kaplan–Meier estimation with Surv and survfit. Exponentiating the coxph coefficients and confidence limits produced the adjusted hazard ratios shown here.",
 role:"Prepared the event and staging variables, plotted survival by stage, race, and treatment, fitted the original Cox regression, and reported adjusted contrasts in R Markdown.",
 finding:"The original model estimated a T2 hazard ratio of 1.96 (95% CI 1.65 to 2.33) relative to the T1 reference. Follow-up diagnostics suggest that a constant ratio oversimplifies the association. The two-year split in the exploratory analysis is a modeling choice.",
 limit:"Complete-case selection and treatment selection can bias comparisons. The treatment coefficients cannot establish comparative effectiveness.",
 next:"Assess sensitivity to missing covariates and compare the two-interval specification with a smooth time-varying stage effect.",
 lab:"Read the adjusted hazard ratios",caption:"Overall mortality · 95% confidence intervals",source:"Glottic cancer analysis, Section 4 and Table 1. Diagnostics and interval estimates are follow-up analyses."
 },
 nlp:{
 slug:"review-sentiment",title:"Transformer-Based Sentiment Analysis of Chinese Book Reviews",short:"Review sentiment",type:"Wenzhou University · NLP application",date:"June 2023",field:"Natural language processing",
 compact:"Wenzhou University · NLP",tiny:"Wenzhou · NLP",
 skills:{
  "Python": "Beautiful Soup and pandas supported collection and cleaning of 1,370 nonempty Chinese book reviews.",
  "MySQL": "Field filters and paginated queries supported browsing. The sentiment classifier retrieved a selected review separately from a CSV.",
  "Sentiment analysis": "The interface displays a predicted label and score alongside one selected Chinese review, allowing the reader to inspect the wording.",
  "Hugging Face Transformers": "A pretrained sentiment pipeline produced the label and score for a selected text. The project evaluated neither fine-tuning nor clinical transfer.",
  "Streamlit": "The interface brings review selection, text inspection, and the classifier’s output into the same view."
},
 summary:"A searchable collection of 1,370 Chinese book reviews connects a MySQL interface to a separate single-review sentiment workflow. Readers can inspect the original wording alongside the classifier’s output.",
 question:"How can a reader inspect a model prediction alongside the source text?",
 why:"A label alone can hide ambiguity in a review. The interface brings the selected text, predicted sentiment, and model score into one view so a reader can judge the prediction in context.",
 data:"The corpus contains 1,370 nonempty Douban reviews across three books. Trimming whitespace leaves 1,363 distinct texts.",
 method:"Beautiful Soup and pandas supported collection and cleaning. MySQL queries applied field filters and pagination. For inference, the application retrieved one selected review from a CSV by its row number.",
 build:"A Streamlit interface passed the selected Chinese text to a pretrained Hugging Face Transformers pipeline and displayed the returned label and score.",
 role:"Handled review collection and cleaning, built the search interface, and integrated the pretrained sentiment classifier.",
 finding:"The application supported inspection of individual predictions. The corpus count describes searchable reviews. The project did not measure classification accuracy.",
 limit:"These are general-domain reviews. Model scores alone say little about accuracy on a labeled test set or transfer to clinical text.",
 next:"Develop an annotation guide, measure agreement between reviewers, and examine errors on a separate labeled sample.",
 lab:"Inspect the review corpus",caption:"Nonclinical text · Aggregate counts",source:"Python application development report and corpus audit. Review text is omitted."
 }
};
