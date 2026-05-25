/* ==========================================================================
   TCB CRM - DASHBOARD MODULE
   ========================================================================== */

let aumTrendChartInstance = null;
let segmentChartInstance = null;

const DashboardModule = {
    init: function() {
        this.renderStats();
        this.renderRecentTransactions();
        this.renderUrgentTasks();
        this.initCharts();
        
        // Listen for filter changes on the chart
        document.getElementById('aum-chart-filter').addEventListener('change', () => {
            this.updateAUMChart();
        });
    },
    
    renderStats: function() {
        const customers = window.CRMData.getCustomers();
        const transactions = window.CRMData.getTransactions();
        
        // 1. Calculate AUM = Savings + CASA
        let totalAUM = 0;
        let vipCount = 0;
        
        customers.forEach(c => {
            totalAUM += (c.depositBal + c.casaBal);
            if (c.segment === "Diamond" || c.segment === "Diamond Elite") {
                vipCount++;
            }
        });
        
        // Format AUM in Billions (Tỷ)
        const aumInBillions = (totalAUM / 1000000000).toFixed(1);
        document.getElementById('stat-aum').innerText = `${aumInBillions} Tỷ`;
        
        // 2. Customers Count
        document.getElementById('stat-customers-count').innerText = customers.length;
        
        // 3. VIP Count
        document.getElementById('stat-vip-count').innerText = vipCount;
        
        // 4. Calculate cash inflow in last 30 days (sum of Successful Savings and Deposits, plus CASA deposits)
        let totalCashIn = 0;
        transactions.forEach(tx => {
            if (tx.status === "Thành công" && (tx.type === "Tiết kiệm" || tx.type === "Giải ngân")) {
                totalCashIn += tx.amount;
            }
        });
        const cashInInBillions = (totalCashIn / 1000000000).toFixed(1);
        document.getElementById('stat-cashin').innerText = `${cashInInBillions} Tỷ`;
    },
    
    renderRecentTransactions: function() {
        const transactions = window.CRMData.getTransactions();
        const tbody = document.querySelector('#dashboard-transactions-table tbody');
        tbody.innerHTML = '';
        
        // Get top 5 recent transactions
        const top5 = transactions.slice(0, 5);
        
        if (top5.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding:24px; color:var(--text-secondary);">Chưa có giao dịch nào được ghi nhận.</td></tr>`;
            return;
        }
        
        top5.forEach(tx => {
            const tr = document.createElement('tr');
            
            // Format time
            const dateObj = new Date(tx.date);
            const timeStr = `${dateObj.getDate()}/${dateObj.getMonth() + 1} ${dateObj.getHours().toString().padStart(2, '0')}:${dateObj.getMinutes().toString().padStart(2, '0')}`;
            
            // Status badge class
            let badgeClass = 'badge-green';
            if (tx.status === 'Chờ duyệt') badgeClass = 'badge-warning';
            if (tx.status === 'Thất bại') badgeClass = 'badge-red';
            
            // Transaction type color
            let typeBadgeClass = 'badge-blue';
            if (tx.type === 'Tiết kiệm') typeBadgeClass = 'badge-gold';
            if (tx.type === 'Giải ngân') typeBadgeClass = 'badge-purple';
            if (tx.type === 'Thu nợ') typeBadgeClass = 'badge-red';

            tr.innerHTML = `
                <td>
                    <div class="td-primary-info">
                        <span class="td-title text-cust-profile-trigger" data-cif="${tx.cif}">${tx.name}</span>
                        <span class="td-sub">CIF: ${tx.cif}</span>
                    </div>
                </td>
                <td><span class="badge ${typeBadgeClass}">${tx.type}</span></td>
                <td><strong>${(tx.amount / 1000000).toLocaleString('vi-VN')} Tr</strong></td>
                <td><span class="td-sub">${timeStr}</span></td>
                <td><span class="badge ${badgeClass}">${tx.status}</span></td>
            `;
            tbody.appendChild(tr);
        });
        
        // Attach click triggers for customer profiles
        tbody.querySelectorAll('.text-cust-profile-trigger').forEach(el => {
            el.addEventListener('click', (e) => {
                const cif = e.target.getAttribute('data-cif');
                window.App.showCustomerProfile(cif);
            });
        });
    },
    
    renderUrgentTasks: function() {
        const tasks = window.CRMData.getTasks();
        const list = document.getElementById('dashboard-tasks-list');
        list.innerHTML = '';
        
        // Filter tasks not completed, sorted by priority (Cao first) and due date
        const activeTasks = tasks.filter(t => t.stage !== "Hoàn thành");
        
        // Sort: High priority first, then medium, then low
        const priorityWeights = { 'Cao': 3, 'Trung bình': 2, 'Thấp': 1 };
        activeTasks.sort((a, b) => {
            const priorityDiff = priorityWeights[b.priority] - priorityWeights[a.priority];
            if (priorityDiff !== 0) return priorityDiff;
            return new Date(a.due) - new Date(b.due);
        });
        
        const top5Tasks = activeTasks.slice(0, 5);
        
        if (top5Tasks.length === 0) {
            list.innerHTML = `<li style="padding:16px; text-align:center; color:var(--text-secondary); font-size:0.85rem;">Tuyệt vời! Bạn không có công việc nào tồn đọng.</li>`;
            return;
        }
        
        top5Tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item-simple priority-${task.priority === 'Cao' ? 'high' : task.priority === 'Trung bình' ? 'medium' : 'low'}`;
            
            // Format due date
            const dueObj = new Date(task.due);
            const dueStr = `${dueObj.getDate()}/${dueObj.getMonth() + 1}`;
            
            li.innerHTML = `
                <button class="task-check-btn" data-id="${task.id}" title="Hoàn thành công việc">
                    <i data-lucide="square"></i>
                </button>
                <div class="task-content-simple">
                    <div class="task-title-simple" title="${task.title}">${task.title}</div>
                    <div class="task-meta-simple">
                        <span>Hạn: ${dueStr}</span>
                        <span class="text-cust-profile-trigger cursor-pointer text-red" style="font-weight:600" data-cif="${task.cif}">${task.name}</span>
                    </div>
                </div>
            `;
            list.appendChild(li);
        });
        
        // Reinitialize icons in this dynamic segment
        if (window.lucide) {
            window.lucide.createIcons({
                attrs: {
                    class: 'lucide-icon'
                },
                nameAttr: 'data-lucide'
            });
        }
        
        // Attach click triggers
        list.querySelectorAll('.text-cust-profile-trigger').forEach(el => {
            el.addEventListener('click', (e) => {
                const cif = e.target.getAttribute('data-cif');
                window.App.showCustomerProfile(cif);
            });
        });
        
        // Attach check button click to complete task
        list.querySelectorAll('.task-check-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const taskId = btn.getAttribute('data-id');
                window.CRMData.updateTaskStage(taskId, "Hoàn thành");
                this.renderUrgentTasks();
                // If tasks tab is rendered, update it too
                if (window.TasksModule && window.App.currentTab === 'tasks') {
                    window.TasksModule.init();
                }
            });
        });
    },
    
    initCharts: function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
        const textColor = isDark ? '#9CA3AF' : '#4B5563';
        
        // Chart 1: AUM Trend Chart
        const ctxAum = document.getElementById('aumTrendChart').getContext('2d');
        
        // Gradient for line fill
        const gradient = ctxAum.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(216, 30, 5, 0.2)');
        gradient.addColorStop(1, 'rgba(216, 30, 5, 0.0)');
        
        const months = ["Tháng 12", "Tháng 01", "Tháng 02", "Tháng 03", "Tháng 04", "Tháng 05"];
        const dataAUM = [320.5, 345.2, 370.8, 395.0, 412.5, 428.5]; // mock trend data matching our total AUM roughly
        
        if (aumTrendChartInstance) {
            aumTrendChartInstance.destroy();
        }
        
        aumTrendChartInstance = new Chart(ctxAum, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Tổng AUM (Tỷ VND)',
                    data: dataAUM,
                    borderColor: '#D81E05',
                    borderWidth: 3,
                    pointBackgroundColor: '#D81E05',
                    pointBorderColor: isDark ? '#090D1A' : '#FFFFFF',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true,
                    backgroundColor: gradient,
                    tension: 0.3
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
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { size: 13, weight: 'bold' },
                        bodyFont: { size: 13 }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: gridColor
                        },
                        ticks: {
                            color: textColor,
                            font: { family: 'Outfit', size: 11 }
                        }
                    },
                    y: {
                        grid: {
                            color: gridColor
                        },
                        ticks: {
                            color: textColor,
                            font: { family: 'Outfit', size: 11 },
                            callback: function(value) {
                                return value + ' Tỷ';
                            }
                        }
                    }
                }
            }
        });
        
        // Chart 2: VIP Segment Chart
        const ctxSegment = document.getElementById('vipSegmentChart').getContext('2d');
        const customers = window.CRMData.getCustomers();
        
        // Count segments
        const segments = { 'Diamond Elite': 0, 'Diamond': 0, 'Gold': 0, 'Standard': 0 };
        customers.forEach(c => {
            if (segments[c.segment] !== undefined) {
                segments[c.segment]++;
            }
        });
        
        if (segmentChartInstance) {
            segmentChartInstance.destroy();
        }
        
        segmentChartInstance = new Chart(ctxSegment, {
            type: 'doughnut',
            data: {
                labels: ['Diamond Elite', 'Diamond', 'Gold', 'Standard'],
                datasets: [{
                    data: [
                        segments['Diamond Elite'],
                        segments['Diamond'],
                        segments['Gold'],
                        segments['Standard']
                    ],
                    backgroundColor: [
                        '#8B5CF6', // Purple for Diamond Elite
                        '#D4AF37', // Gold for Diamond
                        '#F59E0B', // Amber for Gold
                        '#3B82F6'  // Blue for Standard
                    ],
                    borderWidth: isDark ? 2 : 1,
                    borderColor: isDark ? '#151D33' : '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: textColor,
                            padding: 16,
                            font: { family: 'Outfit', size: 12 }
                        }
                    },
                    tooltip: {
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                const val = context.raw;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const pct = ((val / total) * 100).toFixed(1);
                                return ` ${context.label}: ${val} KH (${pct}%)`;
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    },
    
    updateAUMChart: function() {
        const filterVal = document.getElementById('aum-chart-filter').value;
        let labels = [];
        let data = [];
        
        if (filterVal === '6') {
            labels = ["Tháng 12", "Tháng 01", "Tháng 02", "Tháng 03", "Tháng 04", "Tháng 05"];
            data = [320.5, 345.2, 370.8, 395.0, 412.5, 428.5];
        } else {
            labels = ["Tháng 06/25", "Tháng 07", "Tháng 08", "Tháng 09", "Tháng 10", "Tháng 11", "Tháng 12", "Tháng 01/26", "Tháng 02", "Tháng 03", "Tháng 04", "Tháng 05"];
            data = [240.2, 265.8, 280.0, 298.5, 310.1, 318.9, 320.5, 345.2, 370.8, 395.0, 412.5, 428.5];
        }
        
        if (aumTrendChartInstance) {
            aumTrendChartInstance.data.labels = labels;
            aumTrendChartInstance.data.datasets[0].data = data;
            aumTrendChartInstance.update();
        }
    }
};

window.DashboardModule = DashboardModule;
