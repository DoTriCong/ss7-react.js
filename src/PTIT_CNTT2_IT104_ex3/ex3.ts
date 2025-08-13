abstract class Animal {
  public name: string;
  constructor(name: string) {
    this.name = name;
  }

  abstract makeNoise(): void;
  public printName(): void {
    console.log(`Ten dong vat: ${this.name}`);
  }
}

class Cat extends Animal {
  public makeNoise(): void {
    console.log("meo meo");
  }
}

class Dog extends Animal {
  public makeNoise(): void {
    console.log("gau gau");
  }
}
const cat = new Cat("Meo Mun");
const dog = new Dog("Cho Vang");
cat.printName();     
cat.makeNoise();    
dog.printName();     
dog.makeNoise();    
