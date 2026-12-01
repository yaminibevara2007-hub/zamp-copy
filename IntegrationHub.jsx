import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./IntegrationHub.css";

const INTEGRATIONS = [
  { id: "oracle", label: "ORACLE", x: 50, y: 10, cx: 50, cy: 27, delay: 0.0, mobile: true, accent: "#C74634" },
  { id: "sap", label: "SAP", x: 16, y: 20, cx: 34, cy: 33, delay: 0.4, mobile: true, accent: "#0FAAFF" },
  { id: "servicenow", label: "servicenow", x: 84, y: 20, cx: 66, cy: 33, delay: 0.8, mobile: true, accent: "#62D84E" },
  { id: "workday", label: "workday", x: 10, y: 52, cx: 30, cy: 50, delay: 1.2, mobile: false, accent: "#005CB9" },
  { id: "netsuite", label: "NetSuite", x: 90, y: 52, cx: 70, cy: 50, delay: 1.6, mobile: false, accent: "#1A4D80" },
  { id: "salesforce", label: "salesforce", x: 17, y: 82, cx: 34, cy: 67, delay: 0.6, mobile: true, accent: "#00A1E0" },
  { id: "coupa", label: "coupa", x: 50, y: 90, cx: 50, cy: 73, delay: 1.0, mobile: true, accent: "#0072CE" },
  { id: "stripe", label: "stripe", x: 83, y: 82, cx: 66, cy: 67, delay: 1.4, mobile: true, accent: "#635BFF" },
];

function BrandMark({ id, label, accent }) {
  if (id === "sap") {
    return (
      <span className="ihub-brand ihub-brand--sap">
        <svg viewBox="0 0 24 14" aria-hidden="true" className="ihub-svg-icon">
          <polygon points="0,0 24,0 18,14 0,14" fill="#008FD3" />
        </svg>
        <span>SAP</span>
      </span>
    );
  }
  if (id === "salesforce") {
    return (
      <span className="ihub-brand">
        <svg viewBox="0 0 28 20" aria-hidden="true" className="ihub-svg-icon">
          <path
            d="M11.6 3.5a5.2 5.2 0 0 1 9.5 1.8A4.2 4.2 0 0 1 23.5 13a4.3 4.3 0 0 1-3.8 4.3H6.8A4.4 4.4 0 0 1 5.4 8.7 4.8 4.8 0 0 1 11.6 3.5Z"
            fill="#00A1E0"
          />
        </svg>
        <span className="ihub-sublabel">salesforce</span>
      </span>
    );
  }
  if (id === "workday") {
    return (
      <span className="ihub-brand">
        <svg viewBox="0 0 24 14" aria-hidden="true" className="ihub-svg-icon">
          <path d="M3 11a9 9 0 0 1 18 0" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="ihub-sublabel" style={{ color: accent }}>workday</span>
      </span>
    );
  }
  return (
    <span className="ihub-brand">
      <span className="ihub-dot" style={{ backgroundColor: accent }} aria-hidden="true" />
      <span className="ihub-textlabel">{label}</span>
    </span>
  );
}

export default function IntegrationHub({ className = "" }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`ihub-stage ${className}`} aria-label="The Raise Labs enterprise integrations hub">
      {/* Curved SVG connection lines + glowing pulses */}
      <svg className="ihub-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ihubPulseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#873CF5" stopOpacity="0" />
            <stop offset="50%" stopColor="#873CF5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#5424B8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {INTEGRATIONS.map((node) => {
          const pathD = `M ${node.x} ${node.y} Q ${node.cx} ${node.cy} 50 50`;
          return (
            <g key={node.id} className={node.mobile ? "" : "ihub-desktop-only"}>
              <path d={pathD} className="ihub-line-base" />
              {!prefersReducedMotion && (
                <motion.path
                  d={pathD}
                  className="ihub-line-pulse"
                  stroke="url(#ihubPulseGrad)"
                  strokeDasharray="10 56"
                  initial={{ strokeDashoffset: 66 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "linear",
                    delay: node.delay,
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Central 3D rounded-square hub */}
      <motion.div
        className="ihub-center"
        animate={
          prefersReducedMotion
            ? {}
            : {
                boxShadow: [
                  "0 20px 44px rgba(84, 36, 184, 0.26), 0 0 0 0 rgba(135, 60, 245, 0.18), inset 0 1px 1px rgba(255, 255, 255, 0.35), inset 0 -12px 24px rgba(33, 22, 56, 0.65)",
                  "0 24px 56px rgba(135, 60, 245, 0.38), 0 0 28px 4px rgba(135, 60, 245, 0.24), inset 0 1px 2px rgba(255, 255, 255, 0.45), inset 0 -12px 24px rgba(33, 22, 56, 0.65)",
                  "0 20px 44px rgba(84, 36, 184, 0.26), 0 0 0 0 rgba(135, 60, 245, 0.18), inset 0 1px 1px rgba(255, 255, 255, 0.35), inset 0 -12px 24px rgba(33, 22, 56, 0.65)",
                ],
              }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="ihub-center-sheen" aria-hidden="true" />
        <svg className="ihub-center-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="14" y="16" width="36" height="11" rx="5.5" transform="skewX(-14)" fill="rgba(255,255,255,0.95)" />
          <rect x="18" y="36" width="36" height="11" rx="5.5" transform="skewX(-14)" fill="rgba(255,255,255,0.72)" />
        </svg>
        <span className="ihub-center-label">THE RAISE LABS</span>
      </motion.div>

      {/* Floating circular integration nodes */}
      {INTEGRATIONS.map((node) => (
        <motion.div
          key={node.id}
          className={`ihub-node ${node.mobile ? "" : "ihub-desktop-only"}`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ x: "-50%", y: "-50%" }}
          animate={
            prefersReducedMotion
              ? { x: "-50%", y: "-50%" }
              : {
                  x: "-50%",
                  y: ["-50%", "calc(-50% - 6px)", "-50%"],
                }
          }
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: node.delay,
          }}
          whileHover={
            prefersReducedMotion
              ? {}
              : {
                  scale: 1.1,
                  boxShadow: "0 12px 28px rgba(84, 36, 184, 0.2)",
                  borderColor: "#c4b5fd",
                }
          }
        >
          <BrandMark id={node.id} label={node.label} accent={node.accent} />
        </motion.div>
      ))}
    </div>
  );
}
