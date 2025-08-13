abstract class Person{
    public name: string;
    constructor(name: string){
    this.name = name;
}
public displayInfo(): void{
 console.log(`Ten: ${this.name}`);
    }
}
class Student extends Person{
    public id: string;
    constructor(name: string, id: string){
        super(name);
        this.id = id;
    }
    public displayInfo(): void{
        super.displayInfo();
        console.log(`Ma sinh vien: ${this.id}`);
}
}
class Teacher extends Person{
    public subject: string;
    constructor(name: string, subject: string){
        super(name);
        this.subject = subject;
    }
public override displayInfo(): void {
    console.log(`Tên giáo viên: ${this.name}`);
    console.log(`Môn giảng dạy: ${this.subject}`);
  }
}
const student = new Student("Nguyễn Văn A", "SV001");
const teacher = new Teacher("Trần Thị B", "Toán");

student.displayInfo(); 
teacher.displayInfo();  