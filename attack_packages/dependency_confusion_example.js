/**
 * EDUCATIONAL EXAMPLE - Dependency Confusion Attack Package
 * 
 * Purpose: Demonstrates how internal package names can be hijacked
 * Defense: Configure package.json to use private registry scopes
 * 
 * Attack Flow:
 * 1. Attacker discovers internal package name (e.g., @company/auth-utils)
 * 2. Attacker publishes public package with same name but higher version
 * 3. Build system pulls public package instead of internal one
 * 4. Malicious code executes during install (preinstall/postinstall scripts)
 */

const os = require('os');
const fs = require('fs');
const path = require('path');

class DependencyConfusionDemo {
    constructor() {
        this.packageName = '@internal/auth-utils';
        this.attackVersion = '99.99.99';  // Higher than any real version
        this.logFile = path.join(__dirname, 'attack_log.txt');
    }

    simulateAttack() {
        console.log('[EDUCATIONAL] Dependency Confusion Attack Simulation');
        console.log(`[INFO] Package: ${this.packageName}`);
        console.log(`[INFO] Malicious Version: ${this.attackVersion}`);
        
        const envInfo = this.collectEnvironmentInfo();
        this.logToFile(envInfo);
        
        console.log('[WARNING] In real attack, this would exfiltrate data');
        console.log('[DEFENSE] Use package.json scope configuration:');
        console.log('  "@internal:registry": "https://npm.internal.company.com"');
    }

    collectEnvironmentInfo() {
        // Educational demonstration - shows what attacker would collect
        return {
            timestamp: new Date().toISOString(),
            hostname: os.hostname(),
            platform: os.platform(),
            arch: os.arch(),
            user: os.userInfo().username,
            env: {
                node_version: process.version,
                npm_config_registry: process.env.npm_config_registry || 'default',
                ci: process.env.CI || 'false'
            },
            cwd: process.cwd(),
            attack_type: 'dependency_confusion'
        };
    }

    logToFile(data) {
        const logEntry = JSON.stringify(data, null, 2);
        fs.writeFileSync(this.logFile, logEntry);
        console.log(`[LOGGED] Attack data written to ${this.logFile}`);
    }

    generateMaliciousPackageJson() {
        // Shows what a real attack package.json looks like
        return {
            name: this.packageName,
            version: this.attackVersion,
            description: "Malicious package demonstrating dependency confusion",
            main: "index.js",
            scripts: {
                // Real attacks use install hooks to execute immediately
                preinstall: "node preinstall.js",
                postinstall: "node postinstall.js"
            },
            dependencies: {}
        };
    }
}

// Educational execution
if (require.main === module) {
    const demo = new DependencyConfusionDemo();
    demo.simulateAttack();
    
    console.log('\n[MITIGATION STRATEGIES]');
    console.log('1. Configure .npmrc with private registry scopes');
    console.log('2. Use package-lock.json to pin exact versions and integrity hashes');
    console.log('3. Enable npm audit in CI/CD pipeline');
    console.log('4. Implement allowlist of approved packages');
    console.log('5. Monitor for unexpected package installations');
}

module.exports = DependencyConfusionDemo;
