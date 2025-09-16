document.addEventListener('DOMContentLoaded', () => {
    // Initialize elements and variables
    const elements = {
        // Sound effects
        sounds: {
            key: document.getElementById('keySound'),
            error: document.getElementById('errorSound'),
            success: document.getElementById('successSound')
        },
        // Terminal elements
        terminal: {
            input: document.getElementById('cmd-input'),
            output: document.querySelector('.terminal-output')
        },
        // Sidebar elements
        sidebar: {
            toggle: document.getElementById('mobile-nav-toggle'),
            container: document.querySelector('.sidebar'),
            close: document.querySelector('.sidebar-close'),
            items: document.querySelectorAll('.sidebar-item')
        }
    };

    // Command history
    let commandHistory = [];
    let historyIndex = -1;

    // Basic commands
    const commands = {
        help: `Available commands:
- help: Show this help message
- clear: Clear terminal
- ls: List available tools
- trace [ip]: Trace IP address (e.g., trace 192.168.1.1)
- track [number]: Track phone number (e.g., track +1234567890)

You can also directly enter an IP address or phone number to track it.`,
        clear: null,
        ls: `Available tools:
- IP Tracer: Track IP addresses and network activity
- Phone Tracker: Track phone numbers and call history
- Network Scanner: Analyze network connections
- System Monitor: Monitor system resources`
    };

    // Helper functions
    const utils = {
        // Add output to terminal
        addToOutput(text) {
            if (!text) return;
            const output = document.createElement('div');
            output.textContent = text;
            elements.terminal.output.appendChild(output);
            elements.terminal.output.scrollTop = elements.terminal.output.scrollHeight;
        },

        // Loading animation
        simulateLoading(message, duration = 1000) {
            return new Promise(resolve => {
                const loadingChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
                let i = 0;
                const loadingElement = document.createElement('div');
                loadingElement.className = 'loading';
                elements.terminal.output.appendChild(loadingElement);

                const loadingInterval = setInterval(() => {
                    loadingElement.textContent = `${loadingChars[i]} ${message}`;
                    i = (i + 1) % loadingChars.length;
                    elements.terminal.output.scrollTop = elements.terminal.output.scrollHeight;
                }, 80);

                setTimeout(() => {
                    clearInterval(loadingInterval);
                    loadingElement.remove();
                    resolve();
                }, duration);
            });
        },

        // Random location generator
        randomLocation() {
            const locations = [
                'Kashmir, India', 'Kashmir, India', 'srinagar, India', 'srinagar, India',
                'Kashmir, India', 'srinagar, India', 'Mumbai, India', 'srinagar, India'
            ];
            return locations[Math.floor(Math.random() * locations.length)];
        }
    };

    // Tracking functions
    const tracking = {
        // IP tracking function
        async traceIP(ip) {
            try {
                await utils.simulateLoading('Initializing IP trace...', 1500);
                await utils.simulateLoading('Connecting to global servers...', 1000);
                await utils.simulateLoading('Bypassing firewalls...', 2000);

                const devices = ['iPhone 13', 'Samsung Galaxy S21', 'MacBook Pro', 'Windows PC', 'Linux Server', 'Android Tablet'];
                const browsers = ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera'];
                const osystems = ['Windows 11', 'macOS Monterey', 'Ubuntu 22.04', 'iOS 15', 'Android 12'];
                const isps = ['Comcast', 'Verizon', 'AT&T', 'Charter', 'T-Mobile', 'Sprint'];
                
                const result = `
[!] IP Address Analysis Complete [!]
════════════════════════════════════
IP: ${ip}
Location: ${utils.randomLocation()}
ISP: ${isps[Math.floor(Math.random() * isps.length)]}
Timezone: UTC${['+','-'][Math.floor(Math.random() * 2)]}${Math.floor(Math.random() * 12)}

Device Information:
══════════════════
Device: ${devices[Math.floor(Math.random() * devices.length)]}
OS: ${osystems[Math.floor(Math.random() * osystems.length)]}
Browser: ${browsers[Math.floor(Math.random() * browsers.length)]}
Screen Resolution: ${['1920x1080', '2560x1440', '3840x2160'][Math.floor(Math.random() * 3)]}

Recent Connections:
══════════════════
${[...Array(4)].map(() => `[${new Date(Date.now() - Math.random() * 86400000).toLocaleString()}]
- Connected from: ${utils.randomLocation()}
- Device: ${devices[Math.floor(Math.random() * devices.length)]}
- Activity: ${['Web browsing', 'File download', 'Email access', 'Video streaming'][Math.floor(Math.random() * 4)]}`).join('\n\n')}

Security Status:
══════════════
VPN Detected: ${Math.random() > 0.5 ? 'Yes' : 'No'}
Proxy Use: ${Math.random() > 0.5 ? 'Detected' : 'None'}
Threat Level: ${['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]}`;

                return result;
            } catch (error) {
                return `Error tracing IP: ${error.message}`;
            }
        },

        // Phone tracking function
        async trackPhone(number) {
            try {
                await utils.simulateLoading('Initializing tracking system...', 1500);
                await utils.simulateLoading('Connecting to global database...', 1000);
                await utils.simulateLoading('Retrieving call history...', 2000);

                const carriers = [ 'AT&T', 'T-Mobile', 'Vodafone', 'Orange', 'NTT', 'Airtel'];
                const activities = ['Incoming call', 'Outgoing call', 'SMS sent', 'SMS received', 'Data usage'];
                
                const result = `
[!] Phone Number Analysis Complete [!]
═══════════════════════════════════
Number: ${number}
Carrier: ${carriers[Math.floor(Math.random() * carriers.length)]}
Location: ${utils.randomLocation()}
Status: Active
Signal Strength: ${Math.floor(Math.random() * 100)}%
Last Known Location: ${utils.randomLocation()}

Recent Activity:
═══════════════════
${[...Array(5)].map(() => `[${new Date(Date.now() - Math.random() * 86400000).toLocaleString()}] ${activities[Math.floor(Math.random() * activities.length)]} - ${utils.randomLocation()}`).join('\n')}

Connection History:
══════════════════
${[...Array(3)].map(() => `- Connected to tower in ${utils.randomLocation()} (${Math.floor(Math.random() * 24)}h ago)`).join('\n')}

[!] Warning: This number has been flagged for suspicious activity`;

                return result;
            } catch (error) {
                return `Error tracking phone number: ${error.message}`;
            }
        }
    };

    // Command handlers
    async function handleCommand(cmd) {
        const args = cmd.split(' ');
        const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))$/;
        const phoneRegex = /^\+?[\d\s-]{10,15}$/;

        try {
            // Handle basic commands
            if (cmd === 'clear') {
                elements.terminal.output.innerHTML = '';
                elements.sounds.success.play();
            } else if (cmd === 'help') {
                utils.addToOutput(commands.help);
                elements.sounds.success.play();
            } else if (cmd === 'ls') {
                utils.addToOutput(commands.ls);
                elements.sounds.success.play();
            }
            // Handle IP tracking
            else if (ipRegex.test(cmd)) {
                utils.addToOutput('\n[*] Detected IP address input. Initializing trace...');
                const result = await tracking.traceIP(cmd);
                utils.addToOutput(result);
                elements.sounds.success.play();
            }
            else if (args[0] === 'trace' && args[1]) {
                if (ipRegex.test(args[1])) {
                    utils.addToOutput('\n[*] Initializing IP trace...');
                    const result = await tracking.traceIP(args[1]);
                    utils.addToOutput(result);
                    elements.sounds.success.play();
                } else {
                    utils.addToOutput('Error: Invalid IP address format. Use format: xxx.xxx.xxx.xxx');
                    elements.sounds.error.play();
                }
            }
            // Handle phone tracking
            else if (phoneRegex.test(cmd.replace(/[-\s]/g, ''))) {
                utils.addToOutput('\n[*] Detected phone number. Initializing tracking...');
                const result = await tracking.trackPhone(cmd);
                utils.addToOutput(result);
                elements.sounds.success.play();
            }
            else if (args[0] === 'track' && args[1]) {
                if (phoneRegex.test(args[1].replace(/[-\s]/g, ''))) {
                    utils.addToOutput('\n[*] Initializing phone tracking...');
                    const result = await tracking.trackPhone(args[1]);
                    utils.addToOutput(result);
                    elements.sounds.success.play();
                } else {
                    utils.addToOutput('Error: Invalid phone number format. Use format: +1234567890');
                    elements.sounds.error.play();
                }
            }
            // Unknown command
            else {
                utils.addToOutput('Command not found. Type "help" for available commands.');
                elements.sounds.error.play();
            }
        } catch (error) {
            utils.addToOutput(`Error: ${error.message}`);
            elements.sounds.error.play();
        }
    }

    // Event listeners
    // Command input
    elements.terminal.input.addEventListener('keypress', async (e) => {
        if (e.key === 'Enter') {
            const cmd = elements.terminal.input.value.trim();
            
            // Add command to history
            utils.addToOutput(`$ ${cmd}`);
            if (cmd) {
                commandHistory.unshift(cmd);
                historyIndex = -1;
            }

            await handleCommand(cmd);

            elements.terminal.input.value = '';
            elements.terminal.output.scrollTop = elements.terminal.output.scrollHeight;
        }
    });

    // Command history navigation
    elements.terminal.input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                elements.terminal.input.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > -1) {
                historyIndex--;
                elements.terminal.input.value = historyIndex === -1 ? '' : commandHistory[historyIndex];
            }
        }
    });

    // Typing sound effect
    elements.terminal.input.addEventListener('keydown', (e) => {
        if (e.key.length === 1 || e.key === 'Enter') {
            elements.sounds.key.currentTime = 0;
            elements.sounds.key.play();
        }
    });

    // Sidebar toggle
    elements.sidebar.toggle.addEventListener('click', () => {
        elements.sidebar.container.classList.add('active');
        elements.sounds.success.play();
    });

    // Sidebar close
    elements.sidebar.close.addEventListener('click', () => {
        elements.sidebar.container.classList.remove('active');
        elements.sounds.key.play();
    });

    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (!elements.sidebar.container.contains(e.target) && 
            !elements.sidebar.toggle.contains(e.target) && 
            window.innerWidth <= 768) {
            elements.sidebar.container.classList.remove('active');
        }
    });

    // Handle category selection
    elements.sidebar.items.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            elements.sidebar.items.forEach(li => li.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');
            
            const category = item.getAttribute('data-category');
            const tools = document.querySelectorAll('.tool-card');
            
            tools.forEach(tool => {
                if (category === 'all' || tool.getAttribute('data-category') === category) {
                    tool.style.display = 'block';
                    tool.style.animation = 'fadeIn 0.3s ease forwards';
                } else {
                    tool.style.display = 'none';
                }
            });

            // Close sidebar on mobile after selection
            if (window.innerWidth <= 768) {
                elements.sidebar.container.classList.remove('active');
            }

            elements.sounds.key.play();
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            elements.sidebar.container.classList.remove('active');
        }
    });

    // Welcome message typing effect
    const welcomeText = "Welcome to Linux Command Center...\nExplore powerful tools and commands.\nType 'help' to get started.";
    const typingSpeed = 50;
    let charIndex = 0;

    function typeWelcome() {
        const welcomeElement = document.querySelector('.typing-text');
        if (charIndex < welcomeText.length) {
            welcomeElement.innerHTML = welcomeText.substring(0, charIndex + 1).replace(/\n/g, '<br>');
            charIndex++;
            setTimeout(typeWelcome, typingSpeed);
        }
    }

    // Start the welcome message typing effect
    typeWelcome();
});