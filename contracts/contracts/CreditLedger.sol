// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./Authorized.sol";

contract CreditLedger is Authorized {
    struct LedgerEntry {
        bytes32 agentId;
        bytes32 serviceId;
        uint256 amount;
        uint8 txType;
        bytes32 txHashValue;
        uint256 timestamp;
    }

    mapping(bytes32 => LedgerEntry[]) private agentHistory;

    event EntryRecorded(bytes32 indexed agentId, uint256 indexed entryIndex, uint256 amount);

    constructor(address initialOwner) Authorized(initialOwner) {}

    function record(
        bytes32 agentId,
        bytes32 serviceId,
        uint256 amount,
        uint8 txType,
        bytes32 txHashValue
    ) external onlyAuthorized {
        agentHistory[agentId].push(
            LedgerEntry({
                agentId: agentId,
                serviceId: serviceId,
                amount: amount,
                txType: txType,
                txHashValue: txHashValue,
                timestamp: block.timestamp
            })
        );

        emit EntryRecorded(agentId, agentHistory[agentId].length - 1, amount);
    }

    function getHistory(bytes32 agentId) external view returns (LedgerEntry[] memory) {
        return agentHistory[agentId];
    }

    function getTotalSpend(bytes32 agentId) external view returns (uint256 total) {
        LedgerEntry[] memory history = agentHistory[agentId];
        for (uint256 i = 0; i < history.length; i++) {
            total += history[i].amount;
        }
    }

    function getSpendByService(bytes32 agentId, bytes32 serviceId) external view returns (uint256 total) {
        LedgerEntry[] memory history = agentHistory[agentId];
        for (uint256 i = 0; i < history.length; i++) {
            if (history[i].serviceId == serviceId) {
                total += history[i].amount;
            }
        }
    }
}

