

$(document).ready(function () {
    let projectCount = 0;

    // ... code tiếp theo
    // --- YÊU CẦU A: Thay đổi số năm theo loại Bất động sản ---
    $('input[name="reType"]').change(function () {
        let selectedType = $(this).val();
        let years = 0;

        if (selectedType === "Social Housing") {
            years = 5;
        } else if (selectedType === "Low-Income Apartments") {
            years = 10;
        } else if (selectedType === "Luxury Apartments") {
            years = 2;
        }

        $('#transferYears').val(years);
        $('#err-reType').text('').hide(); // Xóa lỗi chọn loại nếu có
    });

    // --- YÊU CẦU B & C: Validation và Thêm dữ liệu khi nhấn [Save] ---
    $('#projectForm').submit(function (e) {
        e.preventDefault(); // Ngăn load lại trang khi submit form

        // 1. Reset tất cả thông báo lỗi trước đó
        $('.error-msg').text('').hide();
        let isValid = true;

        // 2. Lấy dữ liệu từ các ô input
        let name = $('#projectName').val().trim();
        let investor = $('#investor').val().trim();
        let address = $('#address').val().trim();
        let constDateVal = $('#constDate').val();
        let compDateVal = $('#compDate').val();
        let area = $('#area').val().trim();
        let price = $('#price').val().trim();
        let floors = $('#floors').val().trim();
        let status = $('#status').val();
        let reType = $('input[name="reType"]:checked').val();
        let years = $('#transferYears').val();

        // Biểu thức chính quy: Chỉ chấp nhận chữ cái alphabet và khoảng trắng
        // Hỗ trợ cả tiếng Việt có dấu
        let alphabetRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂÂÊÔƠỨỨỬỮỰẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăâêôơứứửữựấầẩẫậắằẳẵặẹẻẽềềểẾỆỂỨÝỲÝỶỸửữựýỳỷỹ\s]+$/;

        // --- VALIDATION DETAILS ---

        // Kiểm tra Project Name
        if (name === "") {
            showError('projectName', 'Project Name cannot be empty.');
        } else if (!alphabetRegex.test(name)) {
            showError('projectName', 'Project Name must contain alphabet characters and spaces only.');
        } else if (name.length > 50) {
            showError('projectName', 'Maximum length is 50 characters.');
        }

        // Kiểm tra Investor
        if (investor === "") {
            showError('investor', 'Investor cannot be empty.');
        } else if (!alphabetRegex.test(investor)) {
            showError('investor', 'Investor must contain alphabet characters and spaces only.');
        } else if (investor.length > 50) {
            showError('investor', 'Maximum length is 50 characters.');
        }

        // Kiểm tra Address
        if (address === "") {
            showError('address', 'Address cannot be empty.');
        } else if (!alphabetRegex.test(address)) {
            showError('address', 'Address must contain alphabet characters and spaces only.');
        } else if (address.length > 50) {
            showError('address', 'Maximum length is 50 characters.');
        }

        // Kiểm tra Construction & Completion Date
        if (constDateVal === "") {
            showError('constDate', 'Construction Date cannot be empty.');
        }
        if (compDateVal === "") {
            showError('compDate', 'Completion Date cannot be empty.');
        }

        if (constDateVal !== "" && compDateVal !== "") {
            let cDate = new Date(constDateVal);
            let mDate = new Date(compDateVal);
            
            // Tính toán khoảng cách năm chính xác
            let yearDiff = mDate.getFullYear() - cDate.getFullYear();
            
            // Điều chỉnh nếu chưa đủ tháng/ngày trong năm đó
            if (mDate.getMonth() < cDate.getMonth() || 
               (mDate.getMonth() === cDate.getMonth() && mDate.getDate() < cDate.getDate())) {
                yearDiff--;
            }

            if (yearDiff < 2) {
                showError('compDate', 'Completion Date must be at least 2 years after the Construction Date.');
            }
        }

        // Kiểm tra Construction Area
        if (area === "") {
            showError('area', 'Construction Area cannot be empty.');
        } else {
            let areaNum = Number(area);
            if (!Number.isInteger(areaNum) || area.includes('.')) {
                showError('area', 'Construction Area must be an integer value.');
            } else if (areaNum <= 10000 || areaNum >= 100000) {
                showError('area', 'Input must be greater than 10,000 and less than 100,000.');
            }
        }

        // Kiểm tra Sale Price
        if (price === "") {
            showError('price', 'Sale Price cannot be empty.');
        } else {
            let priceNum = Number(price);
            if (!Number.isInteger(priceNum) || price.includes('.')) {
                showError('price', 'Sale Price must be an integer value.');
            } else if (priceNum <= 5000000 || priceNum > 50000000) {
                showError('price', 'Input must be greater than 5,000,000 and not exceed 50,000,000.');
            }
        }

        // Kiểm tra Number of Floors
        if (floors === "") {
            showError('floors', 'Number of floors cannot be empty.');
        } else {
            let floorNum = Number(floors);
            if (!Number.isInteger(floorNum) || floors.includes('.')) {
                showError('floors', 'Number of floors must be an integer value.');
            } else if (floorNum <= 5 || floorNum >= 10) {
                showError('floors', 'Input must be greater than 5 and less than 10.');
            }
        }

        // Kiểm tra Project Status
        if (status === "") {
            showError('status', 'Must select a Project Status other than the first Option.');
        }

        // Kiểm tra Real Estate Type (Radio Button)
        if (!reType) {
            $('#err-reType').text('Please select a Real Estate Type.').show();
            isValid = false;
        }


        // --- NẾU HỢP LỆ THÌ THỰC HIỆN THÊM VÀO BẢNG ---
        if (isValid) {
            projectCount++;
            
            // Xóa dòng "No data" nếu đây là bản ghi đầu tiên
            $('.no-data-row').remove();

            // Định dạng số có dấu phẩy phân tách hàng nghìn (Yêu cầu hiển thị)
            let formattedArea = Number(area).toLocaleString('en-US');
            let formattedPrice = Number(price).toLocaleString('en-US');

            // Định dạng lại hiển thị ngày tháng (Tùy chọn cho đẹp)
            let fConstDate = formatDateDisplay(constDateVal);
            let fCompDate = formatDateDisplay(compDateVal);

            // Tạo chuỗi HTML dòng mới
            let newRow = `
                <tr class="project-row" data-type="${reType}">
                    <td>${projectCount}</td>
                    <td>${name}</td>
                    <td>${investor}</td>
                    <td>${address}</td>
                    <td>${fConstDate}</td>
                    <td>${fCompDate}</td>
                    <td>${formattedArea}</td>
                    <td class="row-type">${reType}</td>
                    <td><span class="badge badge-info">${status}</span></td>
                    <td>${formattedPrice}</td>
                    <td>${years}</td>
                </tr>
            `;

            // Thêm dòng mới vào cuối bảng
            $('#projectTable tbody').append(newRow);

            // Reset form và ô số năm sau khi lưu thành công
            $('#projectForm')[0].reset();
            $('#transferYears').val('');
            
            alert('Project saved successfully!');
            
            // Kích hoạt lại bộ lọc nếu người dùng đang chọn bộ lọc cụ thể
            $('#filterType').trigger('change');
        }

        // Hàm cục bộ giúp bật hiển thị lỗi nhanh
        function showError(fieldId, message) {
            $(`#err-${fieldId}`).text(message).show();
            isValid = false;
        }
    });

    // --- YÊU CẦU D: Bộ lọc hiển thị bảng bằng SelectBox ---
    $('#filterType').change(function () {
        let filterValue = $(this).val();

        if (filterValue === "All") {
            $('.project-row').show(); // Hiện tất cả dòng
        } else {
            $('.project-row').each(function () {
                let rowType = $(this).attr('data-type');
                if (rowType === filterValue) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        }
    });

    // Hàm phụ trợ định dạng ngày YYYY-MM-DD sang DD/MM/YYYY cho dễ nhìn
    function formatDateDisplay(dateString) {
        if(!dateString) return "";
        let parts = dateString.split('-');
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
});