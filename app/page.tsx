"use client";
import { useEffect, useRef, useState, useCallback } from "react";

/* ══════════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════════ */
const PROJECTS = [
  { n:"01", category:"Product Development · B2B SaaS", title:"Journey Air", org:"Honeywell Aerospace · ASU TMC 593 · Team of 4 · Prototype built", link:"https://journey-air.onrender.com", linkLabel:"View prototype ↗", kpi:"$54.75M", kpiLabel:"projected annual savings", summary:"Led product development for a Honeywell Aerospace-sponsored airline disruption recovery platform targeting U.S. Tier 1 & Tier 2 airlines with a $150M–$300M serviceable market.", deliverables:["Conducted 2 rounds of customer discovery interviews — synthesised into a Customer Journey Map and 6 behavioural personas, which directly reshaped the solution from 'information tool' to 'uncertainty eliminator'","Applied V-Model systems engineering across 4 platform modules: virtual queue, QR locking, bin tracking, and autonomous disruption engine","Built a 5-year financial model (18% discount rate, 3.5% inflation) — positive NPV across all scenarios, non-discounted payback at Year 3","Developed a B2B SaaS BMC with a 4-stream revenue model: implementation fees, usage-based SaaS ($2–$5 per disrupted passenger), performance earnings, and ecosystem commissions","Identified unoccupied whitespace — no existing solution combined full-journey coverage with autonomous execution"], tools:["Product Management","V-Model","Customer Discovery","Financial Modeling","B2B SaaS","BMC","Systems Engineering"] },
  { n:"02", category:"Project Management · $250K Budget", title:"Customer Portal Implementation", org:"Medical Products LLC", kpi:"210-day", kpiLabel:"critical path delivered on scope", summary:"Led end-to-end planning for a $250,000 customer portal using MS Project across a 12-month timeline with a 9-phase WBS and full risk framework.", deliverables:["Structured a 9-phase WBS with 48 tracked tasks and PERT-estimated durations — managed entirely in Microsoft Project","Quantitative risk assessment using Pf × Cf matrices — 8 risks identified, 2 classified high-risk: Employee Turnover (Rf=0.86) and Learning Curve (Rf=0.72)","Developed time-phased $250K budget across 7 phases — largest allocation ($90K) to backend/frontend and integration","RAM mapping 9 deliverables across 7 roles (PM, BA, UI/UX, Frontend, Backend, Security, Customer Service) with zero overlap","Designed 6-type communication framework using Zoom, Slack, JIRA, Google Meet, and Microsoft Teams"], tools:["MS Project","WBS","Risk Matrix","RAM","PERT","JIRA","Stakeholder Mgmt","Budget Planning"] },
  { n:"03", category:"Startup · Go-to-Market", title:"FlazzMart", org:"ASU TEM 501 Venture Project", kpi:"$100M", kpiLabel:"projected revenue by Year 5", summary:"Full-stack business plan for a 15-minute grocery delivery startup targeting Phoenix metro, projecting $3M seed with 5× ROI and break-even at Year 3.", deliverables:["TAM/SAM/SOM: U.S. online grocery delivery market at $68.6B by 2032; $40M SOM in Phoenix metro within 3 years","Competitive benchmarking vs Instacart (63% share), Amazon Fresh, Walmart Grocery — identified speed and sustainability as key differentiators","Multi-stream revenue model: delivery fees, subscriptions, vendor commissions, in-app ads — $730 annual LTV per customer","5-year financials with gross margins 55%→65%, break-even Year 3 through operational efficiencies","Proposed AI-driven MFC + EV fleet logistics architecture for sub-15-minute delivery"], tools:["TAM/SAM/SOM","GTM Strategy","Revenue Modeling","LTV","Competitive Analysis","Financial Forecasting","BMC"] },
  { n:"04", category:"Strategy · Market Research", title:"ERP Industry Analysis", org:"ASU Strategic Management of Technology", kpi:"$64.83B", kpiLabel:"market analysed", summary:"40-page strategic analysis of the global ERP market evaluating SAP, Oracle, and Workday (~44% combined market share).", deliverables:["VRIO analysis across 10+ resources per company — SAP's HANA and 440K-customer network identified as primary durable advantages","Benchmarked AI/cloud adoption: SAP 15% R&D (€1B+), Oracle autonomous infrastructure, Workday 17% YoY ML-driven growth","Modelled cloud ERP growth from $34.8B (2023) to $123.42B by 2030 at 18% CAGR","Mapped M&A activity (Oracle $10.3B PeopleSoft, Workday's Adaptive Insights) and cloud partnerships (Azure, AWS, Google Cloud)"], tools:["Porter's Five Forces","VRIO","RBV","Core Competence Theory","Market Sizing","Competitive Strategy"] },
  { n:"05", category:"Operations · AI Optimisation", title:"Warehouse AI Optimizer", org:"Enterprise Operations — Amazon Network", kpi:"15–18%", kpiLabel:"cost reduction vs baseline", summary:"AI grid search model identifying optimal warehouse location across 537 Amazon distribution centers — outperforming Excel Solver by 15–18%.", deliverables:["Gen AI grid search identified southeast Missouri (37.53°N, 89.06°W) as optimal site, minimising weighted transport cost to ~29.8M units vs Solver's ~35.2M","Designed 7-step Excel Solver workflow (GRG Nonlinear) as baseline: Lewellen, Nebraska at 35.2M units","Applied prompt engineering for data cleaning, custom distance formula, and weighted cost minimisation","Visualised 537-node warehouse network geospatially (Python/Matplotlib) — top 10 cost contributors identified"], tools:["AI Optimisation","Python","Prompt Engineering","Excel Solver","Geospatial Analysis","Operations Research"] },
  { n:"06", category:"Disruptive Innovation", title:"BYD Global Strategy", org:"Team Strategy Project", kpi:"9.5/10", kpiLabel:"innovation score", summary:"Analysed BYD's rise to #1 global EV seller — 526,409 BEV sales vs Tesla's 484,507 in Q4 2023.", deliverables:["Evaluated 20,000+ patent portfolio and 138+ trademarks — mapped global filing strategy across US, EU, China, South Korea","Analysed $2.1B Chinese government subsidies (2022) as structural cost advantage","Innovation scores: Viability 10/10, Leadership 10/10, Feasibility 9/10, Financial Opportunity 9/10","Identified 880% UK sales growth as primary international expansion signal — recommended global urban market entry"], tools:["Disruptive Innovation Framework","IP Strategy","SWOT","BMC","Financial Benchmarking","USPTO Patent Mapping"] },
  { n:"07", category:"Analytics · Econometrics", title:"42-Year Immigration & Economy Study", org:"Data-Driven Decision Making · ASU", kpi:"R²=0.998", kpiLabel:"income prediction model accuracy", summary:"42-year longitudinal OLS regression study (1980–2021) analysing immigration's impact on U.S. GDP growth, unemployment, and personal income.", deliverables:["Merged 4 federal sources (DHS, BEA, FRED, Kaggle) — 42 annual observations, IQR outlier detection, derived variables","Income prediction model: R²=0.998 training, 16% MAPE on 2016–2021 test window — GDP Nominal dominant predictor (p=1.02E-47)","86%/14% train-test split with time-series validation to prevent COVID-era data leakage","Finding: 1M-person net immigration increase shifts GDP growth by only 0.0025 percentage points"], tools:["OLS Regression","Python","Pandas","Excel","Time-Series Analysis","Federal Databases"] },
  { n:"08", category:"UX Research", title:"VR Usability Testing", org:"Water Purification Simulation · ASU TWC 544", kpi:"100%", kpiLabel:"conceptual retention despite friction", summary:"Task-based think-aloud usability testing of educational VR simulation on Meta Quest 2 (6DoF) — 5 critical issues identified, 7 recommendations delivered.", deliverables:["6 structured task scenarios covering all purification stages: sedimentation, chlorination, ozonation, ultrafiltration, UV disinfection","5 critical issues: joystick sensitivity failure, menu navigation glitches, targeting ambiguity, range limitations, onboarding friction","100% conceptual retention across all participants despite significant interface friction","7 recommendations: haptic feedback, targeting assist, text-to-speech, remappable controls, simplified menus, progress indicators, tutorial redesign","Full APA usability report with hardware comparison: Meta Quest 2 vs HTC Vive Pro"], tools:["Think-Aloud Protocol","Meta Quest 2","Qualitative Coding","APA Documentation"] },
  { n:"09", category:"AI-Assisted Development · Data Product", title:"Strategic Company Analyzer", org:"ASU Graduate Project · Live app · Built with AI coding tools", link:"https://strategic-company-analyzer.streamlit.app", kpi:"50+", kpiLabel:"public companies across 6 industries", summary:"Streamlit dashboard that aggregates real-time strategic data (market cap, revenue, P/E, executives, stock history) for 50+ public companies, built end to end through AI prompt engineering.", deliverables:["Directed Claude AI to design a modular 5-file architecture (data collector, database manager, visualizer, config, app) with rate limiting and exception handling","Implemented an SQLite database with 4 normalised tables and 20+ data points per company, with corruption detection and recovery","Built interactive Plotly views: market cap bars, industry mix, revenue vs. employees, P/E histograms, comparing up to 15 companies side by side","Combined Yahoo Finance API with BeautifulSoup scraping and fallback logic, collecting data for ~90% of queried tickers"], tools:["Claude AI","Prompt Engineering","Python","Streamlit","Plotly","SQLite","Pandas"] },
  { n:"10", category:"Operations · Process Analysis", title:"Volunteer Operations Analysis", org:"Feed My Starving Children · ASU TMC 410", kpi:"17,712", kpiLabel:"meals packed by a 100-volunteer team", summary:"Analysed a 90-minute humanitarian meal-packing operation to find the bottleneck and recommend process improvements.", deliverables:["Measured throughput at 10 bags/min per team and 197 meals/min across the full group","Identified the sealing station as the critical bottleneck through process flow mapping and recommended a second sealer","Calculated a 29% safety stock level using Kanban analysis for a 10 bags/min demand rate with a 3-minute replenishment delay","Proposed colour-coded bins, standardised scoops, and local farm partnerships to cut waste"], tools:["Process Flow Mapping","Kanban","Bottleneck Analysis","Labor Productivity","Operations Management"] },
  { n:"11", category:"Analytics · Forecasting", title:"US Electricity Demand Forecasting", org:"Enterprise Operations Analytics · ASU", kpi:"61%", kpiLabel:"lower MAD than ARIMA", summary:"Time-series forecasting of monthly US electricity consumption (2000-2020), comparing Exponential Smoothing against ARIMA.", deliverables:["Built the pipeline in Python with Pandas, Statsmodels, and Scikit-learn, using Claude AI for code generation","Exponential Smoothing (additive seasonality, period 12) reached MAD 8,057.83 versus ARIMA(3,1,2) at 20,484.32","Evaluated why ARIMA struggled with strong seasonality and selected the better model from the error metrics"], tools:["Python","Statsmodels","Exponential Smoothing","ARIMA","MAD / MSE","Claude AI"] },
  { n:"12", category:"Operations · Work Design", title:"Standard Time Analysis Automation", org:"Enterprise Operations Analytics · ASU", kpi:"1.396 min", kpiLabel:"standard time per sandwich", summary:"Automated work-measurement calculations for a 7-element food assembly process using Python and pandas.", deliverables:["Applied Standard Time = Normal Time x (1 + PFD allowance) with per-task performance ratings","Cut manual calculation from about 3-4 hours to under 30 minutes","Used the result for capacity planning: sandwiches per hour and staffing for a 100-unit/hour target","Documented 4 limitations of LLM-generated code compared with spreadsheet logic"], tools:["Python","Pandas","Work Measurement","Excel","ChatGPT"] },
  { n:"13", category:"Product · Recommendation App", title:"CineMatch", org:"Personal project · Live app · In progress", link:"https://watch-next-cinematch.streamlit.app", kpi:"150K", kpiLabel:"movie and TV titles across 54 languages", summary:"Movie and TV recommendation app that suggests titles by mood and learns from the user's saved list. Deployed on Streamlit Community Cloud and still in development.", deliverables:["Mood-based discovery (happy, sad, thrilled, relaxed and more) alongside a trending feed and franchise/collection search","Coming-soon calendar with release countdowns and trailers, so users can save upcoming titles","Separate Movies, TV Series and Indian cinema views, a saved My List that feeds the recommendations, and an Analytics page"], tools:["Python","Streamlit"] },
];

