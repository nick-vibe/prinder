// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "./PrinderMarket.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title PrinderFactory
 * @dev Factory for creating Prinder prediction markets.
 */
contract PrinderFactory is Ownable {
    address public bettingToken;
    address public bridgeReceiver;
    address[] public allMarkets;

    mapping(address => bool) public isMarket;

    event MarketCreated(
        address indexed marketAddress,
        string question,
        string sideA,
        string sideB,
        uint256 endTime
    );

    constructor(address _bettingToken) Ownable(msg.sender) {
        bettingToken = _bettingToken;
    }

    function setBridgeReceiver(address _bridgeReceiver) external onlyOwner {
        bridgeReceiver = _bridgeReceiver;
    }

    /**
     * @dev Creates a new Prinder prediction market.
     */
    function createMarket(
        string memory _question,
        string memory _sideA,
        string memory _sideB,
        string memory _evidenceUrl,
        uint256 _duration
    ) external returns (address) {
        PrinderMarket newMarket = new PrinderMarket(
            bettingToken,
            _question,
            _sideA,
            _sideB,
            _evidenceUrl,
            _duration,
            address(this)
        );

        address marketAddress = address(newMarket);
        allMarkets.push(marketAddress);
        isMarket[marketAddress] = true;

        // Transfer ownership to the factory creator (or keep it under factory control)
        newMarket.transferOwnership(msg.sender);

        emit MarketCreated(
            marketAddress,
            _question,
            _sideA,
            _sideB,
            block.timestamp + _duration
        );

        return marketAddress;
    }

    /**
     * @dev Routes resolution from BridgeReceiver to the specific market.
     * This is called by the Bridge service or BridgeReceiver.
     */
    function resolveMarket(address _market, PrinderMarket.Outcome _winner) external {
        require(msg.sender == bridgeReceiver || msg.sender == owner(), "Unauthorized");
        require(isMarket[_market], "Invalid market");

        PrinderMarket(_market).resolve(_winner);
    }

    function getMarkets() external view returns (address[] memory) {
        return allMarkets;
    }

    function getMarketCount() external view returns (uint256) {
        return allMarkets.length;
    }
}
