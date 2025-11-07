// Enhanced Professional JavaScript

// Global variables
let currentStep = 1;
const totalSteps = 5;
let selectedDefect = 'none';
let selectedJewelry = 'ring';
let startTime = null;
let totalTime = 0;
let inspectionData = {
    jewelryType: 'ring',
    framesCaptured: 0,
    framesSelected: 0,
    defectsFound: [],
    confidence: 0,
    processingTime: 0
};

// Jewelry specifications
const jewelrySpecs = {
    ring: {
        name: 'Diamond Ring',
        value: '₹2.5 Lakhs',
        stones: 1,
        settings: 6
    },
    necklace: {
        name: 'Diamond Necklace',
        value: '₹5 Lakhs',
        stones: 15,
        settings: 45
    },
    bangle: {
        name: 'Diamond Bangle',
        value: '₹3.5 Lakhs',
        stones: 8,
        settings: 24
    }
};

// Initialize demo
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 AI Jewelry Inspector Demo initialized');
    setupJewelryListeners();
    setupDefectListeners();
    updateProgressBar();
    addKeyboardShortcuts();
    initializeAnimations();
});

// Setup jewelry selection listeners
function setupJewelryListeners() {
    const jewelryOptions = document.querySelectorAll('.jewelry-option');
    jewelryOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all
            jewelryOptions.forEach(opt => opt.classList.remove('selected'));
            // Add to clicked
            this.classList.add('selected');
            selectedJewelry = this.dataset.type;
            inspectionData.jewelryType = selectedJewelry;
            console.log('✨ Jewelry selected:', selectedJewelry);
            updateJewelryDisplay();
        });
    });
}

// Update jewelry display based on selection
function updateJewelryDisplay() {
    const specs = jewelrySpecs[selectedJewelry];
    // Update any jewelry-specific displays here
}

// Setup defect selection listeners
function setupDefectListeners() {
    const defectOptions = document.querySelectorAll('input[name="defect"]');
    defectOptions.forEach(option => {
        option.addEventListener('change', function() {
            selectedDefect = this.value;
            console.log('⚠️ Defect scenario selected:', selectedDefect);
            updateRiskIndicator();
        });
    });
}

// Update risk indicator based on defect
function updateRiskIndicator() {
    const riskLevel = document.getElementById('riskLevel');
    const potentialLoss = document.getElementById('potentialLoss');
    
    if (selectedDefect === 'none') {
        riskLevel.className = 'risk-level low';
        riskLevel.querySelector('.risk-value').textContent = 'Low';
        potentialLoss.innerHTML = '<i class="fas fa-rupee-sign"></i><span>Potential Loss: ₹0</span>';
    } else if (selectedDefect === 'prong-open') {
        riskLevel.className = 'risk-level high';
        riskLevel.querySelector('.risk-value').textContent = 'High';
        potentialLoss.innerHTML = '<i class="fas fa-rupee-sign"></i><span>Potential Loss: ' + jewelrySpecs[selectedJewelry].value + '</span>';
    } else if (selectedDefect === 'stone-missing') {
        riskLevel.className = 'risk-level high';
        riskLevel.querySelector('.risk-value').textContent = 'Critical';
        potentialLoss.innerHTML = '<i class="fas fa-rupee-sign"></i><span>Potential Loss: ' + jewelrySpecs[selectedJewelry].value + '</span>';
    }
}

// Initialize animations
function initializeAnimations() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add intersection observer for fade-in animations
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    });
    
    document.querySelectorAll('.stat-card, .model-card').forEach(el => {
        observer.observe(el);
    });
}

// Move to next step
function nextStep() {
    if (currentStep < totalSteps) {
        // Start timer on first step
        if (currentStep === 1) {
            startTime = Date.now();
            console.log('⏱️ Inspection started');
        }
        
        currentStep++;
        showStep(currentStep);
        updateProgressBar();
        
        // Execute step-specific actions
        switch(currentStep) {
            case 2:
                startVideoCapture();
                break;
            case 3:
                processFrames();
                break;
            case 4:
                runAIAnalysis();
                break;
            case 5:
                showResults();
                break;
        }
    }
}