const EXPERIENCE = [
  { period:"Aug 2026 – Present", company:"Integrated Travel (Rail Passenger Advocacy Nonprofit)", role:"Project Manager", location:"Volunteer · Part time", courses:"", points:["Coordinate a 20-hour-per-week workstream, delivering weekly progress reports, Excel models, and a working prototype (Streamlit, FastAPI, Postgres)","Met every deadline across 9 consecutive weeks","Run weekly check-ins and written updates with the supervisor, turning feedback into the next week's tasks and priorities","Track risks, assumptions and open questions in a research log, flagging unconfirmed items early so decisions rest on sourced facts"], tools:"Excel · Streamlit · FastAPI · Postgres" },
  { period:"May 2025 – May 2026", company:"Arizona State University", role:"Graduate Teaching Assistant", location:"Tempe, AZ", courses:"IEE 530 – Enterprise Modeling · IEE 554 – Risk Management · IEE 556 – Intro to Systems Engineering · IEE 552 – Strategic Technologic Planning · IEE 477 – System Dynamics and Thinking · IEE 571 – Quality Management", points:["Supported coursework operations for 50+ undergraduate and graduate students across Systems Engineering, Enterprise Modeling, and Quality Management courses","Collaborated with faculty to standardise grading rubrics and assessment processes, maintaining academic integrity across multiple courses","Managed Canvas LMS workflows, student communications, and confidential academic records across 6+ technical courses","Strengthened stakeholder communication and workflow coordination in a fast-paced university environment"], tools:"Canvas LMS · Excel · Microsoft Office" },
  { period:"Jan 2024 – Apr 2024", company:"Tata Power", role:"Mechanical Maintenance Trainee", location:"Chembur, Maharashtra, India", courses:"", points:["Collaborated with 3 cross-functional teams to write standardised SOPs adopted across 2 critical systems, and prepared operational KPI reports","Conducted preventive maintenance inspections across critical power plant equipment (boilers, pulverisers, burners, air heaters, economisers) at 500 MW + 250 MW units","Collaborated with maintenance teams to identify root causes of equipment failures and implement corrective actions using data-driven methods","Documented maintenance procedures, inspection reports, and operational metrics supporting continuous improvement and team training","Applied Lockout/Tagout (LOTO), Permit-to-Work and Job Safety Analysis (JSA) for equipment isolation and confined-space entry — zero safety incidents across 14 weeks","Monitored steam pressure, temperature and flow through the plant DCS to flag early signs of failure, and mapped coal handling, flue gas desulphurization (FGD) and fly ash systems"], tools:"Excel · Maintenance Documentation Systems · Preventive Maintenance Procedures" },
  { period:"Dec 2022 – Jan 2023", company:"Matharu Sons", role:"Process Optimization Trainee", location:"Navi Mumbai, India", courses:"", points:["Managed design and fabrication coordination for 3 fuel dispenser truck projects (500–25,000L), ensuring on-time delivery meeting client specs","Improved manufacturing workflow safety measures and process controls — 100% compliance with industry safety standards","Coordinated cross-functional fabrication teams to monitor progress, resolve production issues, and maintain delivery schedules","Performed hydrostatic pressure testing at 2,000 PSI and 5-stage surface finishing (sandblasting → soldering → primer → basecoat → clearcoat)"], tools:"Excel · SolidWorks · Process Mapping · Quality Control Methods" },
  { period:"Jun 2020 – Jul 2020", company:"CIPET: Centre for Skilling & Technical Support", role:"Industrial In-Plant Training", location:"Navi Mumbai, India", courses:"", points:["Built foundational manufacturing and machining knowledge through hands-on training in lathe and milling operations, tooling selection, and production safety","Learned quality control procedures, precision measurement techniques, and standard manufacturing workflows","Demonstrated adaptability and self-driven learning through technical training during the COVID-19 period"], tools:"Conventional Machining · Precision Measurement · Manufacturing Safety" },
];

