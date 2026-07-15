// Tạo mảng chứa sẵn dữ liệu ban đầu khớp ảnh mẫu
let students = [
    {
        fullName: "Nguyen Van An",
        gender: "Nam",
        dob: "2003-08-10",
        khoi: "Khối 12",
        lop: "12A",
        scoreToan: "8.00",
        scoreLy: "7.50",
        scoreHoa: "9.00"
    },
    {
        fullName: "Nguyen Thi Minh Anh",
        gender: "Nữ",
        dob: "2003-12-22",
        khoi: "Khối 11",
        lop: "11A",
        scoreToan: "6.25",
        scoreLy: "7.00",
        scoreHoa: "8.50"
    }
];

// Bản đồ map dữ liệu khối và lớp học đồng bộ với thuộc tính value HTML
const classesData = {
    "Khối 10": ["10A", "10B"],
    "Khối 11": ["11A", "11B"],
    "Khối 12": ["12A", "12B"]
};

// Đổ dữ liệu lớp học một cách chính xác khi chuyển đổi Khối lớp
document.getElementById('khoi').addEventListener('change', function() {
    const selectedKhoi = this.value;
    const lopSelect = document.getElementById('lop');
    lopSelect.innerHTML = '<option value="">Chọn lớp học ...</option>';
    
    if(selectedKhoi && classesData[selectedKhoi]) {
        classesData[selectedKhoi].forEach(lop => {
            let option = document.createElement('option');
            option.value = lop;
            option.textContent = lop;
            lopSelect.appendChild(option);
        });
    }
});

function clearErrors() {
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = "");
}

// Xử lý kiểm tra tính hợp lệ dữ liệu toàn diện (Validate)
function validateForm(isSearch = false) {
    clearErrors();
    let isValid = true;

    if (isSearch) {
        const searchName = document.getElementById('searchName').value.trim();
        const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂÂÊÔƠƯưăâêôơưáàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵ\s]+$/;
        if (!searchName) {
            document.getElementById('err-search').textContent = "Vui lòng nhập tên tìm kiếm.";
            isValid = false;
        } else if (!nameRegex.test(searchName)) {
            document.getElementById('err-search').textContent = "Tên tìm kiếm chỉ chứa ký tự chữ cái alphabet.";
            isValid = false;
        }
        return isValid;
    }

    const fullName = document.getElementById('fullName').value.trim();
    const dob = document.getElementById('dob').value;
    const khoi = document.getElementById('khoi').value;
    const lop = document.getElementById('lop').value;
    const scoreToan = document.getElementById('scoreToan').value.trim();
    const scoreLy = document.getElementById('scoreLy').value.trim();
    const scoreHoa = document.getElementById('scoreHoa').value.trim();

    const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂÂÊÔƠƯưăâêôơưáàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵ\s]+$/;
    if (!fullName) {
        document.getElementById('err-fullName').textContent = "Họ tên không được bỏ trống.";
        isValid = false;
    } else if (!nameRegex.test(fullName)) {
        document.getElementById('err-fullName').textContent = "Họ tên chỉ chứa các ký tự alphabet.";
        isValid = false;
    }

    if (!dob) {
        document.getElementById('err-dob').textContent = "Vui lòng chọn ngày sinh.";
        isValid = false;
    } else if (new Date(dob) >= new Date()) {
        document.getElementById('err-dob').textContent = "Ngày sinh phải nhỏ hơn ngày hiện tại.";
        isValid = false;
    }

    if (!khoi) { document.getElementById('err-khoi').textContent = "Vui lòng chọn khối lớp."; isValid = false; }
    if (!lop) { document.getElementById('err-lop').textContent = "Vui lòng chọn lớp học."; isValid = false; }

    const scoreRegex = /^(10(\.0{1,2})?|[0-9](\.[0-9]{1,2})?)$/;
    if (!scoreToan) { document.getElementById('err-scoreToan').textContent = "Điểm trống."; isValid = false; } 
    else if (!scoreRegex.test(scoreToan)) { document.getElementById('err-scoreToan').textContent = "Nhập số từ 0-10 (tối đa 2 số thập phân)."; isValid = false; }

    if (!scoreLy) { document.getElementById('err-scoreLy').textContent = "Điểm trống."; isValid = false; } 
    else if (!scoreRegex.test(scoreLy)) { document.getElementById('err-scoreLy').textContent = "Nhập số từ 0-10 (tối đa 2 số thập phân)."; isValid = false; }

    if (!scoreHoa) { document.getElementById('err-scoreHoa').textContent = "Điểm trống."; isValid = false; } 
    else if (!scoreRegex.test(scoreHoa)) { document.getElementById('err-scoreHoa').textContent = "Nhập số từ 0-10 (tối đa 2 số thập phân)."; isValid = false; }

    return isValid;
}

function formatDate(dateString) {
    if(!dateString) return "";
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
}

function calculateGPA(t, l, h) {
    let avg = (parseFloat(t) + parseFloat(l) + parseFloat(h)) / 3;
    return avg.toFixed(2);
}

