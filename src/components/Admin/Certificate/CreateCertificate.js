// CreateCertificate.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";
import "./Certificate.css";
import "./CreateCertificate.css";
import { FaArrowLeft } from "react-icons/fa";

const CANDIDATES = [
  "Capt. James Ashworth",
  "Lt. Priya Venkataraman",
  "Eng. Tariq Al-Mansouri",
  "Cmdr. Sofia Reyes",
  "Officer Liam Nguyen",
  "Capt. Amara Osei",
  "Lt. Cmdr. Ivan Petrov",
  "Eng. Mei-Ling Zhou",
  "Officer Daniel Ferreira",
  "Capt. Aisha Balogun",
];

const TEMPLATES = [
  { id: 1, label: "Achievement",          desc: "Admiralty Commission Certificate"         },
  { id: 2, label: "Competency",           desc: "Navigator Competency Certificate"         },
  { id: 3, label: "Safety Training",      desc: "Maritime Safety Training Certificate"     },
];

const CreateCertificate = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [selectedCandidate, setSelectedCandidate] = useState("");

  const handleSubmit = () => {
    alert("Certificate submitted!");
  };
  const handleReset = () => {
    setSelectedTemplate(1);
    setSelectedCandidate("");
  };
  const handleCancel = () => navigate(-1);

  return (
    <div className="ta-layout-wrapper">
      <Sidebar />
      <div className="ta-main-wrapper">
        <Header />
        <div className="ta-content-area">
          <div className="cert-wrapper">

            {/* Page Header */}
            <div className="cert-header">
              <button className="btn-back mb-2" onClick={() => navigate(-1)}>
                <FaArrowLeft /> Back
              </button>
              <h2>Certifications</h2>
              <p>Issue and preview certificates for your candidates.</p>
            </div>

            {/* Two-column layout */}
            <div className="cc-two-col">

              {/* ── LEFT: Form ── */}
              <div className="cc-form-panel">
                <h3 className="cc-form-title">Create a new certification</h3>

                {/* Certificate type */}
                <div className="cc-field-group">
                  <label className="cc-label">Certificate type</label>
                  <select
                    className="cc-select"
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(Number(e.target.value))}
                  >
                    {TEMPLATES.map((t) => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                </div>

                {/* Candidate */}
                <div className="cc-field-group">
                  <label className="cc-label">Candidate</label>
                  <select
                    className="cc-select"
                    value={selectedCandidate}
                    onChange={(e) => setSelectedCandidate(e.target.value)}
                  >
                    <option value="">Select candidate</option>
                    {CANDIDATES.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>

                {/* Info note */}
                <div className="cc-info-box">
                  Please confirm the details on the right before submitting. Once issued, the
                  certificate will be sent to the candidate.
                </div>

                {/* Actions */}
                <div className="cc-actions">
                  <button className="cc-btn-submit" onClick={handleSubmit}>Submit</button>
                  <button className="cc-btn-reset"  onClick={handleReset}>Reset</button>
                  <button className="cc-btn-cancel" onClick={handleCancel}>Cancel</button>
                </div>
              </div>

              {/* ── RIGHT: Preview ── */}
              <div className="cc-preview-panel">
                <div className="cc-preview-label">Template preview</div>
                <div className="cc-preview-frame">
                  {selectedTemplate === 1 && <Template1 candidate={selectedCandidate} />}
                  {selectedTemplate === 2 && <Template2 candidate={selectedCandidate} />}
                  {selectedTemplate === 3 && <Template3 candidate={selectedCandidate} />}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   TEMPLATE 1  —  Admiralty Commission / Achievement
───────────────────────────────────────────── */
const Template1 = ({ candidate }) => (
  <div className="cc-cert cert-1">
    <div className="cert-1-inner">

      {/* Corner ornaments */}
      <div className="cert-1-corner tl">
        <svg viewBox="0 0 22 22"><polyline points="0,22 0,0 22,0" stroke="#C9A84C" strokeWidth="1.5" fill="none"/></svg>
      </div>
      <div className="cert-1-corner tr">
        <svg viewBox="0 0 22 22"><polyline points="22,22 22,0 0,0" stroke="#C9A84C" strokeWidth="1.5" fill="none"/></svg>
      </div>
      <div className="cert-1-corner bl">
        <svg viewBox="0 0 22 22"><polyline points="0,0 0,22 22,22" stroke="#C9A84C" strokeWidth="1.5" fill="none"/></svg>
      </div>
      <div className="cert-1-corner br">
        <svg viewBox="0 0 22 22"><polyline points="22,0 22,22 0,22" stroke="#C9A84C" strokeWidth="1.5" fill="none"/></svg>
      </div>

      {/* Top block */}
      <div className="cert-1-top">
        <div className="cert-1-title">International Maritime Authority</div>
        <div className="cert-1-anchor-icon">⚓</div>
        <div className="cert-1-heading">Certificate of<br/>Naval Commission</div>
      </div>

      {/* Body */}
      <div className="cert-1-body-block">
        <div className="cert-1-body-text">
          This is to certify that the officer named hereinafter<br/>
          has duly fulfilled all requirements set forth under<br/>
          maritime law and naval regulations
        </div>
        <div className="cert-1-name">
          {candidate || <span style={{ opacity: 0.45 }}>— Recipient Name —</span>}
        </div>
        <div className="cert-1-body-text" style={{ marginTop: 6 }}>
          is hereby commissioned as<br/>
          <span className="cert-1-rank">Master Mariner — Class I</span><br/>
          with full authority to command ocean-going vessels
        </div>
      </div>

      {/* Footer */}
      <div className="cert-1-footer">
        <div className="cert-1-sig-block">
          <div className="cert-1-sig-line"/>
          <div className="cert-1-sig-label">Harbour Master</div>
        </div>
        <div className="cert-1-seal">
          <div className="cert-1-seal-text">MARITIME<br/>AUTHORITY<br/>★ SEAL ★</div>
        </div>
        <div className="cert-1-sig-block">
          <div className="cert-1-sig-line"/>
          <div className="cert-1-sig-label">Registrar General</div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="cert-1-wave">
        <svg width="100%" height="22" preserveAspectRatio="none">
          <path d="M0,12 Q60,2 120,12 T240,12 T360,12 T480,12 T600,12 T720,12" stroke="#C9A84C" strokeWidth="2" fill="none"/>
          <path d="M0,18 Q60,8 120,18 T240,18 T360,18 T480,18 T600,18 T720,18" stroke="#C9A84C" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   TEMPLATE 2  —  Navigator Competency
───────────────────────────────────────────── */
const Template2 = ({ candidate }) => (
  <div className="cc-cert cert-2">
    {/* Header bar */}
    <div className="cert-2-header">
      <div className="cert-2-logo-area">
        <div className="cert-2-logo-circle">⛵</div>
        <div>
          <div className="cert-2-org">Marine Training Board</div>
          <div className="cert-2-org-sub">Seafarer Certification Division</div>
        </div>
      </div>
      <div className="cert-2-cert-no">MTB/NAV/2024-0387</div>
    </div>

    {/* Dashed stripe */}
    <div className="cert-2-stripe"/>

    {/* Body */}
    <div className="cert-2-body-area">
      <div className="cert-2-certifies">Certifies that</div>
      <div className="cert-2-type">
        Officer of the Watch —<br/>Navigation Competency
      </div>
      <div className="cert-2-recipient-label">Awarded to</div>
      <div className="cert-2-recipient">
        {candidate || <span style={{ opacity: 0.4 }}>— Recipient Name —</span>}
      </div>
      <div className="cert-2-desc">
        Has successfully completed all mandatory training requirements and demonstrated
        proficiency in COLREGS, chart work, electronic navigation systems, and passage
        planning as required under STCW Convention Regulation II/1.
      </div>
      <div className="cert-2-badges">
        <span className="cert-2-badge">STCW Compliant</span>
        <span className="cert-2-badge">COLREGS</span>
        <span className="cert-2-badge">ECDIS Certified</span>
        <span className="cert-2-badge">Radar / ARPA</span>
      </div>

      <div className="cert-2-footer">
        <div>
          <div className="cert-2-date-label">Issue date</div>
          <div className="cert-2-date-val">15 March 2024</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="cert-2-sig">Cmdr. R. Ishikawa</div>
          <div className="cert-2-sig-under">Director of Certification</div>
        </div>
      </div>
    </div>

    {/* Right accent bar */}
    <div className="cert-2-accent-bar"/>
  </div>
);

/* ─────────────────────────────────────────────
   TEMPLATE 3  —  Maritime Safety Training
───────────────────────────────────────────── */
const Template3 = ({ candidate }) => (
  <div className="cc-cert cert-3">
    {/* Watermark */}
    <div className="cert-3-watermark">SAFETY</div>

    {/* Top red band */}
    <div className="cert-3-topband">
      <div className="cert-3-topband-txt">Maritime Safety &amp; Survival Training Authority</div>
      <div className="cert-3-topband-txt">Reg. No. MSSA/2024/1157</div>
    </div>

    {/* Main area */}
    <div className="cert-3-main-body">
      {/* Sidebar */}
      <div className="cert-3-sidebar">
        <div className="cert-3-sidebar-icon">⚡</div>
        <div className="cert-3-sidebar-divider"/>
        <div className="cert-3-sidebar-text">Safety &amp; Survival</div>
        <div className="cert-3-sidebar-divider"/>
        <div className="cert-3-sidebar-icon">🔱</div>
      </div>

      {/* Content */}
      <div className="cert-3-content">
        <div className="cert-3-eyebrow">Certificate of Achievement</div>
        <div className="cert-3-main-title">
          Basic Safety Training<br/>&amp; Sea Survival
        </div>

        <div className="cert-3-divider-line">
          <span className="cert-3-diamond">◆</span>
        </div>

        <div className="cert-3-awarded">This certificate is proudly awarded to</div>
        <div className="cert-3-holder">
          {candidate || <span style={{ opacity: 0.4, fontSize: "14px" }}>— Recipient Name —</span>}
        </div>

        <div className="cert-3-desc">
          Having successfully completed the prescribed modules in Personal Survival
          Techniques, Fire Prevention &amp; Firefighting, Elementary First Aid, and
          Personal Safety &amp; Social Responsibilities in accordance with STCW Code
          Section A-VI/1.
        </div>

        <div className="cert-3-modules">
          <span className="cert-3-mod">PST</span>
          <span className="cert-3-mod">Fire &amp; Firefighting</span>
          <span className="cert-3-mod">First Aid</span>
          <span className="cert-3-mod">Social Responsibility</span>
        </div>

        <div className="cert-3-bottom">
          <div>
            <div className="cert-3-sig-area">Dr. Elena Petrov</div>
            <div className="cert-3-sig-sub">Chief Training Officer</div>
            <div className="cert-3-valid">Valid until: March 2029</div>
          </div>
          <div className="cert-3-qr">QR</div>
        </div>
      </div>
    </div>
  </div>
);

export default CreateCertificate;