"use client";

import React from "react";
import { ProjectItem } from "@/data/portfolioData";

interface ArchitectureDiagramProps {
  type: ProjectItem["diagramType"];
}

function DiagramShell({
  label,
  badge,
  children,
}: {
  label: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.09] overflow-hidden shadow-[0_6px_24px_rgba(18,18,18,0.04)]">
      {/* Top Light Editorial Header Bar */}
      <div className="px-4 py-2.5 bg-white border-b border-black/[0.07] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#E84C22]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#121212]">
            {label}
          </span>
        </div>
        <span className="rounded-full bg-[#E84C22]/10 border border-[#E84C22]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#E84C22]">
          {badge}
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="p-3 sm:p-5 overflow-x-auto bg-[#FAF8F6]">{children}</div>
    </div>
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="arrow-vermilion"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#E84C22" />
      </marker>
      <marker
        id="arrow-ink"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#52525B" />
      </marker>
    </defs>
  );
}

export function ArchitectureDiagram({ type }: ArchitectureDiagramProps) {
  switch (type) {
    case "payment-reconciliation":
      return (
        <DiagramShell
          label="System Architecture · Event-Driven Reconciliation"
          badge="KAFKA · AVRO · ICEBERG · TRINO"
        >
          <svg
            viewBox="0 0 840 250"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="Payment Reconciliation Distributed Architecture Diagram"
          >
            <ArrowDefs />

            {/* Top Row: Ingestion & Streaming */}
            <rect x="16" y="24" width="165" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="32" y="47" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">01 · INGESTION</text>
            <text x="32" y="66" fill="#121212" fontSize="13" fontWeight="700">Gateway Webhooks</text>
            <text x="32" y="83" fill="#52525B" fontSize="10.5">Payload parse &amp; validate</text>

            <line x1="181" y1="60" x2="225" y2="60" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="229" y="24" width="175" height="72" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="245" y="47" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">02 · STREAM BUS</text>
            <text x="245" y="66" fill="#121212" fontSize="13" fontWeight="700">Apache Kafka</text>
            <text x="245" y="83" fill="#52525B" fontSize="10.5">Partitioned topics &amp; groups</text>

            <line x1="404" y1="60" x2="448" y2="60" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="452" y="24" width="175" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="468" y="47" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">03 · SCHEMA</text>
            <text x="468" y="66" fill="#121212" fontSize="13" fontWeight="700">Apache Avro</text>
            <text x="468" y="83" fill="#52525B" fontSize="10.5">Schema IDs &amp; evolution</text>

            <line x1="627" y1="60" x2="665" y2="60" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="669" y="24" width="155" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="685" y="47" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">04 · LAKEHOUSE</text>
            <text x="685" y="66" fill="#121212" fontSize="13" fontWeight="700">Apache Iceberg</text>
            <text x="685" y="83" fill="#52525B" fontSize="10.5">ACID analytical tables</text>

            {/* Downward Arrow from Iceberg to Trino */}
            <line x1="746" y1="96" x2="746" y2="144" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            {/* Bottom Row: DLQ, Bank Settlements & Trino Engine */}
            <rect x="229" y="148" width="225" height="74" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="245" y="171" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">RELIABILITY &amp; FAULT ISOLATION</text>
            <text x="245" y="190" fill="#121212" fontSize="12.5" fontWeight="700">Idempotency + Retries + DLQ</text>
            <text x="245" y="207" fill="#52525B" fontSize="10.5">Duplicate suppression &amp; supervisor loop</text>

            <line x1="316" y1="96" x2="316" y2="144" stroke="#52525B" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-ink)" />

            <rect x="520" y="148" width="304" height="74" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.8" />
            <text x="536" y="171" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">05 · TRINO + SQL RECONCILIATION ENGINE</text>
            <text x="536" y="190" fill="#121212" fontSize="13" fontWeight="700">Gateway vs. Bank Settlement Audit</text>
            <text x="536" y="207" fill="#52525B" fontSize="10.5">MDR &amp; GST deduction modeling • Exception flags</text>
          </svg>
        </DiagramShell>
      );

    case "fmcw-radar":
      return (
        <DiagramShell
          label="Hardware Architecture · Xilinx ZCU104 FPGA Pipeline"
          badge="HLS PIPELINE / DATAFLOW · AXI-STREAM"
        >
          <svg
            viewBox="0 0 840 230"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="FPGA Range-Doppler Processing Architecture Diagram"
          >
            <ArrowDefs />

            <rect x="16" y="26" width="155" height="76" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="30" y="48" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">INPUT</text>
            <text x="30" y="67" fill="#121212" fontSize="13" fontWeight="700">FMCW Beat Data</text>
            <text x="30" y="84" fill="#52525B" fontSize="10.5">AXI-Stream frames</text>

            <line x1="171" y1="64" x2="215" y2="64" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="219" y="26" width="175" height="76" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="233" y="48" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">STAGE 01 · HLS IP</text>
            <text x="233" y="67" fill="#121212" fontSize="13" fontWeight="700">1D Range FFT</text>
            <text x="233" y="84" fill="#52525B" fontSize="10.5">Target distance bins</text>

            <line x1="394" y1="64" x2="438" y2="64" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="442" y="26" width="175" height="76" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="456" y="48" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">STAGE 02 · HLS IP</text>
            <text x="456" y="67" fill="#121212" fontSize="13" fontWeight="700">2D Doppler FFT</text>
            <text x="456" y="84" fill="#52525B" fontSize="10.5">Relative velocity map</text>

            <line x1="617" y1="64" x2="661" y2="64" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="665" y="26" width="159" height="76" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="679" y="48" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">STAGE 03 · DETECT</text>
            <text x="679" y="67" fill="#121212" fontSize="13" fontWeight="700">CFAR Threshold</text>
            <text x="679" y="84" fill="#52525B" fontSize="10.5">Adaptive target peaks</text>

            {/* Bottom Comparison Strip */}
            <rect x="16" y="136" width="396" height="68" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="32" y="159" fill="#52525B" fontSize="10" fontFamily="monospace" fontWeight="700">ARCHITECTURE A1 · SEQUENTIAL BASELINE</text>
            <text x="32" y="179" fill="#121212" fontSize="12.5" fontWeight="600">5-Stage Mono-Channel Reference Latency Profile</text>

            <rect x="428" y="136" width="396" height="68" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="444" y="159" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">ARCHITECTURE A2 · PIPELINE + DATAFLOW OPTIMISED</text>
            <text x="444" y="179" fill="#121212" fontSize="12.5" fontWeight="700">~2× Faster Execution • &gt;90% Resource Efficiency (ZCU104)</text>
          </svg>
        </DiagramShell>
      );

    case "entity-resolution":
      return (
        <DiagramShell
          label="Data Pipeline · 7-Stage Borrower Identity Linkage"
          badge="RAPIDFUZZ · POSTGRESQL · FASTAPI"
        >
          <svg
            viewBox="0 0 840 220"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="Borrower Entity Resolution Workflow Diagram"
          >
            <ArrowDefs />

            <rect x="16" y="24" width="175" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="30" y="46" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">01–02 · CLEAN</text>
            <text x="30" y="65" fill="#121212" fontSize="13" fontWeight="700">Ingest &amp; Normalise</text>
            <text x="30" y="82" fill="#52525B" fontSize="10.5">Name, address &amp; token rules</text>

            <line x1="191" y1="60" x2="233" y2="60" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="237" y="24" width="175" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="251" y="46" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">03 · INDEX</text>
            <text x="251" y="65" fill="#121212" fontSize="13" fontWeight="700">Candidate Blocking</text>
            <text x="251" y="82" fill="#52525B" fontSize="10.5">Avoids O(n²) all-pairs</text>

            <line x1="412" y1="60" x2="454" y2="60" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="458" y="24" width="175" height="72" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="472" y="46" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">04–05 · SCORE</text>
            <text x="472" y="65" fill="#121212" fontSize="13" fontWeight="700">Fuzzy &amp; Probabilistic</text>
            <text x="472" y="82" fill="#52525B" fontSize="10.5">RapidFuzz attribute weights</text>

            <line x1="633" y1="60" x2="671" y2="60" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="675" y="24" width="149" height="72" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="689" y="46" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">06–07 · STORE</text>
            <text x="689" y="65" fill="#121212" fontSize="13" fontWeight="700">Unified Profile</text>
            <text x="689" y="82" fill="#52525B" fontSize="10.5">PostgreSQL + FastAPI</text>

            {/* Three Classification Outcomes */}
            <rect x="16" y="132" width="256" height="60" rx="12" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.5" />
            <text x="32" y="156" fill="#E84C22" fontSize="11" fontFamily="monospace" fontWeight="700">MATCH (HIGH CONFIDENCE)</text>
            <text x="32" y="174" fill="#121212" fontSize="11.5">Merged cluster with full source lineage</text>

            <rect x="292" y="132" width="256" height="60" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.15" strokeWidth="1.5" />
            <text x="308" y="156" fill="#121212" fontSize="11" fontFamily="monospace" fontWeight="700">MANUAL REVIEW QUEUE</text>
            <text x="308" y="174" fill="#52525B" fontSize="11.5">Borderline pairs flagged for audit</text>

            <rect x="568" y="132" width="256" height="60" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.15" strokeWidth="1.5" />
            <text x="584" y="156" fill="#52525B" fontSize="11" fontFamily="monospace" fontWeight="700">NON-MATCH</text>
            <text x="584" y="174" fill="#52525B" fontSize="11.5">Preserved as distinct borrower entities</text>
          </svg>
        </DiagramShell>
      );

    case "multi-agent-travel":
      return (
        <DiagramShell
          label="Agentic Architecture · Hub-and-Spoke LangGraph Orchestration"
          badge="12 AGENTS · SHARED STATE · HITL"
        >
          <svg
            viewBox="0 0 840 245"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="Multi-Agent Travel Planning Hub and Spoke Diagram"
          >
            <ArrowDefs />

            {/* Left Column: Logistics & Compliance */}
            <rect x="16" y="24" width="225" height="90" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="32" y="47" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">LOGISTICS &amp; COMPLIANCE (4)</text>
            <text x="32" y="67" fill="#121212" fontSize="12.5" fontWeight="700">Flight • Hotel • Transport • Visa</text>
            <text x="32" y="85" fill="#52525B" fontSize="10.5">Live tool calling &amp; Playwright checks</text>

            {/* Left Column Bottom: Context & Experience */}
            <rect x="16" y="132" width="225" height="90" rx="12" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="32" y="155" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">EXPERIENCE &amp; CONSTRAINTS (7)</text>
            <text x="32" y="175" fill="#121212" fontSize="12.5" fontWeight="700">Budget • Weather • Safety • Food</text>
            <text x="32" y="193" fill="#52525B" fontSize="10.5">Destination • Activities • Packing</text>

            {/* Bidirectional Arrows to Central Hub */}
            <line x1="241" y1="69" x2="295" y2="96" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />
            <line x1="241" y1="177" x2="295" y2="148" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            {/* Central Hub */}
            <rect x="299" y="54" width="250" height="136" rx="16" fill="#FFF7F5" stroke="#E84C22" strokeWidth="2" />
            <text x="317" y="80" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">CENTRAL HUB · LANGGRAPH</text>
            <text x="317" y="102" fill="#121212" fontSize="15" fontWeight="700">Travel Coordinator Agent</text>
            <text x="317" y="123" fill="#52525B" fontSize="11">• Typed shared state across 11 agents</text>
            <text x="317" y="141" fill="#52525B" fontSize="11">• Budget &amp; schedule conflict resolution</text>
            <text x="317" y="159" fill="#52525B" fontSize="11">• MCP connectors &amp; parallel dispatch</text>

            <line x1="549" y1="122" x2="599" y2="122" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            {/* Right Output: Human-in-the-loop & Final Itinerary */}
            <rect x="603" y="54" width="221" height="136" rx="16" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.16" strokeWidth="1.5" />
            <text x="621" y="80" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">VALIDATION &amp; OUTPUT</text>
            <text x="621" y="102" fill="#121212" fontSize="14" fontWeight="700">Conflict-Checked Plan</text>
            <text x="621" y="124" fill="#52525B" fontSize="11">Human-in-the-loop approval</text>
            <text x="621" y="142" fill="#52525B" fontSize="11">Unified day-by-day schedule</text>
            <text x="621" y="160" fill="#52525B" fontSize="11">Verified budget allocation</text>
          </svg>
        </DiagramShell>
      );

    case "handwritten-circuit":
      return (
        <DiagramShell
          label="CV + Hardware Pipeline · Sketch to Physical GPIO Verification"
          badge="91.6%+ RECOGNITION · 97.6% HW MATCH"
        >
          <svg
            viewBox="0 0 840 190"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="Handwritten Circuit Recognition and Hardware Validation Diagram"
          >
            <ArrowDefs />

            <rect x="16" y="34" width="175" height="114" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="32" y="58" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">01 · OPENCV</text>
            <text x="32" y="79" fill="#121212" fontSize="13.5" fontWeight="700">Sketch Segmentation</text>
            <text x="32" y="99" fill="#52525B" fontSize="11">Adaptive thresholding,</text>
            <text x="32" y="115" fill="#52525B" fontSize="11">contours &amp; node extraction</text>

            <line x1="191" y1="91" x2="233" y2="91" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="237" y="34" width="180" height="114" rx="14" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="253" y="58" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">02 · ML CLASSIFIER</text>
            <text x="253" y="79" fill="#121212" fontSize="13.5" fontWeight="700">Symbol Recognition</text>
            <text x="253" y="99" fill="#52525B" fontSize="11">Python ML model identifies</text>
            <text x="253" y="115" fill="#121212" fontSize="11" fontWeight="600">&gt;91.6% accuracy</text>

            <line x1="417" y1="91" x2="459" y2="91" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="463" y="34" width="175" height="114" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="479" y="58" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">03 · SIMULATION</text>
            <text x="479" y="79" fill="#121212" fontSize="13.5" fontWeight="700">LTSpice Netlist</text>
            <text x="479" y="99" fill="#52525B" fontSize="11">Digital topology mapping &amp;</text>
            <text x="479" y="115" fill="#52525B" fontSize="11">node voltage benchmarks</text>

            <line x1="638" y1="91" x2="676" y2="91" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="680" y="34" width="144" height="114" rx="14" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="694" y="58" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">04 · HARDWARE</text>
            <text x="694" y="79" fill="#121212" fontSize="13.5" fontWeight="700">Raspberry Pi</text>
            <text x="694" y="99" fill="#52525B" fontSize="11">GPIO pin verification</text>
            <text x="694" y="115" fill="#121212" fontSize="11" fontWeight="600">97.6% match</text>
          </svg>
        </DiagramShell>
      );

    case "bird-migration":
      return (
        <DiagramShell
          label="ML Research Pipeline · Geospatial Trajectory Modeling"
          badge="COACONS 2025 · 0.36% LAT / 0.97% LON ERROR"
        >
          <svg
            viewBox="0 0 840 185"
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label="Bird Migration Prediction Pipeline Diagram"
          >
            <ArrowDefs />

            <rect x="16" y="32" width="180" height="112" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="32" y="56" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">01 · DATASET</text>
            <text x="32" y="77" fill="#121212" fontSize="13.5" fontWeight="700">Migration &amp; RF Logs</text>
            <text x="32" y="97" fill="#52525B" fontSize="11">Barnacle geese coordinates,</text>
            <text x="32" y="113" fill="#52525B" fontSize="11">climate &amp; RF exposure data</text>

            <line x1="196" y1="88" x2="238" y2="88" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="242" y="32" width="175" height="112" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="258" y="56" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">02 · NUMPY</text>
            <text x="258" y="77" fill="#121212" fontSize="13.5" fontWeight="700">Feature Scaling</text>
            <text x="258" y="97" fill="#52525B" fontSize="11">Spatial cleaning &amp;</text>
            <text x="258" y="113" fill="#52525B" fontSize="11">trajectory normalisation</text>

            <line x1="417" y1="88" x2="459" y2="88" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="463" y="32" width="180" height="112" rx="14" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="479" y="56" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">03 · MODELS</text>
            <text x="479" y="77" fill="#121212" fontSize="13.5" fontWeight="700">MLP &amp; Linear Reg.</text>
            <text x="479" y="97" fill="#121212" fontSize="11" fontWeight="600">0.36% Lat • 0.97% Lon error</text>
            <text x="479" y="113" fill="#52525B" fontSize="11">Coordinate trajectory fit</text>

            <line x1="643" y1="88" x2="681" y2="88" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="685" y="32" width="139" height="112" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="699" y="56" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">04 · CARTOPY</text>
            <text x="699" y="77" fill="#121212" fontSize="13.5" fontWeight="700">Geo Mapping</text>
            <text x="699" y="97" fill="#52525B" fontSize="11">Predicted vs. actual</text>
            <text x="699" y="113" fill="#52525B" fontSize="11">corridor overlays</text>
          </svg>
        </DiagramShell>
      );

    case "esp32-gesture":
      return (
        <DiagramShell
          label="Embedded Architecture · Contactless Optical Control"
          badge="~1.1S LATENCY · ~85% ACCURACY"
        >
          <svg
            viewBox="0 0 840 175"
            className="w-full min-w-[600px] h-auto select-none"
            role="img"
            aria-label="ESP32 Gesture Controlled Automation Diagram"
          >
            <ArrowDefs />

            <rect x="16" y="30" width="235" height="106" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="34" y="54" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">01 · OPTICAL SENSOR</text>
            <text x="34" y="76" fill="#121212" fontSize="14" fontWeight="700">APDS-9960 Gesture Module</text>
            <text x="34" y="97" fill="#52525B" fontSize="11">Directional IR hand-motion sensing</text>

            <line x1="251" y1="83" x2="303" y2="83" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />
            <text x="262" y="72" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">I²C</text>

            <rect x="307" y="30" width="235" height="106" rx="14" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="325" y="54" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">02 · MICROCONTROLLER</text>
            <text x="325" y="76" fill="#121212" fontSize="14" fontWeight="700">ESP32 (Embedded C)</text>
            <text x="325" y="97" fill="#52525B" fontSize="11">Threshold filtering &amp; state debounce</text>

            <line x1="542" y1="83" x2="594" y2="83" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="598" y="30" width="226" height="106" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="616" y="54" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">03 · ACTUATION</text>
            <text x="616" y="76" fill="#121212" fontSize="14" fontWeight="700">Appliance Switching</text>
            <text x="616" y="97" fill="#52525B" fontSize="11">~1.1s contactless relay control</text>
          </svg>
        </DiagramShell>
      );

    case "viola-jones":
    default:
      return (
        <DiagramShell
          label="Security Vision Pipeline · Viola-Jones + Lockout State Machine"
          badge="25 IMAGES / ~3S · 3-STRIKE LOCKOUT"
        >
          <svg
            viewBox="0 0 840 175"
            className="w-full min-w-[600px] h-auto select-none"
            role="img"
            aria-label="Face Authentication and Intruder Detection Diagram"
          >
            <ArrowDefs />

            <rect x="16" y="30" width="235" height="106" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="34" y="54" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">01 · HAAR CASCADE</text>
            <text x="34" y="76" fill="#121212" fontSize="14" fontWeight="700">Viola-Jones Detection</text>
            <text x="34" y="97" fill="#52525B" fontSize="11">Rapid facial region localisation</text>

            <line x1="251" y1="83" x2="303" y2="83" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="307" y="30" width="235" height="106" rx="14" fill="#FFF7F5" stroke="#E84C22" strokeWidth="1.6" />
            <text x="325" y="54" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">02 · VERIFICATION</text>
            <text x="325" y="76" fill="#121212" fontSize="14" fontWeight="700">Identity Match Check</text>
            <text x="325" y="97" fill="#52525B" fontSize="11">Compares against enrolled profile</text>

            <line x1="542" y1="83" x2="594" y2="83" stroke="#E84C22" strokeWidth="2" markerEnd="url(#arrow-vermilion)" />

            <rect x="598" y="30" width="226" height="106" rx="14" fill="#FFFFFF" stroke="#121212" strokeOpacity="0.14" strokeWidth="1.5" />
            <text x="616" y="54" fill="#E84C22" fontSize="10" fontFamily="monospace" fontWeight="700">03 · SECURITY STATE</text>
            <text x="616" y="76" fill="#121212" fontSize="14" fontWeight="700">3-Attempt Lockout</text>
            <text x="616" y="97" fill="#52525B" fontSize="11">Tracks failures &amp; flags intruders</text>
          </svg>
        </DiagramShell>
      );
  }
}

export default ArchitectureDiagram;