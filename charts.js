// Charts and Visualizations for Financial Dashboard
class FinancialCharts {
    constructor() {
        this.charts = {};
        this.currentTab = 'liquidity';
        this.currentYear = 'all';
        this.init();
    }

    init() {
        this.createSparklines();
        this.createLiquidityChart();
        this.createSolvencyChart();
        this.createProfitabilityChart();
        this.createEfficiencyChart();
        this.createDupontChart();
        this.setupEventListeners();
    }

    // Create sparklines for KPI cards
    createSparklines() {
        const sparklineConfigs = [
            { id: 'revenueSparklineHUL', data: financialData.hul.revenue, color: colorSchemes.hul.primary },
            { id: 'revenueSparklineGCPL', data: financialData.gcpl.revenue, color: colorSchemes.gcpl.primary },
            { id: 'profitSparklineHUL', data: financialData.hul.net_profit, color: colorSchemes.hul.primary },
            { id: 'profitSparklineGCPL', data: financialData.gcpl.net_profit, color: colorSchemes.gcpl.primary },
            { id: 'roeSparklineHUL', data: financialData.hul.dupont.roe_3point, color: colorSchemes.hul.primary },
            { id: 'roeSparklineGCPL', data: financialData.gcpl.dupont.roe_3point, color: colorSchemes.gcpl.primary },
            { id: 'liquiditySparklineHUL', data: financialData.hul.liquidity.current_ratio, color: colorSchemes.hul.primary },
            { id: 'liquiditySparklineGCPL', data: financialData.gcpl.liquidity.current_ratio, color: colorSchemes.gcpl.primary }
        ];

        sparklineConfigs.forEach(config => {
            this.createSparkline(config.id, config.data, config.color);
        });
    }

    createSparkline(elementId, data, color) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const trace = {
            x: financialData.hul.years,
            y: data,
            type: 'scatter',
            mode: 'lines',
            line: {
                color: color,
                width: 2,
                shape: 'spline'
            },
            hoverinfo: 'none',
            showlegend: false
        };

        const layout = {
            width: 60,
            height: 20,
            margin: { l: 0, r: 0, t: 0, b: 0 },
            xaxis: { visible: false },
            yaxis: { visible: false },
            paper_bgcolor: 'transparent',
            plot_bgcolor: 'transparent',
            staticPlot: true
        };

