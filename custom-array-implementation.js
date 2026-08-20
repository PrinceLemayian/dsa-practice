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
    this.#shiftItemsLeft(index);
    return item;
  }

  shift() {
    if (this.length === 0) return undefined;
    const firstItem = this.data[0];
    this.#shiftItemsLeft(0);
    return firstItem;
  }

  unshift(...items) {
    for (let i = this.length - 1; i >= 0; i--) {
      this.data[i + items.length] = this.data[i];
    }
    for (let i = 0; i < items.length; i++) {
      this.data[i] = items[i];
    }
    this.length += items.length;
    return this.length;
  }

  insert(index, item) {
    if (index < 0 || index > this.length) return undefined;
    if (index === this.length) return this.push(item);
    this.#shiftItemsRight(index);
    this.data[index] = item;
    this.length++;
    return this.length;
  }

  #shiftItemsLeft(index) {
    for (let i = index; i < this.length - 1; i++) {
      this.data[i] = this.data[i + 1];
    }
    delete this.data[this.length - 1];
    this.length--;
  }

  #shiftItemsRight(index) {
    for (let i = this.length - 1; i >= index; i--) {
      this.data[i + 1] = this.data[i];
    }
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
