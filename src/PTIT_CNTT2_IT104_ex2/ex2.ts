class Vehicle{
    protected name: string;
    protected speed: number;
    protected id: string;
    constructor(name: string, speed: number, id: string)
    {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
public speedUp(): void {
    this.speed += 5;
    console.log(`${this.name} tăng tốc lên ${this.speed} km/h`);
}
  public slowDown(): void {
    this.speed = Math.max(0, this.speed - 5);
    console.log(`${this.name} giảm tốc còn ${this.speed} km/h`);
  }
   public showSpeed(): void {
    console.log(`Tốc độ hiện tại của ${this.name}: ${this.speed} km/h`);
  }
}

class Bicycle extends Vehicle {
    public gear: number;
  constructor(name: string, speed: number, id: string, gear: number) {
    super(name, speed, id);
    this.gear = gear;
  }
  showInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Speed: ${this.speed}`);
    console.log(`ID: ${this.id}`);
    console.log(`Gear: ${this.gear}`);
  }
}
const bike = new Bicycle("Xe đạp thể thao", 10, "BIKE001", 18);

bike.speedUp();    
bike.slowDown();   
bike.showSpeed();   
bike.showInfo();  