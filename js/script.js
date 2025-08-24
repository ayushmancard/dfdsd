// Video Enhancement Website JavaScript
class VideoEnhancer {
    constructor() {
        this.currentVideo = null;
        this.enhancedVideo = null;
        this.processingOptions = {};
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        // Upload elements
        this.uploadArea = document.getElementById('upload-area');
        this.videoInput = document.getElementById('video-input');
        this.videoPreviewSection = document.getElementById('video-preview-section');
        this.previewVideo = document.getElementById('preview-video');
        this.videoName = document.getElementById('video-name');
        this.videoSize = document.getElementById('video-size');
        this.videoDuration = document.getElementById('video-duration');
        this.videoResolution = document.getElementById('video-resolution');
        
        // Enhancement options
        this.enhancementOptions = document.getElementById('enhancement-options');
        this.upscaleOption = document.getElementById('upscale-option');
        this.noiseOption = document.getElementById('noise-option');
        this.colorOption = document.getElementById('color-option');
        this.framerateOption = document.getElementById('framerate-option');
        
        // Processing elements
        this.processingSection = document.getElementById('processing-section');
        this.processingStatus = document.getElementById('processing-status');
        this.progressFill = document.getElementById('progress-fill');
        this.progressPercent = document.getElementById('progress-percent');
        this.processingTime = document.getElementById('processing-time');
        
        // Result elements
        this.resultSection = document.getElementById('result-section');
        this.originalVideo = document.getElementById('original-video');
        this.enhancedVideo = document.getElementById('enhanced-video');
        this.originalSize = document.getElementById('original-size');
        this.originalQuality = document.getElementById('original-quality');
        this.enhancedSize = document.getElementById('enhanced-size');
        this.enhancedQuality = document.getElementById('enhanced-quality');
        
        // Control buttons
        this.startProcessingBtn = document.getElementById('start-processing');
        this.resetUploadBtn = document.getElementById('reset-upload');
        this.downloadVideoBtn = document.getElementById('download-video');
        this.enhanceAnotherBtn = document.getElementById('enhance-another');
        
        // Navigation
        this.navToggle = document.getElementById('nav-toggle');
    }
    
