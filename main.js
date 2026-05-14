// Giả lập một tác vụ rất nặng làm đơ trình duyệt
        for(let i = 0; i < 1000000000; i++) {}
        // LỖI LOGIC TƯƠNG TÁC: Chưa xử lý trường hợp người dùng bấm Cancel (trả về null)
        let playerName = prompt("Chào mừng đến với HeroQuest! Nhập tên của bạn:");

        while (true) {
            if (playerName === "") {
                alert("Tên không được để trống. Vui lòng nhập lại.");
                playerName = prompt("Chào mừng đến với HeroQuest! Nhập tên của bạn:");
            } else if (playerName === null) {
                alert("Bạn đã hủy nhập tên. Vui lòng nhập lại.");
                playerName = prompt("Chào mừng đến với HeroQuest! Nhập tên của bạn:");
            } else {
            alert("Chào " + playerName);
            break;
        }
        } 
        let isAdult = confirm("Bạn đã đủ 18 tuổi chưa?");
            while (true) {
            if (isAdult == true) {
            alert("Chúc bạn chơi game vui vẻ!");
            break;
        } else if (isAdult == false) {
            alert("Bạn chưa đủ tuổi!"); 
        }
        }