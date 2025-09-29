/**
 * FinanceWise Memory System
 * Handles persistent storage of user data, progress, and settings
 */

class FinanceWiseMemory {
    constructor() {
        this.storagePrefix = 'financewise_';
        this.currentVersion = '1.0.0';
        this.initialize();
    }

    /**
     * Initialize the memory system
     */
    initialize() {
        this.checkVersion();
        this.setupDefaultData();
        this.setupAutoSave();
        console.log('📚 FinanceWise Memory System initialized');
    }

    /**
     * Check version and migrate data if needed
     */
    checkVersion() {
        const storedVersion = this.get('version');
        if (!storedVersion || storedVersion !== this.currentVersion) {
            this.set('version', this.currentVersion);
            this.set('lastMigration', new Date().toISOString());
        }
    }

    /**
     * Setup default data structure
     */
    setupDefaultData() {
        // User Profile
        if (!this.get('userProfile')) {
            this.set('userProfile', {
                name: '',
                email: '',
                joinDate: new Date().toISOString(),
                isLoggedIn: false,
                theme: 'light',
                totalPoints: 0,
                level: 1,
                experience: 0,
                streak: 0,
                lastLoginDate: null
            });
        }

        // Learning Progress
        if (!this.get('learningProgress')) {
            this.set('learningProgress', {
                modules: {
                    0: { completed: false, lessonsCompleted: 0, currentLesson: 0, score: 0, attempts: 0 },
                    1: { completed: false, lessonsCompleted: 0, currentLesson: 0, score: 0, attempts: 0 },
                    2: { completed: false, lessonsCompleted: 0, currentLesson: 0, score: 0, attempts: 0 },
                    3: { completed: false, lessonsCompleted: 0, currentLesson: 0, score: 0, attempts: 0 },
                    4: { completed: false, lessonsCompleted: 0, currentLesson: 0, score: 0, attempts: 0 },
                    5: { completed: false, lessonsCompleted: 0, currentLesson: 0, score: 0, attempts: 0 }
                },
                totalLessonsCompleted: 0,
                totalTimeSpent: 0,
                averageScore: 0,
                completionRate: 0
            });
        }

        // Investment Simulator Data
        if (!this.get('simulatorData')) {
            this.set('simulatorData', {
                portfolio: {
                    balance: 10000,
                    totalValue: 10000,
                    totalGainLoss: 0,
                    totalGainLossPercent: 0
                },
                holdings: [],
                transactions: [],
                watchlist: [],
                achievements: [],
                simulatorLevel: 1
            });
        }

        // Settings
        if (!this.get('settings')) {
            this.set('settings', {
                theme: 'light',
                notifications: true,
                sound: true,
                autoSave: true,
                difficulty: 'medium',
                language: 'en',
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
            });
        }

        // Achievements
        if (!this.get('achievements')) {
            this.set('achievements', {
                earned: [],
                progress: {},
                totalPoints: 0,
                badges: []
            });
        }

        // Analytics
        if (!this.get('analytics')) {
            this.set('analytics', {
                sessionCount: 0,
                totalTimeSpent: 0,
                lessonsStarted: 0,
                lessonsCompleted: 0,
                quizzesTaken: 0,
                averageSessionTime: 0,
                lastSession: null,
                dailyStreak: 0,
                weeklyGoal: 5, // lessons per week
                monthlyGoal: 20 // lessons per month
            });
        }
    }

