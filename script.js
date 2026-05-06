tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e3f9e5',
                    100: '#c8e6c9',
                    500: '#2E7D32', // Green
                    600: '#27682a',
                    700: '#205522',
                    800: '#17411a',
                },
                secondary: {
                    50: '#e3f2fd',
                    100: '#bbdefb',
                    500: '#1976D2', // Blue
                    600: '#1565c0',
                    700: '#0d47a1',
                    800: '#08306b',
                },
                light: {
                    50: '#F7FAFC',
                    100: '#EDF2F7',
                }
            }
        }
    }
}

AOS.init();
feather.replace();

// Carbon footprint calculator
function updateCarbonStats() {
    // Simulate API call with random data for demo
    const trashTons = Math.floor(Math.random() * 1000) + 500;
    const co2Tons = (trashTons * 0.5).toFixed(1); // 0.5 tons CO2 per ton of waste
    const carsEquivalent = Math.round(co2Tons / 4.6); // Avg car emits 4.6 tons/year

    document.getElementById('trashCollected').textContent = trashTons.toLocaleString();
    document.getElementById('co2Prevented').textContent = co2Tons;
    document.getElementById('carsOffRoad').textContent = carsEquivalent;
}

// Initialize with current month's data
updateCarbonStats();

// Reward system
let points = localStorage.getItem('rewardPoints') || 0;
document.getElementById('reward-points').textContent = points;

function updatePointsDisplay() {
    document.getElementById('reward-points').textContent = points;
    localStorage.setItem('rewardPoints', points);
}

function simulateRecycle() {
    points = parseInt(points) + 10;
    updatePointsDisplay();
    alert('+10 points for recycling! Current total: ' + points);
}

function simulateCleanup() {
    points = parseInt(points) + 25;
    updatePointsDisplay();
    alert('+25 points for joining cleanup! Current total: ' + points);
}

function showRewardModal() {
    document.getElementById('reward-modal').classList.remove('hidden');
}

function hideRewardModal() {
    document.getElementById('reward-modal').classList.add('hidden');
}

// PWA installation prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('pwa-install').classList.remove('hidden');
});

function installPWA() {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the install prompt');
        } else {
            console.log('User dismissed the install prompt');
        }
        deferredPrompt = null;
        document.getElementById('pwa-install').classList.add('hidden');
    });
}

// Camera functions
function openCamera() {
    document.getElementById('camera-input').click();
}

document.getElementById('camera-input').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            const preview = document.getElementById('preview-image');
            preview.src = event.target.result;
            document.getElementById('photo-preview').classList.remove('hidden');

            // Award points for photo submission
            points = parseInt(points) + 15;
            updatePointsDisplay();
            alert('+15 points for submitting a photo! Current total: ' + points);
        }
        reader.readAsDataURL(file);
    }
});