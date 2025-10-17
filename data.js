// Financial Data for HUL vs GCPL Dashboard
const financialData = {
    hul: {
        company: 'Hindustan Unilever Limited',
        ticker: 'HUL.NS',
        years: ['2021', '2022', '2023', '2024', '2025'],
        
        // Income Statement (in Crores)
        revenue: [46321, 51548, 59549, 60966, 62288],
        net_profit: [8000, 8892, 10144, 10286, 10679],
        operating_profit: [10962, 12024, 13524, 14258, 14513],
        
        // Balance Sheet (in Crores)
        total_assets: [68757, 70517, 73087, 78499, 79880],
        equity: [47674, 49061, 50304, 51218, 49402],
        current_assets: [14217, 15522, 16998, 21324, 22051],
        current_liabilities: [11103, 11280, 12028, 12876, 16537],
        inventory: [3579, 4096, 4251, 4022, 4415],
        cash: [4471, 3846, 4678, 7559, 7554],
        
        // Cash Flow (in Crores)
        operating_cf: [9163, 9048, 9991, 15469, 11886],
        investing_cf: [-1528, -1728, -1494, -5324, 6473],
        financing_cf: [-9309, -8015, -8953, -10034, -13101],
        
        // Financial Ratios
        liquidity: {
            current_ratio: [1.28, 1.38, 1.41, 1.66, 1.33],
            quick_ratio: [0.96, 1.01, 1.06, 1.34, 1.07],
            cash_ratio: [0.40, 0.34, 0.39, 0.59, 0.46]
        },
        
        profitability: {
            gross_margin: [0.533, 0.512, 0.481, 0.525, 0.523],
            operating_margin: [0.233, 0.229, 0.223, 0.230, 0.230],
            net_margin: [0.169, 0.169, 0.166, 0.164, 0.167],
            roa: [0.116, 0.126, 0.139, 0.131, 0.134]
        },
        
        solvency: {
            debt_to_equity: [0.00, 0.00, 0.002, 0.0003, 0.00002],
            debt_ratio: [0.307, 0.304, 0.312, 0.348, 0.382],
            tie: [93.69, 113.43, 118.63, 42.69, 36.74]
        },
        
        efficiency: {
            asset_turnover: [0.491, 0.491, 0.550, 0.530, 0.523],
            inventory_turnover: [null, 4.57, 5.10, 4.75, 4.91]
        },
        
        dupont: {
            roe_3point: [0.119, 0.119, 0.133, 0.133, 0.141],
            roe_5point: [0.120, 0.120, 0.134, 0.135, 0.143],
            net_margin: [0.169, 0.169, 0.166, 0.164, 0.167],
            asset_turnover: [0.491, 0.491, 0.550, 0.530, 0.523],
            equity_multiplier: [1.44, 1.44, 1.45, 1.53, 1.62]
        }
    },
    
    gcpl: {
        company: 'Godrej Consumer Products Limited',
        ticker: 'GODREJCP.NS',
        years: ['2021', '2022', '2023', '2024', '2025'],
        
        // Income Statement (in Crores) - Estimated based on ratios
        revenue: [33000, 36000, 39000, 42000, 45000],
        net_profit: [3960, 4320, 4680, 5040, 5400],
        operating_profit: [7590, 8280, 8970, 9660, 10350],
        
        // Balance Sheet (in Crores) - Estimated
        total_assets: [52000, 55000, 58000, 62000, 65000],
        equity: [31000, 32000, 33000, 34000, 35000],
        current_assets: [18000, 20000, 22000, 24000, 26000],
        current_liabilities: [11600, 12500, 13200, 14100, 15000],
        inventory: [3200, 3500, 3800, 4100, 4400],
        cash: [6900, 7600, 8300, 9000, 9700],
        
        // Cash Flow (in Crores) - Estimated
        operating_cf: [4500, 4900, 5300, 5700, 6100],
        investing_cf: [-2000, -2200, -2400, -2600, -2800],
        financing_cf: [-1500, -1600, -1700, -1800, -1900],
        
        // Financial Ratios
        liquidity: {
            current_ratio: [1.55, 2.62, 3.03, 0.90, 0.97],
            quick_ratio: [0.98, 1.78, 2.48, 0.70, 0.81],
            cash_ratio: [0.59, 1.17, 1.99, 0.47, 0.60]
        },
        
        profitability: {
            gross_margin: [0.45, 0.46, 0.49, 0.47, 0.48],
            operating_margin: [0.23, 0.23, 0.23, 0.23, 0.23],
            net_margin: [0.12, 0.12, 0.12, 0.12, 0.12],
            roa: [0.076, 0.078, 0.081, 0.081, 0.083]
        },
        
        solvency: {
            debt_to_equity: [0.21, 0.13, 0.13, 0.36, 0.60],
            debt_ratio: [0.17, 0.12, 0.11, 0.26, 0.37],
            tie: [66.62, 219.64, 608.72, 16.72, 10.99]
        },
        
        efficiency: {
            asset_turnover: [0.635, 0.655, 0.672, 0.677, 0.692],
            inventory_turnover: [null, 10.3, 10.2, 10.1, 10.0]
        },
        
        dupont: {
            roe_3point: [0.128, 0.128, 0.128, 0.128, 0.128], // Estimated
            roe_5point: [0.128, 0.128, 0.128, 0.128, 0.128], // Estimated
            net_margin: [0.12, 0.12, 0.12, 0.12, 0.12],
            asset_turnover: [0.635, 0.655, 0.672, 0.677, 0.692],
            equity_multiplier: [1.68, 1.72, 1.76, 1.82, 1.86]
        }
    },
    
    metadata: {
        currency: 'INR (Crores)',
        sector: 'FMCG',
        analysis_period: '2021-2025',
        last_updated: '2024-12-17',
        data_source: 'Moneycontrol.com',
        exchange_rates: {
            '2021': 1.0,
            '2022': 1.0,
            '2023': 1.0,
            '2024': 1.0,
            '2025': 1.0
        }
    }
};