// Render dữ liệu mảng học sinh ra bảng hiển thị HTML
function renderTable(dataRender = students) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = "";

    dataRender.forEach((student, index) => {
        let gpa = calculateGPA(student.scoreToan, student.scoreLy, student.scoreHoa);
        
        let displayToan = parseFloat(student.scoreToan);
        let displayLy = parseFloat(student.scoreLy);
        let displayHoa = parseFloat(student.scoreHoa);

        // Chuyển định dạng chữ hiển thị từ "Khối 12" thành số "12" trên bảng cho gọn gàng đúng mẫu
        let splitKhoi = student.khoi.replace("Khối ", "");

        let row = `
            <tr>
                <td>${index + 1}</td>
                <td class="text-left font-weight-bold" style="color: #495057;">${student.fullName}</td>
                <td>${student.gender}</td>
                <td>${formatDate(student.dob)}</td>
                <td>${splitKhoi}</td>
                <td>${student.lop}</td>
                <td>${displayToan}</td>
                <td>${displayLy}</td>
                <td>${displayHoa}</td>
                <td class="font-weight-bold text-secondary">${gpa}</td>
                <td>
                    <button type="button" class="btn-action-edit mr-1" onclick="editStudent(${index})">
                        <i class="far fa-edit"></i>
                    </button>
                    <button type="button" class="btn-action-delete" onclick="deleteStudent(${index})">
                        <i class="far fa-trash-alt"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    // Cập nhật giá trị chân trang thống kê số học sinh theo từng khối
    document.getElementById('countK10').textContent = students.filter(s => s.khoi === "Khối 10").length;
    document.getElementById('countK11').textContent = students.filter(s => s.khoi === "Khối 11").length;
    document.getElementById('countK12').textContent = students.filter(s => s.khoi === "Khối 12").length;
}

// Xử lý sự kiện khi ấn nút Lưu thông tin / Cập nhật thông tin
document.getElementById('btnAction').addEventListener('click', function() {
    if (!validateForm()) return;

    const editIndex = parseInt(document.getElementById('editIndex').value);
    const studentData = {
        fullName: document.getElementById('fullName').value.trim(),
        gender: document.querySelector('input[name="gender"]:checked').value,
        dob: document.getElementById('dob').value,
        khoi: document.getElementById('khoi').value,
        lop: document.getElementById('lop').value,
        scoreToan: parseFloat(document.getElementById('scoreToan').value).toFixed(2),
        scoreLy: parseFloat(document.getElementById('scoreLy').value).toFixed(2),
        scoreHoa: parseFloat(document.getElementById('scoreHoa').value).toFixed(2)
    };

    if (editIndex === -1) {
        students.push(studentData);
    } else {
        students[editIndex] = studentData;
        document.getElementById('editIndex').value = "-1";
        this.textContent = "Lưu thông tin";
    }

    renderTable();
    document.getElementById('studentForm').reset();
    document.getElementById('lop').innerHTML = '<option value="">Chọn lớp học ...</option>';
    document.getElementById('genderNam').checked = true;
});

// Chức năng Sửa thông tin (Edit Row)
function editStudent(index) {
    const student = students[index];

    document.getElementById('fullName').value = student.fullName;
    document.getElementById('dob').value = student.dob;
    document.getElementById('khoi').value = student.khoi;
    
    // Ép kích hoạt sự kiện thay đổi để render chuẩn danh sách lớp tương ứng học sinh đó
    document.getElementById('khoi').dispatchEvent(new Event('change'));
    document.getElementById('lop').value = student.lop;
    
    document.getElementById('scoreToan').value = parseFloat(student.scoreToan);
    document.getElementById('scoreLy').value = parseFloat(student.scoreLy);
    document.getElementById('scoreHoa').value = parseFloat(student.scoreHoa);

    if (student.gender === "Nam") document.getElementById('genderNam').checked = true;
    else if (student.gender === "Nữ") document.getElementById('genderNu').checked = true;
    else document.getElementById('genderKhac').checked = true;

    document.getElementById('editIndex').value = index;
    document.getElementById('btnAction').textContent = "Cập nhật thông tin";
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Chức năng Xóa dòng thông tin (Delete Row)
function deleteStudent(index) {
    if (confirm("Bạn có chắc muốn xóa Row thông tin này không?")) {
        students.splice(index, 1);
        renderTable();
        document.getElementById('studentForm').reset();
        document.getElementById('editIndex').value = "-1";
        document.getElementById('btnAction').textContent = "Lưu thông tin";
        document.getElementById('genderNam').checked = true;
    }
}

// Chức năng Lọc tìm kiếm học sinh (Search)
document.getElementById('btnSearch').addEventListener('click', function() {
    if (!validateForm(true)) return;
    const searchValue = document.getElementById('searchName').value.trim().toLowerCase();
    const filtered = students.filter(student => 
        student.fullName.toLowerCase().includes(searchValue)
    );
    renderTable(filtered);
});

// Khởi chạy vẽ bảng lần đầu khi nạp trang
renderTable();