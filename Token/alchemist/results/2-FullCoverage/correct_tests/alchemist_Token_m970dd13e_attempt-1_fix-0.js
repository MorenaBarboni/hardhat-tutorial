const { expect } = require("chai");

describe("Token contract", function () {
  it("adds transfers to the recipient's existing balance", async function () {
    const [owner, recipient] = await ethers.getSigners();
    const token = await ethers.deployContract("Token");
    await token.waitForDeployment();

    await token.transfer(recipient.address, 10);

    await expect(token.transfer(recipient.address, 7))
      .to.changeTokenBalances(token, [owner, recipient], [-7, 7]);
  });
});
