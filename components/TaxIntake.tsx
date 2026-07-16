"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CircleHelp,
  FileText,
  Landmark,
  LogIn,
  Menu,
  Plus,
  Save,
  ShieldCheck,
  UploadCloud,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import { ChangeEvent, FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type FormData = Record<string, string | boolean | string[]>;

type Step = {
  short: string;
  title: string;
  eyebrow: string;
  description: string;
  icon: typeof UserRound;
};

const steps: Step[] = [
  { short: "Getting started", title: "Find a Tax Doctor", eyebrow: "Start", description: "Choose your Tax Doctor.", icon: UserRound },
  { short: "About you", title: "Primary taxpayer", eyebrow: "Personal details", description: "Enter your contact and identity information.", icon: UserRound },
  { short: "Household", title: "Household", eyebrow: "Family", description: "Add a spouse or dependents.", icon: UsersRound },
  { short: "Tax profile", title: "Tax profile", eyebrow: "Income", description: "Select your filing status and income sources.", icon: FileText },
  { short: "Deductions", title: "Deductions", eyebrow: "Expenses", description: "Add your qualifying expenses.", icon: Building2 },
  { short: "Refund & files", title: "Refund and documents", eyebrow: "Documents", description: "Add deposit details and tax documents.", icon: Landmark },
  { short: "Review", title: "Review and authorize", eyebrow: "Final step", description: "Review and submit your profile.", icon: ShieldCheck },
];

const initialData: FormData = {
  taxDoctor: "", referral: "", firstName: "", lastName: "", email: "", phone: "",
  dob: "", ssn: "", ipPin: "", address: "", city: "", state: "", zip: "",
  married: "no", spouseName: "", dependents: "no", filingStatus: "", years: [],
  income: [], taxConcerns: [], deductions: [], bankName: "", accountType: "",
  accountNumber: "", routingNumber: "", legalFirstName: "", legalLastName: "", consent: false,
};

const incomeOptions = ["Wages (W-2)", "Independent contractor / gig income", "Business income (K-1)", "Unemployment", "Social Security", "Rental income", "Investments / crypto", "Retirement or pension"];
const concernOptions = ["Back taxes owed", "Unfiled prior-year returns", "IRS or state notices", "Payment plan", "Wage garnishment", "Tax lien or bank levy"];
const deductionOptions = ["Medical and dental", "Mortgage interest", "Property taxes", "Charitable donations", "State or local taxes", "Business expenses", "Education expenses", "Other"];

function BrandHeader({ onLogoClick, inForm }: { onLogoClick: () => void; inForm: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className={`site-header ${inForm ? "site-header--form" : ""}`}>
      <button className="brand" onClick={onLogoClick} aria-label="America's Tax Doctor home">
        <Image src="/atd.avif" alt="America's Tax Doctor" width={154} height={59} priority />
      </button>
      <nav className="header-nav" aria-label="Main navigation">
        <a href="https://www.americastaxdr.com/">Home</a>
        <a href="https://www.americastaxdr.com/tax-preparation">Tax &amp; Accounting</a>
        <a href="https://www.americastaxdr.com/business-formation">Business Services</a>
        <a href="https://www.americastaxdr.com/join-atd">Become a Tax Doctor</a>
        <span className="active-nav">Tax Profile</span>
      </nav>
      <a className="login-link" href="https://www.americastaxdr.com/login"><LogIn size={18} /> Log In</a>
      <button className="mobile-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      {menuOpen ? <nav className="mobile-nav" aria-label="Mobile navigation"><a href="https://www.americastaxdr.com/">Home</a><a href="https://www.americastaxdr.com/tax-preparation">Tax &amp; Accounting</a><a href="https://www.americastaxdr.com/business-formation">Business Services</a><a href="https://www.americastaxdr.com/join-atd">Become a Tax Doctor</a><span>Tax Profile</span><a href="https://www.americastaxdr.com/login"><LogIn size={17} /> Log In</a></nav> : null}
    </header>
  );
}

function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <main className="welcome-shell">
      <BrandHeader onLogoClick={() => undefined} inForm={false} />
      <section className="welcome-hero">
        <Image className="hero-image" src="/eagle.png" alt="Bald eagle flying above clouds with the American flag" fill priority sizes="100vw" />
        <div className="hero-wash" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow"><span /> Tax profile intake</span>
          <h1>Complete Your<br /><em>Tax Profile.</em></h1>
          <p>Choose your Tax Doctor and upload your tax documents.</p>
          <div className="hero-actions">
            <button className="primary-button hero-button" onClick={onStart}>Start tax profile <ArrowRight size={18} /></button>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, name, value, onChange, type = "text", placeholder, required, hint, autoComplete, inputMode }: {
  label: string; name: string; value: string; onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  type?: string; placeholder?: string; required?: boolean; hint?: string; autoComplete?: string; inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
}) {
  return (
    <label className="field">
      <span>{label}{required ? <b aria-hidden="true">*</b> : null}</span>
      <input name={name} value={value} onChange={onChange} type={type} placeholder={placeholder} required={required} autoComplete={autoComplete} inputMode={inputMode} />
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

function SelectField({ label, name, value, onValueChange, options, required }: {
  label: string; name: string; value: string; onValueChange: (name: string, value: string) => void; options: string[]; required?: boolean;
}) {
  return (
    <div className="field select-field">
      <span>{label}{required ? <b>*</b> : null}</span>
      <Select value={value} onValueChange={(next) => onValueChange(name, next)} required={required}>
        <SelectTrigger aria-label={label}><SelectValue placeholder="Select an option" /></SelectTrigger>
        <SelectContent>{options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
}

function DateField({ label, value, onChange, required }: { label: string; value: string; onChange: (value: string) => void; required?: boolean }) {
  return <div className="field"><span>{label}{required ? <b>*</b> : null}</span><DatePicker value={value} onChange={onChange} /></div>;
}

function Choice({ label, name, checked, onChange, type = "checkbox", value = label }: {
  label: string; name: string; checked: boolean; onChange: (e: ChangeEvent<HTMLInputElement>) => void; type?: "checkbox" | "radio"; value?: string;
}) {
  return <label className="choice"><input type={type} name={name} value={value} checked={checked} onChange={onChange} /><span className="choice-mark">{type === "checkbox" ? <Check size={13} /> : null}</span><span>{label}</span></label>;
}

function Question({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return <fieldset className="question"><legend>{title}</legend>{hint ? <p className="question-hint">{hint}</p> : null}{children}</fieldset>;
}

function UploadBox({ title, description, required }: { title: string; description: string; required?: boolean }) {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <label className={`upload-box ${files.length ? "upload-box--complete" : ""}`}>
      <input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((file) => file.name))} />
      <span className="upload-icon">{files.length ? <CheckCircle2 size={23} /> : <UploadCloud size={23} />}</span>
      <span className="upload-copy"><strong>{files.length ? `${files.length} file${files.length > 1 ? "s" : ""} added` : title}{required ? <b>*</b> : null}</strong><small>{files.length ? files.join(", ") : description}</small></span>
      <span className="upload-action">{files.length ? "Change" : "Choose files"}</span>
    </label>
  );
}

function StepContent({ step, data, setData }: { step: number; data: FormData; setData: React.Dispatch<React.SetStateAction<FormData>> }) {
  const setValue = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target;
    setData((current) => ({ ...current, [target.name]: target.type === "checkbox" ? (target as HTMLInputElement).checked : target.value }));
  };
  const setField = (name: string, value: string) => setData((current) => ({ ...current, [name]: value }));
  const toggleArray = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked } = e.target;
    setData((current) => {
      const values = (current[name] as string[]) ?? [];
      return { ...current, [name]: checked ? [...values, value] : values.filter((item) => item !== value) };
    });
  };
  const str = (key: string) => data[key] as string;
  const arr = (key: string) => data[key] as string[];

  if (step === 0) return <div className="form-grid two-col"><SelectField label="Your Tax Doctor" name="taxDoctor" value={str("taxDoctor")} onValueChange={setField} options={["Help me find a Tax Doctor", "Dr. Alexis Morgan", "Dr. Cameron Smith", "I already have a Tax Doctor"]} required /><SelectField label="How did you hear about us?" name="referral" value={str("referral")} onValueChange={setField} options={["Referral from a friend", "Google search", "Social media", "Community event", "Returning client"]} /></div>;

  if (step === 1) return <div className="form-sections"><section><h3>Identity</h3><div className="form-grid two-col"><Field label="First name" name="firstName" value={str("firstName")} onChange={setValue} required autoComplete="given-name" /><Field label="Last name" name="lastName" value={str("lastName")} onChange={setValue} required autoComplete="family-name" /><DateField label="Date of birth" value={str("dob")} onChange={(value) => setField("dob", value)} required /><Field label="Social Security number" name="ssn" value={str("ssn")} onChange={setValue} placeholder="••• – •• – ••••" required /><Field label="IRS IP PIN" name="ipPin" value={str("ipPin")} onChange={setValue} placeholder="6-digit PIN" hint="Optional" /></div></section><section><h3>Contact</h3><div className="form-grid two-col"><Field label="Email address" name="email" value={str("email")} onChange={setValue} type="email" required autoComplete="email" /><Field label="Phone number" name="phone" value={str("phone")} onChange={setValue} type="tel" required autoComplete="tel" /></div></section><section><h3>Mailing address</h3><div className="form-grid two-col"><div className="full"><Field label="Street address" name="address" value={str("address")} onChange={setValue} required autoComplete="street-address" /></div><Field label="City" name="city" value={str("city")} onChange={setValue} required autoComplete="address-level2" /><Field label="State" name="state" value={str("state")} onChange={setValue} required autoComplete="address-level1" /><Field label="ZIP code" name="zip" value={str("zip")} onChange={setValue} required autoComplete="postal-code" /></div></section></div>;

  if (step === 2) return <div className="form-sections"><Question title="Are you married?"><div className="segmented"><Choice label="No" name="married" type="radio" value="no" checked={str("married") === "no"} onChange={setValue} /><Choice label="Yes" name="married" type="radio" value="yes" checked={str("married") === "yes"} onChange={setValue} /></div></Question>{str("married") === "yes" ? <section className="conditional"><h3>Spouse information</h3><div className="form-grid two-col"><Field label="Spouse’s full name" name="spouseName" value={str("spouseName")} onChange={setValue} required /><Field label="Spouse’s email" name="spouseEmail" value={str("spouseEmail")} onChange={setValue} type="email" /></div><label className="same-address"><input type="checkbox" /><span><Check size={13} /></span>Same mailing address as mine</label></section> : null}<Question title="Will you claim any dependents?"><div className="segmented"><Choice label="No" name="dependents" type="radio" value="no" checked={str("dependents") === "no"} onChange={setValue} /><Choice label="Yes" name="dependents" type="radio" value="yes" checked={str("dependents") === "yes"} onChange={setValue} /></div></Question>{str("dependents") === "yes" ? <section className="conditional"><h3>Dependent documents</h3><p>Upload Social Security cards, birth certificates, school or childcare records for each dependent.</p><UploadBox title="Add dependent documents" description="PDF, JPG or PNG • Up to 10 MB each" /></section> : null}</div>;

  if (step === 3) return <div className="form-sections"><div className="form-grid two-col"><Question title="Tax year(s)"><div className="choice-grid compact">{["2025", "2024", "2023", "2022"].map((item) => <Choice key={item} label={item} name="years" value={item} checked={arr("years").includes(item)} onChange={toggleArray} />)}</div></Question><SelectField label="Filing status" name="filingStatus" value={str("filingStatus")} onValueChange={setField} options={["Single", "Married filing jointly", "Married filing separately", "Head of household", "Qualifying surviving spouse"]} required /></div><Question title="What were your sources of income?" hint="Select all that apply."><div className="choice-grid two-col">{incomeOptions.map((item) => <Choice key={item} label={item} name="income" value={item} checked={arr("income").includes(item)} onChange={toggleArray} />)}</div></Question><Question title="Tax concerns" hint="Optional"><div className="choice-grid two-col">{concernOptions.map((item) => <Choice key={item} label={item} name="taxConcerns" value={item} checked={arr("taxConcerns").includes(item)} onChange={toggleArray} />)}</div></Question></div>;

  if (step === 4) return <div className="form-sections"><Question title="Expenses paid" hint="Select a category and enter the total."><div className="deduction-list">{deductionOptions.map((item) => { const selected = arr("deductions").includes(item); return <div className={`deduction-row ${selected ? "selected" : ""}`} key={item}><Choice label={item} name="deductions" value={item} checked={selected} onChange={toggleArray} />{selected ? <div className="money-input"><span>$</span><input aria-label={`${item} amount`} inputMode="decimal" placeholder="0.00" /></div> : null}</div>;})}</div></Question><button type="button" className="text-button"><Plus size={16} /> Add expense</button></div>;

  if (step === 5) return <div className="form-sections"><section><div className="section-heading"><div><h3>Direct deposit</h3></div><span className="optional-tag">Optional</span></div><div className="form-grid two-col"><Field label="Bank name" name="bankName" value={str("bankName")} onChange={setValue} /><SelectField label="Account type" name="accountType" value={str("accountType")} onValueChange={setField} options={["Checking", "Savings"]} /><Field label="Routing number" name="routingNumber" value={str("routingNumber")} onChange={setValue} inputMode="numeric" /><Field label="Account number" name="accountNumber" value={str("accountNumber")} onChange={setValue} inputMode="numeric" /></div></section><section><h3>Tax documents</h3><div className="upload-stack"><UploadBox title="Taxpayer identification" description="Driver’s license, passport, or state-issued ID" required /><UploadBox title="Income and tax documents" description="W-2, 1099, K-1, IRS notices and related documents" required /><UploadBox title="Other supporting documents" description="Receipts, statements, and any other helpful files" /></div></section></div>;

  return <div className="form-sections"><section className="summary-section"><h3>Profile summary</h3><dl><div><dt>Taxpayer</dt><dd>{str("firstName") || "Not provided"} {str("lastName")}</dd></div><div><dt>Tax year(s)</dt><dd>{arr("years").join(", ") || "Not selected"}</dd></div><div><dt>Filing status</dt><dd>{str("filingStatus") || "Not selected"}</dd></div><div><dt>Income types</dt><dd>{arr("income").length ? `${arr("income").length} selected` : "None selected"}</dd></div></dl></section><section><h3>Taxpayer Responsibility & Authorization</h3><div className="legal-copy"><p>I certify that the information and documentation provided to America’s Tax Doctor is accurate and complete to the best of my knowledge. I authorize ATD to use the information submitted to prepare my federal and/or state tax returns and understand that I will review the completed return before filing.</p><p>I understand that I remain responsible for the accuracy of the information provided and for applicable preparation fees.</p></div><div className="form-grid two-col"><Field label="Legal first name" name="legalFirstName" value={str("legalFirstName")} onChange={setValue} required /><Field label="Legal last name" name="legalLastName" value={str("legalLastName")} onChange={setValue} required /></div><label className="consent"><input type="checkbox" name="consent" checked={Boolean(data.consent)} onChange={setValue} required /><span><Check size={14} /></span><p>I have read and agree to the authorization above. <b>*</b></p></label></section></div>;
}

