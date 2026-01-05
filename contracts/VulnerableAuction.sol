// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract VulnerableAuction {
    address public highestBidder;
    uint    public highestBid;

    function bid() external payable {
        require(msg.value > highestBid, "Bid too low");
        highestBidder = msg.sender;
        highestBid    = msg.value;
    }
}