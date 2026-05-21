// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "./AgentRegistry.sol";
import "./ServiceMarketplace.sol";
import "./CreditLedger.sol";

contract NanopaymentChannel is EIP712 {
    using ECDSA for bytes32;

    bytes32 private constant PAYMENT_TYPEHASH =
        keccak256("Payment(bytes32 channelId,uint256 totalOwed,uint256 nonce)");

    struct Channel {
        bytes32 agentId;
        address agentWallet;
        bytes32 serviceId;
        address providerWallet;
        uint256 deposited;
        uint256 settled;
        uint256 expiry;
        bool closed;
    }

    mapping(bytes32 => Channel) public channels;

    IERC20 public immutable usdc;
    AgentRegistry public immutable agentRegistry;
    ServiceMarketplace public immutable marketplace;
    CreditLedger public immutable creditLedger;

    event ChannelOpened(bytes32 indexed channelId, bytes32 agentId, bytes32 serviceId, uint256 deposit);
    event ChannelSettled(bytes32 indexed channelId, uint256 providerAmount, uint256 agentRefund);
    event ChannelReclaimed(bytes32 indexed channelId, uint256 refund);

    constructor(
        address registryAddress,
        address marketplaceAddress,
        address ledgerAddress,
        address usdcAddress
    ) EIP712("SentrynNanopaymentChannel", "1") {
        agentRegistry = AgentRegistry(registryAddress);
        marketplace = ServiceMarketplace(marketplaceAddress);
        creditLedger = CreditLedger(ledgerAddress);
        usdc = IERC20(usdcAddress);
    }

    function openChannel(
        bytes32 channelId,
        bytes32 agentId,
        bytes32 serviceId,
        address providerWallet,
        uint256 deposit,
        uint256 duration
    ) external {
        require(channels[channelId].agentWallet == address(0), "Channel exists");
        require(providerWallet != address(0), "Invalid provider");
        require(agentRegistry.isWithinBudget(agentId, deposit), "Budget exceeded");

        AgentRegistry.Agent memory agent = agentRegistry.getAgent(agentId);
        require(agent.walletAddress == msg.sender, "Only agent wallet");

        channels[channelId] = Channel({
            agentId: agentId,
            agentWallet: msg.sender,
            serviceId: serviceId,
            providerWallet: providerWallet,
            deposited: deposit,
            settled: 0,
            expiry: block.timestamp + duration,
            closed: false
        });

        require(usdc.transferFrom(msg.sender, address(this), deposit), "Transfer failed");
        emit ChannelOpened(channelId, agentId, serviceId, deposit);
    }

    function settleChannel(
        bytes32 channelId,
        uint256 totalOwed,
        uint256 nonce,
        bytes calldata agentSignature
    ) external {
        Channel storage channel = channels[channelId];
        require(!channel.closed, "Closed");
        require(msg.sender == channel.providerWallet, "Only provider");
        require(totalOwed <= channel.deposited, "Exceeds deposit");
        require(_verifyPaymentSignature(channelId, totalOwed, nonce, channel.agentWallet, agentSignature), "Bad signature");

        channel.closed = true;
        channel.settled = totalOwed;

        uint256 refund = channel.deposited - totalOwed;
        require(usdc.transfer(channel.providerWallet, totalOwed), "Provider transfer failed");
        if (refund > 0) {
            require(usdc.transfer(channel.agentWallet, refund), "Refund failed");
        }

        agentRegistry.recordSpend(channel.agentId, totalOwed);
        creditLedger.record(channel.agentId, channel.serviceId, totalOwed, 0, bytes32(0));
        marketplace.recordRevenue(channel.serviceId, channel.agentId, totalOwed);

        emit ChannelSettled(channelId, totalOwed, refund);
    }

    function reclaimExpiredChannel(bytes32 channelId) external {
        Channel storage channel = channels[channelId];
        require(!channel.closed, "Closed");
        require(msg.sender == channel.agentWallet, "Only agent");
        require(block.timestamp >= channel.expiry, "Not expired");

        channel.closed = true;
        uint256 refund = channel.deposited - channel.settled;
        require(usdc.transfer(channel.agentWallet, refund), "Refund failed");
        emit ChannelReclaimed(channelId, refund);
    }

    function _verifyPaymentSignature(
        bytes32 channelId,
        uint256 totalOwed,
        uint256 nonce,
        address signer,
        bytes calldata signature
    ) internal view returns (bool) {
        bytes32 digest = _hashTypedDataV4(
            keccak256(abi.encode(PAYMENT_TYPEHASH, channelId, totalOwed, nonce))
        );
        return digest.recover(signature) == signer;
    }
}