// Show specific step
function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.demo-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step with animation
    setTimeout(() => {
        const currentStepElement = document.getElementById(`step${stepNumber}`);
        if (currentStepElement) {
            currentStepElement.classList.add('active');
        }
    }, 100);
    
    // Update progress indicators
    document.querySelectorAll('.step').forEach(step => {
        const stepNum = parseInt(step.dataset.step);
        if (stepNum <= stepNumber) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Smooth scroll to top
    window.scrollTo({ top: 200, behavior: 'smooth' });
}

// Update progress bar
function updateProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const progressPercent = (currentStep / totalSteps) * 100;
    progressFill.style.width = progressPercent + '%';
}

// Step 2: Video Capture Simulation
function startVideoCapture() {
    console.log('📹 Starting 360° video capture...');
    
    // Update jewelry display on platform
    const platform = document.getElementById('jewelryOnPlatform');
    platform.innerHTML = createJewelryVisual(selectedJewelry);
    
    let frameCount = 0;
    let rotation = 0;
    const captureProgress = document.getElementById('captureProgress');
    const totalFrames = 840;
    const captureSpeed = 40;
    
    const captureInterval = setInterval(() => {
        frameCount += 28;
        rotation += 12;
        
        // Update display
        document.getElementById('frameCount').textContent = Math.min(frameCount, totalFrames);
        document.getElementById('rotationAngle').textContent = rotation + '°';
        
        // Update progress
        const progress = Math.min((frameCount / totalFrames) * 100, 100);
        captureProgress.style.width = progress + '%';
        
        // Store data
        inspectionData.framesCaptured = Math.min(frameCount, totalFrames);
        
        if (frameCount >= totalFrames) {
            clearInterval(captureInterval);
            console.log('✅ Video capture complete');
            setTimeout(() => nextStep(), 1000);
        }
    }, captureSpeed);
}

// Create jewelry visual based on type
function createJewelryVisual(type) {
    const visuals = {
        ring: `
            <svg viewBox="0 0 120 120" width="120" height="120">
                <circle cx="60" cy="60" r="40" fill="none" stroke="#FFD700" stroke-width="10"/>
                <circle cx="60" cy="35" r="15" fill="url(#diamondGrad)"/>
                <defs>
                    <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#fff;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#e0e0e0;stop-opacity:1" />
                    </linearGradient>
                </defs>
            </svg>
        `,
        necklace: `
            <svg viewBox="0 0 120 120" width="120" height="120">
                <path d="M 20 40 Q 60 60 100 40" fill="none" stroke="#FFD700" stroke-width="8" stroke-linecap="round"/>
                <circle cx="60" cy="65" r="10" fill="url(#diamondGrad)"/>
                <circle cx="40" cy="50" r="6" fill="url(#diamondGrad)"/>
                <circle cx="80" cy="50" r="6" fill="url(#diamondGrad)"/>
            </svg>
        `,
        bangle: `
            <svg viewBox="0 0 120 120" width="120" height="120">
                <ellipse cx="60" cy="60" rx="45" ry="30" fill="none" stroke="#FFD700" stroke-width="10"/>
                <circle cx="60" cy="30" r="8" fill="url(#diamondGrad)"/>
                <circle cx="35" cy="45" r="5" fill="url(#diamondGrad)"/>
                <circle cx="85" cy="45" r="5" fill="url(#diamondGrad)"/>
            </svg>
        `
    };
    return visuals[type] || visuals.ring;
}