        Plotly.newPlot(elementId, [trace], layout, { displayModeBar: false, staticPlot: true });
    }

    // Liquidity Ratios Chart
    createLiquidityChart() {
        const years = financialData.hul.years;
        
        const trace1 = {
            x: years,
            y: financialData.hul.liquidity.current_ratio,
            name: 'HUL Current Ratio',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.hul.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.hul.primary }
        };

        const trace2 = {
            x: years,
            y: financialData.gcpl.liquidity.current_ratio,
            name: 'GCPL Current Ratio',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.gcpl.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.gcpl.primary }
        };

        const benchmark = {
            x: years,
            y: Array(years.length).fill(industryBenchmarks.fmcg.current_ratio),
            name: 'Industry Benchmark',
            type: 'scatter',
            mode: 'lines',
            line: { color: colorSchemes.benchmark.primary, width: 2, dash: 'dash' },
            opacity: 0.7
        };

        const layout = {
            title: {
                text: 'Current Ratio Trend Analysis',
                font: { size: 18, color: '#2c3e50' }
            },
            xaxis: {
                title: 'Year',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            yaxis: {
                title: 'Current Ratio',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            plot_bgcolor: 'transparent',
            paper_bgcolor: 'transparent',
            font: { family: 'Inter, sans-serif' },
            hovermode: 'x unified',
            legend: {
                orientation: 'h',
                y: -0.2
            }
        };

        this.charts.liquidity = { trace1, trace2, benchmark, layout };
        Plotly.newPlot('liquidityChart', [trace1, trace2, benchmark], layout, { responsive: true });
    }

    // Solvency Ratios Chart
    createSolvencyChart() {
        const years = financialData.hul.years;
        
        const trace1 = {
            x: years,
            y: financialData.hul.solvency.debt_to_equity,
            name: 'HUL Debt-to-Equity',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.hul.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.hul.primary }
        };

        const trace2 = {
            x: years,
            y: financialData.gcpl.solvency.debt_to_equity,
            name: 'GCPL Debt-to-Equity',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.gcpl.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.gcpl.primary }
        };

        const layout = {
            title: {
                text: 'Debt-to-Equity Ratio Comparison',
                font: { size: 18, color: '#2c3e50' }
            },
            xaxis: {
                title: 'Year',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            yaxis: {
                title: 'Debt-to-Equity Ratio',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            plot_bgcolor: 'transparent',
            paper_bgcolor: 'transparent',
            font: { family: 'Inter, sans-serif' },
            hovermode: 'x unified',
            legend: {
                orientation: 'h',
                y: -0.2
            }
        };

        this.charts.solvency = { trace1, trace2, layout };
        Plotly.newPlot('solvencyChart', [trace1, trace2], layout, { responsive: true });
    }

    // Profitability Chart
    createProfitabilityChart() {
        const years = financialData.hul.years;
        
        const trace1 = {
            x: years,
            y: financialData.hul.profitability.gross_margin,
            name: 'HUL Gross Margin',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.hul.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.hul.primary }
        };

        const trace2 = {
            x: years,
            y: financialData.gcpl.profitability.gross_margin,
            name: 'GCPL Gross Margin',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.gcpl.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.gcpl.primary }
        };

        const layout = {
            title: {
                text: 'Gross Profit Margin Comparison',
                font: { size: 18, color: '#2c3e50' }
            },
            xaxis: {
                title: 'Year',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            yaxis: {
                title: 'Gross Margin (%)',
                tickformat: '.1%',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            plot_bgcolor: 'transparent',
            paper_bgcolor: 'transparent',
            font: { family: 'Inter, sans-serif' },
            hovermode: 'x unified',
            legend: {
                orientation: 'h',
                y: -0.2
            }
        };

        this.charts.profitability = { trace1, trace2, layout };
        Plotly.newPlot('profitabilityChart', [trace1, trace2], layout, { responsive: true });
    }

    // Efficiency Chart
    createEfficiencyChart() {
        const years = financialData.hul.years;
        
        const trace1 = {
            x: years,
            y: financialData.hul.efficiency.asset_turnover,
            name: 'HUL Asset Turnover',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.hul.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.hul.primary }
        };

        const trace2 = {
            x: years,
            y: financialData.gcpl.efficiency.asset_turnover,
            name: 'GCPL Asset Turnover',
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: colorSchemes.gcpl.primary, width: 3 },
            marker: { size: 8, color: colorSchemes.gcpl.primary }
        };

        const layout = {
            title: {
                text: 'Asset Turnover Ratio Comparison',
                font: { size: 18, color: '#2c3e50' }
            },
            xaxis: {
                title: 'Year',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            yaxis: {
                title: 'Asset Turnover',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            plot_bgcolor: 'transparent',
            paper_bgcolor: 'transparent',
            font: { family: 'Inter, sans-serif' },
            hovermode: 'x unified',
            legend: {
                orientation: 'h',
                y: -0.2
            }
        };

        this.charts.efficiency = { trace1, trace2, layout };
        Plotly.newPlot('efficiencyChart', [trace1, trace2], layout, { responsive: true });
    }

    // DuPont Analysis Chart
    createDupontChart() {
        // Create waterfall chart for DuPont analysis
        const categories = ['Net Margin', 'Asset Turnover', 'Equity Multiplier', 'ROE'];
        const hul_values = [
            financialData.hul.dupont.net_margin[4], // 2025
            financialData.hul.dupont.asset_turnover[4],
            financialData.hul.dupont.equity_multiplier[4],
            financialData.hul.dupont.roe_3point[4]
        ];
        const gcpl_values = [
            financialData.gcpl.dupont.net_margin[4],
            financialData.gcpl.dupont.asset_turnover[4],
            financialData.gcpl.dupont.equity_multiplier[4],
            financialData.gcpl.dupont.roe_3point[4]
        ];

        const trace1 = {
            x: categories,
            y: hul_values,
            name: 'HUL',
            type: 'bar',
            marker: { color: colorSchemes.hul.primary },
            text: hul_values.map(v => (v * 100).toFixed(1) + '%'),
            textposition: 'auto'
        };

        const trace2 = {
            x: categories,
            y: gcpl_values,
            name: 'GCPL',
            type: 'bar',
            marker: { color: colorSchemes.gcpl.primary },
            text: gcpl_values.map(v => (v * 100).toFixed(1) + '%'),
            textposition: 'auto'
        };

        const layout = {
            title: {
                text: 'DuPont Analysis - ROE Components (2025)',
                font: { size: 18, color: '#2c3e50' }
            },
            xaxis: {
                title: 'ROE Components',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            yaxis: {
                title: 'Value',
                tickformat: '.1%',
                gridcolor: 'rgba(0,0,0,0.1)'
            },
            plot_bgcolor: 'transparent',
            paper_bgcolor: 'transparent',
            font: { family: 'Inter, sans-serif' },
            barmode: 'group',
            legend: {
                orientation: 'h',
                y: -0.2
            }
        };

        this.charts.dupont = { trace1, trace2, layout };
        Plotly.newPlot('dupontChart', [trace1, trace2], layout, { responsive: true });
    }

    // Update chart based on selected metric
    updateChart(chartType, metric) {
        let chartData, layout;
        
        switch(chartType) {
            case 'liquidity':
                if (metric === 'current') {
                    chartData = [this.charts.liquidity.trace1, this.charts.liquidity.trace2, this.charts.liquidity.benchmark];
                    layout = { ...this.charts.liquidity.layout, title: { text: 'Current Ratio Trend Analysis' } };
                } else if (metric === 'quick') {
                    const trace1 = { ...this.charts.liquidity.trace1, y: financialData.hul.liquidity.quick_ratio, name: 'HUL Quick Ratio' };
                    const trace2 = { ...this.charts.liquidity.trace2, y: financialData.gcpl.liquidity.quick_ratio, name: 'GCPL Quick Ratio' };
                    const benchmark = { ...this.charts.liquidity.benchmark, y: Array(5).fill(industryBenchmarks.fmcg.quick_ratio) };
                    chartData = [trace1, trace2, benchmark];
                    layout = { ...this.charts.liquidity.layout, title: { text: 'Quick Ratio Trend Analysis' } };
                } else if (metric === 'cash') {
                    const trace1 = { ...this.charts.liquidity.trace1, y: financialData.hul.liquidity.cash_ratio, name: 'HUL Cash Ratio' };
                    const trace2 = { ...this.charts.liquidity.trace2, y: financialData.gcpl.liquidity.cash_ratio, name: 'GCPL Cash Ratio' };
                    chartData = [trace1, trace2];
                    layout = { ...this.charts.liquidity.layout, title: { text: 'Cash Ratio Trend Analysis' } };
                }
                Plotly.newPlot('liquidityChart', chartData, layout, { responsive: true });
                break;
                
            case 'solvency':
                if (metric === 'de-equity') {
                    chartData = [this.charts.solvency.trace1, this.charts.solvency.trace2];
                    layout = { ...this.charts.solvency.layout, title: { text: 'Debt-to-Equity Ratio Comparison' } };
                } else if (metric === 'debt-ratio') {
                    const trace1 = { ...this.charts.solvency.trace1, y: financialData.hul.solvency.debt_ratio, name: 'HUL Debt Ratio' };
                    const trace2 = { ...this.charts.solvency.trace2, y: financialData.gcpl.solvency.debt_ratio, name: 'GCPL Debt Ratio' };
                    chartData = [trace1, trace2];
                    layout = { ...this.charts.solvency.layout, title: { text: 'Debt Ratio Comparison' } };
                } else if (metric === 'tie') {
                    const trace1 = { ...this.charts.solvency.trace1, y: financialData.hul.solvency.tie, name: 'HUL Times Interest Earned' };
                    const trace2 = { ...this.charts.solvency.trace2, y: financialData.gcpl.solvency.tie, name: 'GCPL Times Interest Earned' };
                    chartData = [trace1, trace2];
                    layout = { ...this.charts.solvency.layout, title: { text: 'Times Interest Earned Comparison' } };
                }
                Plotly.newPlot('solvencyChart', chartData, layout, { responsive: true });
                break;
                
            case 'profitability':
                if (metric === 'gross-margin') {
                    chartData = [this.charts.profitability.trace1, this.charts.profitability.trace2];
                    layout = { ...this.charts.profitability.layout, title: { text: 'Gross Profit Margin Comparison' } };
                } else if (metric === 'net-margin') {
                    const trace1 = { ...this.charts.profitability.trace1, y: financialData.hul.profitability.net_margin, name: 'HUL Net Margin' };
                    const trace2 = { ...this.charts.profitability.trace2, y: financialData.gcpl.profitability.net_margin, name: 'GCPL Net Margin' };
                    chartData = [trace1, trace2];
                    layout = { ...this.charts.profitability.layout, title: { text: 'Net Profit Margin Comparison' } };
                } else if (metric === 'roa') {
                    const trace1 = { ...this.charts.profitability.trace1, y: financialData.hul.profitability.roa, name: 'HUL ROA' };
                    const trace2 = { ...this.charts.profitability.trace2, y: financialData.gcpl.profitability.roa, name: 'GCPL ROA' };
                    chartData = [trace1, trace2];
                    layout = { ...this.charts.profitability.layout, title: { text: 'Return on Assets Comparison' } };
                }
                Plotly.newPlot('profitabilityChart', chartData, layout, { responsive: true });
                break;
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.target.dataset.tab;
                this.switchTab(tabId);
            });
        });

        // Chart control buttons
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const chartType = e.target.closest('.tab-panel').id;
                const metric = e.target.dataset.chart;
                
                // Update active button
                e.target.parentElement.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Update chart
                this.updateChart(chartType, metric);
            });
        });

        // Year selector
        document.getElementById('yearSelect').addEventListener('change', (e) => {
            this.currentYear = e.target.value;
            this.updateChartsForYear();
        });
    }

    // Switch tabs
    switchTab(tabId) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
        
        // Update tab panels
        document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
        document.getElementById(tabId).classList.add('active');
        
        this.currentTab = tabId;
    }

    // Update charts for selected year
    updateChartsForYear() {
        // This would filter data based on selected year
        // Implementation would depend on specific requirements
        console.log('Updating charts for year:', this.currentYear);
    }
}

// Initialize charts when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.financialCharts = new FinancialCharts();
});