const { expect } = require("chai");
const { ethers } = require("hardhat");
const {
  loadFixture,
} = require("@nomicfoundation/hardhat-toolbox/network-helpers");

describe("Token contract", function () {
  async function deployTokenFixture() {
    const [owner, addr1, addr2] = await ethers.getSigners();

    const token = await ethers.deployContract("Token");
    await token.waitForDeployment();

    return { token, owner, addr1, addr2 };
  }

  describe("Deployment", function () {

    it("Should mint exactly 1,000,000 tokens on deployment", async function () {
      const { token } = await loadFixture(deployTokenFixture);

      const totalSupply = await token.totalSupply();
      const expectedTotalSupply = 1_000_000n;

      expect(totalSupply).to.equal(expectedTotalSupply);
    });

    it("Should set the correct owner", async function () {
      const { token, owner } = await loadFixture(deployTokenFixture);

      expect(await token.owner()).to.equal(await owner.getAddress());
    });

    it("Should assign the total supply of tokens to the owner", async function () {
      const { token, owner } = await loadFixture(deployTokenFixture);

      const ownerAddress = await owner.getAddress();
      const ownerBalance = await token.balanceOf(ownerAddress);
      const totalSupply = await token.totalSupply();

      expect(ownerBalance).to.equal(totalSupply);
    });

    it("Should set the correct token name", async function () {
      const { token } = await loadFixture(deployTokenFixture);

      expect(await token.name()).to.equal("My Hardhat Token");
    });

    it("Should set the correct token symbol", async function () {
      const { token } = await loadFixture(deployTokenFixture);

      expect(await token.symbol()).to.equal("MHT");
    });
  });

  describe("Transactions", function () {
    it("Should transfer tokens between accounts", async function () {
      const { token, owner, addr1, addr2 } = await loadFixture(deployTokenFixture);

      // Transfer 30 tokens from owner to addr1
      await expect(token.transfer(await addr1.getAddress(), 30n)
      ).to.changeTokenBalances(
        token, [owner, addr1], [-30n, 30n]
      );

      // Transfer 10 tokens from owner to addr2
      await expect(token.transfer(await addr2.getAddress(), 10n)
      ).to.changeTokenBalances(
        token, [owner, addr2], [-10n, 10n]
      );

      // Transfer 30 tokens from addr1 to addr2
      await expect(token.connect(addr1).transfer(await addr2.getAddress(), 30n)
      ).to.changeTokenBalances(
        token, [addr1, addr2], [-30n, 30n]
      );

      // Verify final balances
      expect(await token.balanceOf(await addr1.getAddress())).to.equal(0n);
      expect(await token.balanceOf(await addr2.getAddress())).to.equal(40n);
    });

    it("Should emit Transfer events", async function () {
      const { token, owner, addr1, addr2 } = await loadFixture(deployTokenFixture);

      // Transfer 50 tokens from owner to addr1
      await expect(token.transfer(await addr1.getAddress(), 50n))
        .to.emit(token, "Transfer")
        .withArgs(await owner.getAddress(), await addr1.getAddress(), 50n);

      // Transfer 50 tokens from addr1 to addr2
      await expect(token.connect(addr1).transfer(await addr2.getAddress(), 50n))
        .to.emit(token, "Transfer")
        .withArgs(await addr1.getAddress(), await addr2.getAddress(), 50n);
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const { token, owner, addr1 } = await loadFixture(deployTokenFixture);

      const ownerAddress = await owner.getAddress();
      const initialOwnerBalance = await token.balanceOf(ownerAddress);

      // addr1 has no tokens, so the transfer should revert
      await expect(token.connect(addr1).transfer(ownerAddress, 1n)).to.be.revertedWith("Not enough tokens");

      // Verify that balances remain unchanged
      expect(await token.balanceOf(ownerAddress)).to.equal(initialOwnerBalance);
      expect(await token.balanceOf(await addr1.getAddress())).to.equal(0n);
    });
  });
});