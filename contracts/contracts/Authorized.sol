// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

abstract contract Authorized is Ownable {
    mapping(address => bool) public authorized;

    event AuthorizationUpdated(address indexed account, bool allowed);

    modifier onlyAuthorized() {
        require(authorized[msg.sender], "Not authorized");
        _;
    }

    constructor(address initialOwner) Ownable(initialOwner) {}

    function grantAuthorization(address account) external onlyOwner {
        authorized[account] = true;
        emit AuthorizationUpdated(account, true);
    }

    function revokeAuthorization(address account) external onlyOwner {
        authorized[account] = false;
        emit AuthorizationUpdated(account, false);
    }
}

