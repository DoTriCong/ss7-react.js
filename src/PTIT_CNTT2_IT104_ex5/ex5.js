"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    uerName;
    password;
    isLogin;
    role;
    constructor(id, uerName, password, isLogin, role) {
        this.id = id;
        this.uerName = uerName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login() {
        console.log("Dang nhap thanh cong");
    }
    logout() {
        if (this.isLogin) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        }
    }
}
class userAcc extends Account {
    status;
    constructor(id, userName, password, role, status) {
        super(id, userName, password, false, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}
const user1 = new userAcc("001", "cong123", "123456", "user", "active");
const user2 = new userAcc("002", "banUser", "abcdef", "user", "banned");
console.log(" Kiểm tra user1:");
user1.login();
user1.logout();
console.log("\n Kiểm tra user2:");
user2.login();
user2.logout();
//# sourceMappingURL=ex5.js.map