// Step 3: Frame Processing
function processFrames() {
    console.log('🔍 AI processing frames...');
    const frameGrid = document.getElementById('frameGrid');
    frameGrid.innerHTML = '';
    
    const totalFrames = 100;
    const selectedFrames = 50;
    let processedCount = 0;
    
    // Create frames with professional animation
    for (let i = 0; i < totalFrames; i++) {
        setTimeout(() => {
            const frame = document.createElement('div');
            frame.className = 'frame-item';
            
            // Create gradient effect
            const hue = (i * 3.6) % 360;
            frame.style.background = `linear-gradient(135deg, 
                hsl(${hue}, 70%, 85%), 
                hsl(${hue + 30}, 70%, 75%))`;
            
            // Mark selected frames
            const isSelected = Math.random() > 0.5 && processedCount < selectedFrames;
            if (isSelected) {
                processedCount++;
                setTimeout(() => {
                    frame.classList.add('selected');
                }, 200);
            }
            
            frameGrid.appendChild(frame);
            
            // Auto proceed
            if (i === totalFrames - 1) {
                inspectionData.framesSelected = selectedFrames;
                console.log(`✅ ${selectedFrames} optimal frames selected`);
                setTimeout(() => nextStep(), 2000);
            }
        }, i * 15);
    }
}

// Step 4: AI Analysis
function runAIAnalysis() {
    console.log('🧠 Running multi-model AI analysis...');
    
    const models = [
        {
            id: 'modelYolo',
            name: 'YOLO v8',
            status: 'Detecting objects...',
            result: selectedDefect === 'none' ? 'No defects' : 'Anomaly detected',
            confidence: selectedDefect === 'none' ? 99.8 : 98.5,
            delay: 500
        },
        {
            id: 'modelCnn',
            name: 'Custom CNN',
            status: 'Analyzing patterns...',
            result: selectedDefect === 'none' ? 'Pattern normal' : 'Defect pattern',
            confidence: selectedDefect === 'none' ? 99.5 : 97.8,
            delay: 1000
        },
        {
            id: 'modelOpencv',
            name: 'OpenCV',
            status: 'Processing vision...',
            result: selectedDefect === 'none' ? 'Surface clear' : 'Gap detected',
            confidence: selectedDefect === 'none' ? 100 : 99.2,
            delay: 1500
        },
        {
            id: 'modelPrecision',
            name: 'Precision AI',
            status: 'Measuring gaps...',
            result: selectedDefect === 'none' ? '0.0mm' : '0.8mm gap',
            confidence: selectedDefect === 'none' ? 99.7 : 96.5,
            delay: 2000
        }
    ];
    
    // Process each model
    models.forEach(model => {
        processModel(model);
    });
    
    // Show ensemble decision
    setTimeout(() => {
        showEnsembleDecision();
    }, 3000);
}

// Process individual AI model
function processModel(model) {
    setTimeout(() => {
        const modelCard = document.getElementById(model.id);
        if (!modelCard) return;
        
        modelCard.classList.add('processing');
        
        // Update status
        const statusElement = modelCard.querySelector('.model-status');
        if (statusElement) {
            statusElement.textContent = model.status;
        }
        
        // Animate progress bar
        const progressBar = modelCard.querySelector('.model-progress-bar');
        if (progressBar) {
            progressBar.style.width = '100%';
        }
        
        // Show result
        setTimeout(() => {
            modelCard.classList.remove('processing');
            modelCard.classList.add('complete');
            
            if (statusElement) {
                statusElement.textContent = 'Analysis complete';
            }
            
            const resultElement = modelCard.querySelector('.model-result');
            if (resultElement) {
                resultElement.classList.remove('hidden');
                const resultValue = resultElement.querySelector('.result-value');
                
                if (resultValue) {
                    resultValue.textContent = model.result;
                }
            }
        }, 1000);
    }, model.delay);
}

// Show ensemble decision
function showEnsembleDecision() {
    const ensemble = document.getElementById('ensembleDecision');
    if (!ensemble) return;
    
    ensemble.classList.remove('hidden');
    
    const confidenceFill = document.getElementById('confidenceFill');
    const confidenceValue = document.getElementById('confidenceValue');
    
    const confidence = selectedDefect === 'none' ? 99.9 : 98.7;
    inspectionData.confidence = confidence;
    
    if (confidenceFill) {
        setTimeout(() => {
            confidenceFill.style.width = confidence + '%';
        }, 100);
    }
    
    if (confidenceValue) {
        animateNumber(confidenceValue, 0, confidence, 1500, '%');
    }
    
    // Auto proceed to results
    setTimeout(() => {
        console.log('✅ Analysis complete');
        nextStep();
    }, 2500);
}

