// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./Authorized.sol";

contract AgentRegistry is Authorized {
    struct Agent {
        address owner;
        address walletAddress;
        uint256 budgetCeiling;
        uint256 totalSpent;
        bool active;
        string metadataURI;
    }

    mapping(bytes32 => Agent) public agents;

    event AgentRegistered(bytes32 indexed agentId, address owner, address walletAddress);
    event AgentDeactivated(bytes32 indexed agentId);
    event SpendRecorded(bytes32 indexed agentId, uint256 amount);

    constructor(address initialOwner) Authorized(initialOwner) {}

    function registerAgent(
        bytes32 agentId,
        address walletAddress,
        uint256 budgetCeiling,
        string calldata metadataURI
    ) external {
        require(agents[agentId].owner == address(0), "Agent exists");
        require(walletAddress != address(0), "Invalid wallet");

        agents[agentId] = Agent({
            owner: msg.sender,
            walletAddress: walletAddress,
            budgetCeiling: budgetCeiling,
            totalSpent: 0,
            active: true,
            metadataURI: metadataURI
        });

        emit AgentRegistered(agentId, msg.sender, walletAddress);
    }

    function deactivateAgent(bytes32 agentId) external {
        Agent storage agent = agents[agentId];
        require(agent.owner == msg.sender, "Not owner");
        agent.active = false;
        emit AgentDeactivated(agentId);
    }

    function recordSpend(bytes32 agentId, uint256 amount) external onlyAuthorized {
        Agent storage agent = agents[agentId];
        require(agent.active, "Inactive agent");
        require(agent.owner != address(0), "Unknown agent");
        require(agent.totalSpent + amount <= agent.budgetCeiling, "Budget exceeded");

        agent.totalSpent += amount;
        emit SpendRecorded(agentId, amount);
    }

    function isWithinBudget(bytes32 agentId, uint256 amount) external view returns (bool) {
        Agent storage agent = agents[agentId];
        return agent.active && agent.totalSpent + amount <= agent.budgetCeiling;
    }

    function getAgent(bytes32 agentId) external view returns (Agent memory) {
        return agents[agentId];
    }
}