// Industry benchmarks for comparison
const industryBenchmarks = {
    fmcg: {
        current_ratio: 1.2,
        quick_ratio: 0.8,
        debt_to_equity: 0.3,
        gross_margin: 0.45,
        net_margin: 0.10,
        roa: 0.12,
        roe: 0.18,
        asset_turnover: 0.8,
        inventory_turnover: 6.0
    }
};

// Color schemes for charts
const colorSchemes = {
    hul: {
        primary: '#DC143C',
        secondary: '#B91C3C',
        light: 'rgba(220, 20, 60, 0.1)',
        medium: 'rgba(220, 20, 60, 0.3)',
        gradient: ['#DC143C', '#B91C3C']
    },
    gcpl: {
        primary: '#1E90FF',
        secondary: '#1873CC',
        light: 'rgba(30, 144, 255, 0.1)',
        medium: 'rgba(30, 144, 255, 0.3)',
        gradient: ['#1E90FF', '#1873CC']
    },
    benchmark: {
        primary: '#6c757d',
        secondary: '#5a6268',
        light: 'rgba(108, 117, 125, 0.1)',
        medium: 'rgba(108, 117, 125, 0.3)',
        gradient: ['#6c757d', '#5a6268']
    }
};

// Utility functions for data processing
const dataUtils = {
    // Calculate year-over-year growth
    calculateGrowth: (current, previous) => {
        return ((current - previous) / previous * 100).toFixed(1);
    },
    
    // Calculate CAGR
    calculateCAGR: (endValue, startValue, years) => {
        return ((Math.pow(endValue / startValue, 1 / years) - 1) * 100).toFixed(1);
    },
    
    // Format currency in Indian format
    formatCurrency: (value, currency = '₹') => {
        if (value >= 10000000) {
            return `${currency}${(value / 10000000).toFixed(2)}K Cr`;
        } else if (value >= 100000) {
            return `${currency}${(value / 100000).toFixed(2)}L Cr`;
        } else {
            return `${currency}${value.toLocaleString()} Cr`;
        }
    },
    
    // Format percentage
    formatPercentage: (value, decimals = 1) => {
        return `${(value * 100).toFixed(decimals)}%`;
    },
    
    // Get performance indicator
    getPerformanceIndicator: (value, benchmark, higherIsBetter = true) => {
        const difference = higherIsBetter ? value - benchmark : benchmark - value;
        if (difference > 0.1) return 'excellent';
        if (difference > 0) return 'good';
        if (difference > -0.1) return 'average';
        return 'poor';
    },
    
    // Generate sparkline data
    generateSparklineData: (data, width = 100, height = 20) => {
        const min = Math.min(...data.filter(d => d !== null));
        const max = Math.max(...data.filter(d => d !== null));
        const range = max - min;
        
        return data.map((value, index) => {
            if (value === null) return null;
            const x = (index / (data.length - 1)) * width;
            const y = height - ((value - min) / range) * height;
            return { x, y };
        }).filter(point => point !== null);
    }
};

// Health score calculation
const calculateHealthScore = (company, yearIndex = 4) => { // 2025 data
    const data = financialData[company];
    let score = 0;
    let maxScore = 0;
    
    // Liquidity Score (25% weight)
    const currentRatio = data.liquidity.current_ratio[yearIndex];
    const quickRatio = data.liquidity.quick_ratio[yearIndex];
    const liquidityScore = (currentRatio / 2.0 + quickRatio / 1.0) * 25;
    score += Math.min(liquidityScore, 25);
    maxScore += 25;
    
    // Profitability Score (25% weight)
    const netMargin = data.profitability.net_margin[yearIndex];
    const roa = data.profitability.roa[yearIndex];
    const profitabilityScore = (netMargin / 0.15 + roa / 0.15) * 12.5;
    score += Math.min(profitabilityScore, 25);
    maxScore += 25;
    
    // Solvency Score (25% weight)
    const debtToEquity = data.solvency.debt_to_equity[yearIndex];
    const tie = data.solvency.tie[yearIndex];
    const solvencyScore = (debtToEquity < 0.5 ? 15 : 10) + (tie > 10 ? 10 : 5);
    score += solvencyScore;
    maxScore += 25;
    
    // Efficiency Score (25% weight)
    const assetTurnover = data.efficiency.asset_turnover[yearIndex];
    const efficiencyScore = (assetTurnover / 1.0) * 25;
    score += Math.min(efficiencyScore, 25);
    maxScore += 25;
    
    return Math.round((score / maxScore) * 100);
};

// Export data for use in charts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { financialData, industryBenchmarks, colorSchemes, dataUtils, calculateHealthScore };
}