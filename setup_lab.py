#!/usr/bin/env python3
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

# Color codes for standard terminal fallback
GREEN = "\033[92m"
CYAN = "\033[96m"
YELLOW = "\033[93m"
RED = "\033[91m"
BOLD = "\033[1m"
RESET = "\033[0m"


def print_status(message, category="INFO"):
    """Prints a formatted console message based on category."""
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
    """Checks if 'rich' is available and prints custom message."""
    try:
        import rich
        from rich.console import Console
        from rich.panel import Panel

        console = Console()
        console.print(
            Panel(
                "[bold cyan]Aegis Cyber Lab Provisioner[/bold cyan]\n"
                "[dim]Initializing professional directory structures & environment verification...[/dim]",
                border_style="cyan",
            )
        )
        return True
    except ImportError:
        print(f"{BOLD}{CYAN}===================================================={RESET}")
        print(f"{BOLD}{CYAN}      AEGIS CYBER LAB - AUTOMATED PROVISIONER       {RESET}")
        print(f"{BOLD}{CYAN}===================================================={RESET}")
        print_status("Optional dependency 'rich' not found. Falling back to standard console output.", "INFO")
        return False


def main():
    # Detect the current working directory as the workspace root
    root_path = os.path.abspath(os.path.curdir)

    has_rich = check_dependencies()

    # The exact folder structure requested by the commander
    target_folders = [
        "01_Projects",
        "02_Offline_Docs",
        "03_Tool_Installers",
        "04_Jupyter_Notebooks",
    ]

    print_status(f"Workspace root detected: {BOLD}{root_path}{RESET}", "INFO")
    print_status("Generating primary laboratory architecture...", "INFO")

    created_count = 0
    existed_count = 0

    for folder in target_folders:
        folder_path = os.path.join(root_path, folder)
        try:
            if not os.path.exists(folder_path):
                os.makedirs(folder_path)
                print_status(f"Created folder: {BOLD}{folder}{RESET}", "SUCCESS")
                created_count += 1
                # Create a placeholder .gitkeep to ensure directories are trackable if added to git
                with open(os.path.join(folder_path, ".gitkeep"), "w") as k:
                    k.write("# Keep directory structure")
            else:
                print_status(f"Folder already exists: {BOLD}{folder}{RESET}", "WARN")
                existed_count += 1
        except Exception as e:
            print_status(f"Failed to create folder {folder}. Reason: {e}", "ERROR")

    # Generate helpful workspace assets
    readme_path = os.path.join(root_path, "WORKSPACE_README.md")
    gitignore_path = os.path.join(root_path, ".gitignore")

    try:
        # 1. Create a workspace guide markdown
        with open(readme_path, "w", encoding="utf-8") as f:
            f.write(
                f"""# Aegis Cybersecurity Laboratory Workspace

Welcome to your configured cybersecurity research and development workspace.

## Folder Directory Structure:

1. **`01_Projects/`**
   - Active source code repositories, research scripts, and custom tools.
   - Sub-directories: `aegis_core`, `quantum_sims`, `network_forensics`.

2. **`02_Offline_Docs/`**
   - Cryptographic standards, PQC migration roadmaps, and hardening standards.
   - Threat reports, mitigations, and reference cheat sheets.

3. **`03_Tool_Installers/`**
   - Local packages, binary installers, and custom virtual environments.

4. **`04_Jupyter_Notebooks/`**
   - Interactive research sessions, data analytics, and QE-BIM mathematical modeling.

---
*Created automatically by the Aegis Cyber Lab Setup Tool on {datetime_str()}*
"""
            )
        print_status("Generated 'WORKSPACE_README.md' workspace guide.", "SUCCESS")
    except Exception as e:
        print_status(f"Failed to generate WORKSPACE_README.md: {e}", "WARN")

    try:
        # 2. Create standard gitignore for cybersecurity tools (prevent committing raw dependencies or virtual environments)
        with open(gitignore_path, "w", encoding="utf-8") as f:
            f.write(
                """# Aegis Workspace Gitignore Pattern

# Virtual environments
venv/
.venv/
env/
dist/
build/

# IDE files
.vscode/
.idea/

# Jupyter Notebook checkpoints
.ipynb_checkpoints/
*/.ipynb_checkpoints/

# Operating System specific
.DS_Store
Thumbs.db

# Dynamic cache files
__pycache__/
*.pyc
*.pyo
*.pyd

# Local database / outputs
*.log
*.pem
*.key
crypto_sbom.json
"""
            )
        print_status("Generated standard '.gitignore' file.", "SUCCESS")
    except Exception as e:
        print_status(f"Failed to generate .gitignore: {e}", "WARN")

    print_status(
        f"Provisioning sequence complete. {created_count} created, {existed_count} pre-existing.",
        "SUCCESS",
    )
    print_status(
        f"To install dependencies, execute: {BOLD}pip install -r requirements.txt{RESET}",
        "INFO",
    )


def datetime_str():
    try:
        from datetime import datetime

        return datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    except Exception:
        return "2026-09-28"


if __name__ == "__main__":
    main()
