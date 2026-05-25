/* ==========================================================================
   TCB CRM - MOCK DATA MODULE
   ========================================================================== */

// Initial Seed Data - will load from localStorage if available
const INITIAL_CUSTOMERS = [
    {
        cif: "28475812",
        name: "Phạm Kim Chi",
        email: "kimchi.pham@gmail.com",
        phone: "0912345678",
        segment: "Diamond Elite",
        type: "Cá nhân",
        address: "Biệt thự số 12, Đường Hoa Sữa, Vinhomes Riverside, Long Biên, Hà Nội",
        notes: "Chủ doanh nghiệp xuất khẩu thủ công mỹ nghệ. Ưu tiên các sản phẩm trái phiếu lãi suất cao và phòng chờ thương gia sân bay.",
        rm: "Trần Minh Hoàng",
        casaBal: 1240000000,
        depositBal: 24500000000,
        loanBal: 0,
        status: "Active",
        casaAccount: "19034567890011",
        depositAccount: "FD98745678",
        loanAccount: "",
        interactions: [
            { type: "Gọi điện", date: "2026-05-24T10:00", content: "Tư vấn chương trình tích lũy điểm thưởng thẻ tín dụng Signature mới. Khách hàng hứng thú và muốn phát hành thẻ." },
            { type: "Gặp trực tiếp", date: "2026-05-18T14:30", content: "Ký hợp đồng gia hạn sổ tiết kiệm 20 tỷ kỳ hạn 12 tháng. Khách hàng yêu cầu cộng thêm biên độ lãi suất VIP." }
        ]
    },
    {
        cif: "83940124",
        name: "Công ty Cổ phần Đầu tư Minh Phát",
        email: "contact@minhphatcorp.vn",
        phone: "02439874521",
        segment: "Diamond",
        type: "Doanh nghiệp",
        address: "Tòa nhà MP, 182 Lê Duẩn, Quận Hai Bà Trưng, Hà Nội",
        notes: "Doanh nghiệp sản xuất bao bì. Đang có nhu cầu vay vốn trung hạn mua thêm máy móc thiết bị nhà xưởng.",
        rm: "Trần Minh Hoàng",
        casaBal: 5890000000,
        depositBal: 10000000000,
        loanBal: 18000000000,
        status: "Active",
        casaAccount: "19030045612398",
        depositAccount: "FD12309876",
        loanAccount: "LN48723984",
        interactions: [
            { type: "Gặp trực tiếp", date: "2026-05-22T09:00", content: "Thẩm định thực tế nhà xưởng tại Hưng Yên để chuẩn bị hồ sơ giải ngân đợt 2 gói vay 18 tỷ VND." },
            { type: "Email", date: "2026-05-15T16:00", content: "Gửi báo cáo đánh giá dòng tiền dự kiến và đề xuất cơ cấu lại kỳ hạn trả nợ cho doanh nghiệp." }
        ]
    },
    {
        cif: "92837415",
        name: "Nguyễn Văn Hùng",
        email: "hungnv.invest@outlook.com",
        phone: "0909876543",
        segment: "Diamond Elite",
        type: "Cá nhân",
        address: "Căn hộ Penthouse P2, Vinhomes Metropolis, Ba Đình, Hà Nội",
        notes: "Nhà đầu tư bất động sản & chứng khoán tự do. Thường giao dịch khối lượng lớn nhanh chóng. Có sở thích đánh Golf.",
        rm: "Trần Minh Hoàng",
        casaBal: 15400000000,
        depositBal: 50000000000,
        loanBal: 12000000000,
        status: "Active",
        casaAccount: "19039988776655",
        depositAccount: "FD99221100",
        loanAccount: "LN99880022",
        interactions: [
            { type: "Gặp trực tiếp", date: "2026-05-25T11:00", content: "Tư vấn gói đầu tư quỹ mở và cơ hội mua trái phiếu doanh nghiệp bất động sản mới. Khách hàng chuyển 15 tỷ sang tài khoản chờ đầu tư." },
            { type: "Gọi điện", date: "2026-05-20T17:00", content: "Chúc mừng sinh nhật khách hàng và gửi quà tặng từ câu lạc bộ Diamond Elite Techcombank." }
        ]
    },
    {
        cif: "18293048",
        name: "Trần Thị Lan Anh",
        email: "lananh_tran@gmail.com",
        phone: "0987654321",
        segment: "Gold",
        type: "Cá nhân",
        address: "Số 45 Ngõ 102, Kim Mã, Ba Đình, Hà Nội",
        notes: "Giảng viên đại học. Ưu tiên tiết kiệm an toàn, chăm sóc chu đáo, thường quan tâm đến các chương trình khuyến mãi nhỏ.",
        rm: "Trần Minh Hoàng",
        casaBal: 120000000,
        depositBal: 4500000000,
        loanBal: 0,
        status: "Active",
        casaAccount: "19038877665544",
        depositAccount: "FD88223344",
        loanAccount: "",
        interactions: [
            { type: "Gọi điện", date: "2026-05-23T15:30", content: "Tư vấn biểu phí và lãi suất tiết kiệm trực tuyến tăng thêm 0.2%. Khách hàng đã tự thực hiện mở sổ trên Techcombank Mobile." }
        ]
    },
    {
        cif: "73849102",
        name: "Công ty TNHH Thương mại & Dịch vụ An Bình",
        email: "info@anbinhservices.com",
        phone: "02435552345",
        segment: "Gold",
        type: "Doanh nghiệp",
        address: "Tầng 5, Tòa nhà CMC, 11 Duy Tân, Cầu Giấy, Hà Nội",
        notes: "Công ty dịch vụ du lịch & vé máy bay. Biến động dòng tiền theo mùa vụ, số dư CASA duy trì ở mức khá tốt.",
        rm: "Nguyễn Thùy Linh",
        casaBal: 2300000000,
        depositBal: 0,
        loanBal: 3000000000,
        status: "Active",
        casaAccount: "19036655443322",
        depositAccount: "",
        loanAccount: "LN66552211",
        interactions: [
            { type: "Email", date: "2026-05-19T10:00", content: "Thông báo hoàn thiện hồ sơ tái cấp hạn mức tín dụng thấu chi 3 tỷ cho kỳ tiếp theo." }
        ]
    },
    {
        cif: "56294810",
        name: "Lê Hoàng Nam",
        email: "namlh.tech@gmail.com",
        phone: "0944556677",
        segment: "Standard",
        type: "Cá nhân",
        address: "Căn hộ 1502, Tòa T8 Times City, Hai Bà Trưng, Hà Nội",
        notes: "Kỹ sư công nghệ, lương chuyển khoản qua TCB. Thường hỏi về vay tiêu dùng trả góp qua ứng dụng di động.",
        rm: "Nguyễn Thùy Linh",
        casaBal: 45000000,
        depositBal: 300000000,
        loanBal: 120000000,
        status: "Active",
        casaAccount: "19031122334455",
        depositAccount: "FD11220099",
        loanAccount: "LN11002233",
        interactions: [
            { type: "Zalo/Viber", date: "2026-05-21T11:20", content: "Hướng dẫn cài đặt tất toán trước hạn khoản vay tiêu dùng online trên ứng dụng ngân hàng số." }
        ]
    },
    {
        cif: "48201934",
        name: "Hoàng Văn Tuấn",
        email: "tuan.hoangvan@vietnamair.com",
        phone: "0936123456",
        segment: "Diamond",
        type: "Cá nhân",
        address: "Biệt thự liền kề 03, KĐT Gamuda Gardens, Hoàng Mai, Hà Nội",
        notes: "Phi công Vietnam Airlines. Thu nhập cao, ổn định. Ưu tiên tư vấn các gói bảo hiểm nhân thọ kết hợp đầu tư (ILP).",
        rm: "Trần Minh Hoàng",
        casaBal: 750000000,
        depositBal: 12000000000,
        loanBal: 4500000000,
        status: "Active",
        casaAccount: "19033322110099",
        depositAccount: "FD33445566",
        loanAccount: "LN33221155",
        interactions: [
            { type: "Gọi điện", date: "2026-05-24T16:00", content: "Hẹn gặp để giải thích chi tiết bảng minh họa quyền lợi gói bảo hiểm Manulife Gia Đình Là Điểm Tựa." }
        ]
    },
    {
        cif: "39485029",
        name: "Trần Ngọc Mai",
        email: "maitn.design@gmail.com",
        phone: "0977889900",
        segment: "Standard",
        type: "Cá nhân",
        address: "78 Hàng Đào, Quận Hoàn Kiếm, Hà Nội",
        notes: "Chủ cửa hàng thời trang tự thiết kế. Tài khoản biến động liên tục, đang tìm hiểu mở tài khoản số đẹp làm ăn kinh doanh.",
        rm: "Trần Minh Hoàng",
        casaBal: 180000000,
        depositBal: 200000000,
        loanBal: 0,
        status: "Inactive",
        casaAccount: "19035544332211",
        depositAccount: "FD55009911",
        loanAccount: "",
        interactions: [
            { type: "Zalo/Viber", date: "2026-05-10T14:00", content: "Tư vấn mở tài khoản VIP số đẹp trùng số điện thoại miễn phí phí quản lý tài khoản năm đầu." }
        ]
    }
];