// Step 5: Show Results
function showResults() {
    console.log('📊 Generating inspection report...');
    
    // Calculate total time
    if (startTime) {
        totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
        inspectionData.processingTime = totalTime;
        document.getElementById('totalTime').textContent = totalTime + 's';
    }
    
    const resultHeader = document.getElementById('resultHeader');
    const resultVisual = document.getElementById('resultVisual');
    const resultDetails = document.getElementById('resultDetails');
    const specs = jewelrySpecs[selectedJewelry];
    
    if (selectedDefect === 'none') {
        // Pass result
        resultHeader.className = 'result-header pass';
        resultHeader.innerHTML = `
            <h2><i class="fas fa-check-circle"></i> Quality Check PASSED</h2>
            <p>${specs.name} certified for shipment</p>
        `;
        
        // Visual representation
        resultVisual.innerHTML = `
            <div style="position: relative;">
                ${createJewelryVisual(selectedJewelry)}
                <div style="position: absolute; bottom: -10px; right: -10px; background: #2ECC71; color: white; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-check"></i>
                </div>
            </div>
        `;
        
        resultDetails.innerHTML = `
            <div class="detail-item">
                <div class="detail-label">Product</div>
                <div class="detail-value">${specs.name}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Status</div>
                <div class="detail-value" style="color: #2ECC71;">✓ Approved</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Defects</div>
                <div class="detail-value">0</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Quality Score</div>
                <div class="detail-value">100%</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">AI Confidence</div>
                <div class="detail-value">99.9%</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Action</div>
                <div class="detail-value">Ready to Ship</div>
            </div>
        `;
        
        document.getElementById('savingsValue').textContent = '₹0';
        
    } else {
        // Fail result
        resultHeader.className = 'result-header fail';
        resultHeader.innerHTML = `
            <h2><i class="fas fa-exclamation-triangle"></i> Defect Detected</h2>
            <p>Immediate repair required - Customer loss prevented</p>
        `;
        
        const defectType = selectedDefect === 'prong-open' ? 
            'Prong Open (POP)' : 'Stone Missing (STM)';
        
        // Visual representation with defect highlight
        resultVisual.innerHTML = `
            <div style="position: relative;">
                ${createJewelryVisual(selectedJewelry)}
                <div style="position: absolute; top: 20px; right: 20px; background: #ff4444; color: white; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; animation: pulse 1s infinite;">
                    <i class="fas fa-exclamation"></i>
                </div>
            </div>
        `;
        
        resultDetails.innerHTML = `
            <div class="detail-item">
                <div class="detail-label">Product</div>
                <div class="detail-value">${specs.name}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Defect Type</div>
                <div class="detail-value" style="color: #ff4444;">${defectType}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Location</div>
                <div class="detail-value">Prong #2</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Severity</div>
                <div class="detail-value">Critical</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">AI Confidence</div>
                <div class="detail-value">98.7%</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Action</div>
                <div class="detail-value" style="color: #ff4444;">Repair Now</div>
            </div>
        `;
        
        // Update savings value
        document.getElementById('savingsValue').textContent = specs.value;
        
        inspectionData.defectsFound.push(defectType);
    }
    
    // Show completion notification
    console.log('✅ Inspection report ready');
}

