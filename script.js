// Initialize Icons - Only once
lucide.createIcons();

// Real-time Clock - Optimized interval
function updateTime() {
    const now = new Date();
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString('pt-BR');
    }
}
setInterval(updateTime, 1000);
updateTime();

// Performance Chart - High Performance Config
function initCharts() {
    const chartElement = document.querySelector("#performanceChart");
    if (!chartElement) return;

    const options = {
        series: [{
            name: 'Assertividade %',
            data: [78, 82, 75, 88, 85, 92, 87]
        }, {
            name: 'Lucro (R$)',
            data: [400, 600, 350, 900, 800, 1200, 1050]
        }],
        chart: {
            height: 250,
            type: 'area',
            background: 'transparent',
            toolbar: { show: false },
            foreColor: '#ffffff40',
            animations: { enabled: false }, // Critical for performance
            sparkline: { enabled: false }
        },
        colors: ['#00f2ff', '#bc13fe'],
        fill: {
            type: 'solid', // Solid is much faster than gradient
            opacity: 0.1
        },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 2 }, // Straight lines are cheaper than smooth
        grid: {
            borderColor: 'rgba(255, 255, 255, 0.05)'
        },
        xaxis: {
            categories: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
            axisBorder: { show: false }
        },
        tooltip: { theme: 'dark' },
        legend: { position: 'top', horizontalAlign: 'right' }
    };

    const chart = new ApexCharts(chartElement, options);
    chart.render();
}

// Optimized Terminal Logs
const logsContainer = document.getElementById('terminalLogs');
const logTemplates = [
    { text: '> Analyzing market pressure...', color: 'text-white/30' },
    { text: '> Confidence updated: ', color: 'text-cyan-400/70' },
    { text: '> Scrapping Bet365 data...', color: 'text-green-400/70' },
    { text: '> ALERT: High intensity!', color: 'text-yellow-400/70' },
    { text: '> Telegram: Signal broadcasted.', color: 'text-sky-400/70' }
];

function addLog() {
    if (!logsContainer) return;
    
    const template = logTemplates[Math.floor(Math.random() * logTemplates.length)];
    const logLine = document.createElement('p');
    logLine.className = template.color;
    logLine.textContent = template.text + (Math.random() > 0.5 ? Math.floor(Math.random() * 999) : '');
    
    logsContainer.appendChild(logLine);
    
    // Non-smooth scroll is faster
    logsContainer.scrollTop = logsContainer.scrollHeight;
    
    if (logsContainer.children.length > 20) {
        logsContainer.removeChild(logsContainer.firstChild);
    }
}

// Sidebar Toggle
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('fixed');
        sidebar.classList.toggle('z-[60]');
    });
}

// Simplified Live Data
function updateLiveValues() {
    const liveBadges = document.querySelectorAll('.live-badge');
    liveBadges.forEach(badge => {
        let text = badge.textContent;
        if (text.includes('LIVE')) {
            let time = parseInt(text.replace(/\D/g, ''));
            if (!isNaN(time)) {
                badge.textContent = `LIVE ${time < 90 ? time + 1 : '90+'}'`;
            }
        }
    });
}

// Fast Initialization
window.addEventListener('load', () => {
    initCharts();
    
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 200);
    }
    document.body.classList.remove('opacity-0');

    setInterval(addLog, 5000); // Less frequent
    setInterval(updateLiveValues, 60000);
});