const INITIAL_TRANSACTIONS = [
    {
        id: "TX2026052501",
        cif: "92837415",
        name: "Nguyễn Văn Hùng",
        type: "Chuyển tiền",
        account: "19039988776655",
        amount: 15000000000,
        date: "2026-05-25T10:45",
        status: "Thành công",
        description: "Chuyển khoản nộp tiền đăng ký mua Trái phiếu VIP09 Techcom Securities (TCBS)"
    },
    {
        id: "TX2026052502",
        cif: "28475812",
        name: "Phạm Kim Chi",
        type: "Tiết kiệm",
        account: "FD98745678",
        amount: 5000000000,
        date: "2026-05-25T09:15",
        status: "Thành công",
        description: "Mở sổ tiết kiệm trực tuyến tích lũy an dưỡng VIP hạn 12 tháng"
    },
    {
        id: "TX2026052401",
        cif: "83940124",
        name: "Công ty Cổ phần Đầu tư Minh Phát",
        type: "Giải ngân",
        account: "LN48723984",
        amount: 8000000000,
        date: "2026-05-24T14:30",
        status: "Thành công",
        description: "Giải ngân đợt 2 theo khế ước vay mua máy in offset 8 màu công nghiệp"
    },
    {
        id: "TX2026052402",
        cif: "48201934",
        name: "Hoàng Văn Tuấn",
        type: "Chuyển tiền",
        account: "19033322110099",
        amount: 120000000,
        date: "2026-05-24T16:45",
        status: "Thành công",
        description: "Nộp phí bảo hiểm nhân thọ định kỳ năm thứ 2 gói Legacy Gia Đình Thịnh Vượng"
    },
    {
        id: "TX2026052301",
        cif: "18293048",
        name: "Trần Thị Lan Anh",
        type: "Tiết kiệm",
        account: "FD88223344",
        amount: 1000000000,
        date: "2026-05-23T11:00",
        status: "Thành công",
        description: "Tất toán sổ tiết kiệm kỳ hạn 6 tháng cũ, tái ký sổ mới kỳ hạn 12 tháng hưởng ưu đãi"
    },
    {
        id: "TX2026052201",
        cif: "73849102",
        name: "Công ty TNHH Thương mại & Dịch vụ An Bình",
        type: "Thu nợ",
        account: "LN66552211",
        amount: 500000000,
        date: "2026-05-22T08:30",
        status: "Thành công",
        description: "Trích tài khoản tự động thu nợ gốc định kỳ tháng 05 khoản vay lưu động"
    },
    {
        id: "TX2026052202",
        cif: "83940124",
        name: "Công ty Cổ phần Đầu tư Minh Phát",
        type: "Chuyển tiền",
        account: "19030045612398",
        amount: 2500000000,
        date: "2026-05-22T15:20",
        status: "Chờ duyệt",
        description: "Chuyển tiền thanh toán cho nhà thầu xây dựng nhà xưởng B2 tại KCN Phố Nối"
    },
    {
        id: "TX2026052001",
        cif: "56294810",
        name: "Lê Hoàng Nam",
        type: "Thu nợ",
        account: "LN11002233",
        amount: 12000000,
        date: "2026-05-20T10:15",
        status: "Thành công",
        description: "Thu nợ gốc và lãi vay tiêu dùng trả góp tháng 05"
    }
];