    /**
     * Setup auto-save functionality
     */
    setupAutoSave() {
        // Save data every 30 seconds
        setInterval(() => {
            this.updateLastSaveTime();
        }, 30000);

        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.updateLastSaveTime();
            this.trackSessionEnd();
        });

        // Save on visibility change (tab switch)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.updateLastSaveTime();
            }
        });
    }

    /**
     * Get data from localStorage
     */
    get(key) {
        try {
            const item = localStorage.getItem(this.storagePrefix + key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error reading from memory:', error);
            return null;
        }
    }

    /**
     * Set data to localStorage
     */
    set(key, value) {
        try {
            localStorage.setItem(this.storagePrefix + key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error writing to memory:', error);
            return false;
        }
    }

    /**
     * Remove data from localStorage
     */
    remove(key) {
        try {
            localStorage.removeItem(this.storagePrefix + key);
            return true;
        } catch (error) {
            console.error('Error removing from memory:', error);
            return false;
        }
    }

    /**
     * Clear all application data
     */
    clear() {
        try {
            const keys = Object.keys(localStorage).filter(key => 
                key.startsWith(this.storagePrefix)
            );
            keys.forEach(key => localStorage.removeItem(key));
            this.setupDefaultData();
            return true;
        } catch (error) {
            console.error('Error clearing memory:', error);
            return false;
        }
    }

    /**
     * Export all data
     */
    export() {
        const data = {};
        const keys = Object.keys(localStorage).filter(key => 
            key.startsWith(this.storagePrefix)
        );
        
        keys.forEach(key => {
            const cleanKey = key.replace(this.storagePrefix, '');
            data[cleanKey] = this.get(cleanKey);
        });

        data.exportDate = new Date().toISOString();
        return data;
    }

    /**
     * Import data
     */
    import(data) {
        try {
            Object.keys(data).forEach(key => {
                if (key !== 'exportDate') {
                    this.set(key, data[key]);
                }
            });
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    /**
     * Update user profile
     */
    updateUserProfile(updates) {
        const profile = this.get('userProfile') || {};
        const updatedProfile = { ...profile, ...updates };
        this.set('userProfile', updatedProfile);
        return updatedProfile;
    }

    /**
     * Update learning progress
     */
    updateLearningProgress(moduleId, progressData) {
        const progress = this.get('learningProgress');
        progress.modules[moduleId] = { ...progress.modules[moduleId], ...progressData };
        
        // Update totals
        progress.totalLessonsCompleted = Object.values(progress.modules)
            .reduce((total, module) => total + module.lessonsCompleted, 0);
        
        progress.completionRate = (progress.totalLessonsCompleted / 18) * 100; // 6 modules × 3 lessons
        
        this.set('learningProgress', progress);
        return progress;
    }

    /**
     * Add points to user
     */
    addPoints(points, source = 'general') {
        const profile = this.get('userProfile');
        const analytics = this.get('analytics');
        
        profile.totalPoints += points;
        profile.experience += points;
        
        // Level up logic
        const newLevel = Math.floor(profile.experience / 1000) + 1;
        if (newLevel > profile.level) {
            profile.level = newLevel;
            this.triggerAchievement('level_up', { level: newLevel });
        }
        
        this.set('userProfile', profile);
        
        // Track in analytics
        analytics.totalPointsEarned = (analytics.totalPointsEarned || 0) + points;
        this.set('analytics', analytics);
        
        return profile;
    }

    /**
     * Update simulator data
     */
    updateSimulatorData(updates) {
        const data = this.get('simulatorData');
        const updatedData = { ...data, ...updates };
        this.set('simulatorData', updatedData);
        return updatedData;
    }

    /**
     * Track session start
     */
    trackSessionStart() {
        const analytics = this.get('analytics');
        analytics.sessionCount = (analytics.sessionCount || 0) + 1;
        analytics.sessionStartTime = new Date().getTime();
        analytics.lastSession = new Date().toISOString();
        this.set('analytics', analytics);
    }

    /**
     * Track session end
     */
    trackSessionEnd() {
        const analytics = this.get('analytics');
        if (analytics.sessionStartTime) {
            const sessionTime = new Date().getTime() - analytics.sessionStartTime;
            analytics.totalTimeSpent = (analytics.totalTimeSpent || 0) + sessionTime;
            analytics.averageSessionTime = analytics.totalTimeSpent / analytics.sessionCount;
            delete analytics.sessionStartTime;
            this.set('analytics', analytics);
        }
    }

    /**
     * Update settings
     */
    updateSettings(settings) {
        const currentSettings = this.get('settings');
        const updatedSettings = { ...currentSettings, ...settings };
        this.set('settings', updatedSettings);
        return updatedSettings;
    }

    /**
     * Trigger achievement
     */
    triggerAchievement(achievementId, data = {}) {
        const achievements = this.get('achievements');
        if (!achievements.earned.includes(achievementId)) {
            achievements.earned.push(achievementId);
            achievements.progress[achievementId] = {
                unlockedAt: new Date().toISOString(),
                data: data
            };
            this.set('achievements', achievements);
            
            // Show achievement notification
            this.showAchievementNotification(achievementId, data);
        }
    }

    /**
     * Show achievement notification
     */
    showAchievementNotification(achievementId, data) {
        // This would integrate with your notification system
        console.log(`🏆 Achievement Unlocked: ${achievementId}`, data);
    }

    /**
     * Update last save time
     */
    updateLastSaveTime() {
        this.set('lastSaveTime', new Date().toISOString());
    }

    /**
     * Get memory usage stats
     */
    getUsageStats() {
        const keys = Object.keys(localStorage).filter(key => 
            key.startsWith(this.storagePrefix)
        );
        
        let totalSize = 0;
        const breakdown = {};
        
        keys.forEach(key => {
            const value = localStorage.getItem(key);
            const size = new Blob([value]).size;
            totalSize += size;
            
            const cleanKey = key.replace(this.storagePrefix, '');
            breakdown[cleanKey] = {
                size: size,
                sizeFormatted: this.formatBytes(size)
            };
        });
        
        return {
            totalSize: totalSize,
            totalSizeFormatted: this.formatBytes(totalSize),
            itemCount: keys.length,
            breakdown: breakdown,
            lastSave: this.get('lastSaveTime')
        };
    }

    /**
     * Format bytes to human readable
     */
    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    /**
     * Generate backup file
     */
    generateBackup() {
        const data = this.export();
        const blob = new Blob([JSON.stringify(data, null, 2)], { 
            type: 'application/json' 
        });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `financewise-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Load backup from file
     */
    loadBackup(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    const success = this.import(data);
                    resolve(success);
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(reader.error);
            reader.readAsText(file);
        });
    }
}

// Initialize global memory system
window.FinanceWiseMemory = new FinanceWiseMemory();

// Start session tracking
window.FinanceWiseMemory.trackSessionStart();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FinanceWiseMemory;
}