const EDUCATION = [
  { period:"Aug 2024 – May 2026", institution:"Arizona State University — Ira A. Fulton Schools of Engineering", degree:"Master of Science, Management of Technology", detail:"GPA 3.83 · Operations · Project Management · Product Strategy · Data Analytics" },
  { period:"2021 – 2024", institution:"Pillai College of Engineering", degree:"Bachelor of Technology, Mechanical Engineering", detail:"CGPA 7.78/10 · Mumbai University · Navi Mumbai, India" },
  { period:"2018 – 2021", institution:"Father Agnel Technical Education Complex", degree:"Diploma of Education, Mechanical Engineering", detail:"Navi Mumbai, India" },
  { period:"2018", institution:"Ryan International School", degree:"10th Standard", detail:"Navi Mumbai, India" },
];

const SKILLS = [
  { area:"Delivery & Planning", tags:["Work Breakdown Structure","Critical Path Method","PERT Estimation","Gantt Charts","Milestone Tracking","Risk Matrix","Stakeholder Mapping","SOPs","MS Project","Oracle Primavera","Jira (Agile)"] },
  { area:"Product & Strategy", tags:["Business Model Canvas","TAM / SAM / SOM","Go-to-Market","Porter's Five Forces","VRIO Framework","Competitive Analysis"] },
  { area:"Operations & Quality", tags:["Operations Management","Quality Management","Process Optimization","Lean Manufacturing","Six Sigma (Green Belt)","DMAIC","Bottleneck Analysis","Kanban","AnyLogic","LOTO / Permit-to-Work","Job Safety Analysis"] },
  { area:"Data & Analytics", tags:["OLS Regression","Time-Series Forecasting","Python · Pandas · NumPy","Tableau","SQL","Excel (Solver, Pivot)","Excel Modeling","KPI Dashboards","Data Cleaning & EDA","Exponential Smoothing / ARIMA","Prompt Engineering"] },
  { area:"Tools & Platforms", tags:["MS Project","Jira","Tableau","AnyLogic","SolidWorks","ANSYS APDL","Python","Streamlit","Plotly","Claude / ChatGPT","Canvas LMS","Flutter","LabVIEW","VS Code","SQLite"] },
];