const INITIAL_TASKS = [
    {
        id: "TSK001",
        cif: "48201934",
        name: "Hoàng Văn Tuấn",
        title: "Tư vấn Bảo hiểm Manulife kết hợp đầu tư",
        stage: "Tư vấn",
        priority: "Cao",
        value: 150000000, // Phí đóng năm
        due: "2026-05-28",
        rm: "Trần Minh Hoàng",
        description: "Chuẩn bị bảng minh họa sản phẩm Legacy ưu tiên quyền lợi y tế nâng cao. Hẹn gặp ăn trưa thảo luận."
    },
    {
        id: "TSK002",
        cif: "83940124",
        name: "Công ty Cổ phần Đầu tư Minh Phát",
        title: "Ký hồ sơ giải ngân đợt 3 tín dụng nhà xưởng",
        stage: "Thẩm định",
        priority: "Cao",
        value: 5000000000,
        due: "2026-05-26",
        rm: "Trần Minh Hoàng",
        description: "Thu thập hóa đơn thanh toán xây lắp từ kế toán trưởng để hoàn thiện tờ trình giải ngân 5 tỷ VND."
    },
    {
        id: "TSK003",
        cif: "28475812",
        name: "Phạm Kim Chi",
        title: "Phát hành thẻ tín dụng Techcombank Visa Signature VIP",
        stage: "Hoàn thành",
        priority: "Trung bình",
        value: 0,
        due: "2026-05-25",
        rm: "Trần Minh Hoàng",
        description: "Thẻ đã được chi nhánh duyệt cấp hạn mức 500 triệu không cần chứng minh thu nhập bổ sung. Giao thẻ tận nhà."
    },
    {
        id: "TSK004",
        cif: "18293048",
        name: "Trần Thị Lan Anh",
        title: "Tư vấn phát hành thẻ tiết kiệm tích lũy cho con đi học",
        stage: "Tiếp cận",
        priority: "Thấp",
        value: 500000000,
        due: "2026-06-05",
        rm: "Trần Minh Hoàng",
        description: "Khách hàng muốn lập quỹ học tập cho con học cấp 3. Tư vấn tích lũy kỳ hạn gửi định kỳ hàng tháng."
    },
    {
        id: "TSK005",
        cif: "39485029",
        name: "Trần Ngọc Mai",
        title: "Liên hệ kích hoạt lại tài khoản và tư vấn TK số đẹp",
        stage: "Tiếp cận",
        priority: "Trung bình",
        value: 50000000,
        due: "2026-05-30",
        rm: "Trần Minh Hoàng",
        description: "Tài khoản hiện đang ở trạng thái Inactive do lâu ngày không có giao dịch. Gọi điện hướng dẫn đăng nhập app số đẹp để kích hoạt."
    }
];

