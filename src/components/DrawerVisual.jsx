function ArchitectureDiagram({ title, badge, nodes, edges }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface/85 p-5 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ash pb-3 mb-3 border-b border-hairline">
        <span>{title}</span>
        <span className="duotone-text font-semibold">{badge}</span>
      </div>

      <svg
        viewBox="0 0 440 230"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <filter id="nodeGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="6"
              floodColor="#000000"
              floodOpacity="0.65"
            />
          </filter>
          <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="accentNodeFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.28)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0.14)" />
          </linearGradient>
          <linearGradient id="accentNodeStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* Animated Dashed Edges + Live Traveling Data Packets */}
        {edges.map((e, idx) => {
          const from = nodes[e.from];
          const to = nodes[e.to];
          const x1 = from.x + from.w / 2;
          const y1 = from.y + from.h / 2;
          const x2 = to.x + to.w / 2;
          const y2 = to.y + to.h / 2;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 + (e.curve || 0);
          const pathD = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
          const dotColor = idx % 2 === 0 ? '#22d3ee' : '#8b5cf6';
          const dur = `${2.1 + (idx % 3) * 0.45}s`;
          const begin = `${(idx * 0.38).toFixed(2)}s`;

          return (
            <g key={`${e.from}-${e.to}-${idx}`}>
              <path
                d={pathD}
                fill="none"
                stroke={idx % 2 === 0 ? 'rgba(139,92,246,0.75)' : 'rgba(34,211,238,0.65)'}
                strokeWidth="1.75"
                strokeDasharray="6 6"
              />
              <circle r="4.2" fill={dotColor} filter="url(#dotGlow)">
                <animateMotion
                  dur={dur}
                  begin={begin}
                  repeatCount="indefinite"
                  path={pathD}
                />
              </circle>
            </g>
          );
        })}

        {/* 3D-Elevated Rounded Architecture Nodes */}
        {nodes.map((node, i) => (
          <g key={`${node.label}-${i}`} filter="url(#nodeGlow)">
            {/* Subtle 3D bottom extrusion ledge */}
            <rect
              x={node.x}
              y={node.y + 4}
              width={node.w}
              height={node.h}
              rx="12"
              fill={node.accent ? 'rgba(109, 40, 217, 0.55)' : 'rgba(30, 34, 52, 0.9)'}
            />
            {/* Top face */}
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="12"
              fill={node.accent ? 'url(#accentNodeFill)' : '#121524'}
              stroke={node.accent ? 'url(#accentNodeStroke)' : 'rgba(215, 224, 255, 0.24)'}
              strokeWidth={node.accent ? '1.6' : '1.15'}
            />
            {/* Subtle glass rim highlight */}
            <line
              x1={node.x + 14}
              y1={node.y + 1}
              x2={node.x + node.w - 14}
              y2={node.y + 1}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.9"
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + (node.sub ? node.h / 2 - 3 : node.h / 2 + 4)}
              textAnchor="middle"
              fill="#fafbff"
              fontSize={node.small ? '10.5' : '11.5'}
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
            {node.sub && (
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 + 12}
                textAnchor="middle"
                fill={node.accent ? '#67e8f9' : '#aeb8d8'}
                fontSize="8.8"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.sub}
              </text>
            )}
          </g>
        ))}
      </svg>

      <div className="mt-2 pt-2.5 border-t border-hairline/70 flex items-center justify-between font-mono text-[10px] text-dim">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-2 animate-pulse" />
          Live data-flow topology
        </span>
        <span>{nodes.length} nodes · {edges.length} links</span>
      </div>
    </div>
  );
}

