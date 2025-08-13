class Account{
    public id: string;
    public uerName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;
    constructor(id: string, uerName: string, password: string, isLogin: boolean, role: string){
        this.id = id;
        this.uerName = uerName;
        this.password = password
        this.isLogin = isLogin;
        this.role = role;
    }
 public login (): void{
    console.log("Dang nhap thanh cong");
 }
 public logout (): void{
    if(this.isLogin){
    console.log("Dang xuat thanh cong");
    this.isLogin = false;   
    }
 }
}
class userAcc extends Account {
    
  public status: "active" | "banned";

  constructor(
    id: string,
    userName: string,
    password: string,
    role: string,
    status: "active" | "banned"
  ) {
    super(id, userName, password, false, role);
    this.status = status;
  }
  public override login(): void {
    if (this.status === "active") {
      this.isLogin = true;
      console.log("Dang nhap thanh cong");
    } else if (this.status === "banned") {
      console.log("Tai khoan da bi khoa");
    }
  }
}
class adminAcc extends Account {
  constructor(id: string, userName: string, password: string) {
    super(id, userName, password, false, "admin");
  }
  public banUser(user: userAcc): void {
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
