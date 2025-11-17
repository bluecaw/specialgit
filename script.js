
$(function () {
    // 今日の日付を取得して初期値に設定
    $('#datepicker').datepicker();
    var today = new Date(); var yyyy = today.getFullYear();
    var mm = ("0" + (today.getMonth() + 1)).slice(-2);
    var dd = ("0" + today.getDate()).slice(-2);
    $('#datepicker').val(yyyy + '/' + mm + '/' + dd);
});