const diagrams = {
  'smart-canteen': {
    title: 'Real-Time Canteen Topology',
    badge: '~24.8% ↓ Waste',
    nodes: [
      { x: 18, y: 18, w: 124, h: 48, label: '4 Role Portals', sub: 'Student · KDS' },
      { x: 298, y: 18, w: 124, h: 48, label: 'Razorpay UPI', sub: 'GST + PDF Bills' },
      { x: 145, y: 92, w: 150, h: 48, label: 'Node + Socket.io', sub: 'Sub-sec sync', accent: true },
      { x: 38, y: 168, w: 152, h: 46, label: 'MongoDB Atlas', sub: 'Atomic tokens' },
      { x: 250, y: 168, w: 152, h: 46, label: 'Gemini AI Engine', sub: 'BoM forecasting' },
    ],
    edges: [
      { from: 0, to: 2, curve: -12 },
      { from: 1, to: 2, curve: -12 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  barpos: {
    title: 'POS & Mobile Architecture',
    badge: '54 REST APIs',
    nodes: [
      { x: 20, y: 20, w: 132, h: 48, label: 'React Native', sub: '11-screen APK' },
      { x: 288, y: 20, w: 132, h: 48, label: 'STOMP WS', sub: 'Live bar updates' },
      { x: 142, y: 92, w: 156, h: 48, label: 'Spring Boot 3', sub: 'JWT + Pess. Lock', accent: true },
      { x: 46, y: 168, w: 154, h: 46, label: 'PostgreSQL', sub: 'Flyway + Neon' },
      { x: 240, y: 168, w: 154, h: 46, label: 'Docker + JUnit', sub: 'Render deploy' },
    ],
    edges: [
      { from: 0, to: 2, curve: -10 },
      { from: 1, to: 2, curve: -10 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  campushire: {
    title: 'Placement Portal Topology',
    badge: '26 Prisma Models',
    nodes: [
      { x: 20, y: 20, w: 130, h: 48, label: 'React 18 UI', sub: 'Student & Admin' },
      { x: 290, y: 20, w: 130, h: 48, label: 'Gemini 1.5 Flash', sub: 'ATS 60+ skills' },
      { x: 140, y: 92, w: 160, h: 48, label: 'Express + Prisma', sub: 'JWT + Zod API', accent: true },
      { x: 42, y: 168, w: 156, h: 46, label: 'PostgreSQL', sub: '26 models' },
      { x: 242, y: 168, w: 156, h: 46, label: 'HMAC-SHA256', sub: 'Signed CV + QR' },
    ],
    edges: [
      { from: 0, to: 2, curve: -12 },
      { from: 1, to: 2, curve: -12 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  'blood-bank': {
    title: 'Blood Bank Service Flow',
    badge: '8 Blood Groups',
    nodes: [
      { x: 22, y: 20, w: 128, h: 48, label: 'Donor Portal', sub: '90-day eligibility' },
      { x: 290, y: 20, w: 128, h: 48, label: 'Hospital Req.', sub: 'Stock checks' },
      { x: 138, y: 92, w: 164, h: 48, label: 'Spring Boot 3.3', sub: 'Security 6 · BCrypt', accent: true },
      { x: 44, y: 168, w: 152, h: 46, label: 'PostgreSQL', sub: 'JPA inventory' },
      { x: 244, y: 168, w: 152, h: 46, label: 'Spring Mail', sub: 'UUID reset token' },
    ],
    edges: [
      { from: 0, to: 2, curve: -12 },
      { from: 1, to: 2, curve: -12 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  apnaghar: {
    title: 'Cross-Platform Sync',
    badge: 'Firebase Hub',
    nodes: [
      { x: 34, y: 34, w: 152, h: 58, label: 'Android (Java)', sub: 'XML + Listings' },
      { x: 254, y: 34, w: 152, h: 58, label: 'Web (JS/HTML)', sub: 'Search & UI' },
      { x: 126, y: 144, w: 188, h: 58, label: 'Firebase Auth & DB', sub: 'Real-time sync', accent: true },
    ],
    edges: [
      { from: 0, to: 2, curve: 14 },
      { from: 1, to: 2, curve: 14 },
    ],
  },
  'insureverify-rag': {
    title: 'Guardrailed RAG Pipeline',
    badge: '17 pytest pass',
    nodes: [
      { x: 18, y: 20, w: 126, h: 48, label: 'BM25 Sparse', sub: 'Clause 4.2(b)' },
      { x: 296, y: 20, w: 126, h: 48, label: 'BGE-small Vec', sub: 'Pinecone hybrid' },
      { x: 138, y: 92, w: 164, h: 48, label: 'Pre-LLM Gate', sub: '0–1 score scale', accent: true },
      { x: 36, y: 168, w: 162, h: 46, label: 'Groq gpt-oss-120b', sub: 'LangChain LCEL' },
      { x: 242, y: 168, w: 162, h: 46, label: 'Citation Check', sub: 'Regex verdict' },
    ],
    edges: [
      { from: 0, to: 2, curve: -12 },
      { from: 1, to: 2, curve: -12 },
      { from: 2, to: 3, curve: 14 },
      { from: 3, to: 4, curve: 16 },
    ],
  },
  'agentic-assistant': {
    title: 'Voice-to-MCP Architecture',
    badge: '20+ pytest pass',
    nodes: [
      { x: 18, y: 20, w: 132, h: 48, label: 'Voice Engine', sub: 'Whisper + Piper' },
      { x: 290, y: 20, w: 132, h: 48, label: 'HITL Guard', sub: 'Approve / Edit' },
      { x: 138, y: 92, w: 164, h: 48, label: 'LangGraph Agent', sub: 'Gemini→Groq', accent: true },
      { x: 38, y: 168, w: 158, h: 46, label: 'SQLite WAL', sub: 'State memory' },
      { x: 244, y: 168, w: 158, h: 46, label: 'Custom MCP', sub: 'shell=False' },
    ],
    edges: [
      { from: 0, to: 2, curve: -12 },
      { from: 1, to: 2, curve: -12 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  'fintech-triage': {
    title: '6-Class NLP Triage Stack',
    badge: '0.8448 acc · 0.95ms',
    nodes: [
      { x: 20, y: 22, w: 136, h: 48, label: 'CFPB Corpus', sub: '619K+ scanned' },
      { x: 284, y: 22, w: 136, h: 48, label: '13.5K Clean', sub: 'Stratified split' },
      { x: 136, y: 92, w: 168, h: 48, label: '3 Model Tiers', sub: 'TF-IDF · DistilBERT', accent: true },
      { x: 42, y: 168, w: 152, h: 46, label: 'FastAPI Docker', sub: '/predict top-3' },
      { x: 246, y: 168, w: 152, h: 46, label: 'Streamlit UI', sub: 'Batch CSV route' },
    ],
    edges: [
      { from: 0, to: 1, curve: -16 },
      { from: 1, to: 2, curve: -10 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  'cnc-mlops': {
    title: 'Modular MLOps Pipeline',
    badge: '0.756 Test F1',
    nodes: [
      { x: 18, y: 20, w: 130, h: 48, label: 'MongoDB Atlas', sub: '10K AI4I rows' },
      { x: 292, y: 20, w: 130, h: 48, label: 'KS Drift Check', sub: 'YAML schema' },
      { x: 138, y: 92, w: 164, h: 48, label: 'MLflow + GridCV', sub: 'Grad. Boosting', accent: true },
      { x: 42, y: 168, w: 152, h: 46, label: 'Flask + Docker', sub: 'Real-time API' },
      { x: 246, y: 168, w: 152, h: 46, label: 'AWS S3 + CI', sub: 'GitHub Actions' },
    ],
    edges: [
      { from: 0, to: 1, curve: -14 },
      { from: 1, to: 2, curve: -10 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  'nyc-taxi': {
    title: 'Anomaly & RCA Topology',
    badge: '5.54% MAPE',
    nodes: [
      { x: 18, y: 20, w: 132, h: 48, label: '12.86M Trips', sub: 'Postgres 6 views' },
      { x: 290, y: 20, w: 132, h: 48, label: 'LightGBM', sub: 'vs 10.51% base' },
      { x: 132, y: 92, w: 176, h: 48, label: '3-Detector RCA', sub: 'MAD · IsoForest', accent: true },
      { x: 40, y: 168, w: 158, h: 46, label: 'Storm Attribution', sub: '90.1% Manhattan' },
      { x: 242, y: 168, w: 158, h: 46, label: 'FastAPI + CI', sub: '61 pytest pass' },
    ],
    edges: [
      { from: 0, to: 1, curve: -14 },
      { from: 0, to: 2, curve: -8 },
      { from: 1, to: 2, curve: -8 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  'mandi-analytics': {
    title: 'Agri ETL & BI Pipeline',
    badge: '2.52× Price Swing',
    nodes: [
      { x: 20, y: 22, w: 134, h: 48, label: 'Agmarknet', sub: '737K+ raw rows' },
      { x: 286, y: 22, w: 134, h: 48, label: 'Pandas ETL', sub: '10 pytest checks' },
      { x: 136, y: 92, w: 168, h: 48, label: 'Star Schema', sub: '28.7K · 108 mkts', accent: true },
      { x: 44, y: 168, w: 152, h: 46, label: 'SQL Windows', sub: '2σ shock detect' },
      { x: 244, y: 168, w: 152, h: 46, label: 'Power BI DAX', sub: '3-page dash' },
    ],
    edges: [
      { from: 0, to: 1, curve: -14 },
      { from: 1, to: 2, curve: -10 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
  'ecommerce-bi': {
    title: 'E-Commerce BI Flow',
    badge: '20.47M BRL',
    nodes: [
      { x: 20, y: 22, w: 134, h: 48, label: '5 Datasets', sub: '118K+ merged' },
      { x: 286, y: 22, w: 134, h: 48, label: '99.4K Orders', sub: 'Pandas cleaned' },
      { x: 140, y: 92, w: 160, h: 48, label: 'PostgreSQL KPI', sub: 'SQL analytics', accent: true },
      { x: 42, y: 168, w: 156, h: 46, label: '4-Page Power BI', sub: 'Dynamic DAX' },
      { x: 242, y: 168, w: 156, h: 46, label: 'Key Insights', sub: '76.7% card · SP' },
    ],
    edges: [
      { from: 0, to: 1, curve: -14 },
      { from: 1, to: 2, curve: -10 },
      { from: 2, to: 3, curve: 14 },
      { from: 2, to: 4, curve: 14 },
    ],
  },
};

export default function DrawerVisual({ projectId }) {
  const cfg = diagrams[projectId];
  if (!cfg) return null;
  return (
    <ArchitectureDiagram
      title={cfg.title}
      badge={cfg.badge}
      nodes={cfg.nodes}
      edges={cfg.edges}
    />
  );
}
