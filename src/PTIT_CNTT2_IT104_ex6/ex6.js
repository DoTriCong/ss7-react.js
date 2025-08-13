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
            console.log("Dang nhap thanh cong");
        }
        else if (this.status === "banned") {
            console.log("Tai khoan da bi khoa");
        }
    }
}
class adminAcc extends Account {
    constructor(id, userName, password) {
        super(id, userName, password, false, "admin");
    }
    banUser(user) {
        user.status = "banned";
        console.log(`Tai khoan ${user.uerName} da bi khoa`);
    }
}
const user1 = new userAcc("U001", "cong123", "123456", "user", "active");
const admin1 = new adminAcc("A001", "admin01", "adminpass");
console.log(" Tang thai truoc khi bi xoa:");
user1.login();
console.log("\n Admin thuc hien khoa tai khoan:");
admin1.banUser(user1);
console.log("\n kiem tra lai dang nhap sau khi bi khoa");
user1.login();
//# sourceMappingURL=ex6.js.map