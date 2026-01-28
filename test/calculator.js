const { expect } = require("chai");
const calc = require("../app/calculator");

describe("Calculator Test Suite", () => {

  it("add(5,2) should return 7 (PASS)", () => {
    expect(calc.add(5, 2)).to.equal(7);
  });

  it("add(5,2) should return 8 (FAIL)", () => {
    expect(calc.add(5, 2)).to.equal(8);
  });

  it("sub(5,2) should return 3 (PASS)", () => {
    expect(calc.sub(5, 2)).to.equal(3);
  });

  it("sub(5,2) should return 5 (FAIL)", () => {
    expect(calc.sub(5, 2)).to.equal(5);
  });

  it("mul(5,2) should return 10 (PASS)", () => {
    expect(calc.mul(5, 2)).to.equal(10);
  });

  it("mul(5,2) should return 12 (FAIL)", () => {
    expect(calc.mul(5, 2)).to.equal(12);
  });

  it("div(10,2) should return 5 (PASS)", () => {
    expect(calc.div(10, 2)).to.equal(5);
  });

  it("div(10,2) should return 2 (FAIL)", () => {
    expect(calc.div(10, 2)).to.equal(2);
  });

});
