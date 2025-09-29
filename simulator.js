// Investment Simulator Module
class InvestmentSimulator {
    constructor() {
        this.portfolio = {
            cash: 10000,
            holdings: new Map(),
            totalValue: 10000,
            totalReturn: 0,
            totalReturnPercent: 0
        };
        
        this.marketData = new Map();
        this.transactionHistory = [];
        this.isMarketOpen = true;
        
        this.init();
    }
    
    init() {
        try {
            this.loadInitialData();
            this.setupEventListeners();
            this.startMarketSimulation();
            this.updateDisplay();
        } catch (error) {
            console.log('Investment simulator initialized with limited functionality');
        }
    }
    
    loadInitialData() {
        // Sample stock data - in a real app, this would come from an API
        const stocks = [
            { symbol: 'AAPL', name: 'Apple Inc.', price: 175.05, change: 3.75, changePercent: 2.19, volume: 67834567 },
            { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 135.25, change: -1.08, changePercent: -0.79, volume: 28456234 },
            { symbol: 'TSLA', name: 'Tesla Inc.', price: 255.00, change: 8.20, changePercent: 3.32, volume: 89234567 },
            { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.45, change: 2.15, changePercent: 0.57, volume: 34567890 },
            { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.67, change: -0.95, changePercent: -0.65, volume: 45678901 },
            { symbol: 'META', name: 'Meta Platforms Inc.', price: 325.80, change: 4.30, changePercent: 1.34, volume: 23456789 },
            { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 465.25, change: 12.75, changePercent: 2.82, volume: 78901234 },
            { symbol: 'JPM', name: 'JPMorgan Chase', price: 155.40, change: -0.60, changePercent: -0.38, volume: 12345678 }
        ];
        
        stocks.forEach(stock => {
            this.marketData.set(stock.symbol, {
                ...stock,
                history: this.generatePriceHistory(stock.price),
                volatility: 0.15 + Math.random() * 0.1,
                sector: this.assignSector(stock.symbol)
            });
        });
        
        // Load saved portfolio if exists
        this.loadPortfolio();
    }
    
    generatePriceHistory(currentPrice) {
        const history = [];
        let price = currentPrice * 0.9; // Start 10% lower
        
        for (let i = 0; i < 30; i++) {
            const change = (Math.random() - 0.5) * price * 0.05; // ±2.5% daily change
            price = Math.max(price + change, currentPrice * 0.5); // Don't go below 50% of current
            history.push({
                date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000),
                price: parseFloat(price.toFixed(2))
            });
        }
        
        // Ensure last price matches current price
        history[history.length - 1].price = currentPrice;
        
