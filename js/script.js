/**
 * AURA ECO-TECH SMART HOME SYSTEM
 * Interactive Controller
 * Philosophy: Harmoni Kontradiksi (Nature meets Technology)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initParticles();
    initEnergyChart();
    initDeviceControls();
    initSceneButtons();
    initNavigation();
    initNotifications();
    initSliders();
});

/* ============================================
   PARTICLE SYSTEM - Ambient Background
   ============================================ */
function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 25;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 15;
    
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
        opacity: ${Math.random() * 0.3 + 0.1};
    `;
    
    container.appendChild(particle);
    
    // Recreate particle after animation
    setTimeout(() => {
        particle.remove();
        createParticle(container);
    }, (delay + duration) * 1000);
}

/* ============================================
   ENERGY CHART - Interactive Canvas
   ============================================ */
function initEnergyChart() {
    const canvas = document.getElementById('energyChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let currentPeriod = 'day';
    let animationId;
    let progress = 0;
    
    // Resize canvas
    function resizeCanvas() {
        const container = canvas.parentElement;
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Chart data for different periods
    const chartData = {
        day: {
            labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
            data: [0.8, 0.6, 1.2, 2.5, 2.8, 3.2, 1.5],
            maxValue: 4
        },
        week: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            data: [18.5, 16.2, 19.8, 17.5, 21.2, 22.8, 20.5],
            maxValue: 25
        },
        month: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            data: [120, 135, 128, 142],
            maxValue: 150
        }
    };
    
    // Draw gradient
    function createGradient(ctx, height) {
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.4)');
        gradient.addColorStop(0.5, 'rgba(0, 212, 170, 0.2)');
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
        return gradient;
    }
    
    // Draw chart
    function drawChart() {
        const data = chartData[currentPeriod];
        const { width, height } = canvas;
        const padding = 40;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;
        
        ctx.clearRect(0, 0, width, height);
        
        // Calculate points
        const points = data.data.map((value, index) => ({
            x: padding + (index / (data.data.length - 1)) * chartWidth,
            y: height - padding - (value / data.maxValue) * chartHeight * progress
        }));
        
        // Draw grid lines
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = height - padding - (i / 4) * chartHeight;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }
        
        // Draw area
        if (points.length > 0) {
            ctx.beginPath();
            ctx.moveTo(points[0].x, height - padding);
            ctx.lineTo(points[0].x, points[0].y);
            
            // Smooth curve
            for (let i = 1; i < points.length; i++) {
                const prev = points[i - 1];
                const curr = points[i];
                const cpX = (prev.x + curr.x) / 2;
                ctx.quadraticCurveTo(prev.x, prev.y, cpX, (prev.y + curr.y) / 2);
                ctx.lineTo(curr.x, curr.y);
            }
            
            ctx.lineTo(points[points.length - 1].x, height - padding);
            ctx.closePath();
            ctx.fillStyle = createGradient(ctx, height);
            ctx.fill();
        }
        
        // Draw line
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        
        for (let i = 1; i < points.length; i++) {
            const prev = points[i - 1];
            const curr = points[i];
            const cpX = (prev.x + curr.x) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, cpX, (prev.y + curr.y) / 2);
            ctx.lineTo(curr.x, curr.y);
        }
        
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = '#00d4ff';
        ctx.shadowBlur = 15;
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // Draw points
        points.forEach((point, index) => {
            ctx.beginPath();
            ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#0a1f1c';
            ctx.fill();
            ctx.strokeStyle = '#00d4ff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Glow effect
            ctx.beginPath();
            ctx.arc(point.x, point.y, 12, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 212, 255, 0.2)';
            ctx.fill();
            
            // Draw labels
            ctx.fillStyle = 'rgba(224, 242, 241, 0.7)';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(data.labels[index], point.x, height - padding + 20);
            
            // Draw values
            if (progress > 0.8) {
                ctx.fillStyle = '#00d4ff';
                ctx.font = 'bold 11px Inter';
                ctx.fillText(data.data[index] + (currentPeriod === 'day' ? ' kWh' : ''), point.x, point.y - 15);
            }
        });
    }
    
    // Animate chart
    function animate() {
        if (progress < 1) {
            progress += 0.02;
            drawChart();
            animationId = requestAnimationFrame(animate);
        } else {
            progress = 1;
            drawChart();
        }
    }
    
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPeriod = btn.dataset.period;
            progress = 0;
            cancelAnimationFrame(animationId);
            animate();
        });
    });
    
    // Start animation
    setTimeout(animate, 500);
    
    // Hover effect
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Redraw with hover effect
        drawChart();
        
        const data = chartData[currentPeriod];
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        
        // Find nearest point
        const index = Math.round(((x - padding) / chartWidth) * (data.data.length - 1));
        if (index >= 0 && index < data.data.length) {
            const pointX = padding + (index / (data.data.length - 1)) * chartWidth;
            const pointY = canvas.height - padding - (data.data[index] / data.maxValue) * (canvas.height - padding * 2);
            
            // Draw hover line
            ctx.beginPath();
            ctx.moveTo(pointX, padding);
            ctx.lineTo(pointX, canvas.height - padding);
            ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]);
            ctx.stroke();
            ctx.setLineDash([]);
            
            // Highlight point
            ctx.beginPath();
            ctx.arc(pointX, pointY, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#00d4ff';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(pointX, pointY, 15, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 212, 255, 0.3)';
            ctx.fill();
        }
    });
    
    canvas.addEventListener('mouseleave', drawChart);
}

/* ============================================
   DEVICE CONTROLS - Interactive Elements
   ============================================ */
function initDeviceControls() {
    // Temperature controls
    document.querySelectorAll('.temp-control').forEach(control => {
        const minus = control.querySelector('.minus');
        const plus = control.querySelector('.plus');
        const value = control.querySelector('.temp-value');
        
        if (minus && plus && value) {
            let temp = parseInt(value.textContent);
            
            minus.addEventListener('click', () => {
                if (temp > 16) {
                    temp--;
                    value.textContent = temp + '°C';
                    value.style.color = '#00d4ff';
                    setTimeout(() => value.style.color = '#fff', 300);
                }
            });
            
            plus.addEventListener('click', () => {
                if (temp < 30) {
                    temp++;
                    value.textContent = temp + '°C';
                    value.style.color = '#00d4ff';
                    setTimeout(() => value.style.color = '#fff', 300);
                }
            });
        }
    });
    
    // Color picker
    document.querySelectorAll('.color-picker').forEach(picker => {
        const buttons = picker.querySelectorAll('.color-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const color = btn.dataset.color;
                const colors = {
                    nature: '#00d4aa',
                    tech: '#00d4ff',
                    warm: '#ff6b6b',
                    sun: '#ffd93d'
                };
                
                showToast('Ambient Light', `Color changed to ${color} mode`, colors[color]);
            });
        });
    });
    
    // Scene buttons in cards
    document.querySelectorAll('.scene-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const scene = btn.dataset.scene;
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => btn.style.transform = '', 150);
            showToast('Scene Activated', `${scene} mode enabled`, '#00d4ff');
        });
    });
    
    // Toggle switches
    document.querySelectorAll('.toggle-switch input').forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const card = e.target.closest('.device-card');
            const deviceName = card?.querySelector('.device-name')?.textContent || 'Device';
            const status = e.target.checked ? 'ON' : 'OFF';
            
            // Update status dot
            const statusDot = card?.querySelector('.status-dot');
            const statusText = card?.querySelector('.status-text');
            
            if (statusDot && statusText) {
                if (e.target.checked) {
                    statusDot.className = 'status-dot active';
                    statusText.textContent = 'Active';
                } else {
                    statusDot.className = 'status-dot standby';
                    statusText.textContent = 'Standby';
                }
            }
            
            showToast(deviceName, `Device turned ${status}`, e.target.checked ? '#00d4aa' : '#ffd93d');
        });
    });
}

/* ============================================
   SLIDER CONTROLS
   ============================================ */
function initSliders() {
    document.querySelectorAll('.glass-slider').forEach(slider => {
        const valueDisplay = slider.parentElement.querySelector('.slider-value');
        
        slider.addEventListener('input', (e) => {
            if (valueDisplay) {
                valueDisplay.textContent = e.target.value + '%';
            }
        });
        
        slider.addEventListener('change', (e) => {
            const card = e.target.closest('.device-card');
            const deviceName = card?.querySelector('.device-name')?.textContent || 'Device';
            showToast(deviceName, `Intensity set to ${e.target.value}%`, '#00d4ff');
        });
    });
}

/* ============================================
   SCENE BUTTONS - Quick Actions
   ============================================ */
function initSceneButtons() {
    const scenes = {
        morning: {
            title: 'Morning Rise',
            message: 'Gentle wake-up sequence activated',
            icon: '☀️'
        },
        away: {
            title: 'Away Mode',
            message: 'Security systems armed, energy saving enabled',
            icon: '🛡️'
        },
        movie: {
            title: 'Cinema Mode',
            message: 'Lights dimmed, ambiance set for movie night',
            icon: '🎬'
        },
        night: {
            title: 'Deep Sleep',
            message: 'All systems in sleep mode, good night',
            icon: '🌙'
        }
    };
    
    document.querySelectorAll('.scene-card').forEach(card => {
        card.addEventListener('click', () => {
            const sceneKey = card.dataset.scene;
            const scene = scenes[sceneKey];
            
            // Visual feedback
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
            
            // Apply glow effect
            card.style.boxShadow = '0 0 40px rgba(0, 212, 255, 0.4)';
            setTimeout(() => {
                card.style.boxShadow = '';
            }, 1000);
            
            showToast(scene.title, scene.message, '#00d4ff');
            
            // Simulate scene activation
            activateScene(sceneKey);
        });
    });
}

function activateScene(sceneKey) {
    // Simulate device updates based on scene
    const devices = document.querySelectorAll('.device-card');
    
    devices.forEach((device, index) => {
        setTimeout(() => {
            const toggle = device.querySelector('.toggle-switch input');
            const slider = device.querySelector('.glass-slider');
            
            if (sceneKey === 'away') {
                if (toggle) toggle.checked = false;
            } else if (sceneKey === 'night') {
                if (slider) {
                    slider.value = 10;
                    const valueDisplay = slider.parentElement.querySelector('.slider-value');
                    if (valueDisplay) valueDisplay.textContent = '10%';
                }
            } else if (sceneKey === 'morning') {
                if (toggle) toggle.checked = true;
                if (slider) {
                    slider.value = 80;
                    const valueDisplay = slider.parentElement.querySelector('.slider-value');
                    if (valueDisplay) valueDisplay.textContent = '80%';
                }
            }
        }, index * 100);
    });
}

/* ============================================
   NAVIGATION - Smooth Scroll & Active States
   ============================================ */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Smooth scroll
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Scroll spy
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* ============================================
   NOTIFICATION SYSTEM - Toast Messages
   ============================================ */
function initNotifications() {
    // Notification button
    const notifBtn = document.querySelector('.notification-btn');
    if (notifBtn) {
        notifBtn.addEventListener('click', () => {
            showToast('Notifications', 'You have 3 new alerts', '#00d4ff');
        });
    }
}

function showToast(title, message, color = '#00d4ff') {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = color;
    
    toast.innerHTML = `
        <div class="toast-icon" style="color: ${color}; background: ${color}15;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
        </div>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Auto remove
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */
// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Intersection Observer for scroll animations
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

