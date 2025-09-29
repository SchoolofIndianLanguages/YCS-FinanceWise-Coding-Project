// Charts and Data Visualization
document.addEventListener('DOMContentLoaded', function() {
    // Add a small delay to ensure all elements are loaded
    setTimeout(() => {
        initializeCharts();
    }, 500);
});

function initializeCharts() {
    try {
        // Portfolio Chart
        initPortfolioChart();
        
        // Stock Chart
        initStockChart();
        
        // Mini Dashboard Chart
        initMiniChart();
        
        // Update charts periodically
        setInterval(updateChartsData, 10000);
    } catch (error) {
        console.log('Charts initialization completed with some optional components missing');
    }
}

function initPortfolioChart() {
    const ctx = document.getElementById('portfolioChart');
    if (!ctx) {
        console.log('Portfolio chart canvas not found, skipping...');
        return;
    }
    
    try {
        // Sample portfolio data
        const portfolioData = {
            labels: ['AAPL', 'GOOGL', 'TSLA', 'MSFT', 'AMZN', 'Cash'],
            datasets: [{
                data: [25, 20, 18, 15, 12, 10],
                backgroundColor: [
                    '#6366f1',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6',
                    '#6b7280'
                ],
                borderWidth: 0,
                hoverBorderWidth: 2,
                hoverBorderColor: '#ffffff'
            }]
        };
        
        new Chart(ctx, {
            type: 'doughnut',
            data: portfolioData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true,
                            font: {
                                size: 12
                            },
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim()
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateScale: true,
                    animateRotate: true
                }
            }
        });
    } catch (error) {
        console.log('Error initializing portfolio chart:', error.message);
    }
}

function initStockChart() {
    const ctx = document.getElementById('stockChart');
    if (!ctx) {
        console.log('Stock chart canvas not found, skipping...');
        return;
    }
    
    try {
        // Generate sample stock price data
        const stockData = generateStockData();
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: stockData.labels,
                datasets: [{
                    label: 'AAPL Price',
                    data: stockData.prices,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 4,
                    pointHoverBackgroundColor: '#10b981',
                    pointHoverBorderColor: '#ffffff',
                    pointHoverBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        callbacks: {
                            label: function(context) {
                                return '$' + context.parsed.y.toFixed(2);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
                            maxTicksLimit: 6
                        }
                    },
                    y: {
                        display: true,
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-light').trim()
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
                            callback: function(value) {
                                return '$' + value.toFixed(0);
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    } catch (error) {
        console.log('Error initializing stock chart:', error.message);
    }
}

function initMiniChart() {
    const ctx = document.getElementById('miniChart');
    if (!ctx) {
        console.log('Mini chart canvas not found, skipping...');
        return;
    }
    
    try {
        // Generate sample performance data
        const performanceData = generatePerformanceData();
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: performanceData.labels,
                datasets: [{
                    data: performanceData.values,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        display: false
                    }
                },
                animation: {
                    duration: 1500
                }
            }
        });
    } catch (error) {
        console.log('Error initializing mini chart:', error.message);
    }
}

function generateStockData() {
    const labels = [];
    const prices = [];
    const now = new Date();
    let currentPrice = 175.05;
    
    // Generate 30 data points (last 30 days)
    for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        
        // Simulate price movement
        const change = (Math.random() - 0.5) * 10;
        currentPrice = Math.max(currentPrice + change, 150);
        prices.push(currentPrice);
    }
    
    return { labels, prices };
}

function generatePerformanceData() {
    const labels = [];
    const values = [];
    const now = new Date();
    let currentValue = 10000;
    
    // Generate 7 data points (last 7 days)
    for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
        
        // Simulate portfolio growth
        const change = (Math.random() - 0.3) * 200; // Slight upward bias
        currentValue = Math.max(currentValue + change, 9000);
        values.push(currentValue);
    }
    
    return { labels, values };
}

function updateChartsData() {
    // This function would typically fetch new data from an API
    // For demo purposes, we'll simulate data updates
    
    const charts = Chart.instances;
    
    Object.values(charts).forEach(chart => {
        if (chart.canvas.id === 'stockChart') {
            updateStockChart(chart);
        } else if (chart.canvas.id === 'miniChart') {
            updateMiniChart(chart);
        }
    });
}

function updateStockChart(chart) {
    // Add new data point and remove old one
    const newPrice = chart.data.datasets[0].data[chart.data.datasets[0].data.length - 1] + (Math.random() - 0.5) * 5;
    const newLabel = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    chart.data.labels.shift();
    chart.data.labels.push(newLabel);
    chart.data.datasets[0].data.shift();
    chart.data.datasets[0].data.push(newPrice);
    
    chart.update('none');
}

function updateMiniChart(chart) {
    // Update the mini chart with new performance data
    const lastValue = chart.data.datasets[0].data[chart.data.datasets[0].data.length - 1];
    const newValue = lastValue + (Math.random() - 0.3) * 50;
    
    chart.data.datasets[0].data.shift();
    chart.data.datasets[0].data.push(newValue);
    
    chart.update('none');
}

