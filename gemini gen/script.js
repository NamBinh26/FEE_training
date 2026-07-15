/* global $ */
$(document).ready(function () {
    let bookingCount = 0;
    let currentEditRow = null; // Biến tủ dùng để lưu vết dòng đang được chọn để SỬA

    // 1. Bắt sự kiện đổi loại phòng để tự điền giá
    $('input[name="roomType"]').change(function () {
        let type = $(this).val();
        let price = 0;
        
        if (type === "Standard") price = 500000;
        else if (type === "Deluxe") price = 1000000;
        else if (type === "Suite") price = 2500000;

        $('#roomPrice').val(price);
        $('#err-roomType').text('').hide();
    });

    // 2. Submit Form (Xử lý cả 2 chế độ: THÊM MỚI và CẬP NHẬT)
    $('#bookingForm').submit(function (e) {
        e.preventDefault(); // CHẶN RELOAD TRANG

        $('.invalid-feedback-msg').text('').hide(); // Reset thông báo lỗi
        let isValid = true;

        // Lấy giá trị từ các ô input
        let name = $('#custName').val().trim();
        let phone = $('#custPhone').val().trim();
        let nights = $('#stayNights').val().trim();
        let price = $('#roomPrice').val();
        let roomType = $('input[name="roomType"]:checked').val();

        // Biểu thức Regex kiểm tra tên tiếng Việt và số điện thoại 10 số
        let nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂÂÊÔƠỨỨỬỮỰẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăâêôơứứửữựấẩẫậắằẳẵặẹẻẽềềểẾỆỂỨÝỲÝỶỸửữựýỳỷỹ\s]{1,50}$/;
        let phoneRegex = /^0\d{9}$/;

        // --- VALIDATION DATA ---
        if (name === "") {
            showError('custName', 'Họ và tên không được để trống.');
        } else if (!nameRegex.test(name)) {
            showError('custName', 'Tên chỉ chứa chữ cái và khoảng trắng (tối đa 50 ký tự).');
        }

        if (phone === "") {
            showError('custPhone', 'Số điện thoại không được để trống.');
        } else if (!phoneRegex.test(phone)) {
            showError('custPhone', 'Số điện thoại phải bắt đầu bằng số 0 và có đúng 10 chữ số.');
        }

        if (nights === "") {
            showError('stayNights', 'Số đêm ở không được để trống.');
        } else {
            let nightNum = Number(nights);
            if (!Number.isInteger(nightNum) || nights.includes('.')) {
                showError('stayNights', 'Số đêm ở phải là một số nguyên.');
            } else if (nightNum <= 0) {
                showError('stayNights', 'Số đêm ở phải lớn hơn 0.');
            }
        }

        if (!roomType) {
            $('#err-roomType').text('Vui lòng chọn một loại phòng.').show();
            isValid = false;
        }

        // --- XỬ LÝ KHI DỮ LIỆU HỢP LỆ ---
        if (isValid) {
            let totalMoney = Number(price) * Number(nights);

            // Định dạng tiền tệ dấu phẩy hàng nghìn
            let fPrice = Number(price).toLocaleString('en-US');
            let fTotal = totalMoney.toLocaleString('en-US');

            if (currentEditRow === null) {
                // =============== CHẾ ĐỘ 1: THÊM MỚI DÒNG DỮ LIỆU ===============
                bookingCount++;
                $('.no-data-row').remove(); // Xóa dòng trống "Chưa có lượt đặt phòng"

                // Tạo chuỗi HTML dòng mới (gắn kèm các data-* gốc để khi bấm Sửa dễ lấy ra)
               // Đoạn code append hàng mới trong file script.js của bạn phải chuẩn lớp class này:
            let rowHtml = `
    <tr class="booking-row" data-room="${roomType}" data-name="${name}" data-phone="${phone}" data-nights="${nights}">
        <td class="row-index">${bookingCount}</td>
        <td class="td-name">${name}</td>
        <td class="td-phone">${phone}</td>
        <td class="td-roomType">${roomType}</td>
        <td class="td-nights">${nights} đêm</td>
        <td class="td-price">${fPrice} VND</td>
        <td class="td-total font-weight-bold text-success">${fTotal} VND</td>
        <td>
            <button type="button" class="btn btn-edit mr-1">Sửa</button>
            <button type="button" class="btn btn-delete">Xóa</button>
        </td>
    </tr>
`;
                $('#bookingTable tbody').append(rowHtml);
                alert('Đặt phòng thành công!');
            } else {
                // =============== CHẾ ĐỘ 2: CẬP NHẬT DÒNG ĐANG SỬA ===============
                // Cập nhật lại các thuộc tính data-* trên thẻ <tr> của dòng đó
                currentEditRow.attr('data-room', roomType);
                currentEditRow.attr('data-name', name);
                currentEditRow.attr('data-phone', phone);
                currentEditRow.attr('data-nights', nights);

                // Ghi đè chữ hiển thị mới lên các ô <td> tương ứng
                currentEditRow.find('.td-name').text(name);
                currentEditRow.find('.td-phone').text(phone);
                currentEditRow.find('.td-roomType').text(roomType);
                currentEditRow.find('.td-nights').text(nights + " đêm");
                currentEditRow.find('.td-price').text(fPrice + " VND");
                currentEditRow.find('.td-total').text(fTotal + " VND");

                // Trả nút bấm về trạng thái ban đầu và xóa trạng thái lưu vết
                $('#btnSubmit').text('Xác nhận Đặt Phòng');
                currentEditRow = null; 
                alert('Cập nhật thông tin đặt phòng thành công!');
            }
            
            // Khôi phục form về trạng thái trống ban đầu
            $('#bookingForm')[0].reset();
            $('#roomPrice').val('');
            
            // Kích hoạt lại bộ lọc tự động phòng trường hợp đang xem bộ lọc riêng
            $('#filterRoomType').trigger('change');
        }

        function showError(id, msg) {
            $(`#err-${id}`).text(msg).show();
            isValid = false;
        }
    });

    // =========================================================================
    // 3. LOGIC CHỨC NĂNG SỬA (EDIT ACTION)
    // =========================================================================
    // Sử dụng kỹ thuật ủy quyền sự kiện (Event Delegation) vì các hàng được thêm động
    $(document).on('click', '.btn-edit', function () {
        // Tìm ngược lên thẻ <tr> gần nhất chứa nút vừa bấm
        let row = $(this).closest('.booking-row');
        currentEditRow = row; // Gán dòng này vào biến lưu vết toàn cục

        // Đọc lại các dữ liệu gốc đã lưu trong thuộc tính `data-*` của dòng
        let name = row.attr('data-name');
        let phone = row.attr('data-phone');
        let nights = row.attr('data-nights');
        let roomType = row.attr('data-room');

        // Điền ngược dữ liệu lên lại các ô nhập của Form
        $('#custName').val(name);
        $('#custPhone').val(phone);
        $('#stayNights').val(nights);
        
        // Tích chọn lại đúng nút Radio tương ứng
        $(`input[name="roomType"][value="${roomType}"]`).prop('checked', true).trigger('change');

        // Thay đổi chữ hiển thị của nút Submit thành "Cập nhật" để người dùng nhận diện
        $('#btnSubmit').text('Cập nhật Thông Tin');
        
        // Cuộn màn hình lên trên cùng để tiện chỉnh sửa form
        $('html, body').animate({ scrollTop: 0 }, 'fast');
    });

    // =========================================================================
    // 4. LOGIC CHỨC NĂNG XÓA (DELETE ACTION)
    // =========================================================================
    $(document).on('click', '.btn-delete', function () {
        if (confirm('Bạn có chắc chắn muốn xóa lượt đặt phòng này không?')) {
            let row = $(this).closest('.booking-row');
            row.remove(); // Xóa dòng ra khỏi cấu trúc HTML của bảng

            // CẬP NHẬT LẠI SỐ THỨ TỰ (#) CHO CÁC DÒNG CÒN LẠI TRÊN BẢNG
            bookingCount = 0;
            $('.booking-row').each(function () {
                bookingCount++;
                $(this).find('.row-index').text(bookingCount);
            });

            // Nếu sau khi xóa mà bảng không còn dòng dữ liệu nào, thì hiện lại dòng thông báo trống
            if ($('.booking-row').length === 0) {
                let emptyRow = `
                    <tr class="no-data-row">
                        <td colspan="8" class="text-center text-muted py-4">Chưa có lượt đặt phòng nào được đăng ký thành công.</td>
                    </tr>
                `;
                $('#bookingTable tbody').append(emptyRow);
            }
        }
    });

    // =========================================================================
    // 5. BỘ LỌC DANH SÁCH (FILTER)
    // =========================================================================
    $('#filterRoomType').change(function () {
        let selectedFilter = $(this).val();

        if (selectedFilter === "All") {
            $('.booking-row').show();
        } else {
            $('.booking-row').each(function () {
                let currentRoomType = $(this).attr('data-room');
                if (currentRoomType === selectedFilter) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        }
    });
});