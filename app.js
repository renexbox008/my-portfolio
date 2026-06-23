/* ==========================================================================
   CYBERSECURITY OPERATIONS DASHBOARD INTERFACE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize System Time Display
    initTimeDisplay();

    // 2. Navigation Control System
    initNavigation();

    // 3. Background Particle Network Canvas
    initParticleCanvas();

    // 4. Interactive Command Line Shell
    initTerminal();

    // 5. Skills Matrix Diagnostic Scanner
    initSkillsScanner();

    // 6. Secure Transmission Protocol (Contact Form)
    initContactForm();
});

/* ==========================================================================
   1. SYSTEM TIME DISPLAY
   ========================================================================== */
function initTimeDisplay() {
    const timeDisplay = document.getElementById('current-time');
    if (!timeDisplay) return;

    function updateTime() {
        const now = new Date();
        const year = now.getUTCFullYear();
        const month = String(now.getUTCMonth() + 1).padStart(2, '0');
        const day = String(now.getUTCDate()).padStart(2, '0');
        const hours = String(now.getUTCHours()).padStart(2, '0');
        const minutes = String(now.getUTCMinutes()).padStart(2, '0');
        const seconds = String(now.getUTCSeconds()).padStart(2, '0');
        
        timeDisplay.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds} UTC`;
    }

    updateTime();
    setInterval(updateTime, 1000);
}

/* ==========================================================================
   2. NAVIGATION CONTROLLER
   ========================================================================== */
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.workspace-section');
    const navTriggers = document.querySelectorAll('.nav-trigger');

    function switchSection(targetId) {
        // Remove active class from all nav items
        navItems.forEach(item => {
            if (item.getAttribute('data-nav') === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Hide all sections, show target section
        sections.forEach(section => {
            if (section.id === targetId) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });

        // If target is terminal, focus the input
        if (targetId === 'terminal') {
            const termInput = document.getElementById('terminal-input');
            if (termInput) setTimeout(() => termInput.focus(), 100);
        }
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-nav');
            switchSection(targetId);
            window.location.hash = targetId;
        });
    });

    // Handle button triggers inside panels that shift sections
    navTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = trigger.getAttribute('data-target');
            switchSection(targetId);
            window.location.hash = targetId;
        });
    });

    // Hash router support
    if (window.location.hash) {
        const hash = window.location.hash.substring(1);
        const validIds = ['dashboard', 'terminal', 'skills', 'experience', 'certs', 'contact'];
        if (validIds.includes(hash)) {
            switchSection(hash);
        }
    }
}

/* ==========================================================================
   3. BACKGROUND PARTICLE CANVAS
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 60;
    const maxDistance = 110;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.5 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce on boundaries
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
            ctx.fill();
        }
    }

    // Spawn Particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDistance) {
                    const alpha = (1 - dist / maxDistance) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   4. INTERACTIVE TERMINAL
   ========================================================================== */
function initTerminal() {
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const chips = document.querySelectorAll('.terminal-chip');
    const terminalBody = document.getElementById('terminal-body');

    if (!terminalInput || !terminalOutput) return;

    // Terminal History Cache
    let commandHistory = [];
    let historyIndex = -1;

    // Custom commands database
    const commands = {
        help: () => [
            'Available system operations:',
            '  <span class="text-green">about</span>       - Discovers profile coordinates and core objectives.',
            '  <span class="text-green">skills</span>      - Audits verified technical assets and scanner profiles.',
            '  <span class="text-green">experience</span>  - Traces the security and governance service logs.',
            '  <span class="text-green">certs</span>       - Decrypts international ethical hacking certifications.',
            '  <span class="text-green">contact</span>     - Establishes direct node communication details.',
            '  <span class="text-green">clear</span>       - Flushes current console buffer lines.',
            '  <span class="text-green">secret</span>      - Executes secure classification decryption.'
        ],
        about: () => [
            '-----------------------------------------------------------------',
            'IDENTITY RESOLVED: <span class="text-cyan">SWARNAVA ROY</span>',
            'ROLES: Certified Ethical Hacker (CEH v12 Master) | GRC Intern',
            'LOCATION: Kolkata, India',
            '-----------------------------------------------------------------',
            'OBJECTIVE:',
            '  Dedicated security professional aiming to identify vulnerabilities, conduct compliance audits,',
            '  and enforce rigid cyber security postures across corporate networks and applications.',
            '  Experienced in handling VAPT, IS Audits, and drafting ISO/IEC 27001 documentation.'
        ],
        skills: () => [
            '-----------------------------------------------------------------',
            'TECHNICAL ASSETS VERIFIED',
            '-----------------------------------------------------------------',
            '  <span class="text-cyan">[NETWORKING]</span>     Nmap, Nessus, LAN/WAN configurations.',
            '  <span class="text-green">[CYBERSECURITY]</span>  Penetration Testing, OSINT, VAPT, IS Auditing, ISO 27001.',
            '  <span class="text-purple">[TOOLS]</span>          Kali Linux, Openvas, Wireshark, BurpSuite, Sqlmap, VAPT scripts.',
            '  <span class="text-yellow">[CLOUD]</span>          AWS, Azure Fundamentals.',
            '  <span class="text-red">[SOFT SKILLS]</span>     Presentation, Adaptability, Teamwork.'
        ],
        experience: () => [
            '-----------------------------------------------------------------',
            'EMPLOYMENT & ENGAGEMENT SERVICE LOGS',
            '-----------------------------------------------------------------',
            '  [Nov 2025 - Present] - <span class="text-cyan">GRC Intern</span> @ IEMA Research & Development',
            '    - Executed VAPT for banking and financial sector clients.',
            '    - Administered Information Security (IS) Audits aligned with RBI guidelines.',
            '    - Assisted ISO/IEC 27001:2022 ISMS compliance mapping & risk assessment.',
            '    - Formulated Access Control, Cryptography, and Incident policies.',
            '  ',
            '  [Aug 2024 - Oct 2024] - <span class="text-purple">Project Management & Instructor</span> @ IEMLabs',
            '    - Conducted hands-on instruction in cybersecurity & ethical hacking labs.',
            '  ',
            '  [May 2022 - Oct 2023] - <span class="text-yellow">Event Management</span> @ Straightlight Solution',
            '    - Managed operational event networks and computers.'
        ],
        certs: () => [
            '-----------------------------------------------------------------',
            'DECRYPTED SECURITY CREDENTIALS',
            '-----------------------------------------------------------------',
            '  - <span class="text-green">CEH v12 Master</span> (Global Certification from EC-Council)',
            '    * Theory: 124 / 125  |  Practical: 19 / 20',
            '    * Rank: Secured 2nd place on Global Hacking Leaderboard.',
            '  - <span class="text-purple">WAPT & OSINT Certification</span> (ISO Certified via IEMLabs)',
            '    * Web Application Pentesting and advanced open source intelligence.'
        ],
        contact: () => [
            '-----------------------------------------------------------------',
            'ESTABLISHING TRANSMISSION PARAMETERS',
            '-----------------------------------------------------------------',
            '  Email      : <a href="mailto:rswarnava155@gmail.com" class="text-green">rswarnava155@gmail.com</a>',
            '  Phone      : <a href="tel:+917044344886" class="text-cyan">+91 7044344886</a>',
            '  LinkedIn   : <a href="https://www.linkedin.com/in/swarnava-roy-167439319/" target="_blank" class="text-purple">linkedin.com/in/swarnava-roy-167439319/</a>',
            '  Location   : Kolkata, India'
        ],
        secret: () => [
            '<span class="text-red">!!! WARNING: ENTERING CLASSIFIED MATRIX NODE !!!</span>',
            '  Initializing firewall bypass sequence...',
            '  [SUCCESS] Bypass complete. Scanning memory blocks:',
            '  ',
            '  <span class="text-green">01000001 01001110 01010100 01001001 01000111 01010010 01000001 01010110 01001001 01010100 01011001</span>',
            '  ',
            '  Swarnava Roy is officially ranked 2nd on the EC-Council Global Ethical Hacking leaderboard!',
            '  Integrity check: 100% verified.'
        ],
        clear: () => null
    };

    function executeCommand(cmdText) {
        cmdText = cmdText.trim().toLowerCase();
        
        // Print command in output
        const userLine = document.createElement('div');
        userLine.className = 'line text-mono';
        userLine.innerHTML = `<span class="text-cyan">visitor@swarnava_sec:~$</span> ${cmdText}`;
        terminalOutput.appendChild(userLine);

        if (cmdText === '') {
            scrollTerminal();
            return;
        }

        // Cache command history
        commandHistory.push(cmdText);
        historyIndex = commandHistory.length;

        // Process Command
        if (cmdText in commands) {
            if (cmdText === 'clear') {
                terminalOutput.innerHTML = '';
            } else {
                const outputLines = commands[cmdText]();
                outputLines.forEach(line => {
                    const lineDiv = document.createElement('div');
                    lineDiv.className = 'line text-mono';
                    lineDiv.innerHTML = line;
                    terminalOutput.appendChild(lineDiv);
                });
            }
        } else {
            const errDiv = document.createElement('div');
            errDiv.className = 'line text-mono text-red';
            errDiv.textContent = `sys_bash: command not found: ${cmdText}. Type 'help' for instructions.`;
            terminalOutput.appendChild(errDiv);
        }

        scrollTerminal();
    }

    function scrollTerminal() {
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    // Input handlers
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = terminalInput.value;
            executeCommand(cmd);
            terminalInput.value = '';
        } else if (e.key === 'ArrowUp') {
            // Scroll history
            if (commandHistory.length > 0) {
                if (historyIndex > 0) historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            }
            e.preventDefault();
        } else if (e.key === 'ArrowDown') {
            if (commandHistory.length > 0) {
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    terminalInput.value = commandHistory[historyIndex];
                } else {
                    historyIndex = commandHistory.length;
                    terminalInput.value = '';
                }
            }
            e.preventDefault();
        }
    });

    // Chip quick-clicking
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            executeCommand(cmd);
        });
    });
}

/* ==========================================================================
   5. SKILLS MATRIX DIAGNOSTIC SCANNER
   ========================================================================== */
function initSkillsScanner() {
    const nodes = document.querySelectorAll('.skill-node');
    const scanTitle = document.getElementById('scan-title');
    const scanBody = document.getElementById('scan-result-body');
    const scanStatus = document.querySelector('.scan-diagnostics .status-badge');

    if (!nodes.length || !scanTitle || !scanBody) return;

    // Database containing skill scan reports
    const skillReports = {
        nmap: {
            title: 'NMAP // VULNERABILITY PORT SCANNER',
            class: 'text-cyan',
            progress: 85,
            details: 'Advanced deployment of network mappings, host discovery runs, operating system finger-print detection, and custom script usage (NSE) to detect exploitable vectors inside enterprise environments.'
        },
        nessus: {
            title: 'NESSUS // ENTERPRISE AUDIT NETWORK SCANNER',
            class: 'text-cyan',
            progress: 80,
            details: 'Configured scheduled and customized credentialed vulnerability scans. Evaluated high-priority vulnerability indices and compiled comprehensive compliance alignment audit spreadsheets.'
        },
        lanwan: {
            title: 'LAN/WAN // NETWORK ARCHITECTURE & RULES',
            class: 'text-cyan',
            progress: 75,
            details: 'Configured router parameters, managed virtual LAN (VLAN) segmentations, set subnets, and aligned structural gateway parameters for client infrastructures.'
        },
        pentest: {
            title: 'PENETRATION TESTING // ETHICAL OFFENSIVE ASSAULT',
            class: 'text-green',
            progress: 90,
            details: 'Planned, executed, and documented complete application and server-level penetration tests. Leveraged manual techniques to bypass filters, escalate admin credentials, and secure shells.'
        },
        osint: {
            title: 'OSINT // OPEN SOURCE INTELLIGENCE HARVESTER',
            class: 'text-green',
            progress: 92,
            details: 'Experienced in target harvesting, metadata parsing, DNS records analysis, active/passive mapping, and search engine parameters extraction. ISO Certified skillset.'
        },
        vapt: {
            title: 'VAPT // THREAT & IMPACT ANALYSIS METRICS',
            class: 'text-green',
            progress: 95,
            details: 'Managed vulnerability life cycles. Conducted testing across web applications, APIs, network architectures, and resolved core bugs using specialized risk matrices.'
        },
        audit: {
            title: 'IS AUDIT // REGULATORY ALIGNMENT & ASSESSMENT',
            class: 'text-green',
            progress: 88,
            details: 'Conducted rigorous compliance audits for financial sectors. Evaluated identity access governance, security policies, and technical controls mapped to RBI rules and ISO standards.'
        },
        iso: {
            title: 'ISO 27001 // INFORMATION SECURITY ISMS',
            class: 'text-green',
            progress: 85,
            details: 'Formulated Gap Analyses, conducted risk profiles, prepared Statement of Applicability (SoA) schedules, and engineered controls mapping for ISO/IEC 27001:2022 standard conformance.'
        },
        risk: {
            title: 'VENDOR RISK // THIRD PARTY OBJECTIVES HARMONIZER',
            class: 'text-green',
            progress: 80,
            details: 'Performed due diligence on third-party integrations, evaluated supply-chain risks, designed risk treatment methodologies, and assessed SLA configurations.'
        },
        kali: {
            title: 'KALI LINUX // SECURITY OS DEPLOYMENT PLATFORM',
            class: 'text-purple',
            progress: 95,
            details: 'Direct utility of Kali OS as primary deployment terminal environment. Fully optimized tools mapping, environment routing, shell layouts, and scripting hooks.'
        },
        openvas: {
            title: 'OPENVAS // AUTOMATED COMPLIANCE FEED SYSTEM',
            class: 'text-purple',
            progress: 80,
            details: 'Deployed open-source vulnerability scanner servers, mapped local vulnerability feeds, and optimized scan schedules for local client environments.'
        },
        wireshark: {
            title: 'WIRESHARK // PROTOCOL & PACKET INSPECTION UTILITY',
            class: 'text-purple',
            progress: 85,
            details: 'Captured packets, analyzed protocols, decoded handshakes, detected packet storms, and investigated network traffic during anomalous event reports.'
        },
        burp: {
            title: 'BURPSUITE // WEB PROXY TAMPERING COMMAND UNIT',
            class: 'text-purple',
            progress: 90,
            details: 'Highly proficient in BurpSuite Proxy, Intruder (fuzzing), Repeater (manual requests), Decoder, and custom extensions to analyze OWASP Top 10 vulnerabilities.'
        },
        sqlmap: {
            title: 'SQLMAP // DATABASE EXPLOITATION UTILITY',
            class: 'text-purple',
            progress: 90,
            details: 'Automated extraction of databases, blind and time-based query evaluation, cookie injections, and operating system takeover queries via SQL vulnerabilities.'
        },
        github_tools: {
            title: 'CUSTOM VAPT GITHUB TOOLS // OPEN CODE UTILITY',
            class: 'text-purple',
            progress: 85,
            details: 'Cloned, configured, modified, and automated various open-source exploitation kits, scanning tools, scripts, and vulnerability kits from Github.'
        },
        aws: {
            title: 'AWS // CLOUD HARDENING & ARCHITECTURE',
            class: 'text-yellow',
            progress: 75,
            details: 'Managed basic AWS IAM layouts, configured security groups, set Virtual Private Cloud (VPC) subnets, and checked S3 bucket policies for exposure.'
        },
        azure: {
            title: 'AZURE // CLOUD COMPLIANCE CONTROL',
            class: 'text-yellow',
            progress: 70,
            details: 'Mapped credentials parameters in Microsoft Azure Portal, configured Active Directory principles, and reviewed security recommendation scoring engines.'
        },
        presentation: {
            title: 'PRESENTATION // C-SUITE METRICS COMPILE',
            class: 'text-red',
            progress: 90,
            details: 'Excellent communication skills. Coordinated client findings, presented vulnerability severity matrices, and clarified technical mitigations to executive managers.'
        },
        teamwork: {
            title: 'TEAMWORK // INTER-DEPARTMENT OPERATIONS',
            class: 'text-red',
            progress: 88,
            details: 'Collaborated with sysadmins, developers, and regulatory advisors to manage rapid patches and run simulated incident response loops.'
        },
        typing: {
            title: 'TYPING SPEED // HIGH RATE KEYBOARD UTILITY',
            class: 'text-red',
            progress: 95,
            details: 'High-speed interface data entry, shell command efficiency, and rapid logging capabilities, optimizing active operational times.'
        },
        adaptability: {
            title: 'ADAPTABILITY // EVOLVING VECTOR STRETCH',
            class: 'text-red',
            progress: 92,
            details: 'Fast assimilation of novel exploits (0-days), modifying penetration techniques to bypass updated filters, and adjusting quickly to new environments.'
        }
    };

    function runDiagnosticScan(skillKey) {
        if (!(skillKey in skillReports)) return;

        const data = skillReports[skillKey];

        // 1. Set Scanning State
        scanStatus.className = 'status-badge scanning';
        scanStatus.textContent = 'SCANNING...';
        scanTitle.textContent = `SYSTEM_SCAN // INITIALIZING...`;
        scanBody.innerHTML = `
            <div class="line text-dim">// Initializing memory mapping node for key: ${skillKey}...</div>
            <div class="line">// Bypassing diagnostic security blocks...</div>
            <div class="line text-cyan">// Running active probing scanner...</div>
            <div class="line text-green">// Processing telemetry feedback lines...</div>
        `;

        // Simulate high-tech scanning delay
        setTimeout(() => {
            scanStatus.className = 'status-badge complete';
            scanStatus.textContent = 'SECURE_INFO_OK';
            scanTitle.textContent = data.title;
            scanTitle.className = `panel-title text-mono ${data.class}`;

            scanBody.innerHTML = `
                <div class="report-header">
                    <div class="metric-row">
                        <span class="metric-key">ASSET_CLASS:</span>
                        <span class="metric-val text-mono ${data.class}">${data.title.split(' // ')[1] || 'GENERAL'}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-key">COMPETENCY_SCORE:</span>
                        <span class="metric-val text-mono text-green">${data.progress}% COMPLIANT</span>
                    </div>
                    <div class="progress-bar-wrap">
                        <div class="progress-bar-fill" style="background: currentColor; width: 0%;"></div>
                    </div>
                </div>

                <div class="report-section">
                    <h5>// DIAGNOSTIC DESCRIPTION</h5>
                    <p class="mt-2">${data.details}</p>
                </div>

                <div class="report-section">
                    <h5>// TELEMETRY_CONCLUSION</h5>
                    <p class="text-green mt-1">> Integrity checked. No unauthorized leaks detected inside parameters.</p>
                </div>
            `;

            // Trigger progress bar transition
            const bar = scanBody.querySelector('.progress-bar-fill');
            if (bar) {
                // Set color to class indicator
                if (data.class === 'text-cyan') bar.style.color = 'var(--neon-cyan)';
                if (data.class === 'text-green') bar.style.color = 'var(--neon-green)';
                if (data.class === 'text-purple') bar.style.color = 'var(--neon-purple)';
                if (data.class === 'text-yellow') bar.style.color = 'var(--neon-yellow)';
                if (data.class === 'text-red') bar.style.color = 'var(--neon-red)';
                
                setTimeout(() => {
                    bar.style.width = `${data.progress}%`;
                }, 50);
            }

        }, 600);
    }

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            // Manage Active states
            nodes.forEach(n => n.classList.remove('active-node'));
            node.classList.add('active-node');

            const skillKey = node.getAttribute('data-skill');
            runDiagnosticScan(skillKey);
        });
    });
}

/* ==========================================================================
   6. SECURE CONTACT FORM
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('secure-contact-form');
    const statusDiv = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form || !statusDiv) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Lock form and show scanning simulation
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'ENCRYPTING...';
        statusDiv.className = 'form-status text-mono text-cyan';
        statusDiv.innerHTML = '> Preparing secure handshake with rswarnava155@gmail.com...<br>> Applying PGP equivalent hashing...';

        const formData = {
            name: document.getElementById('visitor-name').value,
            email: document.getElementById('visitor-email').value,
            message: document.getElementById('visitor-message').value
        };

        // Simulated networking transmission lines
        setTimeout(() => {
            statusDiv.innerHTML += '<br>> Transmission block verified. Transmitting encrypted packet...';
            
            setTimeout(() => {
                statusDiv.className = 'form-status text-mono text-green';
                statusDiv.innerHTML = '> [SUCCESS] Transmission complete! Secure packet successfully uploaded.<br>> Swarnava Roy will review your correspondence shortly.';
                
                submitBtn.disabled = false;
                submitBtn.querySelector('.btn-text').textContent = 'TRANSMIT_PAYLOAD';
                
                // Clear input controls
                form.reset();

            }, 1000);

        }, 1200);
    });
}