const CERTS = [
  { name:"Six Sigma: Green Belt",                      issuer:"LinkedIn Learning" },
  { name:"SOLIDWORKS Associate (CSWA)",                 issuer:"Dassault Systèmes" },
  { name:"Advanced Tableau Desktop",                    issuer:"LinkedIn" },
  { name:"Project Management: International Projects",  issuer:"Professional Certification" },
  { name:"Siemens Mobility — Commercial PM Simulation", issuer:"Forage / Siemens" },
  { name:"GE Aerospace Job Simulation",                issuer:"Job simulation" },
  { name:"SAP Job Simulation",                           issuer:"Job simulation" },
  { name:"Tata Job Simulation",                          issuer:"Job simulation" },
  { name:"Agile with Jira Cloud",                        issuer:"LinkedIn Learning" },
];

const RESEARCH = [
  { type:"Publication", venue:"IJERT · Vol. 13, Issue 4 · April 2024 · Co-author", link:"https://www.ijert.org/heat-recovery-from-solar-photovoltaic-pv-panel", title:"Heat Recovery from Solar Photovoltaic (PV) Panel", abstract:"Co-authored research on a solar PV heat recovery system with forced-air convection dryer — improved panel efficiency from 18.22% to 20.34%, reducing operating temperature by 3.82°C. Dried 110g of fenugreek from 84% to 16.19% moisture in 6 hours. Instrumented with 6 K-type thermocouples, pyranometer, and NI DAQ hardware with LabVIEW. Full project executed including SolidWorks modelling within a ₹7,020 budget.", tags:["Solar Energy","Thermodynamics","SolidWorks","LabVIEW","NI DAQ","Forced Convection"] },
  { type:"Comparative Literature Review", venue:"Systems Engineering · ASU", title:"ASEM vs. INCOSE: Bridging the Competency Gap", abstract:"Comparative review of ASEM and INCOSE across 4 peer-reviewed sources analysing competency frameworks, certification pathways, and standardisation. Mapped 4 competency domains across EMBoK and SECF, benchmarked 5 certification levels (AEM, PEM vs. ASEP, CSEP, ESEP), and identified 3 strategic collaboration opportunities to address workforce gaps in socio-technical systems engineering.", tags:["Systems Engineering","INCOSE","ASEM","EMBoK","SECF","Competency Frameworks"] },
];

