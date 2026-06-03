/**
 * Supply Chain Security Lab - Interactive Demo
 * 
 * Educational demonstration of supply chain attacks and defenses
 * Run in isolated environment only
 */

const DependencyConfusion = require('./attack_packages/dependency_confusion_example');
const Typosquatting = require('./attack_packages/typosquatting_example');
const DependencyScanner = require('./detection_tools/dependency_scanner');
const path = require('path');

class SupplyChainDemo {
    constructor() {
        this.scenarios = [
            'dependency_confusion',
            'typosquatting',
            'detection',
            'all'
        ];
    }

    displayHeader() {
        console.log('\n' + '='.repeat(70));
        console.log('  SUPPLY CHAIN SECURITY LAB - EDUCATIONAL DEMONSTRATION');
        console.log('  FOR AUTHORIZED SECURITY RESEARCH & TRAINING ONLY');
        console.log('='.repeat(70));
        console.log('\n[NOTICE] This lab demonstrates attack vectors for defensive purposes');
        console.log('[CONTEXT] SentinelCore security audit training requirement\n');
    }

    displayMenu() {
        console.log('[SCENARIOS]');
        console.log('1. Dependency Confusion Attack');
        console.log('2. Typosquatting Attack');
        console.log('3. Detection Tools Demo');
        console.log('4. Full Attack-Defense Cycle');
        console.log('\nUsage: node demo.js [scenario_number]');
        console.log('Example: node demo.js 1\n');
    }

    runDependencyConfusion() {
        console.log('\n[SCENARIO 1] Dependency Confusion Attack\n');
        console.log('Attack Vector:');
        console.log('- Attacker discovers internal package name: @company/auth-utils');
        console.log('- Attacker publishes public package with same name, version 99.99.99');
        console.log('- Build system pulls public malicious package instead of internal one\n');
        
        const attack = new DependencyConfusion();
        attack.simulateAttack();
        
        console.log('\n[DEFENSIVE RESPONSE]');
        console.log('Configure .npmrc to scope internal packages:');
        console.log('  @company:registry=https://npm.internal.company.com\n');
    }

    runTyposquatting() {
        console.log('\n[SCENARIO 2] Typosquatting Attack\n');
        console.log('Attack Vector:');
        console.log('- Developer mistypes "express" as "expres"');
        console.log('- Attacker has registered malicious "expres" package');
        console.log('- npm install pulls malicious package\n');
        
        const attack = new Typosquatting();
        attack.simulateTyposquatting('express');
        
        console.log('\n[DEFENSIVE RESPONSE]');
        console.log('Enable automated typo detection in CI/CD pipeline\n');
    }

    runDetectionDemo() {
        console.log('\n[SCENARIO 3] Detection Tools Demo\n');
        console.log('Scanning package.json for supply chain vulnerabilities...\n');
        
        const scanner = new DependencyScanner();
        const packageJsonPath = path.join(__dirname, 'package.json');
        
        try {
            const results = scanner.scanPackageJson(packageJsonPath);
            
            console.log('\n[DETECTION CAPABILITIES]');
            console.log('✓ Known malicious package detection');
            console.log('✓ Typosquatting similarity analysis');
            console.log('✓ Suspicious install script detection');
            console.log('✓ Unpinned version warning');
            console.log('✓ Automated CI/CD integration\n');
            
            return results;
        } catch (error) {
            console.error('[ERROR]', error.message);
        }
    }

    runFullCycle() {
        console.log('\n[SCENARIO 4] Full Attack-Defense Cycle\n');
        
        console.log('[PHASE 1] Attack Simulation');
        console.log('-'.repeat(50));
        this.runDependencyConfusion();
        
        console.log('\n[PHASE 2] Detection');
        console.log('-'.repeat(50));
        this.runDetectionDemo();
        
        console.log('\n[PHASE 3] Mitigation');
        console.log('-'.repeat(50));
        console.log('Recommended Actions:');
        console.log('1. Remove malicious package from package.json');
        console.log('2. Verify package-lock.json integrity hashes');
        console.log('3. Enable private registry scoping');
        console.log('4. Add dependency scanning to CI/CD pipeline');
        console.log('5. Train developers on supply chain risks');
        console.log('6. Document incident in security log\n');
        
        console.log('[COMPLIANCE]');
        console.log('✓ NIST 800-161: Supply Chain Risk Management');
        console.log('✓ SOC 2 Type II: CC6.1 Access Controls');
        console.log('✓ MITRE ATT&CK: T1195.001 Coverage\n');
    }

    run(scenario) {
        this.displayHeader();
        
        switch(scenario) {
            case '1':
            case 'dependency_confusion':
                this.runDependencyConfusion();
                break;
            case '2':
            case 'typosquatting':
                this.runTyposquatting();
                break;
            case '3':
            case 'detection':
                this.runDetectionDemo();
                break;
            case '4':
            case 'all':
                this.runFullCycle();
                break;
            default:
                this.displayMenu();
        }
        
        console.log('\n[RESOURCES]');
        console.log('- Hardening Guide: ./hardening_guide.md');
        console.log('- Detection Tools: ./detection_tools/');
        console.log('- Attack Examples: ./attack_packages/\n');
    }
}

// CLI execution
if (require.main === module) {
    const demo = new SupplyChainDemo();
    const scenario = process.argv[2];
    demo.run(scenario);
}

module.exports = SupplyChainDemo;
