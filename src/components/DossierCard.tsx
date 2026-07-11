import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  GitBranch,
  Sliders,
  PlusCircle,
  FileText,
  Brain,
  Zap,
  Heart,
  TrendingUp,
  Cpu,
  RefreshCw,
  Info,
  Check,
  X,
  Target
} from "lucide-react";
import { SkillNode, UserProfile, SkillCategory } from "../types";

// Core initial skill graph nodes
const INITIAL_SKILLS: SkillNode[] = [
  // Soft Skills (Interpersonal / Cognitive)
  { id: "eq", label: "Emotional Intelligence", category: "soft", level: 85, description: "Perceive, control, and evaluate emotions in self and group dynamics.", connections: ["comms", "resilience"] },
  { id: "comms", label: "Empathic Dialogue", category: "soft", level: 78, description: "High-bandwidth interpersonal communication with multi-layered listening.", connections: ["negotiation"] },
  { id: "synthesis", label: "Creative Synthesis", category: "soft", level: 92, description: "Connecting divergent ideas across fields to synthesize novel systems.", connections: ["coding", "design"] },
  { id: "flexibility", label: "Cognitive Agility", category: "soft", level: 80, description: "Rapid shifting between distinct conceptual frameworks and contexts.", connections: ["synthesis", "resilience"] },

  // Hard Skills (Analytical / Technical)
  { id: "coding", label: "Algorithmic Systems", category: "hard", level: 88, description: "Architecture of high-performance logic engines and abstract modules.", connections: ["architecture"] },
  { id: "architecture", label: "Systems Architecture", category: "hard", level: 74, description: "Constructing robust, scalable, and decentralized information flows.", connections: ["data"] },
  { id: "data", label: "Data-driven Inference", category: "hard", level: 82, description: "Extracting semantic patterns and probabilistic forecasts from noise.", connections: [] },
  { id: "design", label: "Cybernetic Design", category: "hard", level: 86, description: "Interface ergonomics mapping complex information topologies beautifully.", connections: ["comms"] },

  // Practical Skills (Real-World Execution / Applied Grit)
  { id: "resilience", label: "Dynamic Resilience", category: "practical", level: 90, description: "Adapting state under high adversity while retaining core functionality.", connections: ["prototyping"] },
  { id: "prototyping", label: "Rapid Prototyping", category: "practical", level: 94, description: "Translating abstract architecture into working MVP products in hours.", connections: ["coding"] },
  { id: "negotiation", label: "Integrative Negotiation", category: "practical", level: 72, description: "Structuring positive-sum agreements in adversarial or zero-sum stakes.", connections: [] }
];