/* ══════════════════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════════════════ */
function useReveal(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold });
    io.observe(el); return () => io.disconnect();
  }, [ref, threshold]);
  return on;
}

/* Word-by-word text that fades white as it enters viewport */
function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      if (reduce) { setRatio(1); return; }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when element top is at bottom of viewport, 1 when element bottom is at 30% from top
      const start = vh * 0.9;
      const end   = vh * 0.3;
      const pos   = rect.top;
      const r     = Math.min(1, Math.max(0, (start - pos) / (start - end)));
      setRatio(r);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = text.split(" ");
  return (
    <span ref={ref} className={className} style={{ display:"inline" }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
      {words.map((w, i) => {
        const threshold = i / words.length;
        const lit = ratio > threshold;
        return (
          <span key={i} style={{
            color: lit ? "var(--rv-on)" : "var(--rv-off)",
            transition: "color 0.4s cubic-bezier(0.4,0,0.2,1)",
            display: "inline-block",
          }}>{w}{i < words.length - 1 ? "\u00A0" : ""}</span>
        );
      })}
      </span>
    </span>
  );
}

/* ══════════════════════════════════════════════════════════
   APP
══════════════════════════════════════════════════════════ */
export default function Home() {
  const [scrollY,  setScrollY]  = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeS,  setActiveS]  = useState(0);
  const [navBlur,  setNavBlur]  = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProj, setOpenProj] = useState<number|null>(null);
  const [openExp,  setOpenExp]  = useState<number|null>(null);
  const openProject = (i: number) => {
    setOpenProj(i);
    setTimeout(() => document.getElementById(`proj-${i}`)?.scrollIntoView({ block:"center" }), 60);
  };

  const secHero     = useRef<HTMLElement>(null);
  const secAbout    = useRef<HTMLElement>(null);
  const secProj     = useRef<HTMLElement>(null);
  const secSkills   = useRef<HTMLElement>(null);
  const secResearch = useRef<HTMLElement>(null);
  const secContact  = useRef<HTMLElement>(null);
  const allRefs     = [secHero, secAbout, secProj, secSkills, secResearch, secContact];
  const NAV = ["Home","About","Projects","Skills","Research","Contact"];

  const aboutOn    = useReveal(secAbout);
  const projOn     = useReveal(secProj);
  const skillsOn   = useReveal(secSkills);
  const researchOn = useReveal(secResearch);
  const contactOn  = useReveal(secContact);

  useEffect(() => {
    const fn = () => {
      const sy = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      setScrollY(sy);
      setNavBlur(sy > 20);
      setProgress(max > 0 ? sy / max : 0);
      allRefs.forEach((r, i) => {
        const el = r.current; if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.55 && rect.bottom >= 0) setActiveS(i);
      });
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = useCallback((ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <div className="site">
      <a href="#main" className="skip-link">Skip to content</a>

      {/* ── PROGRESS ── */}
      <div className="prog-bar"><div className="prog-fill" style={{ width:`${progress*100}%` }}/></div>

      {/* ── NAV ── */}
      <header className={`nav ${navBlur?"nav-blur":""}`}>
        <div className="nav-inner">
          <button className="nav-logo" onClick={() => go(secHero)}>Pratham Bhilare</button>
          <nav className={`nav-links ${menuOpen?"open":""}`}>
            {NAV.map((n,i) => (
              <button key={i} aria-current={activeS===i?"true":undefined} className={`nav-link ${activeS===i?"active":""}`}
                onClick={() => go(allRefs[i])}>{n}</button>
            ))}
          </nav>
          <div className="nav-right">
            <a href="/assets/pratham_Bhilare_Resume.pdf" target="_blank" rel="noreferrer" className="nav-resume">Resume</a>
            <a href="mailto:pratham.bhilare1010@gmail.com" className="nav-hire">Hire me</a>
            <button className="nav-burger" onClick={() => setMenuOpen(v=>!v)} aria-label="Menu" aria-expanded={menuOpen}>
              <span className={menuOpen?"x":""}/><span className={menuOpen?"x":""}/>
            </button>
          </div>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════
          HERO — sticky photo with text over it
      ════════════════════════════════════════════════════ */}
      <main id="main">
      <section ref={secHero} className="hero">
        {/* Parallax photo */}
        <div className="hero-photo-layer" style={{ transform:`translateY(${scrollY*0.08}px)` }}>
          <img src="/assets/portrait.jpeg" alt="Pratham Bhilare" className="hero-img"/>
          <div className="hero-fade"/>
        </div>

        {/* Hero copy */}
        <div className="hero-body">
          <p className="hero-label">MS Management of Technology · ASU 2026</p>
          <h1 className="hero-name">Pratham<br/>Bhilare.</h1>
          <p className="hero-titles">Project Manager&nbsp;·&nbsp;Product Manager</p>
          <p className="hero-tagline">
            I build roadmaps that ship,<br/>
            strategies that convert,<br/>
            and models that answer.
          </p>
          <div className="hero-actions">
            <button className="btn-solid" onClick={() => go(secProj)}>View Projects</button>
            <a href="/assets/pratham_Bhilare_Resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">Download Resume</a>
            <button className="btn-text" onClick={() => go(secContact)}>Get in touch ›</button>
          </div>
          <p className="hero-avail"><span className="avail-dot"/>Open to full-time roles · Tempe, AZ · Open to relocation</p>
        </div>

        <div className="hero-scroll-cue">
          <div className="scroll-bar"/><span>Scroll</span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({length:2}).map((_,k) => (
            <span key={k}>{["Project Manager","Product Manager","Operations","Process Improvement","Open to Relocation"].map((t,i) => <span key={i}>{t}<b>✦</b></span>)}</span>
          ))}
        </div>
      </div>

      <section className="proof" aria-label="Highlights">
        <div className="proof-inner">
          <dl className="proof-stats">
            {[
              { n:"3.83",   l:"GPA, MS Management of Technology at ASU" },
              { n:"6",      l:"customer personas built from 2 rounds of interviews for Journey Air" },
              { n:"$250K",  l:"customer portal planned: 48 tasks, 210-day critical path" },
              { n:"20.34%", l:"solar panel efficiency, up from 18.22%, published in IJERT" },
            ].map((s,i) => (
              <div key={i} className="proof-stat">
                <dt className="proof-n">{s.n}</dt>
                <dd className="proof-l">{s.l}</dd>
              </div>
            ))}
          </dl>
          <p className="proof-logos"><span>Experience &amp; projects with</span>Tata Power<i aria-hidden="true">·</i>Honeywell Aerospace (ASU sponsored project)<i aria-hidden="true">·</i>Arizona State University<i aria-hidden="true">·</i>Integrated Travel</p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          ABOUT — word-by-word text reveal (Apple style)
      ════════════════════════════════════════════════════ */}
      <section ref={secAbout} className="section about-section">
        <div className={`s-wrap ${aboutOn?"in":""}`}>

          {/* Large word-reveal statement — the Apple signature */}
          <div className="about-statement">
            <p className="reveal-text">
              <WordReveal text="I've always been interested in one question: why do some systems perform better than others?" />
            </p>
            <p className="reveal-text" style={{ marginTop:"1.2em" }}>
              <WordReveal text="That curiosity led me into manufacturing, operations, and project execution — where small process gaps create major inefficiencies in cost, quality, and delivery. Instead of just identifying problems, I focus on improving them." />
            </p>
            <p className="reveal-text" style={{ marginTop:"1.2em" }}>
              <WordReveal text="My experience spans process optimisation, systems thinking, product development, and cross-functional project coordination across both academic and industry environments." />
            </p>
          </div>

          {/* Experience */}
          <h3 className="sub-head">Experience</h3>
          <div className="exp-list">
            {EXPERIENCE.map((e,i) => (
              <div key={i} className={`exp-card ${openExp===i?"exp-open":""}`} style={{ transitionDelay:`${i*0.07}s` }}>
                <button className="exp-trigger" aria-expanded={openExp===i} onClick={() => setOpenExp(openExp===i?null:i)}>
                  <div className="exp-tl">
                    <span className="exp-period">{e.period}</span>
                    <span className="exp-co">{e.company}</span>
                    <span className="exp-role">{e.role} · {e.location}</span>
                  </div>
                  <span aria-hidden="true" className={`exp-chev ${openExp===i?"open":""}`}>+</span>
                </button>
                {openExp===i && (
                  <div className="exp-expand">
                    {e.courses && <div className="exp-meta-row"><span className="exp-meta-k">Courses</span><span className="exp-meta-v">{e.courses}</span></div>}
                    <ul className="exp-bullets">{e.points.map((pt,j) => <li key={j}>{pt}</li>)}</ul>
                    <div className="exp-meta-row"><span className="exp-meta-k">Tools</span><span className="exp-meta-v">{e.tools}</span></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Education */}
          <h3 className="sub-head" style={{ marginTop:64 }}>Education</h3>
          <div className="edu-table">
            {EDUCATION.map((e,i) => (
              <div key={i} className="edu-row" style={{ transitionDelay:`${0.3+i*0.07}s` }}>
                <span className="edu-period">{e.period}</span>
                <div className="edu-body">
                  <span className="edu-inst">{e.institution}</span>
                  <span className="edu-deg">{e.degree}</span>
                  <span className="edu-detail">{e.detail}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          PROJECTS — staggered slide-up (Apple product grid)
      ════════════════════════════════════════════════════ */}
      <section ref={secProj} className="section proj-section">
        <div className={`s-wrap ${projOn?"in":""}`}>
          <div className="s-chip">Selected Work</div>
          <h2 className="s-h2">{PROJECTS.length} projects.<br/><span className="h2-dim">Measured results.</span></h2>
          <p className="s-sub">Graduate coursework and applied projects at ASU. Figures labelled &ldquo;projected&rdquo; are modelled estimates. Tap a project for scope, deliverables, and tools.</p>

          <h3 className="sub-head feat-head">Featured case studies</h3>
          <div className="feat-grid">
            {[0,1,2].map(i => { const p = PROJECTS[i]; return (
              <button key={i} className="feat-card" onClick={() => openProject(i)} aria-label={`Open ${p.title} details`}>
                <span className="feat-cat">{p.category}</span>
                <span className="feat-kpi">{p.kpi}</span>
                <span className="feat-kpi-l">{p.kpiLabel}</span>
                <span className="feat-title">{p.title}</span>
                <span className="feat-sum">{p.summary}</span>
                <span className="feat-more">View details <span aria-hidden="true">→</span></span>
              </button>
            ); })}
          </div>

          <h3 className="sub-head feat-head">All projects</h3>
          <div className="proj-list">
            {PROJECTS.map((p,i) => (
              <div key={i} id={`proj-${i}`} className={`proj-row ${projOn?"prow-in":""} ${openProj===i?"prow-open":""}`}
                style={{ transitionDelay:`${i*0.055}s` }}>
                <button className="proj-trigger" aria-expanded={openProj===i} onClick={() => setOpenProj(openProj===i?null:i)}>
                  <span className="pt-n">{p.n}</span>
                  <div className="pt-mid">
                    <span className="pt-title">{p.title}</span>
                    <span className="pt-cat">{p.category}</span>
                    <span className="pt-metric-m"><strong>{p.kpi}</strong> {p.kpiLabel}</span>
                  </div>
                  <span className="pt-kpi"><span className="pt-kpi-num">{p.kpi}</span><span className="pt-kpi-label">{p.kpiLabel}</span></span>
                  <span aria-hidden="true" className={`pt-icon ${openProj===i?"open":""}`}>+</span>
                </button>
                {openProj===i && (
                  <div className="proj-body">
                    <div className="pb-kpi-block">
                      <span className="pb-kpi-num">{p.kpi}</span>
                      <span className="pb-kpi-desc">{p.kpiLabel}</span>
                    </div>
                    <p className="pb-org">{p.org}</p>
                    {p.link && <a className="pb-link" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel ?? "View live app ↗"}</a>}
                    <p className="pb-summary">{p.summary}</p>
                    <div className="pb-label">Key Deliverables</div>
                    <ul className="pb-bullets">{p.deliverables.map((d,j) => <li key={j}>{d}</li>)}</ul>
                    <div className="pb-label">Tools & Frameworks</div>
                    <div className="pb-tools">{p.tools.map((t,j) => <span key={j} className="pb-tool">{t}</span>)}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          SKILLS — scale-in grid (Apple spec table style)
      ════════════════════════════════════════════════════ */}
      <section ref={secSkills} className="section skills-section">
        <div className={`s-wrap ${skillsOn?"in":""}`}>
          <div className="s-chip">PM Toolkit</div>
          <h2 className="s-h2">Built for delivery.<br/><span className="h2-dim">Proven in the field.</span></h2>

          <div className="skills-grid">
            {SKILLS.map((s,i) => (
              <div key={i} className={`skill-card ${skillsOn?"sk-in":""}`} style={{ transitionDelay:`${i*0.08}s` }}>
                <div className="skill-area">{s.area}</div>
                <div className="skill-tags">
                  {s.tags.map((t,j) => (
                    <span key={j} className={`skill-tag ${skillsOn?"tag-in":""}`}
                      style={{ transitionDelay:`${0.1+i*0.07+j*0.025}s` }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h3 className="sub-head" style={{ marginTop:64 }}>Certifications</h3>
          <div className="cert-table">
            {CERTS.map((c,i) => (
              <div key={i} className={`cert-row ${skillsOn?"cert-in":""}`} style={{ transitionDelay:`${0.4+i*0.07}s` }}>
                <span className="cert-check" aria-hidden="true">✓</span>
                <div className="cert-body">
                  <span className="cert-name">{c.name}</span>
                  <span className="cert-issuer">{c.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          RESEARCH
      ════════════════════════════════════════════════════ */}
      <section ref={secResearch} className="section">
        <div className={`s-wrap ${researchOn?"in":""}`}>
          <div className="s-chip">Research & Publications</div>
          <h2 className="s-h2">Academic work.<br/><span className="h2-dim">Real application.</span></h2>
          <div className="research-list">
            {RESEARCH.map((r,i) => (
              <div key={i} className={`research-card ${researchOn?"rc-in":""}`} style={{ transitionDelay:`${i*0.14}s` }}>
                <div className="rc-type">{r.type}</div>
                <div className="rc-venue">{r.venue}</div>
                <h3 className="rc-title">{r.title}</h3>
                {r.link && <a className="pb-link" href={r.link} target="_blank" rel="noreferrer">Read the paper ↗</a>}
                <p className="rc-abstract">{r.abstract}</p>
                <div className="rc-tags">{r.tags.map((t,j) => <span key={j} className="rc-tag">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          CONTACT
      ════════════════════════════════════════════════════ */}
      <section ref={secContact} className="section contact-section">
        <div className={`s-wrap contact-wrap ${contactOn?"in":""}`}>
          <div className="s-chip">Let&apos;s Talk</div>
          <h2 className="contact-h2">Open to<br/>new roles.</h2>
          <p className="contact-note">
            Seeking Project Manager and Product Manager roles, with a foundation in operations and analytics. Also open to project coordination, process, quality and supply chain roles in manufacturing, energy, semiconductors and data centers.
            Ready to own a roadmap, drive delivery, and build something worth shipping.
            Open to relocation from Tempe, AZ.
          </p>
          <div className="contact-grid">
            {[
              { label:"Email",    val:"pratham.bhilare1010@gmail.com", href:"mailto:pratham.bhilare1010@gmail.com", link:true },
              { label:"LinkedIn", val:"linkedin.com/in/prathambhilare", href:"https://www.linkedin.com/in/prathambhilare", link:true },
              { label:"GitHub",   val:"github.com/bhilarepratham",      href:"https://github.com/bhilarepratham",   link:true },
            ].map((c,i) => (
              <a key={i} href={c.href} target={c.href.startsWith("http")?"_blank":undefined}
                rel="noreferrer" className="contact-block">
                <div className="cb-label">{c.label}</div>
                <div className={`cb-val ${c.link?"cb-link":""}`}>{c.val}</div>
              </a>
            ))}
          </div>
          <div className="contact-actions">
            <a href="mailto:pratham.bhilare1010@gmail.com" className="btn-solid">Email Pratham</a>
            <a href="/assets/pratham_Bhilare_Resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">Download Resume</a>
            <a href="https://www.linkedin.com/in/prathambhilare" target="_blank" rel="noreferrer" className="btn-text">LinkedIn ›</a>
          </div>
        </div>
        <footer className="footer">
          <span>© Pratham Ankush Bhilare · Tempe, AZ</span>
          <span>MS Management of Technology · ASU · Open to full-time roles</span>
        </footer>
      </section>
      </main>

    </div>
  );
}