    bindEvents() {
        // Upload area events
        this.uploadArea.addEventListener('click', () => this.videoInput.click());
        this.uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        this.uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        this.uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        
        // File input change
        this.videoInput.addEventListener('change', this.handleFileSelect.bind(this));
        
        // Control buttons
        this.startProcessingBtn.addEventListener('click', this.startProcessing.bind(this));
        this.resetUploadBtn.addEventListener('click', this.resetUpload.bind(this));
        this.downloadVideoBtn.addEventListener('click', this.downloadVideo.bind(this));
        this.enhanceAnotherBtn.addEventListener('click', this.resetUpload.bind(this));
        
        // Navigation toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', this.toggleNavigation.bind(this));
        }
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('dragover');
    }
    
    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }
    
    handleDrop(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }
    
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }
    
    processFile(file) {
        // Validate file type
        if (!file.type.startsWith('video/')) {
            this.showError('Please select a valid video file.');
            return;
        }
        
        // Check file size (limit to 500MB for demo)
        const maxSize = 500 * 1024 * 1024; // 500MB
        if (file.size > maxSize) {
            this.showError('File size too large. Please select a video smaller than 500MB.');
            return;
        }
        
        this.currentVideo = file;
        this.displayVideoPreview(file);
    }
    
    displayVideoPreview(file) {
        const url = URL.createObjectURL(file);
        this.previewVideo.src = url;
        
        // Update video information
        this.videoName.textContent = file.name;
        this.videoSize.textContent = this.formatFileSize(file.size);
        
        // Get video metadata when loaded
        this.previewVideo.addEventListener('loadedmetadata', () => {
            const duration = this.formatDuration(this.previewVideo.duration);
            const resolution = `${this.previewVideo.videoWidth}x${this.previewVideo.videoHeight}`;
            
            this.videoDuration.textContent = duration;
            this.videoResolution.textContent = resolution;
        });
        
        // Show preview and options
        this.hideSection(this.uploadArea);
        this.showSection(this.videoPreviewSection);
        this.showSection(this.enhancementOptions);
        
        // Add animation
        this.videoPreviewSection.classList.add('fade-in');
        this.enhancementOptions.classList.add('slide-up');
    }
    
    startProcessing() {
        // Collect processing options
        this.processingOptions = {
            upscale: this.upscaleOption.value,
            noise: this.noiseOption.value,
            color: this.colorOption.value,
            framerate: this.framerateOption.value
        };
        
        // Hide options and show processing
        this.hideSection(this.videoPreviewSection);
        this.hideSection(this.enhancementOptions);
        this.showSection(this.processingSection);
        
        // Start processing simulation
        this.simulateProcessing();
    }
    
    simulateProcessing() {
        const steps = [
            { message: 'Analyzing video content...', duration: 2000 },
            { message: 'Applying AI upscaling...', duration: 3000 },
            { message: 'Reducing noise and artifacts...', duration: 2500 },
            { message: 'Enhancing colors and contrast...', duration: 2000 },
            { message: 'Optimizing frame rate...', duration: 1500 },
            { message: 'Finalizing enhanced video...', duration: 1000 }
        ];
        
        let currentStep = 0;
        let totalProgress = 0;
        const totalDuration = steps.reduce((sum, step) => sum + step.duration, 0);
        
        const processStep = () => {
            if (currentStep >= steps.length) {
                this.completeProcessing();
                return;
            }
            
            const step = steps[currentStep];
            this.processingStatus.textContent = step.message;
            
            const stepProgress = (currentStep / steps.length) * 100;
            const startProgress = totalProgress;
            const endProgress = ((currentStep + 1) / steps.length) * 100;
            
            // Animate progress bar
            let progress = startProgress;
            const progressInterval = setInterval(() => {
                progress += (endProgress - startProgress) / (step.duration / 50);
                if (progress >= endProgress) {
                    progress = endProgress;
                    clearInterval(progressInterval);
                }
                
                this.progressFill.style.width = `${progress}%`;
                this.progressPercent.textContent = `${Math.round(progress)}%`;
                
                // Update estimated time
                const remainingTime = Math.max(0, totalDuration - (progress / 100 * totalDuration));
                this.processingTime.textContent = `Estimated time: ${this.formatDuration(remainingTime / 1000)}`;
            }, 50);
            
            setTimeout(() => {
                totalProgress = endProgress;
                currentStep++;
                processStep();
            }, step.duration);
        };
        
        processStep();
    }
    
    completeProcessing() {
        // Create enhanced video (for demo, we'll use the same video with different metadata)
        this.enhancedVideo = this.currentVideo;
        
        // Hide processing and show results
        this.hideSection(this.processingSection);
        this.showSection(this.resultSection);
        
        // Set up comparison videos
        const originalUrl = URL.createObjectURL(this.currentVideo);
        this.originalVideo.src = originalUrl;
        this.enhancedVideo.src = originalUrl; // In a real app, this would be the processed video
        
        // Update video information
        this.originalSize.textContent = this.formatFileSize(this.currentVideo.size);
        this.originalQuality.textContent = 'Original Quality';
        
        // Simulate enhanced video being larger and higher quality
        const enhancedSize = Math.round(this.currentVideo.size * 1.5); // Simulate larger file
        this.enhancedSize.textContent = this.formatFileSize(enhancedSize);
        this.enhancedQuality.textContent = 'Enhanced HD';
        
        // Add animation
        this.resultSection.classList.add('fade-in');
        
        // Show success notification
        this.showNotification('Video enhancement completed successfully!', 'success');
    }
    
    downloadVideo() {
        if (!this.enhancedVideo) return;
        
        // Create download link
        const url = URL.createObjectURL(this.currentVideo);
        const a = document.createElement('a');
        a.href = url;
        a.download = `enhanced_${this.currentVideo.name}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Download started!', 'success');
    }
    
    resetUpload() {
        // Reset all states
        this.currentVideo = null;
        this.enhancedVideo = null;
        this.processingOptions = {};
        
        // Reset form
        this.videoInput.value = '';
        
        // Reset progress
        this.progressFill.style.width = '0%';
        this.progressPercent.textContent = '0%';
        
        // Show upload area and hide other sections
        this.showSection(this.uploadArea);
        this.hideSection(this.videoPreviewSection);
        this.hideSection(this.enhancementOptions);
        this.hideSection(this.processingSection);
        this.hideSection(this.resultSection);
        
        // Scroll to upload section
        document.getElementById('upload-section').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    toggleNavigation() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    }
    
    showSection(element) {
        if (element) {
            element.style.display = 'block';
        }
    }
    
    hideSection(element) {
        if (element) {
            element.style.display = 'none';
        }
    }
    
    showError(message) {
        this.showNotification(message, 'error');
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                margin-left: auto;
            }
        `;
        document.head.appendChild(style);
        
        // Add to page
        document.body.appendChild(notification);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
    
    getNotificationIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        return icons[type] || icons.info;
    }
    
    getNotificationColor(type) {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#6366f1'
        };
        return colors[type] || colors.info;
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    formatDuration(seconds) {
        if (isNaN(seconds) || seconds < 0) return '0:00';
        
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        } else {
            return `${minutes}:${secs.toString().padStart(2, '0')}`;
        }
    }
}

// Utility functions
function scrollToUpload() {
    document.getElementById('upload-section').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Header scroll effect
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
}

// Intersection Observer for animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.feature-card, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize video enhancer
    const videoEnhancer = new VideoEnhancer();
    
    // Initialize scroll effects
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Initialize animations
    initializeAnimations();
    
    // Add mobile navigation styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-menu {
                position: fixed;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                flex-direction: column;
                padding: 2rem;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                transform: translateY(-100%);
                transition: transform 0.3s ease;
                z-index: 999;
            }
            
            .nav-menu.active {
                transform: translateY(-100%);
                top: 80px;
            }
            
            .nav-menu a, .nav-menu .btn {
                margin: 0.5rem 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    console.log('VideoEnhance Pro initialized successfully!');
});

