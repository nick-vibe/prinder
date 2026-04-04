// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MockPRND is ERC20, Ownable {
    uint256 public constant MINT_LIMIT = 100 * 10**18; // 100 PRND
    uint256 public constant MINT_PERIOD = 24 hours;

    mapping(address => uint256) public lastMintTimestamp;
    mapping(address => uint256) public mintedInPeriod;

    constructor() ERC20("Prinder Token", "PRND") Ownable(msg.sender) {
        _mint(msg.sender, 1000000 * 10**18); // Mint 1M for deployer
    }

    function mint(address to, uint256 amount) public {
        _enforceRateLimit(to, amount);
        _mint(to, amount);
    }

    function _enforceRateLimit(address to, uint256 amount) internal {
        if (block.timestamp > lastMintTimestamp[to] + MINT_PERIOD) {
            lastMintTimestamp[to] = block.timestamp;
            mintedInPeriod[to] = 0;
        }
        
        require(
            mintedInPeriod[to] + amount <= MINT_LIMIT,
            "Exceeds 24h mint limit of 100 PRND"
        );
        mintedInPeriod[to] += amount;
    }

    function getNextMintToggle(address account) external view returns (uint256) {
        if (lastMintTimestamp[account] == 0) {
            return 0;
        }
        return lastMintTimestamp[account] + MINT_PERIOD;
    }

    function canMint(address account, uint256 amount) external view returns (bool) {
        if (block.timestamp > lastMintTimestamp[account] + MINT_PERIOD) {
            return amount <= MINT_LIMIT;
        }
        return mintedInPeriod[account] + amount <= MINT_LIMIT;
    }
}
