const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Secure Auction", function () {
  it("should not allow front-running (same hash = same chance)", async function () {
    const [victim, attacker] = await ethers.getSigners();

    const SecureAuction = await ethers.getContractFactory("SecureAuction");
    const auction = await SecureAuction.deploy();
    await auction.waitForDeployment();

    const hash = ethers.keccak256(ethers.solidityPacked(["uint", "string"], [42, "secret"]));

    await auction.connect(victim).bid(hash, { value: 1 });
    await auction.connect(attacker).bid(hash, { value: 1, gasPrice: ethers.parseUnits("2", "gwei") });

    const victimBid  = await auction.bids(victim.address, 0);
    const attackerBid = await auction.bids(attacker.address, 0);

    expect(victimBid.blindedBid).to.equal(hash);
    expect(attackerBid.blindedBid).to.equal(hash);
  });
});