export default function DossierCard({ language = "zh" }: { language: "en" | "zh" }) {
  // Bilingual translation dictionary
  const t = {
    en: {
      digitalFile: "Digital File",
      skillGraph: "Skill Graph",
      dynamicNode: "Dynamic Node",
      cognitiveKey: "COGNITIVE KEY",
      quantumIndex: "QUANTUM INDEX",
      balanced: "BALANCED",
      editProfile: "Edit Profile Info",
      cancel: "Cancel",
      saveFile: "Save File",
      cognitiveMetrics: "Cognitive Distribution Metrics",
      humanSoft: "Human & Soft Skills",
      logicalHard: "Logical & Hard Skills",
      practicalApplied: "Practical & Applied",
      footnote: "Your digital dossier is fully connected to the skill graph nodes. Toggle the **Skill Graph** tab to explore links, dynamically drag nodes, and quantify individual skill vectors.",
      interactiveNetwork: "Interactive Skill Network",
      dragSelect: "Drag & Select Nodes",
      dragInstruction: "Nodes represent specific skill files. Drag elements to custom arrange your visual graph.",
      domainCategory: "DOMAIN",
      delete: "Delete",
      masteryLabel: "Quantified Mastery:",
      insertNode: "Insert Dynamic Skill Node",
      insertInstruction: "Expand everyone's dynamic digital file by compiling a brand-new skill node directly into the graph network.",
      labelName: "Skill Label Name",
      domainSelect: "Domain Category",
      initialLevel: "Initial Quantified Level",
      anchorLink: "Anchor Link Connection",
      anchorInstruction: "Choose an existing node to anchor this new capability and create structural knowledge dependencies.",
      capabilityDesc: "Capability Description",
      compileBtn: "Compile Node to Digital File",
      archiveText: "DYNAMIC SYNCHRONIZED ARCHIVE",
      stabilityText: "STABILITY: OPTIMAL",
      // Categories
      soft: "Soft (Cognitive/Human)",
      hard: "Hard (Logical/Systems)",
      practical: "Practical (Real-world Grit)",
      // Node Translation
      nodes: {
        eq: { label: "Emotional Intelligence", desc: "Perceive, control, and evaluate emotions in self and group dynamics." },
        comms: { label: "Empathic Dialogue", desc: "High-bandwidth interpersonal communication with multi-layered listening." },
        synthesis: { label: "Creative Synthesis", desc: "Connecting divergent ideas across fields to synthesize novel systems." },
        flexibility: { label: "Cognitive Agility", desc: "Rapid shifting between distinct conceptual frameworks and contexts." },
        coding: { label: "Algorithmic Systems", desc: "Architecture of high-performance logic engines and abstract modules." },
        architecture: { label: "Systems Architecture", desc: "Constructing robust, scalable, and decentralized information flows." },
        data: { label: "Data-driven Inference", desc: "Extracting semantic patterns and probabilistic forecasts from noise." },
        design: { label: "Cybernetic Design", desc: "Interface ergonomics mapping complex information topologies beautifully." },
        resilience: { label: "Dynamic Resilience", desc: "Adapting state under high adversity while retaining core functionality." },
        prototyping: { label: "Rapid Prototyping", desc: "Translating abstract architecture into working MVP products in hours." },
        negotiation: { label: "Integrative Negotiation", desc: "Structuring positive-sum agreements in adversarial or zero-sum stakes." }
      }
    },
    zh: {
      digitalFile: "数字化档案",
      skillGraph: "技能星图星网",
      dynamicNode: "编译动态节点",
      cognitiveKey: "认知安全密钥",
      quantumIndex: "量子认知指数",
      balanced: "系统状态：均衡",
      editProfile: "编辑档案信息",
      cancel: "取消",
      saveFile: "编译并保存档案",
      cognitiveMetrics: "多维认知能力分布指标",
      humanSoft: "❤️ 情感与人际软实力",
      logicalHard: "💻 逻辑与系统硬实力",
      practicalApplied: "⚡ 实践与现实落地力",
      footnote: "您的数字化档案与技能星图是物理同步的。切换至**技能星图**标签可自由拖动节点，实时调整各维度的量化掌握程度。",
      interactiveNetwork: "交互式认知技能星图",
      dragSelect: "支持自由拖拽与选中",
      dragInstruction: "每个节点代表一项核心认知能力。鼠标拖动可自由排布和重组您的星网结构。",
      domainCategory: "所属能力域",
      delete: "移除节点",
      masteryLabel: "当前量化掌握程度:",
      insertNode: "向星图追加新节点",
      insertInstruction: "编译并插入全新的技能节点，丰富数字化档案的维度，拓展当前的智能星网。",
      labelName: "新技能名称 (中/英)",
      domainSelect: "能力领域归属",
      initialLevel: "初始掌握程度",
      anchorLink: "物理锚点连接",
      anchorInstruction: "选择现有节点进行关联，并在彼此之间建立网状结构依赖关系。",
      capabilityDesc: "能力表征及度量衡",
      compileBtn: "开始编译节点至星图",
      archiveText: "EDIX DYNAMIC DOSSIER PLATFORM",
      stabilityText: "系统星网稳定性：完美",
      // Categories
      soft: "❤️ 软实力 (人文/情感认知)",
      hard: "💻 硬实力 (逻辑/算法系统)",
      practical: "⚡ 实践力 (现实/落地执行)",
      // Node Translation
      nodes: {
        eq: { label: "高光谱情感智能 EQ", desc: "在复杂人际与团队动力学中精准感知、表达、调控并优化情感势能的能力。" },
        comms: { label: "多维共情深度对话", desc: "高阶、高宽带的双向人际对话。具备多层级的主动倾听与心智理论理解。" },
        synthesis: { label: "跨界创造性合成", desc: "完美连接多个不同学科领域的发散性概念，融会贯通以合成全新系统的核心创造力。" },
        flexibility: { label: "认知敏捷无感跃迁", desc: "在完全迥异的学术场景、工作流程和业务模式之间，进行高效无缝、零摩擦的思维重塑。" },
        coding: { label: "抽象逻辑算法系统", desc: "构建高并发、强弹性、高阶抽象计算引擎和精巧的逻辑控制流。" },
        architecture: { label: "分布式系统框架", desc: "设计高可用、高安全性且去中心化的系统框架与网状骨干通信流。" },
        data: { label: "混沌数据语义推断", desc: "从极度无序、高复杂度的噪声环境中自动提取有价值的语义模式、概率预测和结构性规律。" },
        design: { label: "控制论协同交互设计", desc: "将浩瀚、多维的复杂系统拓扑，精美且合乎人机工学地转化为触觉/视觉艺术界面。" },
        resilience: { label: "逆境动态平滑抗逆性", desc: "在极端超载、崩溃级灾难或强对抗摩擦局势下，依然能够平滑降级并极速自我重组。" },
        prototyping: { label: "极速敏捷原型编译", desc: "在极短时间内，将宏大空泛的战略愿景与模型图谱，编写为完美运行的高保真MVP成果。" },
        negotiation: { label: "正和多方整合谈判", desc: "敏锐感知局势并重塑正和博弈规则，在看似冲突的立场间构建多赢合作结构。" }
      }
    }
  }[language];

  // 1. Core Profile State (The Digital File Concept)
  const [profile, setProfile] = useState<UserProfile>({
    name: "Elena Vance",
    idCode: "QID-4409-DELTA",
    role: "Cognitive Systems Engineer",
    avatar: "🧬",
    bio: "Hybrid researcher balancing algorithmic code systems with high-spectrum emotional intelligence and agile execution models.",
    createdDate: "2026.07.11",
    quantumScore: 82 // dynamically calculated
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editRole, setEditRole] = useState(profile.role);
  const [editBio, setEditBio] = useState(profile.bio);

  // 2. Skill Nodes Array State (Updatable format!)
  const [skills, setSkills] = useState<SkillNode[]>(() => {
    // Distribute skills in a radial circle initially for neat default layout inside the SVG canvas
    const r = 135;
    return INITIAL_SKILLS.map((s, idx, arr) => {
      const angle = (idx / arr.length) * Math.PI * 2;
      return {
        ...s,
        x: 200 + Math.cos(angle) * r,
        y: 190 + Math.sin(angle) * r
      };
    });
  });

  // 3. User Selection and Editing
  const [selectedNodeId, setSelectedNodeId] = useState<string>("eq");
  const [activeTab, setActiveTab] = useState<"dossier" | "graph" | "builder">("dossier");

  // 4. Form inputs for adding a new dynamic node
  const [newNodeLabel, setNewNodeLabel] = useState("");
  const [newNodeCategory, setNewNodeCategory] = useState<SkillCategory>("practical");
  const [newNodeLevel, setNewNodeLevel] = useState(60);
  const [newNodeDesc, setNewNodeDesc] = useState("");
  const [newNodeConnectId, setNewNodeConnectId] = useState("eq");

  // Ref to graph container for drag/interactions
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);

  const selectedNode = skills.find(s => s.id === selectedNodeId) || skills[0];

  // 3D Tilt State for the high-end mockup floating effect
  const [tilt, setTilt] = useState({ x: 3, y: -7, r: 1.2 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const dx = x - xc;
    const dy = y - yc;
    // Spring physics coordinates for premium dynamic response
    const rotateY = (dx / xc) * 10;
    const rotateX = -(dy / yc) * 10;
    const rotateZ = (dx / xc) * 1.5;
    setTilt({ x: rotateX, y: rotateY, r: rotateZ });
  };

  const handleCardMouseLeave = () => {
    // Return to the majestic mockup tilted orientation
    setTilt({ x: 3, y: -7, r: 1.2 });
  };

  // Helper to fetch translated or default node content
  const getSkillText = (s: SkillNode) => {
    const nodeTrans = t.nodes[s.id as keyof typeof t.nodes];
    if (nodeTrans) {
      return {
        label: nodeTrans.label,
        description: nodeTrans.desc
      };
    }
    return {
      label: s.label,
      description: s.description
    };
  };

  const displayProfile = {
    ...profile,
    name: language === "zh" && profile.name === "Elena Vance" ? "埃琳娜 · 凡斯" : profile.name,
    role: language === "zh" && profile.role === "Cognitive Systems Engineer" ? "认知系统工程师" : profile.role,
    bio: language === "zh" && profile.bio === "Hybrid researcher balancing algorithmic code systems with high-spectrum emotional intelligence and agile execution models."
      ? "平衡算法代码系统、高光谱情商与敏捷执行模型的混合研究者。"
      : profile.bio
  };

  // Recalculate dynamic statistics and Quantum Score based on quantified skill nodes
  useEffect(() => {
    const totalLevel = skills.reduce((acc, s) => acc + s.level, 0);
    const average = skills.length > 0 ? totalLevel / skills.length : 0;

    // Quantum alignment is derived from the balance of hard (logic) vs soft (human) vs practical (doing)
    const softs = skills.filter(s => s.category === "soft");
    const hards = skills.filter(s => s.category === "hard");
    const practicals = skills.filter(s => s.category === "practical");

    const avgSoft = softs.reduce((acc, s) => acc + s.level, 0) / (softs.length || 1);
    const avgHard = hards.reduce((acc, s) => acc + s.level, 0) / (hards.length || 1);
    const avgPractical = practicals.reduce((acc, s) => acc + s.level, 0) / (practicals.length || 1);

    // Score is highest when all three are high and balanced (minimal standard deviation)
    const balanceFactor = 100 - (Math.abs(avgSoft - avgHard) + Math.abs(avgHard - avgPractical) + Math.abs(avgPractical - avgSoft)) * 0.4;
    const computedScore = Math.round((average * 0.6) + (balanceFactor * 0.4));

    setProfile(prev => ({
      ...prev,
      quantumScore: Math.min(Math.max(computedScore, 10), 99)
    }));
  }, [skills]);

  // Handle quantifying mastery values
  const handleLevelChange = (nodeId: string, val: number) => {
    setSkills(prev =>
      prev.map(s => (s.id === nodeId ? { ...s, level: val } : s))
    );
  };

  // Add a brand-new dynamic skill node in real-time
  const handleAddNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNodeLabel.trim()) return;

    const newId = "node_" + Date.now().toString().slice(-6);
    const angle = Math.random() * Math.PI * 2;
    // Spawn close to its connected node, or in the center
    const connectedNode = skills.find(s => s.id === newNodeConnectId);
    const spawnX = connectedNode && connectedNode.x ? connectedNode.x + (Math.random() * 60 - 30) : 200;
    const spawnY = connectedNode && connectedNode.y ? connectedNode.y + (Math.random() * 60 - 30) : 190;

    const newNode: SkillNode = {
      id: newId,
      label: newNodeLabel.trim(),
      category: newNodeCategory,
      level: newNodeLevel,
      description: newNodeDesc.trim() || `Custom quantified ${newNodeCategory} capability.`,
      connections: newNodeConnectId ? [newNodeConnectId] : [],
      x: spawnX,
      y: spawnY
    };

    // If there is a connected node, we can also link back
    setSkills(prev => {
      const updated = prev.map(s => {
        if (s.id === newNodeConnectId) {
          return { ...s, connections: [...s.connections, newId] };
        }
        return s;
      });
      return [...updated, newNode];
    });

    // Select the new node and navigate to it
    setSelectedNodeId(newId);
    setActiveTab("graph");

    // Reset Form
    setNewNodeLabel("");
    setNewNodeDesc("");
    setNewNodeLevel(65);
  };

  // Delete a node
  const handleDeleteNode = (nodeId: string) => {
    if (skills.length <= 3) return; // Keep at least some nodes
    setSkills(prev => {
      // Remove node itself
      const filtered = prev.filter(s => s.id !== nodeId);
      // Clean up connection references
      return filtered.map(s => ({
        ...s,
        connections: s.connections.filter(cId => cId !== nodeId)
      }));
    });
    // Reselect another node
    const remaining = skills.filter(s => s.id !== nodeId);
    setSelectedNodeId(remaining[0]?.id || "eq");
  };

  // Drag node implementation for physical custom positioning
  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!draggedNodeId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Constrain inside viewport limits
    const clampedX = Math.min(Math.max(x, 25), 375);
    const clampedY = Math.min(Math.max(y, 25), 355);

    setSkills(prev =>
      prev.map(s => (s.id === draggedNodeId ? { ...s, x: clampedX, y: clampedY } : s))
    );
  };

  // Helpers to fetch category characteristics
  const getCategoryTheme = (category: SkillCategory) => {
    switch (category) {
      case "soft":
        return {
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/30",
          text: "text-emerald-400",
          colorCode: "#34d399",
          glow: "shadow-[0_0_15px_rgba(52,211,153,0.3)]",
          icon: <Heart className="w-3.5 h-3.5" />
        };
      case "hard":
        return {
          bg: "bg-cyan-500/10",
          border: "border-cyan-500/30",
          text: "text-cyan-400",
          colorCode: "#22d3ee",
          glow: "shadow-[0_0_15px_rgba(34,211,238,0.3)]",
          icon: <Cpu className="w-3.5 h-3.5" />
        };
      case "practical":
        return {
          bg: "bg-amber-500/10",
          border: "border-amber-500/30",
          text: "text-amber-400",
          colorCode: "#fbbf24",
          glow: "shadow-[0_0_15px_rgba(251,191,36,0.3)]",
          icon: <Zap className="w-3.5 h-3.5" />
        };
    }
  };

  const handleSaveProfile = () => {
    setProfile(prev => ({
      ...prev,
      name: editName,
      role: editRole,
      bio: editBio
    }));
    setIsEditingProfile(false);
  };

  return (
    <div className="relative w-full max-w-[540px] px-4 md:px-0 z-10">
      {/* Premium Glassmorphic Identity Dashboard Card */}
      <motion.div
        className="w-full backdrop-blur-3xl bg-[#0a0307]/65 border border-white/15 border-t-white/25 border-l-white/20 rounded-[2.2rem] shadow-[0_30px_70px_rgba(0,0,0,0.75)] overflow-hidden text-white flex flex-col justify-between"
        style={{
          transformStyle: "preserve-3d",
        }}
        animate={{
          transform: `perspective(1200px) rotateY(${tilt.y}deg) rotateX(${tilt.x}deg) rotateZ(${tilt.r}deg)`
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 20
        }}
        onMouseMove={handleCardMouseMove}
        onMouseLeave={handleCardMouseLeave}
        id="dossier-glass-card"
      >
        {/* Header Tabs Row */}
        <div className="flex border-b border-white/10 bg-white/[0.02]">
          <button
            onClick={() => setActiveTab("dossier")}
            className={`flex-1 py-4 text-xs md:text-sm font-space font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === "dossier"
                ? "text-white bg-white/5 border-b-2 border-indigo-400"
                : "text-white/45 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <User className="w-4 h-4" /> {t.digitalFile}
          </button>
          <button
            onClick={() => setActiveTab("graph")}
            className={`flex-1 py-4 text-xs md:text-sm font-space font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === "graph"
                ? "text-white bg-white/5 border-b-2 border-indigo-400"
                : "text-white/45 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <GitBranch className="w-4 h-4" /> {t.skillGraph}
          </button>
          <button
            onClick={() => setActiveTab("builder")}
            className={`flex-1 py-4 text-xs md:text-sm font-space font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === "builder"
                ? "text-white bg-white/5 border-b-2 border-indigo-400"
                : "text-white/45 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <PlusCircle className="w-4 h-4" /> {t.dynamicNode}
          </button>
        </div>

        {/* Scrollable Content Viewport */}
        <div className="p-6 md:p-8 flex-grow">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: USER DOSSIER (DIGITAL PROFILE FILE) */}
            {activeTab === "dossier" && (
              <motion.div
                key="tab-dossier"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Dossier Header Card */}
                <div className="relative bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/10 rounded-2xl p-5 overflow-hidden">
                  {/* Holographic background line scan */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_4px] opacity-35" />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-3xl shadow-lg select-none">
                        {displayProfile.avatar}
                      </div>
                      <div>
                        {isEditingProfile ? (
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-base font-space font-bold text-white w-full max-w-[180px] outline-none focus:border-indigo-400"
                          />
                        ) : (
                          <h4 className="font-space font-bold text-lg text-white select-none">
                            {displayProfile.name}
                          </h4>
                        )}
                        
                        {isEditingProfile ? (
                          <input
                            type="text"
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value)}
                            className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-xs text-white/70 w-full mt-1.5 outline-none focus:border-indigo-400"
                          />
                        ) : (
                          <p className="text-xs text-indigo-300 font-mono mt-0.5 select-none font-medium">
                            {displayProfile.role}
                          </p>
                        )}
                        <span className="text-[10px] text-white/35 font-mono block mt-1">
                          {t.cognitiveKey}: {displayProfile.idCode}
                        </span>
                      </div>
                    </div>

                    {/* Quantum Alignment Score */}
                    <div className="text-right">
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block font-space font-bold">
                        {t.quantumIndex}
                      </span>
                      <div className="flex items-baseline justify-end gap-1 mt-1">
                        <span className="text-3xl md:text-4xl font-space font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
                          {displayProfile.quantumScore}
                        </span>
                        <span className="text-xs font-semibold text-emerald-400 font-mono">Q</span>
                      </div>
                      <span className="text-[9px] text-emerald-400 font-mono font-bold uppercase tracking-widest block">
                        {t.balanced}
                      </span>
                    </div>
                  </div>

                  {/* Profile Bio */}
                  <div className="relative mt-4 pt-4 border-t border-white/5">
                    {isEditingProfile ? (
                      <textarea
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded p-2 text-xs text-white/80 h-16 outline-none focus:border-indigo-400 resize-none"
                      />
                    ) : (
                      <p className="text-xs text-white/70 leading-relaxed font-light italic">
                        "{displayProfile.bio}"
                      </p>
                    )}
                  </div>

                  {/* Edit/Save Trigger button */}
                  <div className="flex justify-end gap-2 mt-3 pt-2 border-t border-white/5">
                    {isEditingProfile ? (
                      <>
                        <button
                          onClick={() => setIsEditingProfile(false)}
                          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <X className="w-3 h-3" /> {t.cancel}
                        </button>
                        <button
                          onClick={handleSaveProfile}
                          className="px-2.5 py-1 rounded bg-indigo-500 hover:bg-indigo-400 text-white text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <Check className="w-3 h-3" /> {t.saveFile}
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          setEditName(displayProfile.name);
                          setEditRole(displayProfile.role);
                          setEditBio(displayProfile.bio);
                          setIsEditingProfile(true);
                        }}
                        className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <Sliders className="w-3 h-3" /> {t.editProfile}
                      </button>
                    )}
                  </div>
                </div>

                {/* Quantified Cognitive Metrics (Balanced soft/hard breakdown) */}
                <div className="space-y-4">
                  <h5 className="text-[11px] font-space tracking-wider text-white/50 uppercase font-bold flex items-center gap-1.5 select-none">
                    <TrendingUp className="w-4 h-4 text-indigo-400" /> {t.cognitiveMetrics}
                  </h5>

                  <div className="space-y-3.5">
                    {/* Soft/Human Category Score */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-emerald-400 flex items-center gap-1 font-semibold uppercase">
                          <Heart className="w-3.5 h-3.5" /> {t.humanSoft}
                        </span>
                        <span className="font-semibold">
                          {Math.round(
                             skills.filter((s) => s.category === "soft").reduce((acc, s) => acc + s.level, 0) /
                               (skills.filter((s) => s.category === "soft").length || 1)
                          )}
                          %
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-emerald-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${
                              skills.filter((s) => s.category === "soft").reduce((acc, s) => acc + s.level, 0) /
                              (skills.filter((s) => s.category === "soft").length || 1)
                            }%`,
                          }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    {/* Hard/Logical Category Score */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-cyan-400 flex items-center gap-1 font-semibold uppercase">
                          <Cpu className="w-3.5 h-3.5" /> {t.logicalHard}
                        </span>
                        <span className="font-semibold">
                          {Math.round(
                            skills.filter((s) => s.category === "hard").reduce((acc, s) => acc + s.level, 0) /
                              (skills.filter((s) => s.category === "hard").length || 1)
                          )}
                          %
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-cyan-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${
                              skills.filter((s) => s.category === "hard").reduce((acc, s) => acc + s.level, 0) /
                              (skills.filter((s) => s.category === "hard").length || 1)
                            }%`,
                          }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    {/* Practical/Applied Category Score */}
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-amber-400 flex items-center gap-1 font-semibold uppercase">
                          <Zap className="w-3.5 h-3.5" /> {t.practicalApplied}
                        </span>
                        <span className="font-semibold">
                          {Math.round(
                            skills.filter((s) => s.category === "practical").reduce((acc, s) => acc + s.level, 0) /
                              (skills.filter((s) => s.category === "practical").length || 1)
                          )}
                          %
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-amber-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${
                              skills.filter((s) => s.category === "practical").reduce((acc, s) => acc + s.level, 0) /
                              (skills.filter((s) => s.category === "practical").length || 1)
                            }%`,
                          }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footnote instruction */}
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex items-start gap-2.5 text-white/50 text-[11px] leading-relaxed">
                  <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <span>
                    {t.footnote}
                  </span>
                </div>
              </motion.div>
            )}

            {/* TAB 2: INTERACTIVE KNOWLEDGE/SKILL GRAPH */}
            {activeTab === "graph" && (
              <motion.div
                key="tab-graph"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-space font-bold text-lg flex items-center gap-1.5">
                      <GitBranch className="w-5 h-5 text-indigo-400" /> {t.interactiveNetwork}
                    </h4>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase">
                      {t.dragSelect}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/50 font-light">
                    {t.dragInstruction}
                  </p>
                </div>

                {/* SVG Visual Node Graph Area */}
                <div className="relative w-full h-[320px] bg-[#0c0409]/60 border border-white/10 rounded-2.5xl overflow-hidden select-none">
                  {/* Holographic scanner grid backdrop */}
                  <div className="absolute inset-0 bg-radial from-transparent to-[#070104] pointer-events-none" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                  <svg
                    ref={svgRef}
                    className="w-full h-full cursor-grab active:cursor-grabbing overflow-visible"
                    onMouseMove={handleSvgMouseMove}
                    onMouseUp={() => setDraggedNodeId(null)}
                    onMouseLeave={() => setDraggedNodeId(null)}
                  >
                    {/* 1. Render glowing connector links */}
                    {skills.map((s) => {
                      if (!s.connections) return null;
                      return s.connections.map((connId) => {
                        const target = skills.find((t) => t.id === connId);
                        if (!target || s.x === undefined || s.y === undefined || target.x === undefined || target.y === undefined) return null;

                        // Calculate midpoint for glow effect or category gradient
                        const isNodeSelected = selectedNodeId === s.id || selectedNodeId === target.id;

                        return (
                          <line
                            key={`${s.id}-${connId}`}
                            x1={s.x}
                            y1={s.y}
                            x2={target.x}
                            y2={target.y}
                            stroke={isNodeSelected ? "#818cf8" : "rgba(255, 255, 255, 0.08)"}
                            strokeWidth={isNodeSelected ? "2" : "1"}
                            strokeDasharray={isNodeSelected ? "4 2" : undefined}
                            className="transition-all duration-300"
                          />
                        );
                      });
                    })}

                    {/* 2. Render actual interactive circular nodes */}
                    {skills.map((s) => {
                      if (s.x === undefined || s.y === undefined) return null;
                      const isSelected = selectedNodeId === s.id;
                      const theme = getCategoryTheme(s.category);

                      // Calculate radius relative to quantified mastery level
                      const nodeRadius = 13 + (s.level / 100) * 11;

                      return (
                        <g
                          key={s.id}
                          className="cursor-pointer group"
                          transform={`translate(${s.x}, ${s.y})`}
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            setSelectedNodeId(s.id);
                            setDraggedNodeId(s.id);
                          }}
                        >
                          {/* Selected glowing ring back */}
                          {isSelected && (
                            <circle
                              r={nodeRadius + 6}
                              fill="none"
                              stroke={theme.colorCode}
                              strokeWidth="1.5"
                              strokeOpacity="0.4"
                              className="animate-pulse"
                            />
                          )}

                          {/* Interactive circle */}
                          <circle
                            r={nodeRadius}
                            fill={theme.colorCode}
                            fillOpacity={isSelected ? "0.3" : "0.15"}
                            stroke={isSelected ? "#ffffff" : theme.colorCode}
                            strokeWidth={isSelected ? "2" : "1.5"}
                            className="transition-all duration-200 group-hover:fill-opacity-40"
                          />

                          {/* Category core dots */}
                          <circle r="3" fill="#ffffff" />

                          {/* Hover text flag overlay */}
                          <text
                            y={nodeRadius + 15}
                            textAnchor="middle"
                            fill={isSelected ? "#ffffff" : "rgba(255,255,255,0.7)"}
                            fontSize="9"
                            fontWeight={isSelected ? "bold" : "normal"}
                            className="pointer-events-none select-none font-space bg-black/90 px-1"
                          >
                            {getSkillText(s).label}
                          </text>

                          {/* Level indicator flag */}
                          <text
                            y={-nodeRadius - 6}
                            textAnchor="middle"
                            fill={theme.colorCode}
                            fontSize="8"
                            fontWeight="bold"
                            className="pointer-events-none select-none font-mono"
                          >
                            {s.level}%
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Node Details & Dynamic Quantification Slider */}
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2 border-b border-white/5 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${getCategoryTheme(selectedNode.category).bg} ${getCategoryTheme(selectedNode.category).text}`}>
                        {getCategoryTheme(selectedNode.category).icon}
                      </div>
                      <div>
                        <h5 className="text-sm font-space font-bold leading-none">
                          {getSkillText(selectedNode).label}
                        </h5>
                        <span className="text-[9px] uppercase font-mono font-bold text-white/40 block mt-1">
                          {t.domainCategory}: {t[selectedNode.category as keyof typeof t] || selectedNode.category}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteNode(selectedNode.id)}
                      className="text-red-400/40 hover:text-red-400 text-[10px] font-mono px-2 py-0.5 rounded border border-transparent hover:border-red-500/20 hover:bg-red-500/10 transition-all cursor-pointer"
                      title="Remove this node from dossier"
                    >
                      {t.delete}
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] leading-relaxed text-white/70">
                    {getSkillText(selectedNode).description}
                  </p>

                  {/* Quantification Slider */}
                  <div className="space-y-1.5 pt-1.5">
                    <div className="flex justify-between items-center text-xs font-mono select-none text-white/50">
                      <span>{t.masteryLabel}</span>
                      <span className="font-bold text-white text-sm bg-white/10 px-1.5 py-0.5 rounded">
                        {selectedNode.level}%
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-white/30">0</span>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={selectedNode.level}
                        onChange={(e) => handleLevelChange(selectedNode.id, parseInt(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-400 hover:accent-emerald-400"
                      />
                      <span className="text-[10px] font-mono text-white/30">100</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: DYNAMIC NODE CREATOR FORM */}
            {activeTab === "builder" && (
              <motion.div
                key="tab-builder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="font-space font-bold text-lg flex items-center gap-1.5">
                    <PlusCircle className="w-5 h-5 text-indigo-400" /> {t.insertNode}
                  </h4>
                  <p className="text-[11px] text-white/50 font-light">
                    {t.insertInstruction}
                  </p>
                </div>

                <form onSubmit={handleAddNode} className="space-y-4">
                  {/* Label & Category */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-white/40 block mb-1.5">
                        {t.labelName}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={language === "zh" ? "例如 适应性领导力" : "e.g. Adaptive Leadership"}
                        value={newNodeLabel}
                        onChange={(e) => setNewNodeLabel(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-400 rounded-xl px-3 py-2.5 text-xs text-white outline-none transition-all placeholder:text-white/20"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-white/40 block mb-1.5">
                        {t.domainSelect}
                      </label>
                      <select
                        value={newNodeCategory}
                        onChange={(e) => setNewNodeCategory(e.target.value as SkillCategory)}
                        className="w-full bg-[#0c0409] border border-white/10 hover:border-white/20 focus:border-indigo-400 rounded-xl px-2 py-2.5 text-xs text-white outline-none transition-all cursor-pointer"
                      >
                        <option value="soft">{language === "zh" ? "❤️ 软实力 (人文/情感)" : "❤️ Soft (Cognitive/Human)"}</option>
                        <option value="hard">{language === "zh" ? "💻 硬实力 (逻辑/系统)" : "💻 Hard (Logical/Systems)"}</option>
                        <option value="practical">{language === "zh" ? "⚡ 实践力 (落地/现实)" : "⚡ Practical (Real-world Grit)"}</option>
                      </select>
                    </div>
                  </div>

                  {/* Level Slider */}
                  <div>
                    <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-white/40 mb-1.5">
                      <span>{t.initialLevel}</span>
                      <span className="font-mono text-xs font-bold text-indigo-300">
                        {newNodeLevel}%
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-3 py-2.5">
                      <span className="text-[10px] font-mono text-white/30">10%</span>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={newNodeLevel}
                        onChange={(e) => setNewNodeLevel(parseInt(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                      />
                      <span className="text-[10px] font-mono text-white/30">100%</span>
                    </div>
                  </div>

                  {/* Connections Select list */}
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/40 block mb-1.5">
                      {t.anchorLink}
                    </label>
                    <select
                      value={newNodeConnectId}
                      onChange={(e) => setNewNodeConnectId(e.target.value)}
                      className="w-full bg-[#0c0409] border border-white/10 hover:border-white/20 focus:border-indigo-400 rounded-xl px-2.5 py-2.5 text-xs text-white outline-none transition-all cursor-pointer"
                    >
                      {skills.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.category === "soft" ? "❤️" : s.category === "hard" ? "💻" : "⚡"} {getSkillText(s).label} ({s.level}%)
                        </option>
                      ))}
                    </select>
                    <p className="text-[9px] text-white/45 mt-1">
                      {t.anchorInstruction}
                    </p>
                  </div>

                  {/* Description Box */}
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/40 block mb-1.5">
                      {t.capabilityDesc}
                    </label>
                    <textarea
                      placeholder={language === "zh" ? "简述该技能如何发挥以及如何量化度量..." : "Briefly define how this skill manifests and is measured..."}
                      value={newNodeDesc}
                      onChange={(e) => setNewNodeDesc(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-400 rounded-xl p-3 text-xs text-white h-16 outline-none transition-all resize-none placeholder:text-white/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white font-space font-semibold text-xs py-3 rounded-xl active:scale-95 transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" /> {t.compileBtn}
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer info bar */}
        <div className="px-6 py-4 border-t border-white/10 bg-white/[0.01] flex items-center justify-between text-[10px] text-white/35 font-mono select-none">
          <span>{t.archiveText}</span>
          <span>{t.stabilityText}</span>
        </div>
      </motion.div>
    </div>
  );
}
