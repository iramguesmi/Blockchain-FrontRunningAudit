// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SecureAuction {
    struct Bid {
        bytes32 blindedBid;
        uint deposit;
    }

    mapping(address => Bid[]) public bids;

    // Phase 1 : soumission (hash)
    function bid(bytes32 _blindedBid) external payable {
        bids[msg.sender].push(Bid({
            blindedBid: _blindedBid,
            deposit: msg.value
        }));
    }
}