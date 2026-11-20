import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Folder,
  FolderOpen,
  FileCode,
  Terminal as TerminalIcon,
  ShieldAlert,
  ShieldCheck,
  Cpu,
  RefreshCw,
  Copy,
  Check,
  Layers,
  Database,
  Sliders,
  Play,
  HelpCircle,
  Clock,
  ArrowRight,
  GitBranch,
  BookOpen,
  Atom,
  Binary,
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  Flame,
  Search,
  CheckSquare,
  Square
} from "lucide-react";

// ==============================================================================
// TYPE DEFINITIONS
// ==============================================================================
interface LibraryItem {
  name: string;
  category: string;
  version: string;
  description: string;
  primaryUse: string;
}

interface FolderItem {
  id: string;
  name: string;
  description: string;
  default: boolean;
  subfolders: string[];
}

// ==============================================================================
// STATIC DATA
// ==============================================================================
const ALL_LIBRARIES: LibraryItem[] = [
  {
    name: "rich",
    category: "UI & Formatting",
    version: "13.7.0",
    description: "Advanced console rendering, beautiful colored logging, tables, progress bars, and syntax highlighted text inside scripts.",
    primaryUse: "Terminal dashboard creation and execution tracking"
  },
  {
    name: "numpy",
    category: "UI & Formatting",
    version: "1.26.2",
    description: "Fundamental package for scientific computing with multi-dimensional arrays, linear algebra, and Fourier transform support.",
    primaryUse: "Mathematical signal shaping and quantum matrix multiplication"
  },
  {
    name: "scapy",
    category: "Network Forensic Analysis",
    version: "2.5.0",
    description: "Powerful interactive packet manipulation library. Can sniff, forge, send, receive, and decode network packets.",
    primaryUse: "Intrusion analysis and custom RF/IP protocol simulation"
  },
  {
    name: "paramiko",
    category: "Classical Cryptography",
    version: "3.4.0",
    description: "Pure-Python implementation of the SSHv2 protocol, providing secure server-client transport and key verification.",
    primaryUse: "Secure tunnel establishment and remote script deployment"
  },
  {
    name: "impacket",
    category: "Network Forensic Analysis",
    version: "0.11.0",
    description: "Collection of Python classes for working with raw network protocols, supporting SMB, MSRPC, and Kerberos manipulation.",
    primaryUse: "Analyzing legacy authentication vulnerabilities and service exploits"
  },
  {
    name: "cryptography",
    category: "Classical Cryptography",
    version: "41.0.7",
    description: "Provides high-level recipes and low-level interfaces to common cryptographic algorithms (symmetric, asymmetric, AEAD).",
    primaryUse: "Encryption of backup vaults and classic RSA/AES compliance verification"
  },
  {
    name: "angr",
    category: "Binary Auditing & Disassembly",
    version: "9.2.82",
    description: "Powerful platform-agnostic binary analysis framework with symbolic execution capabilities, control flow recovery, and emulation.",
    primaryUse: "Surgical firmware analysis and back-tracing malicious control states"
  },
  {
    name: "z3-solver",
    category: "Binary Auditing & Disassembly",
    version: "4.12.2",
    description: "Theorem prover and Satisfiability Modulo Theories (SMT) solver developed by Microsoft Research.",
    primaryUse: "Solving symbolic binary constraints and analyzing logical branch outcomes"
  },
  {
    name: "capstone",
    category: "Binary Auditing & Disassembly",
    version: "5.0.1",
    description: "Lightweight, multi-platform, multi-architecture disassembly framework supporting x86, ARM, MIPS, and PowerPC.",
    primaryUse: "Static executable binary mapping and reverse engineering automation"
  },
  {
    name: "keystone-engine",
    category: "Binary Auditing & Disassembly",
    version: "0.9.2",
    description: "Multi-platform, multi-architecture assembler framework which converts raw instruction strings to hex code.",
    primaryUse: "Assembling hot-patches dynamically and generating in-memory mitigation code"
  },
  {
    name: "pwntools",
    category: "Binary Auditing & Disassembly",
    version: "4.11.0",
    description: "CTF framework and exploit development library designed for rapid prototyping and local payload execution studies.",
    primaryUse: "Automating memory audits and simulating user-interaction bypasses"
  },
  {
    name: "scikit-learn",
    category: "AI & Machine Learning",
    version: "1.3.2",
    description: "Machine learning library containing classification, regression, and clustering algorithms like Isolation Forest.",
    primaryUse: "Training real-time network traffic and anomaly threshold models"
  },
  {
    name: "pandas",
    category: "AI & Machine Learning",
    version: "2.1.3",
    description: "High-performance, easy-to-use data structures and analysis tools for manipulating numerical tables and time-series data.",
    primaryUse: "Correlating voluminous SIEM firewall alerts and audit trails"
  },
  {
    name: "matplotlib",
    category: "UI & Formatting",
    version: "3.8.2",
    description: "Comprehensive library for creating static, animated, and interactive mathematical plots and histograms.",
    primaryUse: "Mapping signal strength decay, RF jitter, and quantum state measurements"
  },
  {
    name: "qiskit",
    category: "Quantum Computation",
    version: "0.45.0",
    description: "Open-source software development kit for working with quantum computers at the level of circuits, pulses, and algorithms.",
    primaryUse: "Designing and simulating QE-BIM entangling verification circuits"
  },
  {
    name: "qiskit-aer",
    category: "Quantum Computation",
    version: "0.13.1",
    description: "High-performance simulator framework for Qiskit, offering optimized C++ simulation backends.",
    primaryUse: "Local emulation of physical qubit coherence and noise interference"
  },
  {
    name: "pennylane",
    category: "Quantum Computation",
    version: "0.33.1",
    description: "Cross-platform Python library for quantum machine learning, automatic differentiation, and optimization of quantum circuits.",
    primaryUse: "Evaluating hybrid classical-quantum models for security anomaly recognition"
  },
  {
    name: "jupyterlab",
    category: "UI & Formatting",
    version: "4.0.9",
    description: "Web-based interactive development environment for Jupyter notebooks, code, and data pipelines.",
    primaryUse: "Hosting interactive documentation, math proofs, and executable playbooks"
  }
];

const MASTER_FOLDERS: FolderItem[] = [
  {
    id: "01_Projects",
    name: "01_Projects",
    description: "Primary workspace for active development repositories, research scripts, and custom defensive tools.",
    default: true,
    subfolders: ["aegis_core", "quantum_sims", "network_forensics"]
  },
  {
    id: "02_Offline_Docs",
    name: "02_Offline_Docs",
    description: "Secure local library for cryptographic compliance rules, NIST PQC timelines, and vendor specifications.",
    default: true,
    subfolders: ["pqc_standards", "threat_intel_briefs", "mitre_mappings"]
  },
  {
    id: "03_Tool_Installers",
    name: "03_Tool_Installers",
    description: "Repository for binary packages, virtual environment instances, and secure offline setup dependencies.",
    default: true,
    subfolders: ["pip_cache", "python_binaries", "hsm_drivers"]
  },
  {
    id: "04_Jupyter_Notebooks",
    name: "04_Jupyter_Notebooks",
    description: "Interactive environment hosting algorithmic proofs, noise calibration tables, and symbolic execution equations.",
    default: true,
    subfolders: ["qebim_modeling", "isolation_forest_tests", "discrete_log_proofs"]
  },
  {
    id: "05_Malware_Samples",
    name: "05_Malware_Samples",
    description: "Hyper-isolated, quarantined folder for analyzing benign simulation binaries and cryptographic signatures safely.",
    default: false,
    subfolders: ["quarantine_vault", "yara_signatures", "hex_dumps"]
  },
  {
    id: "06_Packet_Captures",
    name: "06_Packet_Captures",
    description: "Dedicated location for storing raw pcap streams, satellite signal captures, and RF micro-Doppler logs.",
    default: false,
    subfolders: ["vsat_downlinks", "honeypot_triggers", "clean_baselines"]
  },
  {
    id: "07_Cryptographic_Keys",
    name: "07_Cryptographic_Keys",
    description: "Secure partition containing test keys, CRYSTALS-Kyber key-pairs, and local certificate authority templates.",
    default: false,
    subfolders: ["kyber_512", "dilithium_3", "trusted_cas"]
  },
  {
    id: "08_Symbolic_Exploits",
    name: "08_Symbolic_Exploits",
    description: "Workspace folder dedicated to angr symbolic constraint inputs, Z3 theorem files, and disassembly outputs.",
    default: false,
    subfolders: ["angr_scripts", "z3_assertions", "unhooked_syscalls"]
  }
];

