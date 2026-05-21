// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./AgentRegistry.sol";
import "./ServiceMarketplace.sol";
import "./CreditLedger.sol";

contract AgentEscrow {
    enum DealStatus {
        Pending,
        Delivered,
        Released,
        Disputed,
        Refunded
    }

    struct EscrowDeal {
        bytes32 agentId;
        address agentWallet;
        bytes32 serviceId;
        address providerWallet;
        uint256 amount;
        bytes32 deliverableHash;
        DealStatus status;
        uint256 createdAt;
        uint256 releaseAfter;
    }

    mapping(bytes32 => EscrowDeal) public deals;

    IERC20 public immutable usdc;
    AgentRegistry public immutable agentRegistry;
    ServiceMarketplace public immutable marketplace;
    CreditLedger public immutable creditLedger;

    event DealCreated(bytes32 indexed dealId, bytes32 agentId, bytes32 serviceId, uint256 amount);
    event DeliverableSubmitted(bytes32 indexed dealId, bytes32 deliverableHash);
    event DealReleased(bytes32 indexed dealId);
    event DealDisputed(bytes32 indexed dealId);

    constructor(
        address registryAddress,
        address marketplaceAddress,
        address ledgerAddress,
        address usdcAddress
    ) {
        agentRegistry = AgentRegistry(registryAddress);
        marketplace = ServiceMarketplace(marketplaceAddress);
        creditLedger = CreditLedger(ledgerAddress);
        usdc = IERC20(usdcAddress);
    }

    function createDeal(
        bytes32 dealId,
        bytes32 agentId,
        bytes32 serviceId,
        address providerWallet,
        uint256 amount
    ) external {
        require(deals[dealId].agentWallet == address(0), "Deal exists");
        require(agentRegistry.isWithinBudget(agentId, amount), "Budget exceeded");

        AgentRegistry.Agent memory agent = agentRegistry.getAgent(agentId);
        require(agent.walletAddress == msg.sender, "Only agent wallet");

        deals[dealId] = EscrowDeal({
            agentId: agentId,
            agentWallet: msg.sender,
            serviceId: serviceId,
            providerWallet: providerWallet,
            amount: amount,
            deliverableHash: bytes32(0),
            status: DealStatus.Pending,
            createdAt: block.timestamp,
            releaseAfter: block.timestamp + 1 days
        });

        require(usdc.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        emit DealCreated(dealId, agentId, serviceId, amount);
    }

    function submitDeliverable(bytes32 dealId, bytes32 deliverableHash) external {
        EscrowDeal storage deal = deals[dealId];
        require(msg.sender == deal.providerWallet, "Only provider");
        require(deal.status == DealStatus.Pending, "Invalid status");
        deal.deliverableHash = deliverableHash;
        deal.status = DealStatus.Delivered;
        emit DeliverableSubmitted(dealId, deliverableHash);
    }

    function releaseFunds(bytes32 dealId) external {
        EscrowDeal storage deal = deals[dealId];
        require(msg.sender == deal.agentWallet, "Only agent");
        require(deal.status == DealStatus.Delivered, "Not delivered");
        _release(dealId, deal);
    }

    function disputeDeal(bytes32 dealId) external {
        EscrowDeal storage deal = deals[dealId];
        require(msg.sender == deal.agentWallet, "Only agent");
        require(block.timestamp < deal.releaseAfter, "Window passed");
        require(deal.status == DealStatus.Delivered || deal.status == DealStatus.Pending, "Invalid status");
        deal.status = DealStatus.Disputed;
        require(usdc.transfer(deal.agentWallet, deal.amount), "Refund failed");
        emit DealDisputed(dealId);
    }

    function autoRelease(bytes32 dealId) external {
        EscrowDeal storage deal = deals[dealId];
        require(block.timestamp >= deal.releaseAfter, "Too early");
        require(deal.status == DealStatus.Delivered, "Not deliverable");
        _release(dealId, deal);
    }

    function _release(bytes32 dealId, EscrowDeal storage deal) internal {
        deal.status = DealStatus.Released;
        require(usdc.transfer(deal.providerWallet, deal.amount), "Payout failed");
        agentRegistry.recordSpend(deal.agentId, deal.amount);
        creditLedger.record(deal.agentId, deal.serviceId, deal.amount, 1, bytes32(0));
        marketplace.recordRevenue(deal.serviceId, deal.agentId, deal.amount);
        emit DealReleased(dealId);
    }
}

