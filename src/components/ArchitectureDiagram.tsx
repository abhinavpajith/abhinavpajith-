"use client";

import React, { useState } from "react";
import { ProjectItem } from "@/data/portfolioData";

interface Props {
  type: ProjectItem["diagramType"];
}

export default function ArchitectureDiagram({ type }: Props) {
  const [selectedAgent, setSelectedAgent] = useState<string>("Flight Agent");

  if (type === "fmcw-radar") {
    const stages = [
      "Radar Signal Input",
      "Signal Processing",
      "1D / 2D FFT",
      "Range-Doppler Map",
      "CFAR",
      "Target Detection",
    ];
    return (
      <div className="space-y-5">
        <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
          <p className="font-mono text-xs text-sky-400 mb-4">
            FMCW RADAR HARDWARE SIGNAL-PROCESSING PIPELINE (ZCU104)
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {stages.map((stage, idx) => (
              <React.Fragment key={stage}>
                <div className="px-3 py-2 rounded-lg bg-slate-800 border border-sky-500/30 text-xs font-mono text-slate-100">
                  {stage}
                </div>
                {idx < stages.length - 1 && (
                  <span className="text-sky-400 font-mono text-sm">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Architecture A1 vs A2 Comparison */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <span className="font-mono text-[11px] font-semibold uppercase text-slate-500">
              Architecture A1 · Baseline
            </span>
            <h5 className="text-sm font-bold text-slate-900 mt-1">
              Five-Stage Mono-Channel Sequential Baseline
            </h5>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
              <li>• Sequential execution across radar processing stages</li>
              <li>• Established reference latency and resource profile</li>
              <li>• Stage-by-stage bottleneck characterisation</li>
            </ul>
          </div>
          <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4">
            <span className="font-mono text-[11px] font-semibold uppercase text-sky-700">
              Architecture A2 · Hardware Optimised
            </span>
            <h5 className="text-sm font-bold text-slate-900 mt-1">
              PIPELINE &amp; DATAFLOW Accelerated Architecture
            </h5>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
              <li>• Applied HLS PIPELINE and DATAFLOW optimisations</li>
              <li>• Concurrent task execution across AXI-Stream interfaces</li>
              <li>• ~2× faster computation &amp; &gt;90% reported resource efficiency</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (type === "handwritten-circuit") {
    const steps = [
      "Handwritten Circuit",
      "Image Processing",
      "Component Recognition",
      "Digital Circuit Representation",
      "LTSpice Simulation",
      "Hardware Validation (RPi GPIO)",
    ];
    return (
      <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
        <p className="font-mono text-xs text-sky-400 mb-4">
          VISION-TO-SILICON VALIDATION WORKFLOW
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, idx) => (
            <React.Fragment key={step}>
              <div className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-100">
                {step}
              </div>
              {idx < steps.length - 1 && (
                <span className="text-sky-400 font-mono text-sm">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (type === "bird-migration") {
    return (
      <div className="rounded-xl bg-slate-900 p-5 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-sky-400">
            GEOSPATIAL MIGRATION &amp; ENVIRONMENTAL MODEL WORKFLOW
          </p>
          <span className="font-mono text-[11px] text-slate-400">
            Barnacle Geese · Cartopy + MLP / Linear Regression
          </span>
        </div>

        {/* Stylised Cartopy Coordinate Trajectory Visual */}
        <svg
          viewBox="0 0 520 150"
          className="w-full h-auto rounded-lg bg-slate-950 border border-slate-800"
          role="img"
          aria-label="Reference versus predicted barnacle goose migration trajectory"
        >
          <line x1="0" y1="38" x2="520" y2="38" stroke="#1E293B" strokeDasharray="3 3" />
          <line x1="0" y1="75" x2="520" y2="75" stroke="#1E293B" strokeDasharray="3 3" />
          <line x1="0" y1="112" x2="520" y2="112" stroke="#1E293B" strokeDasharray="3 3" />
          <line x1="130" y1="0" x2="130" y2="150" stroke="#1E293B" strokeDasharray="3 3" />
          <line x1="260" y1="0" x2="260" y2="150" stroke="#1E293B" strokeDasharray="3 3" />
          <line x1="390" y1="0" x2="390" y2="150" stroke="#1E293B" strokeDasharray="3 3" />

          {/* Reference Trajectory */}
          <path
            d="M 45 118 Q 165 92, 265 68 T 475 30"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
          />
          {/* Predicted Trajectory */}
          <path
            d="M 45 120 Q 168 89, 268 66 T 475 32"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeDasharray="6 3"
          />

          <circle cx="45" cy="118" r="4" fill="#94A3B8" />
          <circle cx="475" cy="32" r="4" fill="#38BDF8" />

          <text x="16" y="20" fill="#64748B" fontSize="9" fontFamily="monospace">
            Lat / Lon Corridor (Cartopy Projection)
          </text>
          <text x="295" y="124" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            — Reference Migration Path
          </text>
          <text x="295" y="138" fill="#38BDF8" fontSize="9" fontFamily="monospace">
            -- Model Prediction (0.36% Lat / 0.97% Lon Err)
          </text>
        </svg>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-200">
          <span className="px-2.5 py-1.5 rounded bg-slate-800 border border-slate-700">
            Geospatial + Climate + RF Context
          </span>
          <span className="text-sky-400">→</span>
          <span className="px-2.5 py-1.5 rounded bg-slate-800 border border-slate-700">
            NumPy Preprocessing
          </span>
          <span className="text-sky-400">→</span>
          <span className="px-2.5 py-1.5 rounded bg-slate-800 border border-slate-700">
            MLP &amp; Linear Regression
          </span>
          <span className="text-sky-400">→</span>
          <span className="px-2.5 py-1.5 rounded bg-slate-800 border border-sky-500/40">
            Cartopy Trajectory Evaluation
          </span>
        </div>
      </div>
    );
  }

  if (type === "esp32-gesture") {
    const steps = [
      "Hand Gesture",
      "APDS-9960 Sensor",
      "I²C Bus",
      "ESP32 Control Logic",
      "Home Appliance",
    ];
    return (
      <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
        <p className="font-mono text-xs text-sky-400 mb-4">
          CONTACTLESS EMBEDDED CONTROL PIPELINE (~1.1s LATENCY)
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, idx) => (
            <React.Fragment key={step}>
              <div className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-100">
                {step}
              </div>
              {idx < steps.length - 1 && (
                <span className="text-sky-400 font-mono text-sm">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (type === "viola-jones") {
    const steps = [
      "Image Input",
      "Viola-Jones Face Detection",
      "Authentication",
      "Attempt Counter (Max 3)",
      "Access Granted / Lockout",
    ];
    return (
      <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
        <p className="font-mono text-xs text-sky-400 mb-4">
          AUTHENTICATION &amp; 3-FAILURE LOCKOUT STATE FLOW
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, idx) => (
            <React.Fragment key={step}>
              <div className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-100">
                {step}
              </div>
              {idx < steps.length - 1 && (
                <span className="text-sky-400 font-mono text-sm">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (type === "payment-reconciliation") {
    const pipeline = [
      { stage: "Payment Gateway", detail: "Webhook events (e.g. ₹1,000 gross)" },
      { stage: "Webhook Ingestion", detail: "Payload parsing & structural validation" },
      { stage: "Kafka Producer & Topics", detail: "Partitioned high-throughput event stream" },
      { stage: "Consumer & Avro Validation", detail: "Schema IDs, idempotency, retries & DLQ" },
      { stage: "Apache Iceberg", detail: "Structured analytical table storage" },
      { stage: "Trino Query Engine", detail: "Distributed SQL ledger querying" },
      {
        stage: "Reconciliation Engine",
        detail: "Validates MDR & GST deductions vs. bank settlement (e.g. ₹976.40)",
      },
      {
        stage: "Classification Output",
        detail: "Matched Transactions / Exceptions / Manual Investigation",
      },
    ];
    return (
      <div className="rounded-xl bg-slate-900 p-5 border border-slate-800">
        <p className="font-mono text-xs text-sky-400 mb-4">
          END-TO-END STREAMING PAYMENT RECONCILIATION ARCHITECTURE
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {pipeline.map((item, idx) => (
            <div
              key={item.stage}
              className="rounded-lg bg-slate-800/90 border border-slate-700 p-3 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-sky-400 mb-1">
                <span>STAGE 0{idx + 1}</span>
                {idx < pipeline.length - 1 && <span>→</span>}
              </div>
              <p className="text-xs font-semibold text-white">{item.stage}</p>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "entity-resolution") {
    return (
      <div className="rounded-xl bg-slate-900 p-5 border border-slate-800 space-y-4">
        <p className="font-mono text-xs text-sky-400">
          BEFORE &amp; AFTER: FRAGMENTED CREDIT BUREAU RECORDS → UNIFIED BORROWER PROFILE
        </p>
        <div className="grid md:grid-cols-11 gap-3 items-center">
          {/* Before */}
          <div className="md:col-span-4 space-y-2">
            <div className="p-2.5 rounded-lg bg-slate-800 border border-amber-500/30 text-xs font-mono text-slate-200">
              <span className="text-amber-400 block text-[10px]">BUREAU PULL A</span>
              &quot;R. K. Sharma · 12 MG Rd, Blr&quot;
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800 border border-amber-500/30 text-xs font-mono text-slate-200">
              <span className="text-amber-400 block text-[10px]">BUREAU PULL B</span>
              &quot;Rajesh Kumar Sharma · #12 M.G. Road, Bengaluru&quot;
            </div>
          </div>

          {/* Processing Middle */}
          <div className="md:col-span-3 flex flex-col items-center justify-center text-center p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="font-mono text-[11px] text-sky-400">
              Normalisation + Blocking
            </span>
            <span className="text-slate-400 text-xs my-1">↓</span>
            <span className="font-mono text-[11px] text-slate-200">
              RapidFuzz Similarity &amp; Probabilistic Thresholds
            </span>
            <span className="text-slate-400 text-xs my-1">↓</span>
            <span className="font-mono text-[10px] text-emerald-400">
              Match / Non-Match / Review
            </span>
          </div>

          {/* After */}
          <div className="md:col-span-4 p-3.5 rounded-lg bg-slate-800 border border-emerald-500/40 text-xs font-mono text-slate-100 space-y-1">
            <span className="text-emerald-400 block text-[10px]">
              UNIFIED BORROWER PROFILE
            </span>
            <p className="font-semibold">Canonical ID: BOR-10492</p>
            <p className="text-slate-300">Rajesh Kumar Sharma</p>
            <p className="text-[11px] text-slate-400">
              Lineage linked: Pull A + Pull B
            </p>
          </div>
        </div>
      </div>
    );
  }

  // multi-agent-travel
  const agents: Record<string, string> = {
    "Destination Agent":
      "Recommends destinations, evaluates user preferences, and identifies attractions.",
    "Flight Agent":
      "Researches flight options, evaluates schedules, and compares available routes.",
    "Hotel Agent":
      "Identifies accommodation, compares location suitability, and checks budget fit.",
    "Budget Agent":
      "Tracks estimated expenditure, evaluates total costs, and flags budget conflicts.",
    "Weather Agent":
      "Retrieves destination weather forecasts and identifies weather-related constraints.",
    "Visa Agent":
      "Researches visa and entry requirements and flags documentation considerations.",
    "Food Agent":
      "Identifies suitable restaurants and food options matching user dietary preferences.",
    "Activities Agent":
      "Recommends experiences and organises sightseeing options across itinerary days.",
    "Packing Agent":
      "Generates packing recommendations tailored to weather and planned activities.",
    "Safety Agent":
      "Identifies travel precautions and destination-specific safety considerations.",
    "Local Transport Agent":
      "Evaluates local mobility options and transit between itinerary stops.",
  };

  return (
    <div className="rounded-xl bg-slate-900 p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs text-sky-400">
          HUB-AND-SPOKE MULTI-AGENT ORCHESTRATION (CLICK ANY AGENT TO INSPECT)
        </p>
        <span className="font-mono text-[11px] text-slate-400">
          1 Coordinator + 11 Specialist Agents
        </span>
      </div>

      {/* Central Coordinator Banner */}
      <div className="rounded-xl bg-sky-500/15 border border-sky-400/40 p-3.5 text-center">
        <p className="font-mono text-xs font-bold text-sky-300">
          CENTRAL HUB: TRAVEL COORDINATOR AGENT
        </p>
        <p className="text-xs text-slate-300 mt-1">
          Shared Travel State · Parallel Task Delegation · Cross-Agent Conflict Resolution · Human-in-the-Loop Validation
        </p>
      </div>

      {/* Interactive 11 Specialist Agents Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {Object.keys(agents).map((agentName) => {
          const active = selectedAgent === agentName;
          return (
            <button
              key={agentName}
              type="button"
              onClick={() => setSelectedAgent(agentName)}
              className={`px-2.5 py-2 rounded-lg text-left font-mono text-[11px] border transition-all ${
                active
                  ? "bg-sky-500 text-slate-950 font-semibold border-sky-400"
                  : "bg-slate-800 text-slate-200 border-slate-700 hover:border-sky-500/40"
              }`}
            >
              {agentName}
            </button>
          );
        })}
      </div>

      {/* Selected Agent Detail */}
      <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong className="text-sky-400 font-mono">{selectedAgent}:</strong>{" "}
          {agents[selectedAgent]}
        </span>
      </div>

      {/* Workflow Footer */}
      <div className="text-[11px] font-mono text-slate-400 pt-1">
        Workflow: User Requirements → Travel Coordinator → Parallel Agent Execution → Output Validation → Itinerary Consolidation → Final Travel Plan
      </div>
    </div>
  );
}