export function TaxIntake() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [saved, setSaved] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("atd-tax-profile");
    if (stored) {
      try { setData({ ...initialData, ...JSON.parse(stored) }); } catch { /* Ignore invalid drafts. */ }
    }
  }, []);

  const progress = useMemo(() => Math.round(((step + 1) / steps.length) * 100), [step]);
  const current = steps[step];

  const saveDraft = () => {
    window.localStorage.setItem("atd-tax-profile", JSON.stringify(data));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const next = (event: FormEvent) => {
    event.preventDefault();
    saveDraft();
    if (step < steps.length - 1) { setStep((value) => value + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else setSubmitted(true);
  };

  if (!started) return <Welcome onStart={() => setStarted(true)} />;

  if (submitted) return <main className="completion-page"><BrandHeader onLogoClick={() => { setStarted(false); setSubmitted(false); }} inForm /><section className="completion-content"><span className="completion-icon"><Check size={31} /></span><span className="eyebrow">Profile submitted</span><h1>You’re all set.</h1><p>Your tax profile has been received. A Tax Doctor will review your information and contact you if anything else is needed.</p><div className="completion-meta"><div><strong>What happens next</strong><span>Document review within 1–2 business days</span></div><div><strong>Need help?</strong><span>support@americastaxdr.com</span></div></div><button className="primary-button" onClick={() => { setSubmitted(false); setStep(0); setStarted(false); }}>Return home <ArrowRight size={18} /></button></section></main>;

  return (
    <main className="intake-page">
      <BrandHeader onLogoClick={() => setStarted(false)} inForm />
      <div className="mobile-progress"><div><span>Step {step + 1} of {steps.length}</span><strong>{current.short}</strong></div><span>{progress}%</span><div className="mobile-progress-track"><i style={{ width: `${progress}%` }} /></div></div>
      <div className="intake-layout">
        <aside className="step-sidebar">
          <div className="sidebar-heading"><span>Your tax profile</span><strong>{progress}% complete</strong></div>
          <div className="sidebar-progress"><i style={{ width: `${progress}%` }} /></div>
          <ol>{steps.map((item, index) => { const Icon = item.icon; return <li key={item.short} className={`${index === step ? "active" : ""} ${index < step ? "done" : ""}`}><button type="button" onClick={() => index <= step ? setStep(index) : undefined} aria-current={index === step ? "step" : undefined}><span className="step-icon">{index < step ? <Check size={16} /> : <Icon size={17} />}</span><span><small>Step {index + 1}</small><strong>{item.short}</strong></span></button></li>; })}</ol>
          <div className="sidebar-help" id="help"><CircleHelp size={19} /><div><strong>Need a hand?</strong><a href="mailto:support@americastaxdr.com">Contact our support team</a></div></div>
        </aside>
        <section className="form-workspace">
          <div className="form-topline"><span className="eyebrow">{current.eyebrow}</span><button type="button" className="save-button" onClick={saveDraft}>{saved ? <Check size={16} /> : <Save size={16} />}{saved ? "Draft saved" : "Save "}</button></div>
          <div className="form-intro"><h1>{current.title}</h1><p>{current.description}</p></div>
          <form onSubmit={next}>
            <StepContent step={step} data={data} setData={setData} />
            <footer className="form-actions">
              <button type="button" className="back-button" onClick={() => step > 0 ? setStep((value) => value - 1) : setStarted(false)}><ArrowLeft size={17} /> {step === 0 ? "Back to welcome" : "Back"}</button>
              <button type="submit" className="primary-button">{step === steps.length - 1 ? "Submit profile" : "Continue"} <ArrowRight size={17} /></button>
            </footer>
          </form>
        </section>
      </div>
    </main>
  );
}
