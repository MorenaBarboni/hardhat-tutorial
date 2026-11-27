const { expect } = require("chai");

describe("Token transfer events", function () {
  it("emits Transfer with the sender, recipient, and amount", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const token = await ethers.deployContract("Token");
    await token.waitForDeployment();

    await expect(token.transfer(addr1.address, 10))
      .to.emit(token, "Transfer")
      .withArgs(owner.address, addr1.address, 10);
  });
});
