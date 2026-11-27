const { expect } = require("chai");

describe("Token contract", function () {
  it("Should return the initialized token name", async function () {
    const token = await ethers.deployContract("Token");
    await token.waitForDeployment();

    expect(await token.name()).to.equal("My Hardhat Token");
  });
});
