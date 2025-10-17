// Main JavaScript for Financial Dashboard
class FinancialDashboard {
    constructor() {
        this.isLoading = false;
        this.animatedElements = new Set();
        this.init();
    }

    init() {
        this.initializeVantaBackground();
        this.setupEventListeners();
        this.initializeAnimations();
        this.updateHealthScores();
        this.hideLoadingOverlay();
    }

    // Initialize Vanta.js animated background
    initializeVantaBackground() {
        try {
            VANTA.BIRDS({
                el: "#vanta-bg",
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                backgroundColor: 0xf8f9fa,
                color1: 0xdc143c,
                color2: 0x1e90ff,
                colorMode: 'lerp',
                birdSize: 1.20,
                wingSpan: 25.00,
                speedLimit: 3.00,
                separation: 20.00,
                alignment: 20.00,
                cohesion: 20.00,
                quantity: 3.00
            });
        } catch (error) {
            console.log('Vanta.js background initialization failed:', error);
        }
    }

    // Setup all event listeners
    setupEventListeners() {
        // Export functionality
        window.exportToPDF = () => this.exportToPDF();
        window.exportToCSV = () => this.exportToCSV();
        
        // Footer links
        window.showMethodology = () => this.showMethodology();
        window.showDisclaimer = () => this.showDisclaimer();
        window.showContact = () => this.showContact();
        
        // KPI card interactions
        document.querySelectorAll('.kpi-card').forEach(card => {
            card.addEventListener('click', (e) => this.handleKPIClick(e));
            card.addEventListener('mouseenter', (e) => this.handleKPIHover(e));
        });

        // Scroll animations
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Resize handler
        window.addEventListener('resize', () => this.handleResize());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    // Initialize scroll animations
    initializeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                    this.animateElement(entry.target);
                    this.animatedElements.add(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.kpi-card, .chart-container, .insight-panel').forEach(el => {
            observer.observe(el);
        });
    }

    // Animate element on scroll
    animateElement(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    }

    // Update health scores with animation
    updateHealthScores() {
        const hulScore = calculateHealthScore('hul');
        const gcplScore = calculateHealthScore('gcpl');
        
        this.animateHealthScore('hulHealthGauge', hulScore);
        this.animateHealthScore('gcplHealthGauge', gcplScore);
    }

    // Animate health score gauge
    animateHealthScore(elementId, targetScore) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const scoreElement = element.querySelector('.gauge-value');
        let currentScore = 0;
        const increment = targetScore / 50;
        
        const animate = () => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                scoreElement.textContent = targetScore;
            } else {
                scoreElement.textContent = Math.floor(currentScore);
                requestAnimationFrame(animate);
            }
        };
        
        setTimeout(animate, 500);
    }

    // Handle KPI card clicks
    handleKPIClick(event) {
        const card = event.currentTarget;
        const metric = card.dataset.metric;
        
        // Add click animation
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'translateY(-5px)';
        }, 150);
        
        // Navigate to relevant tab
        this.navigateToMetric(metric);
    }

    // Handle KPI hover effects
    handleKPIHover(event) {
        const card = event.currentTarget;
        
        // Add subtle glow effect
        card.style.boxShadow = '0 12px 40px rgba(220, 20, 60, 0.2)';
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        }, { once: true });
    }

    // Navigate to relevant metric tab
    navigateToMetric(metric) {
        const tabMap = {
            'revenue': 'profitability',
            'profit': 'profitability',
            'roe': 'dupont',
            'liquidity': 'liquidity'
        };
        
        const targetTab = tabMap[metric];
        if (targetTab && window.financialCharts) {
            window.financialCharts.switchTab(targetTab);
            
            // Scroll to dashboard section
            document.querySelector('.dashboard-tabs').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    // Handle scroll events
    handleScroll() {
        const scrollTop = window.pageYOffset;
        const header = document.querySelector('.header');
        
        // Add/remove header shadow based on scroll
        if (scrollTop > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        // Parallax effect for background
        const vantaBg = document.getElementById('vanta-bg');
        if (vantaBg) {
            vantaBg.style.transform = `translateY(${scrollTop * 0.5}px)`;
        }
    }

    // Handle window resize
    handleResize() {
        // Redraw charts on resize
        if (window.financialCharts) {
            setTimeout(() => {
                Object.values(window.financialCharts.charts).forEach(chart => {
                    if (chart.layout) {
                        Plotly.Plots.resize(chart);
                    }
                });
            }, 100);
        }
    }

    // Handle keyboard shortcuts
    handleKeyboardShortcuts(event) {
        // Ctrl/Cmd + E: Export to PDF
        if ((event.ctrlKey || event.metaKey) && event.key === 'e') {
            event.preventDefault();
            this.exportToPDF();
        }
        
        // Ctrl/Cmd + S: Export to CSV
        if ((event.ctrlKey || event.metaKey) && event.key === 's') {
            event.preventDefault();
            this.exportToCSV();
        }
        
        // Escape: Close any modals
        if (event.key === 'Escape') {
            this.closeModals();
        }
    }

    // Export to PDF functionality
    exportToPDF() {
        this.showNotification('Preparing PDF export...', 'info');
        
        // Simulate PDF generation
        setTimeout(() => {
            this.showNotification('PDF export feature coming soon!', 'info');
        }, 1000);
    }

    // Export to CSV functionality
    exportToCSV() {
        try {
            const csvData = this.generateCSVData();
            const blob = new Blob([csvData], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `HUL_vs_GCPL_Financial_Data_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            
            this.showNotification('CSV exported successfully!', 'success');
        } catch (error) {
            console.error('CSV export failed:', error);
            this.showNotification('CSV export failed. Please try again.', 'error');
        }
    }

    // Generate CSV data
    generateCSVData() {
        const headers = ['Company', 'Year', 'Revenue (Cr)', 'Net Profit (Cr)', 'Total Assets (Cr)', 
                        'Equity (Cr)', 'Current Ratio', 'Quick Ratio', 'Debt-to-Equity', 
                        'Gross Margin (%)', 'Net Margin (%)', 'ROA (%)', 'ROE (%)'];
        
        let csvContent = headers.join(',') + '\n';
        
        ['hul', 'gcpl'].forEach(company => {
            const data = financialData[company];
            data.years.forEach((year, index) => {
                const row = [
                    data.company,
                    year,
                    data.revenue[index],
                    data.net_profit[index],
                    data.total_assets[index],
                    data.equity[index],
                    data.liquidity.current_ratio[index]?.toFixed(2) || '',
                    data.liquidity.quick_ratio[index]?.toFixed(2) || '',
                    data.solvency.debt_to_equity[index]?.toFixed(3) || '',
                    (data.profitability.gross_margin[index] * 100)?.toFixed(1) || '',
                    (data.profitability.net_margin[index] * 100)?.toFixed(1) || '',
                    (data.profitability.roa[index] * 100)?.toFixed(1) || '',
                    (data.dupont.roe_3point[index] * 100)?.toFixed(1) || ''
                ];
                csvContent += row.join(',') + '\n';
            });
        });
        
        return csvContent;
    }

    // Show methodology modal
    showMethodology() {
        const modal = this.createModal('Methodology', `
            <div class="methodology-content">
                <h4>Data Sources</h4>
                <p>Financial data sourced from Moneycontrol.com and company annual reports.</p>
                
                <h4>Ratio Calculations</h4>
                <ul>
                    <li><strong>Current Ratio:</strong> Current Assets / Current Liabilities</li>
                    <li><strong>Quick Ratio:</strong> (Current Assets - Inventory) / Current Liabilities</li>
                    <li><strong>Debt-to-Equity:</strong> Total Debt / Shareholders' Equity</li>
                    <li><strong>Gross Margin:</strong> (Revenue - COGS) / Revenue</li>
                    <li><strong>ROA:</strong> Net Income / Total Assets</li>
                    <li><strong>ROE:</strong> Net Income / Shareholders' Equity</li>
                </ul>
                
                <h4>Health Score Calculation</h4>
                <p>Composite score based on liquidity (25%), profitability (25%), solvency (25%), and efficiency (25%) metrics compared to industry benchmarks.</p>
            </div>
        `);
        this.showModal(modal);
    }

    // Show disclaimer modal
    showDisclaimer() {
        const modal = this.createModal('Disclaimer', `
            <div class="disclaimer-content">
                <p>This financial analysis dashboard is for educational and informational purposes only.</p>
                
                <h4>Important Notes:</h4>
                <ul>
                    <li>Data accuracy depends on source reliability</li>
                    <li>Past performance does not guarantee future results</li>
                    <li>Not intended as investment advice</li>
                    <li>Always consult with qualified financial advisors</li>
                    <li>Some GCPL data estimated based on industry patterns</li>
                </ul>
                
                <p><strong>Last Updated:</strong> ${financialData.metadata.last_updated}</p>
            </div>
        `);
        this.showModal(modal);
    }

    // Show contact modal
    showContact() {
        const modal = this.createModal('Contact', `
            <div class="contact-content">
                <h4>Financial Dashboard Support</h4>
                <p>For questions about this analysis or data methodology:</p>
                
                <div class="contact-info">
                    <p><i class="fas fa-envelope"></i> support@financialdashboard.com</p>
                    <p><i class="fas fa-phone"></i> +91-XXX-XXX-XXXX</p>
                    <p><i class="fas fa-globe"></i> www.financialdashboard.com</p>
                </div>
                
                <h4>Data Sources</h4>
                <p>Primary data sourced from Moneycontrol.com and official company filings.</p>
            </div>
        `);
        this.showModal(modal);
    }

    // Create modal element
    createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;
        return modal;
    }

    // Show modal
    showModal(modal) {
        document.body.appendChild(modal);
        
        // Add animation
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }

    // Close all modals
    closeModals() {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.remove();
        });
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Hide loading overlay
    hideLoadingOverlay() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 500);
        }
    }
}

// Add notification styles
const notificationStyles = `
    <style>
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-success { background: #28a745; }
        .notification-error { background: #dc3545; }
        .notification-info { background: #17a2b8; }
        .notification-warning { background: #ffc107; color: #212529; }
        
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal-content {
            background: white;
            border-radius: 16px;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.9);
            transition: transform 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 30px;
            border-bottom: 1px solid #e9ecef;
        }
        
        .modal-header h3 {
            margin: 0;
            color: #2c3e50;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            color: #6c757d;
            cursor: pointer;
            padding: 5px;
            border-radius: 4px;
            transition: all 0.3s ease;
        }
        
        .modal-close:hover {
            background: #f8f9fa;
            color: #dc3545;
        }
        
        .modal-body {
            padding: 30px;
        }
        
        .methodology-content h4,
        .disclaimer-content h4,
        .contact-content h4 {
            color: #dc143c;
            margin-bottom: 15px;
        }
        
        .methodology-content ul,
        .disclaimer-content ul {
            margin-left: 20px;
            margin-bottom: 20px;
        }
        
        .methodology-content li,
        .disclaimer-content li {
            margin-bottom: 8px;
            line-height: 1.5;
        }
        
        .contact-info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        
        .contact-info p {
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
    </style>
`;

// Add styles to document head
document.head.insertAdjacentHTML('beforeend', notificationStyles);

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.financialDashboard = new FinancialDashboard();
});