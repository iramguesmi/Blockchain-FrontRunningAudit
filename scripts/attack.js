const { ethers } = require("hardhat");

async function main() {
  const [victim, attacker] = await ethers.getSigners();

  const Auction = await ethers.getContractFactory("VulnerableAuction");
  const auction = await Auction.deploy();
  await auction.waitForDeployment();
  const addr = await auction.getAddress();
  console.log("Contrat déployé à :", addr);

  await auction.connect(victim).bid({ value: ethers.parseEther("1") });
  console.log("Victime a enchéri 1 ETH");

  await auction.connect(attacker).bid({ value: ethers.parseEther("1.1"), gasPrice: ethers.parseUnits("2", "gwei") });
  console.log("Attaquant a sur-enchéri 1.1 ETH");

  const highestBid = await auction.highestBid();
  const highestBidder = await auction.highestBidder();
  console.log("Meilleure enchère :", ethers.formatEther(highestBid), "ETH");
  console.log("Adresse gagnante :", highestBidder);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});