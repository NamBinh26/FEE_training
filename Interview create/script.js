/* global $ */
$(document).ready(function () {

    // ==========================================================
    // CHỨC NĂNG CHÍNH: ĐIỀU HƯỚNG GIỮA CÁC TRANG QUA THANH NAVBAR
    // ==========================================================
    $('.navbar-nav .nav-link').click(function (e) {
        e.preventDefault(); // Ngăn hành vi tải lại trang mặc định của thẻ <a>

        // 1. Cập nhật trạng thái hiển thị Active trên thanh Navbar
        $('.navbar-nav .nav-link').removeClass('active');
        $(this).addClass('active');

        // 2. Ẩn tất cả nội dung các trang đang có
        $('.poll-page-content').addClass('d-none');

        // 3. Kiểm tra ID nút vừa click để hiển thị chính xác trang mong muốn
        let targetMenuId = $(this).attr('id');
        
        if (targetMenuId === 'nav-vote') {
            $('#page-vote').removeClass('d-none');
        } else if (targetMenuId === 'nav-create') {
            $('#page-create').removeClass('d-none');
        } else if (targetMenuId === 'nav-list') {
            $('#page-list').removeClass('d-none');
        }
    });

    // ==========================================================
    // CÁC SỰ KIỆN LOGIC PHỤ TRỢ (Dành cho form tương tác)
    // ==========================================================

    // Xử lý nút [Retain] tại màn hình Vote
    $('#form-vote').submit(function (e) {
        e.preventDefault();
        alert('Your vote has been saved successfully!');
    });

    // Xử lý nút cộng (+) thêm phương án trả lời ở màn hình Create
    $('#btn-append-answer').click(function () {
        let textAns = $('#inputAnswer').val().trim();
        if (textAns !== '') {
            alert('Added option: "' + textAns + '"');
            $('#inputAnswer').val(''); // Đưa ô nhập về trống rỗng
        } else {
            alert('Please type an answer text first.');
        }
    });

    // Xử lý nút [+ Add question] ở màn hình Create
    $('#btn-append-question').click(function () {
        let textQuest = $('#inputQuestion').val().trim();
        if (textQuest !== '') {
            alert('Question added successfully to the poll structure.');
            $('#inputQuestion').val('');
            $('#checkMandatory').prop('checked', false);
            $('#checkMultiple').prop('checked', false);
        } else {
            alert('Please fill out the question text field.');
        }
    });

    // Xử lý nút [Retain] tại màn hình Create toàn bộ Poll
    $('#form-create').submit(function (e) {
        e.preventDefault();
        let nameOfPoll = $('#inputPollName').val().trim();
        alert('The Interview/Poll "' + nameOfPoll + '" has been compiled successfully!');
        $('#form-create')[0].reset(); // Xóa sạch dữ liệu trên form
    });
});