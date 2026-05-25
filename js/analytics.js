/* ==========================================================================
   TCB CRM - ANALYTICS MODULE
   ========================================================================== */

let prodSegmentChart = null;
let leadConvChart = null;
let rmPerformanceChart = null;

const AnalyticsModule = {
    init: function() {
        this.renderCharts();
    },
    
    renderCharts: function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
        const textColor = isDark ? '#9CA3AF' : '#4B5563';
        
        const customers = window.CRMData.getCustomers();
        const tasks = window.CRMData.getTasks();
        
        // -------------------------------------------------------------
        // CHART 1: Product Balance by Segment (Grouped Bar Chart)
        // -------------------------------------------------------------
        const segments = ['Diamond Elite', 'Diamond', 'Gold', 'Standard'];
        const depositsBySegment = [0, 0, 0, 0];
        const loansBySegment = [0, 0, 0, 0];
        
        customers.forEach(c => {
            const idx = segments.indexOf(c.segment);
            if (idx !== -1) {
                depositsBySegment[idx] += (c.depositBal + c.casaBal);
                loansBySegment[idx] += c.loanBal;
            }
        });
        
        // Convert to Billions
        const depBillions = depositsBySegment.map(v => (v / 1000000000).toFixed(1));
        const loanBillions = loansBySegment.map(v => (v / 1000000000).toFixed(1));
        
        const ctxProd = document.getElementById('productSegmentBalanceChart').getContext('2d');
        if (prodSegmentChart) {
            prodSegmentChart.destroy();
        }
        
        prodSegmentChart = new Chart(ctxProd, {
            type: 'bar',
            data: {
                labels: segments,
                datasets: [
                    {
                        label: 'Tổng tiền gửi & CASA (Tỷ VND)',
                        data: depBillions,
                        backgroundColor: '#10B981', // Green
                        borderRadius: 4
                    },
                    {
                        label: 'Dư nợ tín dụng vay (Tỷ VND)',
                        data: loanBillions,
                        backgroundColor: '#F59E0B', // Amber
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: textColor, font: { family: 'Outfit' } }
                    },
                    tooltip: {
                        cornerRadius: 8,
                        titleFont: { family: 'Outfit', size: 12, weight: 'bold' }
                    }
                },
                scales: {
                    x: {
                        grid: { color: gridColor },
                        ticks: { color: textColor, font: { family: 'Outfit' } }
                    },
                    y: {
                        grid: { color: gridColor },
                        ticks: {
                            color: textColor,
                            font: { family: 'Outfit' },
                            callback: function(val) { return val + ' Tỷ'; }
                        }
                    }
                }
            }
        });
        
        // -------------------------------------------------------------
        // CHART 2: Lead Conversion Funnel (Horizontal Bar Chart)
        // -------------------------------------------------------------
        const stages = ["Tiếp cận", "Tư vấn", "Thẩm định", "Hoàn thành"];
        const counts = [0, 0, 0, 0];
        
        tasks.forEach(t => {
            const idx = stages.indexOf(t.stage);
            if (idx !== -1) {
                counts[idx]++;
            }
        });
        
        const ctxLead = document.getElementById('leadConversionChart').getContext('2d');
        if (leadConvChart) {
            leadConvChart.destroy();
        }
        
        leadConvChart = new Chart(ctxLead, {
            type: 'bar',
            data: {
                labels: stages,
                datasets: [{
                    label: 'Số lượng nhiệm vụ / cơ hội',
                    data: counts,
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.85)',   // Blue
                        'rgba(245, 158, 11, 0.85)',   // Amber
                        'rgba(139, 92, 246, 0.85)',   // Purple
                        'rgba(16, 185, 129, 0.85)'    // Green
                    ],
                    borderColor: [
                        '#3B82F6', '#F59E0B', '#8B5CF6', '#10B981'
                    ],
                    borderWidth: 1.5,
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { cornerRadius: 8, titleFont: { family: 'Outfit' } }
                },
                scales: {
                    x: {
                        grid: { color: gridColor },
                        ticks: { color: textColor, stepSize: 1, font: { family: 'Outfit' } }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: textColor, font: { family: 'Outfit', weight: 'bold' } }
                    }
                }
            }
        });
        
        // -------------------------------------------------------------
        // CHART 3: RM Performance (Managed AUM by RM)
        // -------------------------------------------------------------
        // Let's calculate total AUM managed by each RM in the database
        const rmData = {};
        customers.forEach(c => {
            const rmName = c.rm || 'Chưa phân công';
            const aum = c.casaBal + c.depositBal;
            if (!rmData[rmName]) {
                rmData[rmName] = 0;
            }
            rmData[rmName] += aum;
        });
        
        const rmNames = Object.keys(rmData);
        const rmAUMBillions = rmNames.map(name => (rmData[name] / 1000000000).toFixed(1));
        
        const ctxRM = document.getElementById('rmKPIChart').getContext('2d');
        if (rmPerformanceChart) {
            rmPerformanceChart.destroy();
        }
        
        rmPerformanceChart = new Chart(ctxRM, {
            type: 'bar',
            data: {
                labels: rmNames,
                datasets: [{
                    label: 'Tổng danh mục AUM quản lý (Tỷ VND)',
                    data: rmAUMBillions,
                    backgroundColor: '#D81E05', // Red
                    hoverBackgroundColor: '#B21803',
                    borderRadius: 6,
                    maxBarThickness: 60
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: textColor, font: { family: 'Outfit' } }
                    },
                    tooltip: {
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { family: 'Outfit', size: 13, weight: 'bold' }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: textColor, font: { family: 'Outfit', size: 12, weight: '600' } }
                    },
                    y: {
                        grid: { color: gridColor },
                        ticks: {
                            color: textColor,
                            font: { family: 'Outfit' },
                            callback: function(val) { return val + ' Tỷ đ'; }
                        }
                    }
                }
            }
        });
    }
};

window.AnalyticsModule = AnalyticsModule;
