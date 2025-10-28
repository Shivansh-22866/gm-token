// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract GmToken is ERC20 {
    uint256 public constant DAILY_REWARD = 1 * 10**18; // 1 token
    
    mapping(address => uint256) public lastGmTime;
    mapping(address => uint256) public gmCount;
    
    address[] public gmAddresses;
    mapping(address => bool) private hasGmed;
    
    event GmSaid(address indexed user, uint256 timestamp, uint256 totalGms);
    
    constructor() ERC20("Good Morning Token", "GM") {}
    
    function sayGm() external {
        require(
            block.timestamp >= lastGmTime[msg.sender] + 1 days,
            "Already said gm today! Come back tomorrow :)"
        );
        
        // Track first time users
        if (gmCount[msg.sender] == 0) {
            gmAddresses.push(msg.sender);
            hasGmed[msg.sender] = true;
        }
        
        lastGmTime[msg.sender] = block.timestamp;
        gmCount[msg.sender]++;
        
        _mint(msg.sender, DAILY_REWARD);
        
        emit GmSaid(msg.sender, block.timestamp, gmCount[msg.sender]);
    }
    
    function canSayGm(address user) external view returns (bool) {
        return block.timestamp >= lastGmTime[user] + 1 days;
    }
    
    function getLeaderboard() external view returns (address[] memory, uint256[] memory) {
        uint256 length = gmAddresses.length;
        address[] memory addresses = new address[](length);
        uint256[] memory counts = new uint256[](length);
        
        // Simple bubble sort for leaderboard (fine for small lists)
        for (uint256 i = 0; i < length; i++) {
            addresses[i] = gmAddresses[i];
            counts[i] = gmCount[gmAddresses[i]];
        }
        
        for (uint256 i = 0; i < length; i++) {
            for (uint256 j = i + 1; j < length; j++) {
                if (counts[j] > counts[i]) {
                    // Swap counts
                    uint256 tempCount = counts[i];
                    counts[i] = counts[j];
                    counts[j] = tempCount;
                    
                    // Swap addresses
                    address tempAddr = addresses[i];
                    addresses[i] = addresses[j];
                    addresses[j] = tempAddr;
                }
            }
        }
        
        return (addresses, counts);
    }
    
    function getTotalGmers() external view returns (uint256) {
        return gmAddresses.length;
    }
}