// Generate report
function generateReport() {
    const specs = jewelrySpecs[selectedJewelry];
    const reportData = {
        timestamp: new Date().toISOString(),
        product: specs.name,
        value: specs.value,
        defectType: selectedDefect,
        framesAnalyzed: inspectionData.framesSelected,
        confidence: inspectionData.confidence,
        processingTime: inspectionData.processingTime,
        recommendation: selectedDefect === 'none' ? 'Ship to customer' : 'Repair immediately'
    };
    
    console.log('📄 Report generated:', reportData);
    
    // Simulate PDF generation
    alert(`📄 Inspection Report Generated\n\n` +
          `Product: ${reportData.product}\n` +
          `Value: ${reportData.value}\n` +
          `Status: ${reportData.defectType === 'none' ? 'PASSED' : 'FAILED'}\n` +
          `Confidence: ${reportData.confidence}%\n` +
          `Processing Time: ${reportData.processingTime}s\n` +
          `Recommendation: ${reportData.recommendation}\n\n` +
          `Report saved as: inspection_${Date.now()}.pdf`);
}

// Restart demo
function restartDemo() {
    currentStep = 1;
    selectedDefect = 'none';
    selectedJewelry = 'ring';
    startTime = null;
    totalTime = 0;
    inspectionData = {
        jewelryType: 'ring',
        framesCaptured: 0,
        framesSelected: 0,
        defectsFound: [],
        confidence: 0,
        processingTime: 0
    };
    
    // Reset UI elements
    document.querySelector('input[value="none"]').checked = true;
    document.querySelectorAll('.jewelry-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    document.querySelector('[data-type="ring"]').classList.add('selected');
    
    // Reset all model cards
    document.querySelectorAll('.model-card').forEach(card => {
        card.classList.remove('processing', 'complete');
        const status = card.querySelector('.model-status');
        if (status) status.textContent = 'Waiting...';
        const progressBar = card.querySelector('.model-progress-bar');
        if (progressBar) progressBar.style.width = '0';
        const result = card.querySelector('.model-result');
        if (result) result.classList.add('hidden');
    });
    
    // Hide ensemble decision
    const ensemble = document.getElementById('ensembleDecision');
    if (ensemble) ensemble.classList.add('hidden');
    
    // Clear frame grid
    const frameGrid = document.getElementById('frameGrid');
    if (frameGrid) frameGrid.innerHTML = '';
    
    // Reset counters
    document.getElementById('frameCount').textContent = '0';
    document.getElementById('rotationAngle').textContent = '0°';
    document.getElementById('captureProgress').style.width = '0';
    
    // Update risk indicator
    updateRiskIndicator();
    
    // Show first step
    showStep(1);
    updateProgressBar();
    
    console.log('🔄 Demo restarted');
}

// Utility: Animate number
function animateNumber(element, start, end, duration, suffix = '') {
    const startTime = Date.now();
    const update = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (end - start) * progress;
        element.textContent = current.toFixed(1) + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    };
    requestAnimationFrame(update);
}

// Add keyboard shortcuts
function addKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'Enter':
                if (currentStep < totalSteps) {
                    nextStep();
                }
                break;
            case 'r':
            case 'R':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    restartDemo();
                }
                break;
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
                if (e.altKey) {
                    e.preventDefault();
                    const step = parseInt(e.key);
                    if (step <= totalSteps) {
                        currentStep = step - 1;
                        nextStep();
                    }
                }
                break;
        }
    });
}

// Get demo state for debugging
window.getDemoState = function() {
    return {
        currentStep,
        selectedDefect,
        selectedJewelry,
        totalTime,
        startTime,
        inspectionData
    };
};

// Auto-start demo option
window.autoStartDemo = function(defectType = 'prong-open', jewelryType = 'ring') {
    selectedDefect = defectType;
    selectedJewelry = jewelryType;
    const defectInput = document.querySelector(`input[value="${defectType}"]`);
    if (defectInput) {
        defectInput.checked = true;
    }
    document.querySelectorAll('.jewelry-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    document.querySelector(`[data-type="${jewelryType}"]`).classList.add('selected');
    updateRiskIndicator();
    setTimeout(() => nextStep(), 1000);
};

console.log('💎 AI Jewelry Inspector ready. Press Enter to proceed or Alt+[1-5] to jump to specific steps.');