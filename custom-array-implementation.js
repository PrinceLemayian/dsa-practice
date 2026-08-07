class MyArray {
  constructor() {
    this.length = 0;
    this.data = {};
  }

  get(index) {
    if (index < 0 || index >= this.length) return undefined;
    return this.data[index];
  }

  push(...items) {
    for (let item of items) {
      this.data[this.length] = item;
      this.length++;
    }
    return this.length;
  }

  pop() {
    if (this.length === 0) return undefined;
    const lastItem = this.data[this.length - 1];
    delete this.data[this.length - 1];
    this.length--;
    return lastItem;
  }

  remove(index) {
    if (index < 0 || index >= this.length) return undefined;
    const item = this.data[index];
    this.#shiftItems(index);
    return item;
  }

  #shiftItems(index) {
    for (let i = index; i < this.length - 1; i++) {
      this.data[i] = this.data[i + 1];
    }
    delete this.data[this.length - 1];
    this.length--;
  }
}

const newArray = new MyArray();
newArray.push("hi");
newArray.push("you");
newArray.push("are");
newArray.push("nice");
newArray.push("!");
newArray.push("your", "name");
console.log(newArray);