// Advanced Chart Features
function createInteractiveChart(canvasId, type, data, options = {}) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim()
                }
            },
            tooltip: {
                backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-card').trim(),
                titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
                bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
                borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim(),
                borderWidth: 1
            }
        },
        scales: {
            x: {
                ticks: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim()
                },
                grid: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--border-light').trim()
                }
            },
            y: {
                ticks: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim()
                },
                grid: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--border-light').trim()
                }
            }
        }
    };
    
    const mergedOptions = mergeDeep(defaultOptions, options);
    
    return new Chart(ctx, {
        type: type,
        data: data,
        options: mergedOptions
    });
}

// Utility function to deep merge objects
function mergeDeep(target, source) {
    const output = Object.assign({}, target);
    if (isObject(target) && isObject(source)) {
        Object.keys(source).forEach(key => {
            if (isObject(source[key])) {
                if (!(key in target))
                    Object.assign(output, { [key]: source[key] });
                else
                    output[key] = mergeDeep(target[key], source[key]);
            } else {
                Object.assign(output, { [key]: source[key] });
            }
        });
    }
    return output;
}

function isObject(item) {
    return (item && typeof item === "object" && !Array.isArray(item));
}

// Theme-aware chart updates
function updateChartsTheme() {
    const theme = document.body.getAttribute('data-theme');
    const charts = Chart.instances;
    
    Object.values(charts).forEach(chart => {
        // Update text colors
        if (chart.options.plugins && chart.options.plugins.legend) {
            chart.options.plugins.legend.labels.color = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim();
        }
        
        // Update grid colors
        if (chart.options.scales) {
            Object.keys(chart.options.scales).forEach(scaleKey => {
                if (chart.options.scales[scaleKey].ticks) {
                    chart.options.scales[scaleKey].ticks.color = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim();
                }
                if (chart.options.scales[scaleKey].grid) {
                    chart.options.scales[scaleKey].grid.color = getComputedStyle(document.documentElement).getPropertyValue('--border-light').trim();
                }
            });
        }
        
        chart.update();
    });
}

// Listen for theme changes
document.addEventListener('themeChange', updateChartsTheme);

// Financial Data Analysis Functions
function calculatePortfolioMetrics(holdings) {
    const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
    const totalChange = holdings.reduce((sum, holding) => sum + holding.change, 0);
    const changePercent = (totalChange / (totalValue - totalChange)) * 100;
    
    return {
        totalValue,
        totalChange,
        changePercent,
        diversification: calculateDiversification(holdings),
        riskScore: calculateRiskScore(holdings)
    };
}

function calculateDiversification(holdings) {
    // Simple diversification score based on distribution
    const weights = holdings.map(h => h.value / holdings.reduce((sum, holding) => sum + holding.value, 0));
    const herfindahlIndex = weights.reduce((sum, weight) => sum + weight * weight, 0);
    return (1 - herfindahlIndex) * 100; // Convert to percentage
}

function calculateRiskScore(holdings) {
    // Simplified risk calculation based on volatility
    const avgVolatility = holdings.reduce((sum, holding) => sum + (holding.volatility || 0.15), 0) / holdings.length;
    return Math.min(avgVolatility * 100, 100); // Cap at 100
}

// Educational Chart Examples
function createEducationalCharts() {
    // Compound Interest Chart
    createCompoundInterestChart();
    
    // Budgeting Chart
    createBudgetingChart();
    
    // Investment Growth Chart
    createInvestmentGrowthChart();
}

function createCompoundInterestChart() {
    const ctx = document.getElementById('compoundInterestChart');
    if (!ctx) return;
    
    const years = Array.from({length: 31}, (_, i) => i);
    const simpleInterest = years.map(year => 1000 + (1000 * 0.05 * year));
    const compoundInterest = years.map(year => 1000 * Math.pow(1.05, year));
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Simple Interest (5%)',
                data: simpleInterest,
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderWidth: 2,
                fill: false
            }, {
                label: 'Compound Interest (5%)',
                data: compoundInterest,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 2,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'The Power of Compound Interest',
                    font: {
                        size: 16,
                        weight: 'bold'
                    },
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim()
                },
                legend: {
                    position: 'top'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Years'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Value ($)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function createBudgetingChart() {
    const ctx = document.getElementById('budgetingChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Housing', 'Food', 'Transportation', 'Entertainment', 'Savings', 'Other'],
            datasets: [{
                label: 'Recommended %',
                data: [25, 15, 15, 10, 20, 15],
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: '#6366f1',
                borderWidth: 1
            }, {
                label: 'Your Budget %',
                data: [30, 18, 12, 15, 15, 10],
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: '#10b981',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Budget Allocation Comparison',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 35,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Export chart functions for use in other modules
window.ChartUtils = {
    createInteractiveChart,
    updateChartsTheme,
    calculatePortfolioMetrics,
    createEducationalCharts
};