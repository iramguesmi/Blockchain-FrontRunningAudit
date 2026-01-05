const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Front-Running Attack", function () {
  it("should let attacker win with higher gas price", async function () {
    const [victim, attacker] = await ethers.getSigners();

    const Auction = await ethers.getContractFactory("VulnerableAuction");
    const auction = await Auction.deploy();
    await auction.waitForDeployment();

    await auction.connect(victim).bid({ value: ethers.parseEther("1") });

    await auction.connect(attacker).bid({
      value: ethers.parseEther("1.1"),
      gasPrice: ethers.parseUnits("2", "gwei"),
    });

    const highestBid = await auction.highestBid();
    const highestBidder = await auction.highestBidder();

    expect(highestBid).to.equal(ethers.parseEther("1.1"));
    expect(highestBidder).to.equal(attacker.address);
  });
});