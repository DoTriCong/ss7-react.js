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
      console.log("Đăng nhập thành công");
    } else if (this.status === "banned") {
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
