const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token symbol", function () {
  it("returns the initialized symbol", async function () {
    const token = await ethers.deployContract("Token");
    await token.waitForDeployment();

    expect(await token.symbol()).to.equal("MHT");
  });
});
