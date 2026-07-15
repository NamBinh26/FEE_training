//------------------------------------------------------------------------
//Dạng 1: Tự động tính toán / Điền giá trị khi chọn Radio/Checkbox/Select
//------------------------------------------------------------------------

$('input[name="reType"]').change(function() {
    let type = $(this).val();
    let years = 0;
    if (type === "Social Housing") years = 5;
    else if (type === "Low-Income Apartments") years = 10;
    
    $('#transferYears').val(years); // Điền vào ô input
});

//------------------------------------------------------------------------
//Dạng 2: Chặn Form Reload và Kiểm tra trống (Validation)
//------------------------------------------------------------------------

$('#projectForm').submit(function(e) {
    e.preventDefault(); // Câu lệnh sống còn, không có là mất hết dữ liệu bảng!
    
    let isValid = true;
    $('.error-msg').hide().text(''); // Reset lỗi cũ

    // Kiểm tra trống text input
    let name = $('#projectName').val().trim();
    if (name === "") {
        $('#err-projectName').text("Không được để trống").show();
        isValid = false;
    }

//------------------------------------------------------------------------
//Dạng 3: Kiểm tra định dạng bằng Regex (Tên, Mã, Email)
//------------------------------------------------------------------------

    if (!/^[a-zA-ZÀ-ỹ\s]+$/.test(name)) {
    $('#err-projectName').text("Tên chỉ được chứa chữ và khoảng trắng").show();
    isValid = false;
}

//------------------------------------------------------------------------
//Dạng 4: Thêm dòng mới vào bảng (Append) & Định dạng số
//------------------------------------------------------------------------

if (isValid) {
    $('.no-data-row').remove(); // Xóa dòng "Chưa có dữ liệu" nếu có
    
    // Định dạng số có dấu phẩy hàng nghìn (Ví dụ: 15,000)
    let formattedPrice = Number(price).toLocaleString('en-US'); 

    let newRow = `
        <tr class="data-row" data-type="${type}">
            <td>${name}</td>
            <td>${formattedPrice}</td>
        </tr>
    `;
    $('#projectTable tbody').append(newRow);
    $('#projectForm')[0].reset(); // Xóa sạch dữ liệu form để nhập phát mới
}

//------------------------------------------------------------------------
//Dạng 5: Bộ lọc danh sách (Filter)
//------------------------------------------------------------------------

$('#filterType').change(function() {
    let selected = $(this).val();
    if (selected === "All") {
        $('.data-row').show();
    } else {
        $('.data-row').each(function() {
            let rowType = $(this).attr('data-type');
            if (rowType === selected) { $(this).show(); } 
            else { $(this).hide(); }
        });
    }
});