export default function App() {
  // ==============================================================================
  // APPLICATION STATE
  // ==============================================================================
  const [selectedTab, setSelectedTab] = useState<"provisioner" | "qebim" | "dependencies" | "reference">("provisioner");
  
  // Provisioner Options
  const [activeFolders, setActiveFolders] = useState<string[]>(
    MASTER_FOLDERS.filter(f => f.default).map(f => f.id)
  );
  const [activeLibs, setActiveLibs] = useState<string[]>(
    ALL_LIBRARIES.map(l => l.name)
  );

  // UI Feedback states
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedReqs, setCopiedReqs] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<string | null>(null);

  // QE-BIM Simulator States
  const [qebimStage, setQebimStage] = useState<"idle" | "prepared" | "executed">("idle");
  const [qebimScenario, setQebimScenario] = useState<"benign" | "measure" | "gate" | "phase">("benign");
  const [quantumState, setQuantumState] = useState<{
    amplitudes: Record<string, string>;
    probabilities: Record<string, number>;
    deviation: number;
    integrityStatus: "nominal" | "drifting" | "compromised";
    aiAnalysisText: string;
  }>({
    amplitudes: { "|00>": "0.00", "|01>": "0.00", "|10>": "0.00", "|11>": "0.00" },
    probabilities: { "|00>": 0, "|01>": 0, "|10>": 0, "|11>": 0 },
    deviation: 0,
    integrityStatus: "nominal",
    aiAnalysisText: "Awaiting system preparation."
  });
  const [quantumLogs, setQuantumLogs] = useState<string[]>([]);

  // Interactive Terminal State
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "======================================================================",
    "🛡️ AEGIS SECURITY OPERATIVE TERMINAL - INITIALIZATION COMPLETE",
    "======================================================================",
    "[*] Type 'help' to view available laboratory operational commands.",
    "[*] Type 'python setup_lab.py' to run simulated local folder layout creation.",
    "[*] Type 'cat requirements.txt' to print configured dependency file.",
    ""
  ]);

  const terminalBottomRef = useRef<HTMLDivElement>(null);

  // ==============================================================================
  // SIDE EFFECTS
  // ==============================================================================
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalHistory]);

  // ==============================================================================
  // DYNAMICAL CODE GENERATORS
  // ==============================================================================
  const generatedRequirementsTxt = useMemo(() => {
    let text = `# ==============================================================================\n`;
    text += `# AEGIS CYBERSECURITY LAB - PYTHON DEPENDENCY COMPLIANCE\n`;
    text += `# Configured via Aegis Control Center Dashboard\n`;
    text += `# Timestamp: ${new Date().toISOString().replace('T', ' ').substring(0, 19)} UTC\n`;
    text += `# ==============================================================================\n\n`;

    const categories = Array.from(new Set(ALL_LIBRARIES.map(l => l.category)));
    
    categories.forEach(category => {
      const categoryLibs = ALL_LIBRARIES.filter(
        l => l.category === category && activeLibs.includes(l.name)
      );

      if (categoryLibs.length > 0) {
        text += `# --- ${category} ---\n`;
        categoryLibs.forEach(lib => {
          const padding = " ".repeat(Math.max(1, 20 - lib.name.length));
          text += `${lib.name}>=${lib.version}${padding}# ${lib.primaryUse}\n`;
        });
        text += `\n`;
      }
    });

    return text.trim();
  }, [activeLibs]);

  const generatedSetupLabPy = useMemo(() => {
    let folderArrayString = activeFolders.map(f => `"${f}"`).join(", ");
    let subfolderDictString = activeFolders.map(f => {
      const folderObj = MASTER_FOLDERS.find(mf => mf.id === f);
      const sub = folderObj ? folderObj.subfolders : [];
      return `        "${f}": [${sub.map(s => `"${s}"`).join(", ")}]`;
    }).join(",\n");

    return `#!/usr/bin/env python3
"""
================================================================================
Aegis Cyber Lab - Workspace Setup Provisioner
================================================================================
File: setup_lab.py
Description: Automatically generates the structured workspace directories for 
             defensive research, auditing, and quantum emulation models.
================================================================================
"""

import os
import sys

# Terminal ANSI color formatting values
GREEN = "\\033[92m"
CYAN = "\\033[96m"
YELLOW = "\\033[93m"
RED = "\\033[91m"
BOLD = "\\033[1m"
RESET = "\\033[0m"

def print_status(message, category="INFO"):
    """Prints a styled and contextual console message."""
    if category == "SUCCESS":
        prefix = f"{GREEN}[✓]{RESET}"
    elif category == "INFO":
        prefix = f"{CYAN}[*]{RESET}"
    elif category == "WARN":
        prefix = f"{YELLOW}[!]{RESET}"
    elif category == "ERROR":
        prefix = f"{RED}[✖]{RESET}"
    else:
        prefix = f"{CYAN}[*]{RESET}"
    print(f"{prefix} {message}")

def check_dependencies():
    """Validates rich UI modules locally."""
    try:
        import rich
        from rich.console import Console
        from rich.panel import Panel
        console = Console()
        console.print(Panel(
            "[bold cyan]Aegis Cyber Lab Provisioner[/bold cyan]\\n"
            "[dim]Configuring laboratory environments, file baselines, and gitignores...[/dim]",
            border_style="cyan"
        ))
        return True
    except ImportError:
        print(f"{BOLD}{CYAN}===================================================={RESET}")
        print(f"{BOLD}{CYAN}      AEGIS CYBER LAB - AUTOMATED PROVISIONER       {RESET}")
        print(f"{BOLD}{CYAN}===================================================={RESET}")
        print_status("Optional package 'rich' not detected. Defaulting to standard stream.", "INFO")
        return False

def main():
    root_path = os.path.abspath(os.path.curdir)
    check_dependencies()

    # Directories configured by interactive interface
    target_folders = [${folderArrayString}]
    
    # Pre-configured subdirectories
    sub_directories = {
${subfolderDictString}
    }

    print_status(f"Workspace root: {BOLD}{root_path}{RESET}", "INFO")
    print_status("Initializing physical path mappings...", "INFO")

    created_dirs = 0
    existed_dirs = 0

    for folder in target_folders:
        folder_path = os.path.join(root_path, folder)
        try:
            # Create base folder
            if not os.path.exists(folder_path):
                os.makedirs(folder_path)
                print_status(f"Created base folder: {BOLD}{folder}{RESET}", "SUCCESS")
                created_dirs += 1
            else:
                print_status(f"Folder already exists: {BOLD}{folder}{RESET}", "WARN")
                existed_dirs += 1

            # Create corresponding operational subfolders
            subs = sub_directories.get(folder, [])
            for sub in subs:
                sub_path = os.path.join(folder_path, sub)
                if not os.path.exists(sub_path):
                    os.makedirs(sub_path)
                    # Write secure placeholder
                    with open(os.path.join(sub_path, ".gitkeep"), "w") as k:
                        k.write("# Structured Aegis workspace placeholder")
        except Exception as e:
            print_status(f"Error creating folder tree for {folder}: {e}", "ERROR")

    # Generate custom compliance documentation baseline
    try:
        readme_path = os.path.join(root_path, "WORKSPACE_README.md")
        with open(readme_path, "w", encoding="utf-8") as f:
            f.write("# Aegis Cyber Research Lab\\n\\nWorkspace configured successfully.\\n")
        print_status("Generated 'WORKSPACE_README.md' guide successfully.", "SUCCESS")
    except Exception as e:
        print_status(f"Failed to write configuration README: {e}", "WARN")

    # Generate specialized gitignore to safeguard research binaries
    try:
        gitignore_path = os.path.join(root_path, ".gitignore")
        with open(gitignore_path, "w") as f:
            f.write("venv/\\n.venv/\\n.idea/\\n.vscode/\\n*.log\\n*.key\\n*.pem\\n__pycache__/\\n")
        print_status("Generated '.gitignore' policies.", "SUCCESS")
    except Exception as e:
        print_status(f"Failed to generate gitignore configuration: {e}", "WARN")

    print_status("System provisioning complete.", "SUCCESS")
    print_status("Please execute 'pip install -r requirements.txt' to bootstrap environment.", "INFO")

if __name__ == "__main__":
    main()
`;
  }, [activeFolders]);

  // ==============================================================================
  // ACTION HANDLERS
  // ==============================================================================
  const copyToClipboard = (text: string, type: "script" | "reqs") => {
    navigator.clipboard.writeText(text);
    if (type === "script") {
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } else {
      setCopiedReqs(true);
      setTimeout(() => setCopiedReqs(false), 2000);
    }
  };

  const simulateDownload = (filename: string, content: string) => {
    setDownloadProgress(filename);
    setTimeout(() => {
      const element = document.createElement("a");
      const file = new Blob([content], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = filename;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setDownloadProgress(null);
    }, 1200);
  };

  const handleFolderToggle = (folderId: string) => {
    setActiveFolders(prev => {
      if (prev.includes(folderId)) {
        // Prevent empty folders if we want to retain at least one
        if (prev.length === 1) return prev;
        return prev.filter(f => f !== folderId);
      } else {
        return [...prev, folderId].sort();
      }
    });
  };

  const handleLibToggle = (libName: string) => {
    setActiveLibs(prev => {
      if (prev.includes(libName)) {
        return prev.filter(l => l !== libName);
      } else {
        return [...prev, libName];
      }
    });
  };

  // ==============================================================================
  // INTERACTIVE QE-BIM SIMULATION ENGINE
  // ==============================================================================
  const handleQebimPrepare = () => {
    setQebimStage("prepared");
    const timestamp = new Date().toLocaleTimeString();
    
    // Simulate Bell State: 1/sqrt(2) * (|00> + |11>)
    setQuantumState({
      amplitudes: {
        "|00>": "0.7071",
        "|01>": "0.0000",
        "|10>": "0.0000",
        "|11>": "0.7071"
      },
      probabilities: {
        "|00>": 50.0,
        "|01>": 0.0,
        "|10>": 0.0,
        "|11>": 50.0
      },
      deviation: 0,
      integrityStatus: "nominal",
      aiAnalysisText: "Entanglement active. Bell State (1/√2)(|00⟩ + |11⟩) established. Qubit q_m locked securely in local client HSM. Qubit q_p dispatched to remote satellite downlink channel."
    });

    setQuantumLogs([
      `[${timestamp}] [PREPARE] Initializing quantum monitor state...`,
      `[${timestamp}] [PREPARE] Applying Hadamard gate H to q_m (qubit 0).`,
      `[${timestamp}] [PREPARE] Applying CNOT gate with q_m (control) and q_p (target).`,
      `[${timestamp}] [PREPARE] Qubits successfully entangled. Maximum correlation bond sealed.`,
      `[${timestamp}] [PREPARE] Monitor q_m kept local. Payload q_p routed to remote QPU via optical uplink.`
    ]);
  };

  const handleQebimExecute = () => {
    if (qebimStage !== "prepared") return;
    setQebimStage("executed");
    const timestamp = new Date().toLocaleTimeString();

    let finalAmplitudes: Record<string, string> = {};
    let finalProbabilities: Record<string, number> = {};
    let deviation = 0;
    let status: "nominal" | "drifting" | "compromised" = "nominal";
    let aiText = "";
    let logs: string[] = [...quantumLogs];

    logs.push(`[${timestamp}] [REMOTE] Remote execution frame initialized.`);

    if (qebimScenario === "benign") {
      logs.push(`[${timestamp}] [REMOTE] Remote QPU applied intended Hadamard H(q_p) gate.`);
      logs.push(`[${timestamp}] [CLIENT] Payload q_p returned. Commencing joint Bell-basis measurement.`);
      logs.push(`[${timestamp}] [CLIENT] Disentanglement: CNOT(q_m, q_p) -> H(q_m) -> Joint Measure.`);

      // Quantum math for un-tampered joint-basis:
      // Bell-basis decoding of pure Bell state restores original |00> with 100% probability.
      finalAmplitudes = { "|00>": "1.0000", "|01>": "0.0000", "|10>": "0.0000", "|11>": "0.0000" };
      finalProbabilities = { "|00>": 100.0, "|01>": 0.0, "|10>": 0.0, "|11>": 0.0 };
      deviation = 0.0;
      status = "nominal";
      aiText = "● INTEGRITY VERIFIED (NOMINAL). Joint entangling measurement recovered exact state |00⟩ with 100% confidence. No malicious observation, copying, or state manipulation occurred during transit or remote computation. Telemetry baseline normal.";

    } else if (qebimScenario === "measure") {
      logs.push(`[${timestamp}] [WARNING] [INTRUSION] Attacker sniffed channel and prematurely measured payload qubit q_p!`);
      logs.push(`[${timestamp}] [REMOTE] Qubit collapsed. remote QPU subsequently applied H(q_p) to classical-like state.`);
      logs.push(`[${timestamp}] [CLIENT] Payload returned. Executing joint Bell-basis measurement.`);
      logs.push(`[${timestamp}] [CLIENT] Entanglement collapsed! Random classical correlation detected.`);

      // Premature measurement collapses the correlation completely.
      // Measuring in Bell-basis now yields 25% for all four states.
      finalAmplitudes = { "|00>": "0.5000", "|01>": "0.5000", "|10>": "0.5000", "|11>": "0.5000" };
      finalProbabilities = { "|00>": 25.0, "|01>": 25.0, "|10>": 25.0, "|11>": 25.0 };
      deviation = 0.75; // 100% - 25% deviation of expected target
      status = "compromised";
      aiText = "✖ TAMPERING ALERT (CRITICAL). Premature quantum measurement detected on remote processor. Entanglement seal broken. The wave-function collapsed mid-computation, indicating a surveillance interception or copying exploit. The transaction is completely corrupted. ABORT IMMEDATELY.";

    } else if (qebimScenario === "gate") {
      logs.push(`[${timestamp}] [WARNING] [INTRUSION] Attacker tapped remote memory space and applied an unauthorized Bit-Flip X(q_p) gate!`);
      logs.push(`[${timestamp}] [REMOTE] remote QPU subsequently executed the intended H(q_p) gate.`);
      logs.push(`[${timestamp}] [CLIENT] Payload q_p returned. Executing joint Bell-basis measurement.`);
      logs.push(`[${timestamp}] [CLIENT] Disentanglement sequence complete. Distinct state-flip signature observed.`);

      // Unauthorized X-gate swaps the expected Bell measurement outcome from |00> to |01>!
      finalAmplitudes = { "|00>": "0.0000", "|01>": "1.0000", "|10>": "0.0000", "|11>": "0.0000" };
      finalProbabilities = { "|00>": 0.0, "|01>": 100.0, "|10>": 0.0, "|11>": 0.0 };
      deviation = 1.0; // 100% swap from |00> to |01>
      status = "compromised";
      aiText = "✖ DISCREPANCY DETECTED (CRITICAL). State modification observed. The verification output flipped entirely from |00⟩ to |01⟩ (100% probability). This signature is mathematically consistent with an unauthorized in-memory Bit-Flip (X-Gate) injection attack. Code execution corrupted.";

    } else if (qebimScenario === "phase") {
      logs.push(`[${timestamp}] [WARNING] [INTRUSION] Attacker applied a subtle Phase-Flip Z(q_p) gate to the channel!`);
      logs.push(`[${timestamp}] [REMOTE] remote QPU subsequently executed the intended H(q_p) gate.`);
      logs.push(`[${timestamp}] [CLIENT] Payload q_p returned. Executing joint Bell-basis measurement.`);
      logs.push(`[${timestamp}] [CLIENT] Disentanglement sequence complete. Phase shift mapped to parity-flip.`);

      // Unauthorized Z-gate swaps the expected Bell measurement outcome from |00> to |10>!
      finalAmplitudes = { "|00>": "0.0000", "|01>": "0.0000", "|10>": "1.0000", "|11>": "0.0000" };
      finalProbabilities = { "|00>": 0.0, "|01>": 0.0, "|10>": 100.0, "|11>": 0.0 };
      deviation = 1.0; // 100% swap from |00> to |10>
      status = "compromised";
      aiText = "✖ DISCREPANCY DETECTED (CRITICAL). Phase-flip attack observed. The verification output flipped from |00⟩ to |10⟩ (100% probability). This signature indicates an active phase-tap (Z-Gate manipulation) during remote orbital transit. Integrity violated.";
    }

    setQuantumState({
      amplitudes: finalAmplitudes,
      probabilities: finalProbabilities,
      deviation,
      integrityStatus: status,
      aiAnalysisText: aiText
    });

    setQuantumLogs(logs);
  };

  const handleQebimReset = () => {
    setQebimStage("idle");
    setQuantumState({
      amplitudes: { "|00>": "0.00", "|01>": "0.00", "|10>": "0.00", "|11>": "0.00" },
      probabilities: { "|00>": 0, "|01>": 0, "|10>": 0, "|11>": 0 },
      deviation: 0,
      integrityStatus: "nominal",
      aiAnalysisText: "Awaiting system preparation."
    });
    setQuantumLogs([]);
  };

  // ==============================================================================
  // TERMINAL COMMAND COMMANDER
  // ==============================================================================
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim();
    const cmdClean = cmd.toLowerCase();
    const timestamp = new Date().toLocaleTimeString();

    let response: string[] = [];

    if (cmdClean === "help") {
      response = [
        "Available operative commands:",
        "  help                           Display this instruction payload",
        "  python setup_lab.py            Simulate directory configuration execution",
        "  cat requirements.txt           Print the current state of python libraries",
        "  tree                           Show active workspace path hierarchy",
        "  qebim-status                   Verify local-to-orbital entanglement seals",
        "  clear                          Reset terminal view"
      ];
    } else if (cmdClean === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    } else if (cmdClean === "python setup_lab.py" || cmdClean === "python setup.py") {
      response = [
        `[${timestamp}] [INFO] Launching setup_lab.py on local hypervisor...`,
        "====================================================",
        "      AEGIS CYBER LAB - AUTOMATED PROVISIONER       ",
        "====================================================",
        "[*] Optional package 'rich' detected (Simulated)",
        "[*] Workspace root: /usr/share/aegis-cyber-lab",
        "[*] Initializing physical path mappings...",
        ...activeFolders.map(f => `[✓] Created base folder tree: ${f}`),
        "[✓] Generated 'WORKSPACE_README.md' guide successfully.",
        "[✓] Generated '.gitignore' policies.",
        "[✓] System provisioning complete. Environment compliant.",
        "[*] Execution path exited cleanly (code: 0)."
      ];
    } else if (cmdClean === "cat requirements.txt") {
      response = [
        `[${timestamp}] [INFO] Reading requirements.txt...`,
        "----------------------------------------------------",
        ...generatedRequirementsTxt.split("\n"),
        "----------------------------------------------------"
      ];
    } else if (cmdClean === "tree") {
      response = [
        `[${timestamp}] [INFO] Querying file systems...`,
        "📁 Aegis_Lab_Workspace_Root",
        ...activeFolders.map(f => {
          const folderObj = MASTER_FOLDERS.find(mf => mf.id === f);
          const subs = folderObj ? folderObj.subfolders : [];
          return `  ├── 📁 ${f}\n${subs.map((s, idx) => `  │   ${idx === subs.length - 1 ? "└──" : "├──"} 📄 ${s}`).join("\n")}`;
        }),
        "  ├── 📄 .gitignore",
        "  ├── 📄 requirements.txt",
        "  └── 📄 WORKSPACE_README.md"
      ];
    } else if (cmdClean === "qebim-status") {
      response = [
        `[${timestamp}] [QUERY] Verifying Entanglement seals...`,
        `  Local device q_m status: LOCKED (HSM partition 4)`,
        `  Downlink q_p status:     ${qebimStage === "executed" ? "RETURNED" : qebimStage === "prepared" ? "ORBITAL TRANSIT" : "UNINITIALIZED"}`,
        `  Telemetry Integrity:     ${quantumState.integrityStatus.toUpperCase()}`,
        `  Observed Deviation:      ${(quantumState.deviation * 100).toFixed(1)}%`
      ];
    } else {
      response = [
        `Command not recognized: '${cmd}'.`,
        "Type 'help' to audit available operations."
      ];
    }

    setTerminalHistory(prev => [
      ...prev,
      `aegis-operative@cyber-lab:~# ${cmd}`,
      ...response,
      ""
    ]);
    setTerminalInput("");
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* ==============================================================================
          HEADER ZONE (STRICT TOP BAR CONTRACT)
          Zone 1: Aegis Cyber Lab  |  Zone 2: Provisioner, QE-BIM, Dependencies... | Zone 3: Main Action
          ============================================================================== */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0B0E17] shrink-0 sticky top-0 z-50">
        {/* Zone 1: Brand Wordmark (Single Text Element) */}
        <a href="#" className="text-xl font-display font-bold tracking-wider text-cyan-400 select-none">
          AEGIS CYBER LAB
        </a>

        {/* Zone 2: Navigation Links (4-6 links) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            onClick={() => setSelectedTab("provisioner")}
            className={`transition-all relative py-1 hover:text-cyan-400 font-display ${selectedTab === "provisioner" ? "text-cyan-400 font-bold" : "text-slate-400"}`}
          >
            Workspace Provisioner
            {selectedTab === "provisioner" && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-cyan-400" />
            )}
          </button>
          <button
            onClick={() => setSelectedTab("qebim")}
            className={`transition-all relative py-1 hover:text-cyan-400 font-display ${selectedTab === "qebim" ? "text-cyan-400 font-bold" : "text-slate-400"}`}
          >
            QE-BIM Emulator
            {selectedTab === "qebim" && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-cyan-400" />
            )}
          </button>
          <button
            onClick={() => setSelectedTab("dependencies")}
            className={`transition-all relative py-1 hover:text-cyan-400 font-display ${selectedTab === "dependencies" ? "text-cyan-400 font-bold" : "text-slate-400"}`}
          >
            Library Manager
            {selectedTab === "dependencies" && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-cyan-400" />
            )}
          </button>
          <button
            onClick={() => setSelectedTab("reference")}
            className={`transition-all relative py-1 hover:text-cyan-400 font-display ${selectedTab === "reference" ? "text-cyan-400 font-bold" : "text-slate-400"}`}
          >
            Compliance Standard
            {selectedTab === "reference" && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-cyan-400" />
            )}
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => simulateDownload("setup_lab.py", generatedSetupLabPy)}
            className="px-4 py-2 text-xs font-display font-semibold text-[#07090E] bg-cyan-400 hover:bg-cyan-300 active:scale-95 transition-all rounded duration-150 cursor-pointer flex items-center gap-2"
          >
            <Folder className="w-3.5 h-3.5" />
            Download Setup Code
          </button>
        </div>
      </header>

      {/* ==============================================================================
          GLOBAL TELEMETRY RIBBON
          ============================================================================== */}
      <div className="bg-[#111827] border-b border-slate-800 px-6 py-2 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-cyan-400 font-semibold font-display">● MISSION CALIBRATION ACTIVE</span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            SYSTEM TIME: <span className="text-slate-300">2026-09-28 21:43 UTC</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>CONFIGURED DIRECTORIES: <span className="text-cyan-400 font-bold font-mono">{activeFolders.length}</span></span>
          <span className="text-slate-600">|</span>
          <span>COMPLIANCE PACKAGES: <span className="text-cyan-400 font-bold font-mono">{activeLibs.length} / 18</span></span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1">
            ENTANGLEMENT SEAL: 
            <span className={`font-bold uppercase ${quantumState.integrityStatus === "nominal" ? "text-emerald-400" : "text-rose-400"}`}>
              {quantumState.integrityStatus}
            </span>
          </span>
        </div>
      </div>

      {/* ==============================================================================
          MAIN CONTENT VIEWPORT
          ============================================================================== */}
      <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto">
        
        {/* ==============================================================================
            TAB 1: WORKSPACE PROVISIONER
            ============================================================================== */}
        {selectedTab === "provisioner" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Control Panel - Directory Architect (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-display font-semibold tracking-wider text-cyan-400 flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-cyan-400" />
                    WORKSPACE ARCHITECT
                  </h2>
                  <span className="text-[11px] font-mono text-slate-500">v2.1</span>
                </div>
                
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Select and arrange directories for your local cybersecurity environment. Toggling folders dynamically generates robust script frameworks to provision folders, metadata guides, and security gitignores.
                </p>

                <div className="flex flex-col gap-3">
                  <span className="text-xs font-mono text-slate-400 tracking-wider">PRIMARY DIRECTORIES (REQUIRED)</span>
                  <div className="grid grid-cols-1 gap-2">
                    {MASTER_FOLDERS.map((folder) => {
                      const isSelected = activeFolders.includes(folder.id);
                      return (
                        <div
                          key={folder.id}
                          onClick={() => handleFolderToggle(folder.id)}
                          className={`border rounded p-3 cursor-pointer transition-all ${
                            isSelected
                              ? "border-cyan-500/40 bg-cyan-950/10 hover:bg-cyan-950/20"
                              : "border-slate-800 bg-[#0E131F]/50 hover:bg-[#0E131F] text-slate-400"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex gap-2.5">
                              {isSelected ? (
                                <FolderOpen className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                              ) : (
                                <Folder className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                              )}
                              <div>
                                <span className={`text-xs font-mono font-bold tracking-tight block ${isSelected ? "text-cyan-200" : "text-slate-400"}`}>
                                  {folder.name}/
                                </span>
                                <span className="text-[11px] leading-snug text-slate-500 block mt-1">
                                  {folder.description}
                                </span>
                              </div>
                            </div>
                            <div className="pt-0.5">
                              {isSelected ? (
                                <span className="text-[10px] bg-cyan-950 text-cyan-300 px-1.5 py-0.5 font-mono border border-cyan-500/20 rounded">
                                  ACTIVE
                                </span>
                              ) : (
                                <span className="text-[10px] bg-slate-900 text-slate-500 px-1.5 py-0.5 font-mono border border-slate-800 rounded">
                                  OFFLINE
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dynamic File System Tree Visualization */}
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <h3 className="text-xs font-mono text-slate-400 tracking-wider mb-4 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-cyan-400" />
                  DYNAMIC FILESYSTEM MAP (PREVIEW)
                </h3>

                <div className="font-mono text-xs text-slate-300 p-4 rounded bg-[#07090E] border border-slate-800 leading-relaxed overflow-x-auto">
                  <div>
                    <span className="text-cyan-400 font-bold">📂 aegis-cyber-lab/</span>
                  </div>
                  {activeFolders.map((folderId, idx) => {
                    const fObj = MASTER_FOLDERS.find(f => f.id === folderId);
                    if (!fObj) return null;
                    return (
                      <div key={folderId} className="pl-4">
                        <span>├── 📁 <span className="text-slate-200 font-semibold">{fObj.name}/</span></span>
                        {fObj.subfolders.map((sub, sIdx) => (
                          <div key={sub} className="pl-4">
                            <span>
                              │&nbsp;&nbsp; {sIdx === fObj.subfolders.length - 1 ? "└──" : "├──"} 📄 <span className="text-slate-400">{sub}/</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                  <div className="pl-4 text-slate-500">
                    <span>├── 📄 .gitignore</span>
                  </div>
                  <div className="pl-4 text-slate-500">
                    <span>├── 📄 requirements.txt</span>
                  </div>
                  <div className="pl-4 text-slate-500">
                    <span>└── 📄 WORKSPACE_README.md</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Display - Setup Code Generation Workspace (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Generated setup_lab.py View */}
              <div className="bg-[#0B0E17] border border-slate-800 rounded overflow-hidden flex flex-col">
                <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-[#0E131F]">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono font-bold text-slate-200">setup_lab.py (Auto-Generated)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(generatedSetupLabPy, "script")}
                      className="px-2.5 py-1 text-xs font-mono bg-slate-800 hover:bg-slate-700 active:scale-95 transition-all text-slate-300 rounded flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedScript ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-400" />
                          Copy Code
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => simulateDownload("setup_lab.py", generatedSetupLabPy)}
                      className="px-2.5 py-1 text-xs font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 active:scale-95 transition-all rounded flex items-center gap-1.5 cursor-pointer"
                    >
                      Download Script
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-[#07090E] overflow-x-auto max-h-[460px] min-h-[460px]">
                  <pre className="font-mono text-xs text-slate-400 leading-relaxed select-all">
                    <code>{generatedSetupLabPy}</code>
                  </pre>
                </div>
              </div>

              {/* Console Execution Terminal */}
              <div className="bg-[#0B0E17] border border-slate-800 rounded overflow-hidden flex flex-col scanlines relative">
                <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between bg-black/60">
                  <div className="flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[11px] font-mono text-slate-400 tracking-wide uppercase">Hypervisor Operative Terminal</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-emerald-400">SESSION TERMINAL ONLINE</span>
                  </div>
                </div>

                <div className="p-4 bg-[#05070B] min-h-[220px] max-h-[220px] overflow-y-auto font-mono text-[11px] text-cyan-300/90 leading-relaxed flex flex-col">
                  {terminalHistory.map((line, idx) => (
                    <div key={idx} className="whitespace-pre-wrap">{line}</div>
                  ))}
                  <div ref={terminalBottomRef} />
                </div>

                <form onSubmit={handleTerminalSubmit} className="flex border-t border-slate-800 bg-black/40">
                  <span className="pl-4 py-2 text-cyan-400 font-mono text-[11px] select-none">aegis-operative@cyber-lab:~#</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="Type 'help' to audit available operations..."
                    className="flex-1 bg-transparent border-0 px-2 py-2 text-[11px] font-mono text-cyan-200 outline-none focus:ring-0 placeholder-cyan-800"
                  />
                  <button type="submit" className="px-4 text-xs font-mono text-cyan-400 hover:text-cyan-200 border-l border-slate-800 transition-colors">
                    Execute
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

        {/* ==============================================================================
            TAB 2: INTERACTIVE QE-BIM EMULATOR
            ============================================================================== */}
        {selectedTab === "qebim" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Control Column - Setup QE-BIM (lg:col-span-4) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-display font-semibold tracking-wider text-cyan-400 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    QE-BIM SETTINGS
                  </h2>
                  <span className="text-[10px] font-mono text-rose-400 border border-rose-500/20 bg-rose-950/20 px-1.5 py-0.5 rounded">TAMPER SEAL</span>
                </div>
                
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Verify the integrity of a remote quantum computation against unauthorized measurement or manipulation. QE-BIM leverages physical entanglement (Bell States) as a tamper-evident seal.
                </p>

                {/* Scenario Selectors */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono text-slate-400">SELECT REMOTE OPERATION CONDITION</span>
                    <span className="text-[10px] text-slate-500">Choose benign or simulated malicious transit vectors.</span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {/* Scenario 1: Benign */}
                    <button
                      onClick={() => { setQebimScenario("benign"); handleQebimReset(); }}
                      className={`flex items-start text-left p-3 border rounded transition-all ${
                        qebimScenario === "benign"
                          ? "border-cyan-500/40 bg-cyan-950/20"
                          : "border-slate-800 bg-[#0E131F]/50 hover:bg-[#0E131F]"
                      }`}
                    >
                      <div className="flex items-center gap-2 mt-0.5 mr-2">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${qebimScenario === "benign" ? "border-cyan-400" : "border-slate-600"}`}>
                          {qebimScenario === "benign" && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-200 block">Benign Computation (Nominal)</span>
                        <span className="text-[11px] text-slate-500 block mt-0.5 leading-relaxed">
                          Standard remote execution. Downlink operates nominally. Entanglement holds, and verification code returns |00⟩.
                        </span>
                      </div>
                    </button>

                    {/* Scenario 2: Measurement Intervention */}
                    <button
                      onClick={() => { setQebimScenario("measure"); handleQebimReset(); }}
                      className={`flex items-start text-left p-3 border rounded transition-all ${
                        qebimScenario === "measure"
                          ? "border-rose-500/40 bg-rose-950/10"
                          : "border-slate-800 bg-[#0E131F]/50 hover:bg-[#0E131F]"
                      }`}
                    >
                      <div className="flex items-center gap-2 mt-0.5 mr-2">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${qebimScenario === "measure" ? "border-rose-400" : "border-slate-600"}`}>
                          {qebimScenario === "measure" && <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-200 block">Premature Channel Measurement</span>
                        <span className="text-[11px] text-slate-500 block mt-0.5 leading-relaxed">
                          Attacker intercepts the downlink and measures the payload qubit q_p, causing decoherence and wave-function collapse.
                        </span>
                      </div>
                    </button>

                    {/* Scenario 3: Unauthorized X-Gate */}
                    <button
                      onClick={() => { setQebimScenario("gate"); handleQebimReset(); }}
                      className={`flex items-start text-left p-3 border rounded transition-all ${
                        qebimScenario === "gate"
                          ? "border-rose-500/40 bg-rose-950/10"
                          : "border-slate-800 bg-[#0E131F]/50 hover:bg-[#0E131F]"
                      }`}
                    >
                      <div className="flex items-center gap-2 mt-0.5 mr-2">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${qebimScenario === "gate" ? "border-rose-400" : "border-slate-600"}`}>
                          {qebimScenario === "gate" && <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-200 block">Unauthorized Bit-Flip Attack (X-Gate)</span>
                        <span className="text-[11px] text-slate-500 block mt-0.5 leading-relaxed">
                          Attacker attempts malicious logic injection by forcing an X-gate payload swap. Joint measure flips output to |01⟩.
                        </span>
                      </div>
                    </button>

                    {/* Scenario 4: Phase-Flip Z-Gate */}
                    <button
                      onClick={() => { setQebimScenario("phase"); handleQebimReset(); }}
                      className={`flex items-start text-left p-3 border rounded transition-all ${
                        qebimScenario === "phase"
                          ? "border-rose-500/40 bg-rose-950/10"
                          : "border-slate-800 bg-[#0E131F]/50 hover:bg-[#0E131F]"
                      }`}
                    >
                      <div className="flex items-center gap-2 mt-0.5 mr-2">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${qebimScenario === "phase" ? "border-rose-400" : "border-slate-600"}`}>
                          {qebimScenario === "phase" && <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-200 block">Phase-Flip Leak (Z-Gate Tap)</span>
                        <span className="text-[11px] text-slate-500 block mt-0.5 leading-relaxed">
                          Attacker attempts phase monitoring on the physical channel. Phase changes mapped to Bell measurement parity-flip.
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Core Pipeline Controls */}
                <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col gap-3">
                  {qebimStage === "idle" && (
                    <button
                      onClick={handleQebimPrepare}
                      className="w-full py-2.5 text-xs font-display font-bold text-[#07090E] bg-cyan-400 hover:bg-cyan-300 transition-all rounded shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Atom className="w-4 h-4 animate-spin-slow" />
                      PREPARE ENTANGLED PAYLOAD
                    </button>
                  )}

                  {qebimStage === "prepared" && (
                    <button
                      onClick={handleQebimExecute}
                      className="w-full py-2.5 text-xs font-display font-bold text-[#07090E] bg-amber-400 hover:bg-amber-300 transition-all rounded shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      EXECUTE REMOTE COMPUTATION
                    </button>
                  )}

                  {qebimStage === "executed" && (
                    <button
                      onClick={handleQebimReset}
                      className="w-full py-2.5 text-xs font-display font-bold text-cyan-400 border border-cyan-800 hover:bg-cyan-950/20 transition-all rounded flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      RESET SIMULATION BASES
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Display - Interactive HUD & Mathematical Verification (lg:col-span-8) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Entanglement Status HUD */}
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Orbital Signal & Entanglement Telemetry Map
                  </h3>
                  <div className="flex items-center gap-1.5 font-mono text-xs">
                    <span className="text-slate-500">STATUS:</span>
                    {qebimStage === "idle" && (
                      <span className="text-slate-400 px-1.5 py-0.5 rounded border border-slate-800 bg-slate-900">UNINITIALIZED</span>
                    )}
                    {qebimStage === "prepared" && (
                      <span className="text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-950 bg-cyan-950/20 animate-pulse">EN ROUTE</span>
                    )}
                    {qebimStage === "executed" && (
                      <span className={`px-1.5 py-0.5 rounded border ${quantumState.integrityStatus === "nominal" ? "text-emerald-400 border-emerald-950 bg-emerald-950/10" : "text-rose-400 border-rose-950 bg-rose-950/10 animate-pulse"}`}>
                        {quantumState.integrityStatus === "nominal" ? "✓ SECURE NOMINAL" : "✖ TAMPER VERIFICATION FAILED"}
                      </span>
                    )}
                  </div>
                </div>

                {/* State Vector Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  {Object.entries(quantumState.probabilities).map(([stateLabel, prob]) => (
                    <div key={stateLabel} className="bg-[#07090E] border border-slate-800 rounded p-4 relative overflow-hidden">
                      {/* Probability percentage gauge */}
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-cyan-500/5 transition-all duration-500"
                        style={{ height: `${prob}%` }}
                      />
                      <span className="text-xs font-mono text-slate-500 block">STATE {stateLabel}</span>
                      <span className="text-2xl font-mono font-bold text-slate-200 mt-2 block tabular-nums">
                        {prob.toFixed(1)}<span className="text-xs text-slate-500 font-normal ml-0.5">%</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 block mt-1">
                        Amplitude: <span className="text-cyan-400 font-semibold">{quantumState.amplitudes[stateLabel]}</span>
                      </span>
                    </div>
                  ))}
                </div>

                {/* SVG Visual Representation of qubits */}
                <div className="bg-[#07090E] border border-slate-800 rounded p-6 flex flex-col md:flex-row items-center justify-around gap-6">
                  {/* Qubit 1: Monitor q_m */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border-2 border-cyan-500/40 flex items-center justify-center relative bg-cyan-950/10 glow-cyan">
                      <Atom className="w-8 h-8 text-cyan-400 animate-spin-slow" />
                      <div className="absolute top-0 right-0 w-4 h-4 bg-[#07090E] border border-cyan-500/40 rounded-full flex items-center justify-center text-[8px] font-mono font-bold text-cyan-400">
                        qm
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 mt-2">MONITOR QUBIT</span>
                    <span className="text-[9px] font-mono text-emerald-400">LOCKED (LOCAL CLIENT)</span>
                  </div>

                  {/* Entanglement Beam (Line) */}
                  <div className="flex-1 max-w-[200px] h-1 bg-slate-800 relative flex items-center justify-center">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r transition-all duration-300 ${
                        qebimStage === "idle"
                          ? "from-slate-800 to-slate-800"
                          : quantumState.integrityStatus === "nominal"
                          ? "from-cyan-500 to-cyan-400 animate-pulse"
                          : "from-rose-500 via-slate-800 to-slate-800 animate-pulse"
                      }`}
                    />
                    <span className="absolute top-[-15px] text-[9px] font-mono text-slate-500 whitespace-nowrap">
                      {qebimStage === "idle" ? "DISCONNECTED" : "ENTANGLEMENT BOND"}
                    </span>
                  </div>

                  {/* Qubit 2: Payload q_p */}
                  <div className="flex flex-col items-center">
                    <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center relative bg-slate-900 ${
                      qebimStage === "idle"
                        ? "border-slate-800 text-slate-600"
                        : quantumState.integrityStatus === "nominal"
                        ? "border-cyan-500/40 text-cyan-400 glow-cyan"
                        : "border-rose-500/40 text-rose-400 glow-rose"
                    }`}>
                      <Binary className="w-8 h-8" />
                      <div className="absolute top-0 right-0 w-4 h-4 bg-[#07090E] border border-slate-700 rounded-full flex items-center justify-center text-[8px] font-mono font-bold">
                        qp
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 mt-2">PAYLOAD QUBIT</span>
                    <span className="text-[9px] font-mono text-slate-500">
                      {qebimStage === "idle" ? "STANDBY" : qebimStage === "prepared" ? "ORBITAL DOCK" : "RETURNED"}
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Real-time Telemetry Verification Analyzer */}
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    AI Client Verification Telemetry Analysis
                  </h3>
                </div>

                <div className="bg-[#07090E] border border-slate-800 rounded p-4 flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex flex-col items-center shrink-0">
                    <span className="text-[10px] font-mono text-slate-500">MAX STATE DEVIATION</span>
                    <span className={`text-4xl font-mono font-bold mt-2 ${quantumState.integrityStatus === "nominal" ? "text-emerald-400" : "text-rose-400"}`}>
                      {(quantumState.deviation * 100).toFixed(1)}%
                    </span>
                    <span className="text-[9px] font-mono text-slate-600 mt-1">Threshold: &lt; 5.0%</span>
                  </div>

                  <div className="flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono text-slate-400">CONCLUSION:</span>
                      <span className={`text-xs font-mono font-bold ${quantumState.integrityStatus === "nominal" ? "text-emerald-400" : "text-rose-400"}`}>
                        {quantumState.integrityStatus === "nominal" ? "INTEGRITY SEAL INTACT" : "CRITICAL ANOMALY BREACH"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-mono">
                      {quantumState.aiAnalysisText}
                    </p>
                  </div>
                </div>
              </div>

              {/* Detailed Real-Time Mathematical Logic Logs */}
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                  Simulation Execution Logs
                </h3>
                <div className="bg-black/60 border border-slate-800 rounded p-4 max-h-[160px] overflow-y-auto font-mono text-[11px] text-slate-400 flex flex-col gap-1.5 leading-relaxed">
                  {quantumLogs.length === 0 ? (
                    <span className="text-slate-600 italic">No operations executed yet. Click 'Prepare Entangled Payload' to initiate quantum monitoring.</span>
                  ) : (
                    quantumLogs.map((log, idx) => (
                      <div key={idx} className={log.includes("[WARNING]") ? "text-rose-400 font-semibold" : ""}>{log}</div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==============================================================================
            TAB 3: COMPREHENSIVE LIBRARY EXPLORER
            ============================================================================== */}
        {selectedTab === "dependencies" && (
          <div className="flex flex-col gap-6">
            <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-display font-semibold tracking-wider text-cyan-400 flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" />
                  PYTHON CYBER LAB LIBRARY ARCHIVE
                </h2>
                <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                  <span>TOTAL COMPLIANCE: {activeLibs.length} / {ALL_LIBRARIES.length} SELECTED</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Check and audit standard modular dependencies configured inside your laboratory. These packages are defined directly inside `requirements.txt` to bootstrap binary environments, reverse engineering tools, machine learning predictors, and quantum simulations.
              </p>
            </div>

            {/* Grid of Libraries */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALL_LIBRARIES.map((lib) => {
                const isActive = activeLibs.includes(lib.name);
                return (
                  <div
                    key={lib.name}
                    onClick={() => handleLibToggle(lib.name)}
                    className={`border rounded p-5 cursor-pointer transition-all flex flex-col justify-between h-[200px] ${
                      isActive
                        ? "border-cyan-500/40 bg-cyan-950/10 hover:bg-cyan-950/20"
                        : "border-slate-800 bg-[#0E131F]/50 hover:bg-[#0E131F] text-slate-400"
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-mono font-bold ${isActive ? "text-cyan-200" : "text-slate-400"}`}>
                            {lib.name}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            v{lib.version}
                          </span>
                        </div>
                        <div>
                          {isActive ? (
                            <CheckSquare className="w-4 h-4 text-cyan-400" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-600" />
                          )}
                        </div>
                      </div>

                      {/* Zero-Pill Text Metadata Separation */}
                      <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                        <span>{lib.category}</span>
                        <span>·</span>
                        <span className="text-cyan-600">ACTIVE</span>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-3">
                        {lib.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500 mt-2">
                      <span>PRIMARY ROLE:</span>
                      <span className="text-slate-400 text-right truncate max-w-[200px]">{lib.primaryUse}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* side-by-side requirements.txt generator */}
            <div className="bg-[#0B0E17] border border-slate-800 rounded overflow-hidden flex flex-col mt-4">
              <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-[#0E131F]">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono font-bold text-slate-200">requirements.txt (Interactive Preview)</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(generatedRequirementsTxt, "reqs")}
                    className="px-2.5 py-1 text-xs font-mono bg-slate-800 hover:bg-slate-700 active:scale-95 transition-all text-slate-300 rounded flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedReqs ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-slate-400" />
                        Copy File
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => simulateDownload("requirements.txt", generatedRequirementsTxt)}
                    className="px-2.5 py-1 text-xs font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 active:scale-95 transition-all rounded flex items-center gap-1.5 cursor-pointer"
                  >
                    Download requirements.txt
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#07090E] overflow-x-auto max-h-[360px] min-h-[360px]">
                <pre className="font-mono text-xs text-slate-400 leading-relaxed select-all">
                  <code>{generatedRequirementsTxt}</code>
                </pre>
              </div>
            </div>

          </div>
        )}

        {/* ==============================================================================
            TAB 4: REFERENCE & AUDITING STANDARD GUIDELINES
            ============================================================================== */}
        {selectedTab === "reference" && (
          <div className="flex flex-col gap-6">
            
            {/* Hardening Checklist Card */}
            <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-display font-semibold tracking-wider text-cyan-400 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                  CYBERSECURITY LABORATORY COMPLIANCE CHECKLIST
                </h2>
                <span className="text-xs font-mono text-slate-500">NIST PQC-2026 STANDARD</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs text-slate-400 font-mono tracking-wider">
                      <th className="pb-3 font-semibold">SECURITY LAYER</th>
                      <th className="pb-3 font-semibold">MANDATED AUDIT CONTROL</th>
                      <th className="pb-3 font-semibold">IMPLEMENTATION ALGORITHM</th>
                      <th className="pb-3 font-semibold">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs text-slate-300 divide-y divide-slate-800">
                    <tr>
                      <td className="py-4 font-mono font-semibold text-slate-200">QE-BIM Integration</td>
                      <td className="py-4 text-slate-400">Verifying quantum state processing path integrity and transit channels.</td>
                      <td className="py-4 font-mono text-cyan-400">Bell-Basis State Verification Circuit</td>
                      <td className="py-4 text-emerald-400 font-mono font-bold">● IMPLEMENTED</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-mono font-semibold text-slate-200">Asymmetric Exchange</td>
                      <td className="py-4 text-slate-400">Replacement of legacy RSA-2048 with quantum-resistant key-encapsulation.</td>
                      <td className="py-4 font-mono text-cyan-400">CRYSTALS-Kyber512 (Post-Quantum)</td>
                      <td className="py-4 text-emerald-400 font-mono font-bold">● STAGED</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-mono font-semibold text-slate-200">Network Forensics</td>
                      <td className="py-4 text-slate-400">Real-time sniffing, protocol parsing, and packet synthesis auditing.</td>
                      <td className="py-4 font-mono text-cyan-400">Scapy + Decryption Decoders</td>
                      <td className="py-4 text-emerald-400 font-mono font-bold">● COMPLIANT</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-mono font-semibold text-slate-200">Binary Auditing</td>
                      <td className="py-4 text-slate-400">Symbolic path validation, branch auditing, and emulation diagnostics.</td>
                      <td className="py-4 font-mono text-cyan-400">angr + Z3 Solver Framework</td>
                      <td className="py-4 text-emerald-400 font-mono font-bold">● ARMED</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-mono font-semibold text-slate-200">Dynamic UI Telemetry</td>
                      <td className="py-4 text-slate-400">Syntactic console formatting, logging, and operational dashboards.</td>
                      <td className="py-4 font-mono text-cyan-400">Rich Log Panels + Matplotlib Charts</td>
                      <td className="py-4 text-emerald-400 font-mono font-bold">● OPERATIONAL</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* MITRE ATT&CK & Defense Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Threat Actor Vector Mapping (MITRE TTPs)
                  </h3>
                </div>
                <div className="font-mono text-xs text-slate-300 divide-y divide-slate-800">
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">T1562 - Impair Defenses:</span>
                    <span className="text-rose-400 font-semibold">Tampering with modem.conf</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">T1110 - Brute Force Authentication:</span>
                    <span className="text-rose-400 font-semibold">Timing credential stuffing</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">T1200 - Supply Chain Compromise:</span>
                    <span className="text-rose-400 font-semibold">Polymorphic signed firmware drop</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">T1573 - Encrypted Communications:</span>
                    <span className="text-rose-400 font-semibold">Premature state measurements</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0B0E17] border border-slate-800 rounded p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Aegis Bifrost Advanced Safeguards
                  </h3>
                </div>
                <div className="font-mono text-xs text-slate-300 divide-y divide-slate-800">
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">File Integrity Monitor:</span>
                    <span className="text-emerald-400 font-semibold">Self-healing in &lt; 1s</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">Deception Technology:</span>
                    <span className="text-emerald-400 font-semibold">Honeypot dynamic routing</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">Bifrost SDR Phase-Cancellation:</span>
                    <span className="text-emerald-400 font-semibold">Waveform nullification</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-slate-400">Symbolic Binary Extraction:</span>
                    <span className="text-emerald-400 font-semibold">angr path deletion</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* ==============================================================================
          FOOTER SURFACE (MANDATORY SITE FOOTER - QUIET LINKS)
          ============================================================================== */}
      <footer className="border-t border-slate-800 bg-[#0B0E17] px-6 py-4 flex items-center justify-between text-xs text-slate-500 shrink-0">
        <div>
          <span>© 2026 Aegis Security Command. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-slate-300 transition-colors">Lab Standard Docs</a>
          <span>·</span>
          <a href="#" className="hover:text-slate-300 transition-colors">MITRE Matrix</a>
          <span>·</span>
          <a href="#" className="hover:text-slate-300 transition-colors">Quantum Security Seals</a>
        </div>
      </footer>

      {/* Download Status Toast overlay */}
      {downloadProgress && (
        <div className="fixed bottom-6 right-6 bg-[#0E131F] border border-cyan-500/30 px-4 py-3 rounded shadow-2xl z-50 flex items-center gap-3 animate-fade-in font-mono text-xs">
          <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
          <div>
            <span className="text-slate-200 block font-semibold">Bootstrapping File Transfer</span>
            <span className="text-slate-500 block mt-0.5">Downloading {downloadProgress}...</span>
          </div>
        </div>
      )}

    </div>
  );
}