// Observe all cards
document.querySelectorAll('.device-card, .scene-card, .stat-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add ripple effect to buttons
document.querySelectorAll('button, .scene-card').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(0, 212, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation to styles
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === '1') activateScene('morning');
    if (e.key === '2') activateScene('away');
    if (e.key === '3') activateScene('movie');
    if (e.key === '4') activateScene('night');
});

// Simulate real-time updates
setInterval(() => {
    // Update random sensor value
    const sensors = document.querySelectorAll('.sensor-value');
    if (sensors.length > 0) {
        const randomSensor = sensors[Math.floor(Math.random() * sensors.length)];
        const currentValue = parseInt(randomSensor.textContent);
        const variation = Math.random() > 0.5 ? 1 : -1;
        const newValue = Math.max(0, Math.min(100, currentValue + variation));
        randomSensor.textContent = newValue + '%';
        randomSensor.style.color = '#00d4ff';
        setTimeout(() => randomSensor.style.color = '', 500);
    }
}, 5000);

// Console greeting
console.log('%c AURA ECO-TECH ', 'background: linear-gradient(135deg, #0a1f1c, #143d36); color: #00d4ff; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 10px;');
console.log('%c Smart Home System Initialized ', 'color: #00d4aa; font-size: 14px;');
console.log('%c Nature meets Technology ', 'color: #666; font-size: 12px; font-style: italic;');