        return history;
    }
    
    assignSector(symbol) {
        const sectors = {
            'AAPL': 'Technology',
            'GOOGL': 'Technology',
            'TSLA': 'Automotive',
            'MSFT': 'Technology',
            'AMZN': 'E-commerce',
            'META': 'Social Media',
            'NVDA': 'Semiconductors',
            'JPM': 'Banking'
        };
        return sectors[symbol] || 'Other';
    }
    
    setupEventListeners() {
        try {
            // Stock search
            const searchInput = document.getElementById('stock-search');
            const searchBtn = document.querySelector('.search-btn');
            
            if (searchInput) {
                searchInput.addEventListener('input', (e) => this.handleStockSearch(e.target.value));
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.handleStockSearch(e.target.value);
                });
            }
            
            if (searchBtn) {
                searchBtn.addEventListener('click', () => {
                    const query = searchInput ? searchInput.value : '';
                    this.handleStockSearch(query);
                });
            }
            
            // Trading tabs
            const tabBtns = document.querySelectorAll('.tab-btn');
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
            });
            
            // Trade form
            const sharesInput = document.getElementById('shares-input');
            const tradeBtn = document.querySelector('.trade-btn');
            
            if (sharesInput) {
                sharesInput.addEventListener('input', () => this.updateEstimatedCost());
            }
            
            if (tradeBtn) {
                tradeBtn.addEventListener('click', () => this.executeTrade());
            }
            
            // Portfolio interactions
            this.setupPortfolioInteractions();
            
            // Initialize with default stock
            this.selectStock('AAPL');
        } catch (error) {
            console.log('Some simulator features may not be available');
        }
    }
    
    setupPortfolioInteractions() {
        // Holdings clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.holding-item')) {
                const holdingItem = e.target.closest('.holding-item');
                const symbol = holdingItem.querySelector('.symbol').textContent;
                this.selectStock(symbol);
            }
        });
    }
    
    handleStockSearch(query) {
        if (!query) return;
        
        query = query.toUpperCase();
        
        // Find matching stock
        for (let [symbol, data] of this.marketData) {
            if (symbol.includes(query) || data.name.toUpperCase().includes(query)) {
                this.selectStock(symbol);
                return;
            }
        }
        
        // If no match found, show suggestion
        this.showNotification(`Stock "${query}" not found. Try AAPL, GOOGL, TSLA, etc.`, 'warning');
    }
    
    selectStock(symbol) {
        const stockData = this.marketData.get(symbol);
        if (!stockData) return;
        
        // Update stock info display
        this.updateStockDisplay(stockData);
        
        // Update search input
        const searchInput = document.getElementById('stock-search');
        if (searchInput) {
            searchInput.value = symbol;
        }
    }
    
    updateStockDisplay(stockData) {
        const stockHeader = document.querySelector('.stock-header');
        if (!stockHeader) return;
        
        const nameElement = stockHeader.querySelector('h3');
        const priceElement = stockHeader.querySelector('.stock-price');
        const changeElement = stockHeader.querySelector('.stock-change');
        
        if (nameElement) {
            nameElement.textContent = `${stockData.name} (${stockData.symbol})`;
        }
        
        if (priceElement) {
            priceElement.textContent = `$${stockData.price.toFixed(2)}`;
        }
        
        if (changeElement) {
            const changeClass = stockData.change >= 0 ? 'positive' : 'negative';
            const changeSign = stockData.change >= 0 ? '+' : '';
            changeElement.textContent = `${changeSign}$${stockData.change.toFixed(2)} (${stockData.changePercent.toFixed(2)}%)`;
            changeElement.className = `stock-change ${changeClass}`;
        }
        
        // Update estimated cost
        this.updateEstimatedCost();
        
        // Update stock chart
        this.updateStockChart(stockData);
    }
    
    updateStockChart(stockData) {
        const ctx = document.getElementById('stockChart');
        if (!ctx) return;
        
        // Destroy existing chart if it exists
        if (window.stockChartInstance) {
            window.stockChartInstance.destroy();
        }
        
        const chartData = {
            labels: stockData.history.map(h => h.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
                label: `${stockData.symbol} Price`,
                data: stockData.history.map(h => h.price),
                borderColor: stockData.change >= 0 ? '#10b981' : '#ef4444',
                backgroundColor: stockData.change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4
            }]
        };
        
        window.stockChartInstance = new Chart(ctx, {
            type: 'line',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => `$${context.parsed.y.toFixed(2)}`
                        }
                    }
                },
                scales: {
                    x: { display: true, grid: { display: false } },
                    y: {
                        display: true,
                        ticks: {
                            callback: (value) => `$${value.toFixed(0)}`
                        }
                    }
                },
                animation: { duration: 1000 }
            }
        });
    }
    
    switchTab(tabType) {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tradeBtn = document.querySelector('.trade-btn');
        
        tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabType);
        });
        
        if (tradeBtn) {
            tradeBtn.textContent = tabType === 'buy' ? 'Buy Shares' : 'Sell Shares';
            tradeBtn.className = `trade-btn ${tabType === 'buy' ? 'buy' : 'sell'}`;
        }
        
        this.currentTab = tabType;
        this.updateEstimatedCost();
    }
    
    updateEstimatedCost() {
        const sharesInput = document.getElementById('shares-input');
        const estimatedCost = document.querySelector('.estimated-cost span');
        const searchInput = document.getElementById('stock-search');
        
        if (!sharesInput || !estimatedCost || !searchInput) return;
        
        const shares = parseInt(sharesInput.value) || 0;
        const symbol = searchInput.value.toUpperCase();
        const stockData = this.marketData.get(symbol);
        
        if (stockData && shares > 0) {
            const cost = shares * stockData.price;
            const prefix = this.currentTab === 'buy' ? 'Cost' : 'Proceeds';
            estimatedCost.textContent = `Estimated ${prefix}: $${cost.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        } else {
            estimatedCost.textContent = 'Estimated Cost: $0.00';
        }
    }
    
    executeTrade() {
        const sharesInput = document.getElementById('shares-input');
        const searchInput = document.getElementById('stock-search');
        
        if (!sharesInput || !searchInput) return;
        
        const shares = parseInt(sharesInput.value);
        const symbol = searchInput.value.toUpperCase();
        const stockData = this.marketData.get(symbol);
        
        if (!stockData) {
            this.showNotification('Please select a valid stock first.', 'error');
            return;
        }
        
        if (!shares || shares <= 0) {
            this.showNotification('Please enter a valid number of shares.', 'error');
            return;
        }
        
        const tradeValue = shares * stockData.price;
        const isBuy = this.currentTab === 'buy';
        
        if (isBuy) {
            // Buy order
            if (tradeValue > this.portfolio.cash) {
                this.showNotification('Insufficient cash for this purchase.', 'error');
                return;
            }
            
            this.portfolio.cash -= tradeValue;
            const currentHolding = this.portfolio.holdings.get(symbol) || { shares: 0, avgPrice: 0 };
            const newShares = currentHolding.shares + shares;
            const newAvgPrice = ((currentHolding.shares * currentHolding.avgPrice) + (shares * stockData.price)) / newShares;
            
            this.portfolio.holdings.set(symbol, {
                shares: newShares,
                avgPrice: newAvgPrice,
                symbol: symbol,
                name: stockData.name
            });
            
            this.showNotification(`Bought ${shares} shares of ${symbol} for $${tradeValue.toFixed(2)}`, 'success');
        } else {
            // Sell order
            const holding = this.portfolio.holdings.get(symbol);
            if (!holding || holding.shares < shares) {
                this.showNotification('Insufficient shares to sell.', 'error');
                return;
            }
            
            this.portfolio.cash += tradeValue;
            
            if (holding.shares === shares) {
                this.portfolio.holdings.delete(symbol);
            } else {
                holding.shares -= shares;
                this.portfolio.holdings.set(symbol, holding);
            }
            
            this.showNotification(`Sold ${shares} shares of ${symbol} for $${tradeValue.toFixed(2)}`, 'success');
        }
        
        // Record transaction
        this.transactionHistory.push({
            type: isBuy ? 'buy' : 'sell',
            symbol: symbol,
            shares: shares,
            price: stockData.price,
            total: tradeValue,
            timestamp: new Date()
        });
        
        // Clear form
        sharesInput.value = '';
        this.updateEstimatedCost();
        
        // Update displays
        this.updatePortfolioDisplay();
        this.savePortfolio();
        
        // Add educational tip
        if (this.transactionHistory.length === 1) {
            setTimeout(() => {
                this.showNotification('💡 Tip: Diversification helps reduce risk. Consider investing in different sectors!', 'tip');
            }, 2000);
        }
    }
    
    updatePortfolioDisplay() {
        this.calculatePortfolioValue();
        
        // Update portfolio summary
        const portfolioValue = document.querySelector('.portfolio-value .value');
        const portfolioChange = document.querySelector('.portfolio-value .change');
        
        if (portfolioValue) {
            portfolioValue.textContent = `$${this.portfolio.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        }
        
        if (portfolioChange) {
            const changeClass = this.portfolio.totalReturn >= 0 ? 'positive' : 'negative';
            const changeSign = this.portfolio.totalReturn >= 0 ? '+' : '';
            portfolioChange.textContent = `${changeSign}$${this.portfolio.totalReturn.toFixed(2)} (${this.portfolio.totalReturnPercent.toFixed(2)}%)`;
            portfolioChange.className = `change ${changeClass}`;
        }
        
        // Update holdings list
        this.updateHoldingsDisplay();
        
        // Update portfolio chart
        this.updatePortfolioChart();
    }
    
    updateHoldingsDisplay() {
        const holdingsContainer = document.querySelector('.holdings');
        if (!holdingsContainer) return;
        
        // Clear existing holdings (except header)
        const holdingItems = holdingsContainer.querySelectorAll('.holding-item');
        holdingItems.forEach(item => item.remove());
        
        // Add current holdings
        for (let [symbol, holding] of this.portfolio.holdings) {
            const stockData = this.marketData.get(symbol);
            if (!stockData) continue;
            
            const currentValue = holding.shares * stockData.price;
            const gainLoss = currentValue - (holding.shares * holding.avgPrice);
            const gainLossPercent = (gainLoss / (holding.shares * holding.avgPrice)) * 100;
            
            const holdingElement = document.createElement('div');
            holdingElement.className = 'holding-item';
            holdingElement.innerHTML = `
                <span class="symbol">${symbol}</span>
                <span class="shares">${holding.shares} shares</span>
                <span class="value">$${currentValue.toFixed(2)}</span>
                <span class="change ${gainLoss >= 0 ? 'positive' : 'negative'}">
                    ${gainLoss >= 0 ? '+' : ''}${gainLossPercent.toFixed(1)}%
                </span>
            `;
            
            holdingsContainer.appendChild(holdingElement);
        }
        
        // Add cash position
        if (this.portfolio.cash > 0) {
            const cashElement = document.createElement('div');
            cashElement.className = 'holding-item';
            cashElement.innerHTML = `
                <span class="symbol">CASH</span>
                <span class="shares">-</span>
                <span class="value">$${this.portfolio.cash.toFixed(2)}</span>
                <span class="change">0.0%</span>
            `;
            holdingsContainer.appendChild(cashElement);
        }
    }
    
    updatePortfolioChart() {
        const ctx = document.getElementById('portfolioChart');
        if (!ctx) return;
        
        const labels = [];
        const data = [];
        const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'];
        let colorIndex = 0;
        
        // Add holdings to chart data
        for (let [symbol, holding] of this.portfolio.holdings) {
            const stockData = this.marketData.get(symbol);
            if (stockData) {
                const value = holding.shares * stockData.price;
                const percentage = (value / this.portfolio.totalValue) * 100;
                labels.push(symbol);
                data.push(percentage);
            }
        }
        
        // Add cash if significant
        const cashPercentage = (this.portfolio.cash / this.portfolio.totalValue) * 100;
        if (cashPercentage > 1) {
            labels.push('Cash');
            data.push(cashPercentage);
        }
        
        // Destroy existing chart
        if (window.portfolioChartInstance) {
            window.portfolioChartInstance.destroy();
        }
        
        // Create new chart
        window.portfolioChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: colors.slice(0, labels.length),
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true,
                            font: { size: 12 }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => `${context.label}: ${context.parsed.toFixed(1)}%`
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }
    
    calculatePortfolioValue() {
        let totalValue = this.portfolio.cash;
        let totalCost = this.portfolio.cash;
        
        for (let [symbol, holding] of this.portfolio.holdings) {
            const stockData = this.marketData.get(symbol);
            if (stockData) {
                const currentValue = holding.shares * stockData.price;
                const cost = holding.shares * holding.avgPrice;
                totalValue += currentValue;
                totalCost += cost;
            }
        }
        
        this.portfolio.totalValue = totalValue;
        this.portfolio.totalReturn = totalValue - 10000; // Initial cash was 10000
        this.portfolio.totalReturnPercent = ((totalValue - 10000) / 10000) * 100;
    }
    
    startMarketSimulation() {
        // Update market data every 5 seconds
        setInterval(() => {
            this.updateMarketData();
        }, 5000);
        
        // Simulate market events
        setInterval(() => {
            this.simulateMarketEvent();
        }, 30000);
    }
    
    updateMarketData() {
        for (let [symbol, stockData] of this.marketData) {
            const volatility = stockData.volatility;
            const change = (Math.random() - 0.5) * stockData.price * volatility * 0.01;
            const newPrice = Math.max(stockData.price + change, stockData.price * 0.5);
            
            stockData.change = newPrice - stockData.price;
            stockData.changePercent = (stockData.change / stockData.price) * 100;
            stockData.price = newPrice;
            
            // Update history
            stockData.history.shift();
            stockData.history.push({
                date: new Date(),
                price: newPrice
            });
        }
        
        // Update displays if needed
        this.updateDisplay();
    }
    
    simulateMarketEvent() {
        const events = [
            { message: "📈 Tech stocks rally on positive earnings!", impact: 0.02, sector: 'Technology' },
            { message: "📉 Market dips on inflation concerns", impact: -0.015, sector: 'all' },
            { message: "🚗 Electric vehicle sector gains momentum", impact: 0.03, sector: 'Automotive' },
            { message: "🏦 Banking sector shows strong performance", impact: 0.025, sector: 'Banking' },
            { message: "⚡ Semiconductor shortage affects tech stocks", impact: -0.02, sector: 'Semiconductors' }
        ];
        
        const event = events[Math.floor(Math.random() * events.length)];
        
        // Apply event impact
        for (let [symbol, stockData] of this.marketData) {
            if (event.sector === 'all' || stockData.sector === event.sector) {
                const impact = event.impact + (Math.random() - 0.5) * 0.01;
                stockData.price *= (1 + impact);
            }
        }
        
        // Show notification
        this.showNotification(event.message, 'market');
    }
    
    updateDisplay() {
        if (this.portfolio.holdings.size > 0) {
            this.updatePortfolioDisplay();
        }
    }
    
    savePortfolio() {
        const portfolioData = {
            cash: this.portfolio.cash,
            holdings: Array.from(this.portfolio.holdings.entries()),
            transactions: this.transactionHistory.slice(-50) // Keep last 50 transactions
        };
        
        localStorage.setItem('simulatorPortfolio', JSON.stringify(portfolioData));
    }
    
    loadPortfolio() {
        const savedData = localStorage.getItem('simulatorPortfolio');
        if (savedData) {
            try {
                const portfolioData = JSON.parse(savedData);
                this.portfolio.cash = portfolioData.cash || 10000;
                this.portfolio.holdings = new Map(portfolioData.holdings || []);
                this.transactionHistory = portfolioData.transactions || [];
            } catch (error) {
                console.error('Error loading portfolio:', error);
            }
        }
    }
    
    showNotification(message, type = 'info') {
        if (window.FinanceWise && window.FinanceWise.showNotification) {
            window.FinanceWise.showNotification(message, type);
        }
    }
    
    getPortfolioAnalytics() {
        const analytics = {
            totalTrades: this.transactionHistory.length,
            winningTrades: 0,
            losingTrades: 0,
            totalCommissions: this.transactionHistory.length * 0, // No commissions in simulation
            bestPerformer: null,
            worstPerformer: null,
            sectorAllocation: new Map()
        };
        
        let bestGain = -Infinity;
        let worstGain = Infinity;
        
        for (let [symbol, holding] of this.portfolio.holdings) {
            const stockData = this.marketData.get(symbol);
            if (stockData) {
                const currentValue = holding.shares * stockData.price;
                const cost = holding.shares * holding.avgPrice;
                const gain = ((currentValue - cost) / cost) * 100;
                
                if (gain > bestGain) {
                    bestGain = gain;
                    analytics.bestPerformer = { symbol, gain };
                }
                
                if (gain < worstGain) {
                    worstGain = gain;
                    analytics.worstPerformer = { symbol, gain };
                }
                
                // Sector allocation
                const sector = stockData.sector;
                const sectorValue = analytics.sectorAllocation.get(sector) || 0;
                analytics.sectorAllocation.set(sector, sectorValue + currentValue);
            }
        }
        
        return analytics;
    }
}

// Initialize simulator when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.investmentSimulator = new InvestmentSimulator();
});

// Export for use in other modules
window.InvestmentSimulator = InvestmentSimulator;