// Helper to load/save to LocalStorage
const CRMData = {
    getCustomers: function() {
        if (!localStorage.getItem('crm_customers')) {
            localStorage.setItem('crm_customers', JSON.stringify(INITIAL_CUSTOMERS));
        }
        return JSON.parse(localStorage.getItem('crm_customers'));
    },
    
    saveCustomers: function(customers) {
        localStorage.setItem('crm_customers', JSON.stringify(customers));
        // Dispatch event so other modules know data changed
        window.dispatchEvent(new Event('crm-data-changed'));
    },
    
    getTransactions: function() {
        if (!localStorage.getItem('crm_transactions')) {
            localStorage.setItem('crm_transactions', JSON.stringify(INITIAL_TRANSACTIONS));
        }
        return JSON.parse(localStorage.getItem('crm_transactions'));
    },
    
    saveTransactions: function(transactions) {
        localStorage.setItem('crm_transactions', JSON.stringify(transactions));
        window.dispatchEvent(new Event('crm-data-changed'));
    },
    
    getTasks: function() {
        if (!localStorage.getItem('crm_tasks')) {
            localStorage.setItem('crm_tasks', JSON.stringify(INITIAL_TASKS));
        }
        return JSON.parse(localStorage.getItem('crm_tasks'));
    },
    
    saveTasks: function(tasks) {
        localStorage.setItem('crm_tasks', JSON.stringify(tasks));
        window.dispatchEvent(new Event('crm-data-changed'));
    },
    
    // Core helper operations
    addCustomer: function(customer) {
        const customers = this.getCustomers();
        customers.unshift(customer);
        this.saveCustomers(customers);
    },
    
    updateCustomer: function(updatedCust) {
        const customers = this.getCustomers();
        const idx = customers.findIndex(c => c.cif === updatedCust.cif);
        if (idx !== -1) {
            // Keep existing transactions history and specific sub-fields if not modified
            const original = customers[idx];
            customers[idx] = {
                ...original,
                ...updatedCust,
                // Keep original arrays unless overwritten
                interactions: updatedCust.interactions || original.interactions || []
            };
            this.saveCustomers(customers);
            return true;
        }
        return false;
    },
    
    deleteCustomer: function(cif) {
        const customers = this.getCustomers();
        const filtered = customers.filter(c => c.cif !== cif);
        this.saveCustomers(filtered);
        
        // Also delete transactions associated with this CIF to keep integrity (optional but clean)
        const transactions = this.getTransactions().filter(t => t.cif !== cif);
        this.saveTransactions(transactions);
        
        // Also delete associated tasks
        const tasks = this.getTasks().filter(t => t.cif !== cif);
        this.saveTasks(tasks);
    },
    
    addTransaction: function(tx) {
        const transactions = this.getTransactions();
        transactions.unshift(tx);
        this.saveTransactions(transactions);
        
        // Update customer balances depending on transaction type
        const customers = this.getCustomers();
        const custIdx = customers.findIndex(c => c.cif === tx.cif);
        if (custIdx !== -1) {
            const customer = customers[custIdx];
            const amount = parseFloat(tx.amount);
            
            if (tx.status === "Thành công") {
                if (tx.type === "Tiết kiệm") {
                    customer.depositBal += amount;
                    customer.casaBal = Math.max(0, customer.casaBal - amount); // assume transfer from CASA to Savings
                } else if (tx.type === "Chuyển tiền") {
                    customer.casaBal = Math.max(0, customer.casaBal - amount);
                } else if (tx.type === "Giải ngân") {
                    customer.loanBal += amount;
                    customer.casaBal += amount; // funds deposited into CASA
                } else if (tx.type === "Thu nợ") {
                    customer.loanBal = Math.max(0, customer.loanBal - amount);
                    customer.casaBal = Math.max(0, customer.casaBal - amount);
                }
                
                // Add interaction log
                customer.interactions.unshift({
                    type: "Giao dịch",
                    date: tx.date,
                    content: `Phát sinh giao dịch ${tx.type} trị giá ${amount.toLocaleString('vi-VN')} VND. Nội dung: ${tx.description}`
                });
                
                this.saveCustomers(customers);
            }
        }
    },
    
    addTask: function(task) {
        const tasks = this.getTasks();
        tasks.unshift(task);
        this.saveTasks(tasks);
    },
    
    updateTaskStage: function(taskId, newStage) {
        const tasks = this.getTasks();
        const idx = tasks.findIndex(t => t.id === taskId);
        if (idx !== -1) {
            tasks[idx].stage = newStage;
            this.saveTasks(tasks);
            return true;
        }
        return false;
    },
    
    updateTask: function(updatedTask) {
        const tasks = this.getTasks();
        const idx = tasks.findIndex(t => t.id === updatedTask.id);
        if (idx !== -1) {
            tasks[idx] = { ...tasks[idx], ...updatedTask };
            this.saveTasks(tasks);
            return true;
        }
        return false;
    },
    
    deleteTask: function(taskId) {
        const tasks = this.getTasks();
        const filtered = tasks.filter(t => t.id !== taskId);
        this.saveTasks(filtered);
    }
};

// Expose globally
window.CRMData = CRMData;
