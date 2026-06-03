/**
 * Dependency Security Scanner
 * 
 * Defensive tool to detect supply chain attack indicators
 * Integrates with CI/CD pipeline for automated scanning
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class DependencyScanner {
    constructor() {
        this.knownMalicious = new Set([
            'loadash',  // Typosquat of lodash
            'expres',   // Typosquat of express
            'reactt'    // Typosquat of react
        ]);
        
        this.suspiciousPatterns = [
            /preinstall.*curl/i,
            /postinstall.*wget/i,
            /install.*eval/i,
            /scripts.*base64/i
        ];
    }

    scanPackageJson(packageJsonPath) {
        console.log('[SCANNER] Starting dependency security scan...');
        
        if (!fs.existsSync(packageJsonPath)) {
            throw new Error(`package.json not found at ${packageJsonPath}`);
        }
        
        const packageData = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        const results = {
            timestamp: new Date().toISOString(),
            file: packageJsonPath,
            vulnerabilities: [],
            warnings: [],
            passed: true
        };
        
        // Check dependencies
        this.checkDependencies(packageData.dependencies || {}, results, 'dependencies');
        this.checkDependencies(packageData.devDependencies || {}, results, 'devDependencies');
        
        // Check scripts
        this.checkScripts(packageData.scripts || {}, results);
        
        // Check for typosquatting
        this.checkTyposquatting(packageData.dependencies || {}, results);
        
        this.printResults(results);
        return results;
    }

    checkDependencies(deps, results, section) {
        for (const [name, version] of Object.entries(deps)) {
            if (this.knownMalicious.has(name)) {
                results.vulnerabilities.push({
                    severity: 'CRITICAL',
                    type: 'known_malicious',
                    package: name,
                    version: version,
                    section: section,
                    message: `Known malicious package detected: ${name}`
                });
                results.passed = false;
            }
            
            // Check for suspicious version ranges
            if (version === '*' || version === 'latest') {
                results.warnings.push({
                    severity: 'MEDIUM',
                    type: 'unpinned_version',
                    package: name,
                    version: version,
                    section: section,
                    message: `Unpinned version detected: ${name}@${version}`
                });
            }
        }
    }

    checkScripts(scripts, results) {
        for (const [name, command] of Object.entries(scripts)) {
            for (const pattern of this.suspiciousPatterns) {
                if (pattern.test(command)) {
                    results.vulnerabilities.push({
                        severity: 'HIGH',
                        type: 'suspicious_script',
                        script: name,
                        command: command,
                        pattern: pattern.source,
                        message: `Suspicious script command in "${name}": ${command}`
                    });
                    results.passed = false;
                }
            }
        }
    }

    checkTyposquatting(deps, results) {
        const popularPackages = ['lodash', 'express', 'react', 'axios', 'webpack', 'mongoose'];
        
        for (const name of Object.keys(deps)) {
            for (const popular of popularPackages) {
                const distance = this.levenshteinDistance(name, popular);
                if (distance > 0 && distance <= 2) {
                    results.warnings.push({
                        severity: 'HIGH',
                        type: 'potential_typosquat',
                        package: name,
                        similar_to: popular,
                        edit_distance: distance,
                        message: `"${name}" is similar to popular package "${popular}" (distance: ${distance})`
                    });
                }
            }
        }
    }

    levenshteinDistance(str1, str2) {
        const matrix = [];
        
        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }
        
        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }
        
        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        
        return matrix[str2.length][str1.length];
    }

    printResults(results) {
        console.log('\n[SCAN RESULTS]');
        console.log('='.repeat(60));
        
        if (results.vulnerabilities.length === 0 && results.warnings.length === 0) {
            console.log('✓ No vulnerabilities detected');
            return;
        }
        
        if (results.vulnerabilities.length > 0) {
            console.log(`\n⚠️  VULNERABILITIES (${results.vulnerabilities.length}):`);
            results.vulnerabilities.forEach((vuln, idx) => {
                console.log(`\n${idx + 1}. [${vuln.severity}] ${vuln.type}`);
                console.log(`   Package: ${vuln.package || vuln.script}`);
                console.log(`   Message: ${vuln.message}`);
            });
        }
        
        if (results.warnings.length > 0) {
            console.log(`\n⚠️  WARNINGS (${results.warnings.length}):`);
            results.warnings.forEach((warn, idx) => {
                console.log(`\n${idx + 1}. [${warn.severity}] ${warn.type}`);
                console.log(`   Package: ${warn.package}`);
                console.log(`   Message: ${warn.message}`);
            });
        }
        
        console.log('\n' + '='.repeat(60));
        console.log(`Status: ${results.passed ? '✓ PASSED' : '✗ FAILED'}`);
    }

    generateReport(results, outputPath) {
        const report = {
            ...results,
            summary: {
                total_vulnerabilities: results.vulnerabilities.length,
                total_warnings: results.warnings.length,
                critical: results.vulnerabilities.filter(v => v.severity === 'CRITICAL').length,
                high: results.vulnerabilities.filter(v => v.severity === 'HIGH').length,
                medium: results.warnings.filter(w => w.severity === 'MEDIUM').length
            }
        };
        
        fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));
        console.log(`\n[REPORT] Saved to ${outputPath}`);
    }
}

// CLI execution
if (require.main === module) {
    const scanner = new DependencyScanner();
    const packageJsonPath = process.argv[2] || path.join(process.cwd(), 'package.json');
    
    try {
        const results = scanner.scanPackageJson(packageJsonPath);
        
        const reportPath = path.join(process.cwd(), 'scan-report.json');
        scanner.generateReport(results, reportPath);
        
        process.exit(results.passed ? 0 : 1);
    } catch (error) {
        console.error('[ERROR]', error.message);
        process.exit(1);
    }
}

module.exports = DependencyScanner;
