// Main Application JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Theme Management
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // Navigation Management
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Modal Management
    const loginModal = document.getElementById('login-modal');
    const loginBtn = document.getElementById('login-btn');
    const closeModal = document.getElementById('close-modal');
    const getStartedBtn = document.getElementById('get-started');
    const exploreBtn = document.getElementById('explore-features');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            loginModal.classList.add('active');
        });
    }
    
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            loginModal.classList.add('active');
        });
    }
    
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            // Scroll to learning section
            const learningSection = document.getElementById('learn');
            if (learningSection) {
                learningSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            loginModal.classList.remove('active');
        });
    }
    
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });
    }
    
    // Login form handling
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate login process
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            
            if (!emailInput || !passwordInput) return;
            
            const email = emailInput.value;
            const password = passwordInput.value;
            
            if (email && password) {
                // Update user profile in memory system
                if (window.FinanceWiseMemory) {
                    window.FinanceWiseMemory.updateUserProfile({
                        email: email,
                        isLoggedIn: true,
                        lastLoginDate: new Date().toISOString(),
                        name: email.split('@')[0] // Use email prefix as name
                    });
                }
                
                // Show success message
                showNotification('Login successful! Welcome to FinanceWise.', 'success');
                loginModal.classList.remove('active');
                
                // Update UI for logged in state
                updateLoginState(true, email);
                
                // Clear form
                emailInput.value = '';
                passwordInput.value = '';
            } else {
                showNotification('Please fill in all fields.', 'error');
            }
        });
    }

    // Login state management
    function updateLoginState(isLoggedIn, email = null) {
        if (loginBtn) {
            if (isLoggedIn) {
                loginBtn.textContent = 'Dashboard';
                loginBtn.onclick = () => {
                    const dashboardSection = document.getElementById('dashboard');
                    if (dashboardSection) {
                        dashboardSection.scrollIntoView({ behavior: 'smooth' });
                    }
                };
            } else {
                loginBtn.textContent = 'Login';
                loginBtn.onclick = () => {
                    loginModal.classList.add('active');
                };
            }
        }
        
        // Update dashboard with user data
        if (isLoggedIn && window.FinanceWiseMemory) {
            updateDashboardData();
        }
    }
    
    // Logout function
    function logout() {
        if (window.FinanceWiseMemory) {
            window.FinanceWiseMemory.updateUserProfile({
                isLoggedIn: false,
                lastLoginDate: new Date().toISOString()
            });
        }
        updateLoginState(false);
        showNotification('Logged out successfully!', 'success');
    }
    
    // Memory management functions
    function exportProgress() {
        if (window.FinanceWiseMemory) {
            window.FinanceWiseMemory.generateBackup();
            showNotification('Progress exported successfully!', 'success');
        }
    }
    
    function clearAllProgress() {
        if (confirm('Are you sure you want to clear all progress? This action cannot be undone.')) {
            if (window.FinanceWiseMemory) {
                window.FinanceWiseMemory.clear();
                location.reload(); // Reload to reset UI
            }
        }
    }
    
    function getMemoryStats() {
        if (window.FinanceWiseMemory) {
            const stats = window.FinanceWiseMemory.getUsageStats();
            const statsHtml = `
                <div class="memory-stats">
                    <h4>Memory Usage Statistics</h4>
                    <p><strong>Total Storage:</strong> ${stats.totalSizeFormatted}</p>
                    <p><strong>Items Stored:</strong> ${stats.itemCount}</p>
                    <p><strong>Last Save:</strong> ${stats.lastSave ? new Date(stats.lastSave).toLocaleString() : 'Never'}</p>
                    <div class="storage-breakdown">
                        <h5>Storage Breakdown:</h5>
                        ${Object.entries(stats.breakdown).map(([key, data]) => 
                            `<p><strong>${key}:</strong> ${data.sizeFormatted}</p>`
                        ).join('')}
                    </div>
                </div>
            `;
            showModal('Memory Statistics', statsHtml);
        }
    }
    
    function showModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'memory-modal-overlay';
        modal.innerHTML = `
            <div class="memory-modal">
                <div class="memory-modal-header">
                    <h3>${title}</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="memory-modal-content">
                    ${content}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeBtn = modal.querySelector('.close-btn');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    
    // Make functions available globally for onclick handlers
    window.logout = logout;
    window.exportProgress = exportProgress;
    window.clearAllProgress = clearAllProgress;
    window.getMemoryStats = getMemoryStats;
    
    // Calculator Functions
    window.calculateSavings = calculateSavings;
    window.calculateLoan = calculateLoan;
    window.calculateInvestment = calculateInvestment;
    window.calculateBudget = calculateBudget;

    // Financial Calculator Functions
    function calculateSavings() {
        const initial = parseFloat(document.getElementById('savings-initial').value) || 0;
        const monthly = parseFloat(document.getElementById('savings-monthly').value) || 0;
        const rate = parseFloat(document.getElementById('savings-rate').value) || 0;
        const years = parseFloat(document.getElementById('savings-years').value) || 0;
        
        const monthlyRate = rate / 100 / 12;
        const months = years * 12;
        
        // Future value of initial amount
        const futureInitial = initial * Math.pow(1 + monthlyRate, months);
        
        // Future value of monthly payments (annuity)
        const futureMonthly = monthly * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
        
        const totalSavings = futureInitial + futureMonthly;
        const totalContributions = initial + (monthly * months);
        const interestEarned = totalSavings - totalContributions;
        
        const resultEl = document.getElementById('savings-result');
        resultEl.innerHTML = `
            <strong>Total Savings: $${Math.round(totalSavings).toLocaleString()}</strong>
            <small>Interest Earned: $${Math.round(interestEarned).toLocaleString()}</small>
        `;
    }
    
    function calculateLoan() {
        const amount = parseFloat(document.getElementById('loan-amount').value) || 0;
        const rate = parseFloat(document.getElementById('loan-rate').value) || 0;
        const years = parseFloat(document.getElementById('loan-years').value) || 0;
        
        const monthlyRate = rate / 100 / 12;
        const months = years * 12;
        
        // Monthly payment calculation
        const monthlyPayment = amount * (monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                              (Math.pow(1 + monthlyRate, months) - 1);
        
        const totalPaid = monthlyPayment * months;
        const totalInterest = totalPaid - amount;
        
        const resultEl = document.getElementById('loan-result');
        resultEl.innerHTML = `
            <strong>Monthly Payment: $${Math.round(monthlyPayment).toLocaleString()}</strong>
            <small>Total Interest: $${Math.round(totalInterest).toLocaleString()}</small>
        `;
    }
    
    function calculateInvestment() {
        const initial = parseFloat(document.getElementById('investment-initial').value) || 0;
        const monthly = parseFloat(document.getElementById('investment-monthly').value) || 0;
        const returnRate = parseFloat(document.getElementById('investment-return').value) || 0;
        const years = parseFloat(document.getElementById('investment-years').value) || 0;
        
        const monthlyRate = returnRate / 100 / 12;
        const months = years * 12;
        
        // Future value calculation with compound growth
        const futureInitial = initial * Math.pow(1 + monthlyRate, months);
        const futureMonthly = monthly * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
        
        const futureValue = futureInitial + futureMonthly;
        const totalInvested = initial + (monthly * months);
        const totalGain = futureValue - totalInvested;
        
        const resultEl = document.getElementById('investment-result');
        resultEl.innerHTML = `
            <strong>Future Value: $${Math.round(futureValue).toLocaleString()}</strong>
            <small>Total Gain: $${Math.round(totalGain).toLocaleString()}</small>
        `;
    }
    
    function calculateBudget() {
        const income = parseFloat(document.getElementById('budget-income').value) || 0;
        const fixed = parseFloat(document.getElementById('budget-fixed').value) || 0;
        const variable = parseFloat(document.getElementById('budget-variable').value) || 0;
        
        const totalExpenses = fixed + variable;
        const remaining = income - totalExpenses;
        const remainingPercentage = ((remaining / income) * 100).toFixed(1);
        
        const resultEl = document.getElementById('budget-result');
        
        if (remaining >= 0) {
            resultEl.innerHTML = `
                <strong>Remaining: $${remaining.toLocaleString()}</strong>
                <small>${remainingPercentage}% available for savings/goals</small>
            `;
            resultEl.style.color = 'var(--success-color)';
        } else {
            resultEl.innerHTML = `
                <strong>Overspending: $${Math.abs(remaining).toLocaleString()}</strong>
                <small>Reduce expenses by ${Math.abs(remainingPercentage)}%</small>
            `;
            resultEl.style.color = 'var(--error-color)';
        }
    }
    
    // Initialize calculators with default calculations
    function initializeCalculators() {
        // Check if calculator elements exist before initializing
        setTimeout(() => {
            if (document.getElementById('savings-result')) {
                calculateSavings();
            }
            if (document.getElementById('loan-result')) {
                calculateLoan();
            }
            if (document.getElementById('investment-result')) {
                calculateInvestment();
            }
            if (document.getElementById('budget-result')) {
                calculateBudget();
            }
        }, 100);
    }

    // Update dashboard with current user data
    function updateDashboardData() {
        if (!window.FinanceWiseMemory) return;
        
        const userProfile = window.FinanceWiseMemory.get('userProfile');
        const learningProgress = window.FinanceWiseMemory.get('learningProgress');
        const analytics = window.FinanceWiseMemory.get('analytics');
        
        // Update progress percentage
        const progressPercentageEl = document.querySelector('.progress-ring .percentage');
        if (progressPercentageEl && learningProgress) {
            progressPercentageEl.textContent = `${Math.round(learningProgress.completionRate)}%`;
        }
        
        // Update lessons completed
        const lessonsCompletedEl = document.querySelector('.stat .number');
        if (lessonsCompletedEl && learningProgress) {
            lessonsCompletedEl.textContent = learningProgress.totalLessonsCompleted;
        }
        
        // Update user points in UI
        const pointsDisplays = document.querySelectorAll('.user-points');
        pointsDisplays.forEach(display => {
            if (userProfile) {
                display.textContent = `${userProfile.totalPoints} pts`;
            }
        });
        
        // Update level displays
        const levelDisplays = document.querySelectorAll('.user-level');
        levelDisplays.forEach(display => {
            if (userProfile) {
                display.textContent = `Level ${userProfile.level}`;
            }
        });
    }
    
    // Initialize user session on page load
    function initializeUserSession() {
        if (window.FinanceWiseMemory) {
            const userProfile = window.FinanceWiseMemory.get('userProfile');
            if (userProfile && userProfile.isLoggedIn) {
                updateLoginState(true, userProfile.email);
            }
            
            // Load saved points and level
            if (userProfile) {
                userPoints = userProfile.totalPoints;
                userLevel = userProfile.level;
            }
            
            console.log('💾 Memory System Ready - User data loaded successfully');
        } else {
            console.warn('⚠️ Memory system not available, using localStorage fallback');
        }
    }

    // Learning Module Interactions
    const moduleCards = document.querySelectorAll('.module-card');
    const moduleBtns = document.querySelectorAll('.module-btn');
    
    // Learning module content
    const moduleContent = {
        0: {
            title: "Budgeting Basics",
            lessons: [
                {
                    title: "What is a Budget?",
                    content: "A budget is a plan for how you'll spend your money. It helps you track income and expenses to reach your financial goals. Think of it as a roadmap for your money - it shows you where your money comes from and where it goes.",
                    questions: [
                        {
                            question: "What is the main purpose of a budget?",
                            options: ["To spend more money", "To plan and track your spending", "To avoid saving money", "To ignore expenses"],
                            correct: 1
                        },
                        {
                            question: "A budget helps you achieve which of the following?",
                            options: ["Financial goals", "Spending without thinking", "Avoiding responsibility", "Hiding expenses"],
                            correct: 0
                        },
                        {
                            question: "Which analogy best describes a budget?",
                            options: ["A shopping list", "A roadmap for your money", "A credit card", "A bank account"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Creating Your First Budget",
                    content: "Start by listing your income, then your necessary expenses (needs), followed by your wants. Allocate money for savings too! The 50/30/20 rule is a great starting point: 50% for needs, 30% for wants, 20% for savings and debt repayment.",
                    questions: [
                        {
                            question: "What should you list first when creating a budget?",
                            options: ["Your wants", "Your income", "Your savings", "Your debts"],
                            correct: 1
                        },
                        {
                            question: "In the 50/30/20 rule, what percentage goes to needs?",
                            options: ["20%", "30%", "50%", "70%"],
                            correct: 2
                        },
                        {
                            question: "Which is considered a 'need' in budgeting?",
                            options: ["Netflix subscription", "Designer clothes", "Rent/housing", "Video games"],
                            correct: 2
                        }
                    ]
                },
                {
                    title: "Tracking Your Spending",
                    content: "Use apps, spreadsheets, or even a notebook to track where your money goes. Review weekly to stay on track. The key is consistency - check your spending regularly and adjust when needed.",
                    questions: [
                        {
                            question: "How often should you review your spending?",
                            options: ["Once a year", "Never", "Weekly", "Only when you're broke"],
                            correct: 2
                        },
                        {
                            question: "What's the most important aspect of tracking spending?",
                            options: ["Using expensive software", "Consistency", "Doing it once", "Ignoring small expenses"],
                            correct: 1
                        },
                        {
                            question: "Which tool can you use to track spending?",
                            options: ["All of these", "Spreadsheet", "Notebook", "Mobile app"],
                            correct: 0
                        }
                    ]
                }
            ]
        },
        1: {
            title: "Smart Saving",
            lessons: [
                {
                    title: "Why Save Money?",
                    content: "Saving provides financial security, helps you reach goals, and prepares you for emergencies. Start with small amounts! Even $1 per day adds up to $365 per year. Saving is about building habits, not just accumulating money.",
                    questions: [
                        {
                            question: "What's the main benefit of saving money?",
                            options: ["To show off", "Financial security and reaching goals", "To avoid spending", "To keep money at home"],
                            correct: 1
                        },
                        {
                            question: "How much does saving $1 per day add up to in a year?",
                            options: ["$300", "$365", "$400", "$500"],
                            correct: 1
                        },
                        {
                            question: "What's more important when starting to save?",
                            options: ["The amount you save", "Building the habit", "Having a lot of money", "Waiting for a raise"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Emergency Fund Basics",
                    content: "An emergency fund covers unexpected expenses like car repairs or medical bills. Aim for 3-6 months of expenses. Start small - even $500 can help with minor emergencies. Keep this money in a separate, easily accessible account.",
                    questions: [
                        {
                            question: "How much should an emergency fund cover?",
                            options: ["1 week of expenses", "3-6 months of expenses", "1 year of income", "Just $100"],
                            correct: 1
                        },
                        {
                            question: "Where should you keep your emergency fund?",
                            options: ["Under your mattress", "In stocks", "In a separate, accessible account", "With friends"],
                            correct: 2
                        },
                        {
                            question: "What's a good starting emergency fund goal for beginners?",
                            options: ["$10,000", "$500", "$50", "$100,000"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Savings Strategies",
                    content: "Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings. Automate your savings to make it easier! Set up automatic transfers to your savings account. Pay yourself first - save before you spend on wants.",
                    questions: [
                        {
                            question: "In the 50/30/20 rule, what percentage goes to savings?",
                            options: ["50%", "30%", "20%", "10%"],
                            correct: 2
                        },
                        {
                            question: "What does 'pay yourself first' mean?",
                            options: ["Buy things you want first", "Save before spending on wants", "Pay bills last", "Only save leftover money"],
                            correct: 1
                        },
                        {
                            question: "How can you make saving easier?",
                            options: ["Save only when you remember", "Automate your savings", "Wait until you have extra money", "Save only large amounts"],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        2: {
            title: "Investment Fundamentals",
            lessons: [
                {
                    title: "What is Investing?",
                    content: "Investing means putting money into assets that may grow in value over time, like stocks, bonds, or real estate. Unlike saving, investing involves risk but offers potential for higher returns. The goal is to grow your wealth over the long term.",
                    questions: [
                        {
                            question: "What is the goal of investing?",
                            options: ["To lose money quickly", "To grow money over time", "To spend immediately", "To hide money"],
                            correct: 1
                        },
                        {
                            question: "How is investing different from saving?",
                            options: ["Investing involves risk", "Saving is riskier", "They're the same", "Investing is always safe"],
                            correct: 0
                        },
                        {
                            question: "Which is an example of an investment?",
                            options: ["Checking account", "Stocks", "Cash under mattress", "Credit card"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Risk vs. Return",
                    content: "Higher potential returns usually come with higher risk. Diversification helps manage risk by spreading investments across different assets. Don't put all your eggs in one basket - spread your investments to reduce risk.",
                    questions: [
                        {
                            question: "What is diversification?",
                            options: ["Putting all money in one stock", "Spreading investments to manage risk", "Only investing in bonds", "Avoiding all investments"],
                            correct: 1
                        },
                        {
                            question: "What's the relationship between risk and return?",
                            options: ["No relationship", "Higher risk usually means higher potential return", "Lower risk means higher return", "Risk doesn't matter"],
                            correct: 1
                        },
                        {
                            question: "What does 'don't put all eggs in one basket' mean in investing?",
                            options: ["Buy only one stock", "Diversify your investments", "Avoid investing", "Use only savings accounts"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Starting to Invest",
                    content: "Start small, invest regularly, and focus on low-cost index funds. Time in the market beats timing the market! Don't try to predict short-term price movements. Consistent, long-term investing is key to building wealth.",
                    questions: [
                        {
                            question: "What's a good way for beginners to start investing?",
                            options: ["Buy individual stocks only", "Invest all money at once", "Start small with index funds", "Wait for the perfect time"],
                            correct: 2
                        },
                        {
                            question: "What does 'time in the market beats timing the market' mean?",
                            options: ["Predict when to buy and sell", "Stay invested long-term rather than trying to time purchases", "Only invest during good times", "Check prices every day"],
                            correct: 1
                        },
                        {
                            question: "What should beginners focus on when investing?",
                            options: ["Day trading", "Low-cost index funds", "Cryptocurrency only", "Individual stock picking"],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        3: {
            title: "Credit & Debt",
            lessons: [
                {
                    title: "Understanding Credit",
                    content: "Credit is borrowed money you must pay back. Your credit score affects loan rates and approval. Pay on time always! Your credit score ranges from 300-850, with higher scores getting better rates and terms.",
                    questions: [
                        {
                            question: "What affects your credit score most?",
                            options: ["Your age", "Payment history", "Where you live", "Your job"],
                            correct: 1
                        },
                        {
                            question: "What's the range of credit scores?",
                            options: ["0-100", "300-850", "1-10", "100-1000"],
                            correct: 1
                        },
                        {
                            question: "What happens with a higher credit score?",
                            options: ["You pay higher interest rates", "You get better rates and terms", "Nothing changes", "You can't get loans"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Good Debt vs. Bad Debt",
                    content: "Good debt helps build wealth (student loans, mortgages). Bad debt drains money (high-interest credit cards, payday loans). Good debt typically has lower interest rates and tax benefits.",
                    questions: [
                        {
                            question: "Which is typically considered good debt?",
                            options: ["Credit card debt", "Payday loans", "Student loans", "Car loans for luxury cars"],
                            correct: 2
                        },
                        {
                            question: "What makes debt 'good'?",
                            options: ["High interest rates", "Helps build wealth or income", "Easy to get", "No payments required"],
                            correct: 1
                        },
                        {
                            question: "Which is an example of bad debt?",
                            options: ["Mortgage", "Student loan", "Business loan", "Payday loan"],
                            correct: 3
                        }
                    ]
                },
                {
                    title: "Managing Debt",
                    content: "Pay minimum on all debts, then extra on highest interest debt. Consider debt consolidation for multiple debts. The debt avalanche method saves you the most money by targeting high-interest debt first.",
                    questions: [
                        {
                            question: "What should you pay extra on first?",
                            options: ["Lowest balance debt", "Highest interest debt", "Newest debt", "Random debt"],
                            correct: 1
                        },
                        {
                            question: "What is the debt avalanche method?",
                            options: ["Paying randomly", "Targeting highest interest debt first", "Paying only minimums", "Ignoring debt"],
                            correct: 1
                        },
                        {
                            question: "What should you always do with all your debts?",
                            options: ["Ignore them", "Pay at least the minimum", "Pay them off randomly", "Only pay when you remember"],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        4: {
            title: "Financial Planning",
            lessons: [
                {
                    title: "Setting Financial Goals",
                    content: "Set SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound. Write them down and track progress! Having clear goals helps you stay motivated and make better financial decisions.",
                    questions: [
                        {
                            question: "What does the 'M' in SMART goals stand for?",
                            options: ["Money", "Measurable", "Monthly", "Major"],
                            correct: 1
                        },
                        {
                            question: "Why should you write down your financial goals?",
                            options: ["It's required by law", "Helps you stay motivated and track progress", "Makes them harder to achieve", "Wastes time"],
                            correct: 1
                        },
                        {
                            question: "What does 'Time-bound' mean in SMART goals?",
                            options: ["Goals that take forever", "Goals with a specific deadline", "Goals that change often", "Goals without dates"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Short vs. Long-term Goals",
                    content: "Short-term: vacation, emergency fund (under 2 years). Long-term: house, retirement (over 5 years). Different goals need different strategies - short-term goals need safer investments, long-term can handle more risk.",
                    questions: [
                        {
                            question: "Which is a long-term financial goal?",
                            options: ["Buying lunch", "Emergency fund", "Retirement planning", "Monthly movie tickets"],
                            correct: 2
                        },
                        {
                            question: "How long is typically considered 'short-term' for financial goals?",
                            options: ["Under 2 years", "5-10 years", "Over 20 years", "1 month"],
                            correct: 0
                        },
                        {
                            question: "What type of investments are better for short-term goals?",
                            options: ["High-risk stocks", "Safer, more stable investments", "Cryptocurrency", "No investments"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Creating Your Plan",
                    content: "List goals, prioritize them, set deadlines, and create action steps. Review and adjust regularly! Your plan should be flexible - life changes, and your plan should adapt. Track your progress monthly.",
                    questions: [
                        {
                            question: "How often should you review your financial plan?",
                            options: ["Never", "Only when you're rich", "Regularly", "Once in a lifetime"],
                            correct: 2
                        },
                        {
                            question: "What should you do if your life circumstances change?",
                            options: ["Keep the same plan", "Adjust your financial plan", "Give up on goals", "Start completely over"],
                            correct: 1
                        },
                        {
                            question: "What's the first step in creating a financial plan?",
                            options: ["Start investing", "List and prioritize your goals", "Buy insurance", "Get a credit card"],
                            correct: 1
                        }
                    ]
                }
            ]
        },
        5: {
            title: "Money Psychology",
            lessons: [
                {
                    title: "Money Mindset",
                    content: "Your beliefs about money affect your financial behavior. Identify limiting beliefs and replace them with positive ones. Common limiting beliefs include 'money is evil' or 'rich people are greedy' - these can sabotage your financial success.",
                    questions: [
                        {
                            question: "What affects your financial behavior most?",
                            options: ["Your money mindset", "Your age", "Your friends", "Your job title"],
                            correct: 0
                        },
                        {
                            question: "What are limiting beliefs about money?",
                            options: ["Positive thoughts", "Negative thoughts that hold you back", "Facts about money", "Investment strategies"],
                            correct: 1
                        },
                        {
                            question: "How can you change a negative money mindset?",
                            options: ["Ignore it", "Replace limiting beliefs with positive ones", "Avoid thinking about money", "Complain more"],
                            correct: 1
                        }
                    ]
                },
                {
                    title: "Emotional Spending",
                    content: "We often spend based on emotions (stress, happiness, boredom). Recognize triggers and find healthier alternatives. Try the 24-hour rule: wait a day before making non-essential purchases to avoid impulse buying.",
                    questions: [
                        {
                            question: "What should you do when you feel like emotional spending?",
                            options: ["Spend immediately", "Recognize the trigger and pause", "Buy even more", "Ignore your feelings"],
                            correct: 1
                        },
                        {
                            question: "What is the 24-hour rule?",
                            options: ["Shop for 24 hours straight", "Wait a day before non-essential purchases", "Only shop at night", "Spend money every 24 hours"],
                            correct: 1
                        },
                        {
                            question: "Which emotion commonly triggers spending?",
                            options: ["All of these", "Stress", "Boredom", "Happiness"],
                            correct: 0
                        }
                    ]
                },
                {
                    title: "Building Healthy Habits",
                    content: "Small, consistent actions create lasting change. Automate good financial habits and celebrate small wins! Start with one habit at a time - like saving spare change or checking your bank balance weekly.",
                    questions: [
                        {
                            question: "What creates lasting financial change?",
                            options: ["Big dramatic changes", "Small consistent actions", "Luck", "Other people's money"],
                            correct: 1
                        },
                        {
                            question: "How many habits should you try to change at once?",
                            options: ["As many as possible", "One at a time", "None", "All bad habits immediately"],
                            correct: 1
                        },
                        {
                            question: "What's a good starter financial habit?",
                            options: ["Checking bank balance weekly", "Buying expensive items", "Avoiding all spending", "Never looking at finances"],
                            correct: 0
                        }
                    ]
                }
            ]
        }
    };
    
    // Initialize module progress using memory system
    function getModuleProgress(moduleIndex) {
        if (window.FinanceWiseMemory) {
            const progress = window.FinanceWiseMemory.get('learningProgress');
            return progress.modules[moduleIndex] || { completed: false, currentLesson: 0, lessonsCompleted: 0, score: 0, attempts: 0 };
        }
        // Fallback to localStorage
        const saved = localStorage.getItem(`module_${moduleIndex}_progress`);
        return saved ? JSON.parse(saved) : { completed: false, currentLesson: 0, lessonsCompleted: 0, score: 0, attempts: 0 };
    }
    
    function saveModuleProgress(moduleIndex, progress) {
        if (window.FinanceWiseMemory) {
            window.FinanceWiseMemory.updateLearningProgress(moduleIndex, progress);
        } else {
            // Fallback to localStorage
            localStorage.setItem(`module_${moduleIndex}_progress`, JSON.stringify(progress));
        }
    }
    
    // Update module UI based on progress
    function updateModuleUI(moduleIndex) {
        try {
            const moduleCard = moduleCards[moduleIndex];
            const btn = moduleBtns[moduleIndex];
            
            if (!moduleCard || !btn) {
                console.warn(`Module ${moduleIndex} elements not found`);
                return;
            }
            
            const progressFill = moduleCard.querySelector('.progress-fill');
            const progressText = moduleCard.querySelector('.module-progress span');
            
            if (!progressFill || !progressText) {
                console.warn(`Module ${moduleIndex} progress elements not found`);
                return;
            }
            
            const progress = getModuleProgress(moduleIndex);
            const totalLessons = moduleContent[moduleIndex]?.lessons.length || 3;
            const progressPercent = Math.round((progress.lessonsCompleted / totalLessons) * 100);
            
            progressFill.style.width = `${progressPercent}%`;
            progressText.textContent = progressPercent > 0 ? `${progressPercent}% Complete` : 'Not Started';
            
            if (progress.completed) {
                btn.textContent = 'Completed ✓';
                btn.disabled = true;
                btn.style.background = '#059669';
                btn.style.cursor = 'not-allowed';
                moduleCard.classList.add('completed');
            } else if (progress.lessonsCompleted > 0) {
                btn.textContent = 'Continue Learning';
                btn.style.background = '';
                btn.style.cursor = 'pointer';
                btn.disabled = false;
            } else {
                btn.textContent = 'Start Learning';
                btn.style.background = '';
                btn.style.cursor = 'pointer';
                btn.disabled = false;
            }
        } catch (error) {
            console.error(`Error updating module UI for index ${moduleIndex}:`, error);
        }
    }
    
    // Initialize all modules
    moduleCards.forEach((card, index) => {
        updateModuleUI(index);
    });
    
    moduleBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            console.log(`Module button ${index} clicked`);
            
            if (btn.disabled) {
                return;
            }
            
            const progress = getModuleProgress(index);
            if (progress.completed) {
                return;
            }
            
            // Show loading state
            const originalText = btn.textContent;
            btn.textContent = 'Loading...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                startLearningModule(index);
            }, 500);
        });
    });
    
    function startLearningModule(moduleIndex) {
        console.log('Starting learning module:', moduleIndex);
        
        const module = moduleContent[moduleIndex];
        if (!module) {
            console.error('Module content not found for index:', moduleIndex);
            return;
        }
        
        const progress = getModuleProgress(moduleIndex);
        console.log('Module progress:', progress);
        
        showLearningModal(moduleIndex, progress.currentLesson);
    }
    
    function showLearningModal(moduleIndex, lessonIndex) {
        const module = moduleContent[moduleIndex];
        const lesson = module?.lessons[lessonIndex];
        
        if (!module) {
            console.error('Module not found for index:', moduleIndex);
            return;
        }
        
        if (!lesson) {
            console.error('Lesson not found for module:', moduleIndex, 'lesson:', lessonIndex);
            return;
        }
        
        // Remove any existing modal
        const existingModal = document.getElementById('learning-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        console.log('Opening learning modal for:', module.title, 'Lesson:', lessonIndex + 1);
        
        // Create full-screen modal HTML
        const modalHTML = `
            <div id="learning-modal" class="modal-overlay">
                <div class="learning-modal">
                    <div class="modal-header">
                        <h3>📚 ${module.title}</h3>
                        <span class="lesson-counter">Lesson ${lessonIndex + 1} of ${module.lessons.length}</span>
                        <button class="close-btn" id="close-modal-btn">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-content">
                        <h4>🎯 ${lesson.title}</h4>
                        <div class="lesson-content">
                            ${lesson.content}
                            <div style="margin-top: 1.5rem; padding: 1rem; background: var(--bg-tertiary); border-radius: 8px; border-left: 4px solid var(--secondary-color);">
                                <strong>💡 Key Takeaway:</strong> Understanding this concept will help you make better financial decisions in real life!
                            </div>
                        </div>
                        
                        <div class="quiz-section">
                            <h5>🧠 Test Your Understanding</h5>
                            <div id="quiz-container">
                                <!-- Quiz questions will be dynamically loaded here -->
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <i class="fas fa-lightbulb" style="color: var(--accent-color); font-size: 1.5rem;"></i>
                            <span style="color: var(--text-secondary); font-weight: 500;">Take your time to think through each answer</span>
                        </div>
                        <button id="next-lesson-btn" class="btn-primary" style="display: none;">
                            ${lessonIndex < module.lessons.length - 1 ? '📖 Next Lesson →' : '🎊 Complete Module'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modal = document.getElementById('learning-modal');
        const nextBtn = modal.querySelector('#next-lesson-btn');
        const closeBtn = modal.querySelector('#close-modal-btn');
        
        // Initialize quiz system
        let currentQuestionIndex = 0;
        let correctAnswers = 0;
        let totalQuestions = lesson.questions.length;
        let quizCompleted = false;
        
        function showQuestion(questionIndex) {
            const quizContainer = modal.querySelector('#quiz-container');
            const question = lesson.questions[questionIndex];
            
            quizContainer.innerHTML = `
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(questionIndex / totalQuestions) * 100}%"></div>
                    </div>
                    <p>Question ${questionIndex + 1} of ${totalQuestions}</p>
                </div>
                <div class="question">${question.question}</div>
                <div class="options">
                    ${question.options.map((option, i) => 
                        `<button class="option-btn" data-index="${i}">
                            <span style="font-weight: bold; color: var(--primary-color); margin-right: 0.5rem;">${String.fromCharCode(65 + i)}.</span>
                            ${option}
                        </button>`
                    ).join('')}
                </div>
                <div class="quiz-feedback" style="display: none;"></div>
            `;
            
            // Add event listeners to new option buttons
            const optionBtns = quizContainer.querySelectorAll('.option-btn');
            const feedback = quizContainer.querySelector('.quiz-feedback');
            
            optionBtns.forEach((btn, index) => {
                btn.addEventListener('click', function() {
                    handleAnswerSelection(index, question.correct, optionBtns, feedback, questionIndex);
                });
            });
        }
        
        function handleAnswerSelection(selectedIndex, correctIndex, optionBtns, feedback, questionIndex) {
            const isCorrect = selectedIndex === correctIndex;
            
            // Disable all buttons
            optionBtns.forEach((btn, index) => {
                btn.disabled = true;
                btn.style.pointerEvents = 'none';
                
                if (index === correctIndex) {
                    btn.classList.add('correct');
                } else if (index === selectedIndex && !isCorrect) {
                    btn.classList.add('incorrect');
                }
            });
            
            // Show feedback
            feedback.style.display = 'block';
            
            if (isCorrect) {
                correctAnswers++;
                feedback.className = 'quiz-feedback correct';
                feedback.innerHTML = `
                    ✅ <strong>Correct!</strong> Well done!
                    <div style="margin-top: 0.5rem; color: var(--text-secondary);">
                        <i class="fas fa-coins" style="color: #f59e0b;"></i> +15 points
                    </div>
                `;
                updateUserPoints(15);
            } else {
                feedback.className = 'quiz-feedback incorrect';
                feedback.innerHTML = `
                    ❌ <strong>Not quite right.</strong> The correct answer is <strong>${String.fromCharCode(65 + correctIndex)}</strong>.
                    <div style="margin-top: 0.5rem; color: var(--text-secondary);">
                        <i class="fas fa-award" style="color: var(--accent-color);"></i> +5 points for trying
                    </div>
                `;
                updateUserPoints(5);
            }
            
            // Continue to next question or show results
            setTimeout(() => {
                if (currentQuestionIndex < totalQuestions - 1) {
                    currentQuestionIndex++;
                    showQuestion(currentQuestionIndex);
                } else {
                    showQuizResults();
                }
            }, 2000);
        }
        
        function showQuizResults() {
            const quizContainer = modal.querySelector('#quiz-container');
            const percentage = Math.round((correctAnswers / totalQuestions) * 100);
            const passed = percentage >= 70;
            
            quizCompleted = true;
            
            quizContainer.innerHTML = `
                <div class="quiz-results">
                    <div class="quiz-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 100%"></div>
                        </div>
                        <p>Quiz Complete!</p>
                    </div>
                    <div class="score-circle ${passed ? 'passed' : 'failed'}">
                        <div class="score-percentage">${percentage}%</div>
                        <div class="score-text">${correctAnswers}/${totalQuestions} correct</div>
                    </div>
                    <div class="result-message">
                        ${passed ? 
                            '<h4 style="color: var(--success-color);">🎉 Excellent Work!</h4><p>You\'ve mastered this lesson!</p>' : 
                            '<h4 style="color: var(--warning-color);">📚 Keep Learning!</h4><p>Review the content and try again to improve your understanding.</p>'
                        }
                    </div>
                    <div class="quiz-actions">
                        <button class="replay-btn" onclick="replayQuiz()">
                            <i class="fas fa-redo"></i> Practice Again
                        </button>
                        ${passed ? '<div style="margin-left: 1rem;"></div>' : ''}
                    </div>
                </div>
            `;
            
            // Show next lesson button if passed
            if (passed) {
                nextBtn.style.display = 'block';
                // Bonus points for completing the lesson
                updateUserPoints(25);
            }
        }
        
        function replayQuiz() {
            currentQuestionIndex = 0;
            correctAnswers = 0;
            quizCompleted = false;
            nextBtn.style.display = 'none';
            showQuestion(0);
        }
        
        // Make replayQuiz available globally for the onclick handler
        window.replayQuiz = replayQuiz;
        
        // Start the quiz
        showQuestion(0);
        
        // Next lesson button handler
        nextBtn.addEventListener('click', function() {
            const progress = getModuleProgress(moduleIndex);
            progress.lessonsCompleted = Math.max(progress.lessonsCompleted, lessonIndex + 1);
            progress.currentLesson = lessonIndex + 1;
            
            if (lessonIndex < module.lessons.length - 1) {
                // More lessons to go
                saveModuleProgress(moduleIndex, progress);
                updateModuleUI(moduleIndex);
                modal.remove();
                
                // Small delay for better UX
                setTimeout(() => {
                    showLearningModal(moduleIndex, lessonIndex + 1);
                }, 300);
            } else {
                // Module completed
                progress.completed = true;
                saveModuleProgress(moduleIndex, progress);
                updateModuleUI(moduleIndex);
                modal.remove();
                updateUserPoints(100);
            }
        });
        
        // Close button handler
        closeBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to exit? Your progress will be saved.')) {
                modal.remove();
            }
        });
        
        // Close on overlay click (only if clicking the overlay itself)
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                if (confirm('Are you sure you want to exit? Your progress will be saved.')) {
                    modal.remove();
                }
            }
        });
        
        // Escape key handler
        function escapeHandler(e) {
            if (e.key === 'Escape') {
                if (confirm('Are you sure you want to exit? Your progress will be saved.')) {
                    modal.remove();
                    document.removeEventListener('keydown', escapeHandler);
                }
            }
        }
        document.addEventListener('keydown', escapeHandler);
        
        // Clean up event listener when modal is removed
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                mutation.removedNodes.forEach(function(node) {
                    if (node === modal) {
                        document.removeEventListener('keydown', escapeHandler);
                        observer.disconnect();
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true });
        
        // Focus management for accessibility
        setTimeout(() => {
            const firstOption = modal.querySelector('.option-btn');
            if (firstOption) {
                firstOption.focus();
            }
        }, 400);
        
        // Add keyboard navigation for options
        optionBtns.forEach((btn, index) => {
            btn.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const nextIndex = (index + 1) % optionBtns.length;
                    optionBtns[nextIndex].focus();
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const prevIndex = (index - 1 + optionBtns.length) % optionBtns.length;
                    optionBtns[prevIndex].focus();
                } else if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    btn.click();
                }
            });
        });
    }

    // Remove the watch demo button functionality
    // This function is no longer needed

    // Gamification Features
    let userPoints = 0;
    let userLevel = 1;
    
    function updateUserPoints(points) {
        if (window.FinanceWiseMemory) {
            const profile = window.FinanceWiseMemory.addPoints(points, 'learning');
            userPoints = profile.totalPoints;
            userLevel = profile.level;
        } else {
            // Fallback to localStorage
            userPoints += points;
            localStorage.setItem('userPoints', userPoints);
            
            // Update level based on points
            const newLevel = Math.floor(userPoints / 1000) + 1;
            if (newLevel > userLevel) {
                userLevel = newLevel;
                localStorage.setItem('userLevel', userLevel);
            }
        }
        
        // Update UI if points display exists
        const pointsDisplay = document.querySelector('.user-points');
        if (pointsDisplay) {
            pointsDisplay.textContent = `${userPoints} pts`;
        }
        
        // Update level display
        const levelDisplay = document.querySelector('.user-level');
        if (levelDisplay) {
            levelDisplay.textContent = `Level ${userLevel}`;
        }
    }
    
    // Initialize application
    function initializeApp() {
        try {
            // Initialize user session first
            initializeUserSession();
            
            // Always reset to ensure clean state
            resetProgress();
            
            // Initialize gamification
            initializeGamification();
            
            // Initialize calculators with default values
            initializeCalculators();
            
            // Initialize all modules with error handling
            if (moduleCards && moduleCards.length > 0) {
                console.log(`Found ${moduleCards.length} module cards`);
                moduleCards.forEach((card, index) => {
                    try {
                        updateModuleUI(index);
                        console.log(`Module ${index} initialized successfully`);
                    } catch (error) {
                        console.error(`Error initializing module ${index}:`, error);
                    }
                });
            } else {
                console.warn('No module cards found - they may not be loaded yet');
            }
            
            // Initialize Investment Simulator
            if (typeof InvestmentSimulator !== 'undefined') {
                window.investmentSimulator = new InvestmentSimulator();
                console.log('Investment simulator initialized');
            }
            
            console.log('App initialized successfully');
        } catch (error) {
            console.error('Error during app initialization:', error);
        }
    }
    
    // Call initialization with delay to ensure DOM is ready
    setTimeout(initializeApp, 100);

    // Login/Authentication System
    function initializeAuthSystem() {
        const loginBtn = document.getElementById('login-btn');
        const loginModal = document.getElementById('login-modal');
        const closeModalBtn = document.getElementById('close-modal');
        const loginForm = document.getElementById('login-form');
        const signupLink = document.getElementById('signup-link');

        // Check if user is already logged in
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            updateUIForLoggedInUser(JSON.parse(currentUser));
        }

        // Login button click
        if (loginBtn) {
            loginBtn.addEventListener('click', function() {
                if (currentUser) {
                    // User is logged in, show logout option
                    logout();
                } else {
                    // Show login modal
                    loginModal.style.display = 'flex';
                }
            });
        }

        // Close modal
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', function() {
                loginModal.style.display = 'none';
            });
        }

        // Close modal on outside click
        if (loginModal) {
            loginModal.addEventListener('click', function(e) {
                if (e.target === loginModal) {
                    loginModal.style.display = 'none';
                }
            });
        }

        // Handle login form submission
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                if (email && password) {
                    // Simple authentication (in real app, this would be server-side)
                    const user = {
                        email: email,
                        name: email.split('@')[0],
                        loginTime: new Date().toISOString()
                    };
                    
                    // Store user session
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    
                    // Update UI
                    updateUIForLoggedInUser(user);
                    
                    // Close modal
                    loginModal.style.display = 'none';
                    
                    // Reset form
                    loginForm.reset();
                    
                    console.log('User logged in:', user);
                }
            });
        }

        // Handle signup link
        if (signupLink) {
            signupLink.addEventListener('click', function(e) {
                e.preventDefault();
                // For demo purposes, just change the modal title
                const modalHeader = loginModal.querySelector('h3');
                const submitBtn = loginModal.querySelector('button[type="submit"]');
                const formFooter = loginModal.querySelector('.form-footer p');
                
                if (modalHeader.textContent === 'Welcome Back') {
                    modalHeader.textContent = 'Create Account';
                    submitBtn.textContent = 'Sign Up';
                    formFooter.innerHTML = 'Already have an account? <a href="#" id="signin-link">Sign in</a>';
                    
                    // Re-bind the new link
                    const signinLink = document.getElementById('signin-link');
                    signinLink.addEventListener('click', function(e) {
                        e.preventDefault();
                        modalHeader.textContent = 'Welcome Back';
                        submitBtn.textContent = 'Sign In';
                        formFooter.innerHTML = 'Don\'t have an account? <a href="#" id="signup-link">Sign up</a>';
                        // Would need to re-bind signup link here in real implementation
                    });
                }
            });
        }
    }

    function updateUIForLoggedInUser(user) {
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.textContent = `Hi, ${user.name}`;
            loginBtn.classList.add('logged-in');
        }
    }

    function logout() {
        localStorage.removeItem('currentUser');
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.textContent = 'Login';
            loginBtn.classList.remove('logged-in');
        }
        
        // Reset all progress
        resetProgress();
        
        // Reload page to reset everything
        window.location.reload();
    }

    // Initialize auth system
    initializeAuthSystem();
    
    function initializeGamification() {
        // Update any points displays
        const pointsDisplays = document.querySelectorAll('.points');
        pointsDisplays.forEach(display => {
            if (display.textContent.includes('pts')) {
                display.textContent = `${userPoints} pts`;
            }
        });
        
        // Update leaderboard position
        const yourPosition = document.querySelector('.leaderboard-item:last-child .points');
        if (yourPosition) {
            yourPosition.textContent = `${userPoints} pts`;
        }
        
        // Update streak calendar
        updateStreakCalendar(12);
        
        // Animate counters
        animateCounters();
    }
    
    function updateStreakCalendar(streak) {
        const days = document.querySelectorAll('.day');
        days.forEach((day, index) => {
            if (index < streak) {
                day.classList.add('completed');
            }
        });
    }
    
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number, .streak-number, .percentage');
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + (counter.textContent.includes('%') ? '%' : '');
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + (counter.textContent.includes('%') ? '%' : '');
                }
            }, 16);
        });
    }

    // Learning Progress Tracking
    const progressRing = document.querySelector('.progress-ring-circle');
    if (progressRing) {
        const radius = progressRing.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        const progress = 68; // 68% complete
        
        progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
        progressRing.style.strokeDashoffset = circumference;
        progressRing.style.stroke = '#6366f1';
        progressRing.style.strokeWidth = '6';
        
        // Animate progress ring
        setTimeout(() => {
            const offset = circumference - (progress / 100) * circumference;
            progressRing.style.strokeDashoffset = offset;
            progressRing.style.transition = 'stroke-dashoffset 2s ease-in-out';
        }, 500);
    }

    // Challenge System
    initializeChallenges();
    
    function initializeChallenges() {
        const challengeCards = document.querySelectorAll('.challenge-card');
        
        challengeCards.forEach(card => {
            card.addEventListener('click', function() {
                const progressBar = card.querySelector('.progress-fill');
                const progressText = card.querySelector('.challenge-progress span');
                
                // Simulate challenge progress
                let currentWidth = parseInt(progressBar.style.width) || 0;
                if (currentWidth < 100) {
                    currentWidth += 20;
                    progressBar.style.width = `${currentWidth}%`;
                    
                    if (card.textContent.includes('Save $100')) {
                        const completed = Math.floor(currentWidth / 20);
                        progressText.textContent = `${completed}/5 completed`;
                    } else if (card.textContent.includes('Investment Explorer')) {
                        const trades = Math.floor(currentWidth / 10);
                        progressText.textContent = `${trades}/10 trades`;
                    }
                    
                    if (currentWidth >= 100) {
                        showNotification('Challenge completed! You earned points and a badge!', 'success');
                        card.style.border = '2px solid #059669';
                    }
                }
            });
        });
    }

    // Achievement System
    const achievements = document.querySelectorAll('.achievement');
    achievements.forEach(achievement => {
        if (achievement.classList.contains('locked')) {
            achievement.addEventListener('click', function() {
                showNotification('Complete more lessons to unlock this achievement!', 'info');
            });
        }
    });

    // Financial Tips and Notifications
    const financialTips = [
        "💡 Tip: Start investing early to take advantage of compound interest!",
        "💡 Tip: Create an emergency fund with 3-6 months of expenses.",
        "💡 Tip: Track your spending to identify areas where you can save money.",
        "💡 Tip: Diversify your investments to reduce risk.",
        "💡 Tip: Set specific, measurable financial goals."
    ];
    
    // Show random tip every 30 seconds
    setInterval(() => {
        const randomTip = financialTips[Math.floor(Math.random() * financialTips.length)];
        showNotification(randomTip, 'tip');
    }, 30000);

    // Portfolio Performance Simulation
    setInterval(updatePortfolioData, 5000);
    
    function updatePortfolioData() {
        const portfolioValue = document.querySelector('.portfolio-value .value');
        const portfolioChange = document.querySelector('.portfolio-value .change');
        
        if (portfolioValue && portfolioChange) {
            // Simulate small changes in portfolio value
            const currentValue = parseFloat(portfolioValue.textContent.replace('$', '').replace(',', ''));
            const changePercent = (Math.random() - 0.5) * 0.1; // ±0.05% change
            const newValue = currentValue * (1 + changePercent);
            const changeAmount = newValue - currentValue;
            
            portfolioValue.textContent = `$${newValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            
            const changeClass = changeAmount >= 0 ? 'positive' : 'negative';
            const changeSign = changeAmount >= 0 ? '+' : '';
            portfolioChange.textContent = `${changeSign}$${Math.abs(changeAmount).toFixed(2)} (${(changePercent * 100).toFixed(2)}%)`;
            portfolioChange.className = `change ${changeClass}`;
        }
    }

    // Social Features Simulation
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    leaderboardItems.forEach(item => {
        item.addEventListener('click', function() {
            const username = item.querySelector('.username').textContent;
            if (username !== 'You') {
                showNotification(`View ${username}'s profile and learning progress.`, 'info');
            }
        });
    });

    // Accessibility Features
    addKeyboardNavigation();
    
    function addKeyboardNavigation() {
        // Tab navigation for cards
        const interactiveElements = document.querySelectorAll('.module-card, .challenge-card, .achievement');
        
        interactiveElements.forEach(element => {
            element.setAttribute('tabindex', '0');
            
            element.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    element.click();
                }
            });
        });
    }

    // Performance Tracking
    trackUserEngagement();
    
    function trackUserEngagement() {
        let startTime = Date.now();
        let interactionCount = 0;
        
        document.addEventListener('click', () => interactionCount++);
        document.addEventListener('keydown', () => interactionCount++);
        
        // Log engagement metrics (would send to analytics in real app)
        setInterval(() => {
            const timeSpent = (Date.now() - startTime) / 1000;
            console.log(`User engagement: ${interactionCount} interactions in ${timeSpent.toFixed(0)} seconds`);
        }, 60000);
    }

    // Educational Content Recommendations
    function generateRecommendations() {
        const recommendations = [
            "Based on your progress, try the 'Investment Fundamentals' module next!",
            "You're doing great with budgeting! Consider the 'Smart Saving' challenge.",
            "Ready for advanced topics? Check out our 'Credit & Debt' module.",
            "Join the weekly investment challenge to practice your skills!",
            "Your streak is impressive! Keep it up with daily lessons."
        ];
        
        return recommendations[Math.floor(Math.random() * recommendations.length)];
    }

    // Show recommendation every 2 minutes
    setTimeout(() => {
        const recommendation = generateRecommendations();
        showNotification(recommendation, 'recommendation');
    }, 120000);

    // Data Persistence Simulation
    function saveUserProgress() {
        const userData = {
            moduleProgress: {},
            portfolioData: {},
            achievements: [],
            settings: {
                theme: localStorage.getItem('theme') || 'light',
                notifications: true
            }
        };
        
        // Collect progress data
        document.querySelectorAll('.module-card').forEach((card, index) => {
            const progress = card.querySelector('.progress-fill').style.width;
            userData.moduleProgress[`module_${index}`] = progress;
        });
        
        // Save to localStorage (would be sent to server in real app)
        localStorage.setItem('financeWiseUserData', JSON.stringify(userData));
    }
    
    // Save progress every 30 seconds
    setInterval(saveUserProgress, 30000);
    
    // Load user progress on page load
    function loadUserProgress() {
        const savedData = localStorage.getItem('financeWiseUserData');
        if (savedData) {
            const userData = JSON.parse(savedData);
            
            // Restore module progress
            Object.keys(userData.moduleProgress || {}).forEach(moduleKey => {
                const index = parseInt(moduleKey.split('_')[1]);
                const moduleCard = document.querySelectorAll('.module-card')[index];
                if (moduleCard) {
                    const progressFill = moduleCard.querySelector('.progress-fill');
                    const progressText = moduleCard.querySelector('.module-progress span');
                    const progress = userData.moduleProgress[moduleKey];
                    
                    progressFill.style.width = progress;
                    progressText.textContent = `${parseInt(progress)}% Complete`;
                }
            });
        }
    }
    
    loadUserProgress();

    // Initialize tutorial for new users
    if (!localStorage.getItem('tutorialCompleted')) {
        setTimeout(startTutorial, 2000);
    }
    
    function startTutorial() {
        const tutorialSteps = [
            { element: '.hero-title', message: 'Welcome to FinanceWise! Your journey to financial literacy starts here.' },
            { element: '.modules-grid', message: 'Start with our interactive learning modules to build your foundation.' },
            { element: '.simulator-section', message: 'Practice investing with our risk-free simulator.' },
            { element: '.chat-container', message: 'Get personalized advice from our AI financial advisor.' }
        ];
        
        showTutorialStep(0, tutorialSteps);
    }
    
    function showTutorialStep(stepIndex, steps) {
        if (stepIndex >= steps.length) {
            localStorage.setItem('tutorialCompleted', 'true');
            showNotification('Tutorial completed! Start learning and have fun!', 'success');
            return;
        }
        
        const step = steps[stepIndex];
        const element = document.querySelector(step.element);
        
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            setTimeout(() => {
                showNotification(step.message, 'tutorial');
                setTimeout(() => showTutorialStep(stepIndex + 1, steps), 3000);
            }, 1000);
        }
    }
});

// Utility Functions
function resetProgress() {
    // Clear all stored progress
    for (let i = 0; i < 6; i++) {
        localStorage.removeItem(`module_${i}_progress`);
    }
    localStorage.setItem('userPoints', '0');
    localStorage.setItem('userLevel', '1');
    localStorage.removeItem('appInitialized');
}

// Export functions for use in other modules
window.FinanceWise = {
    resetProgress,
    saveUserProgress: () => {
        // Trigger save manually
        const event = new CustomEvent('saveProgress');
        document.dispatchEvent(event);
    }
};