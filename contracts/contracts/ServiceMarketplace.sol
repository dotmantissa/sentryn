// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./Authorized.sol";

contract ServiceMarketplace is Authorized {
    enum PricingModel {
        PerCall,
        PerSecond,
        FlatFee,
        PerMB
    }

    struct ServiceListing {
        address provider;
        string name;
        string description;
        string endpointURL;
        PricingModel model;
        uint256 unitPrice;
        bool active;
        uint256 totalRevenue;
    }

    mapping(bytes32 => ServiceListing) public listings;
    bytes32[] public allListingIds;

    event ServiceListed(bytes32 indexed serviceId, address provider, string name);
    event ServicePurchased(bytes32 indexed serviceId, bytes32 indexed agentId, uint256 amount);

    constructor(address initialOwner) Authorized(initialOwner) {}

    function listService(
        bytes32 serviceId,
        string calldata name,
        string calldata description,
        string calldata endpointURL,
        PricingModel model,
        uint256 unitPrice
    ) external {
        require(listings[serviceId].provider == address(0), "Service exists");
        listings[serviceId] = ServiceListing({
            provider: msg.sender,
            name: name,
            description: description,
            endpointURL: endpointURL,
            model: model,
            unitPrice: unitPrice,
            active: true,
            totalRevenue: 0
        });
        allListingIds.push(serviceId);
        emit ServiceListed(serviceId, msg.sender, name);
    }

    function getAllListings() external view returns (bytes32[] memory) {
        return allListingIds;
    }

    function getListingDetails(bytes32 serviceId) external view returns (ServiceListing memory) {
        return listings[serviceId];
    }

    function recordRevenue(bytes32 serviceId, bytes32 agentId, uint256 amount) external onlyAuthorized {
        ServiceListing storage listing = listings[serviceId];
        require(listing.provider != address(0), "Unknown service");
        listing.totalRevenue += amount;
        emit ServicePurchased(serviceId, agentId, amount);
    }
}
