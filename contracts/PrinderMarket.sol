// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./SCEMScoring.sol";

/**
 * @title PrinderMarket
 * @dev Prediction market with parimutuel payout and GenLayer resolution.
 */
contract PrinderMarket is ReentrancyGuard, Ownable {
    enum MarketStatus { PENDING, RESOLVING, RESOLVED, CANCELLED }
    enum Outcome { PENDING, SIDE_A, SIDE_B, UNDETERMINED }

    struct MarketInfo {
        string question;
        string sideA;
        string sideB;
        string evidenceUrl;
        uint256 endTime;
        MarketStatus status;
        Outcome winner;
    }

    IERC20 public immutable bettingToken;
    MarketInfo public market;
    
    uint256 public totalAmountA;
    uint256 public totalAmountB;
    mapping(address => uint256) public betsA;
    mapping(address => uint256) public betsB;
    mapping(address => bool) public hasClaimed;

    uint256 public constant FEE_BPS = 100; // 1% fee
    address public factory;

    event BetPlaced(address indexed user, Outcome side, uint256 amount);
    event MarketResolved(Outcome winner);
    event WinningsClaimed(address indexed user, uint256 amount);

    constructor(
        address _bettingToken,
        string memory _question,
        string memory _sideA,
        string memory _sideB,
        string memory _evidenceUrl,
        uint256 _duration,
        address _factory
    ) Ownable(msg.sender) {
        bettingToken = IERC20(_bettingToken);
        market.question = _question;
        market.sideA = _sideA;
        market.sideB = _sideB;
        market.evidenceUrl = _evidenceUrl;
        market.endTime = block.timestamp + _duration;
        market.status = MarketStatus.PENDING;
        factory = _factory;
    }

    function placeBet(Outcome _side, uint256 _amount) external nonReentrant {
        require(market.status == MarketStatus.PENDING, "Market not active");
        require(block.timestamp < market.endTime, "Market ended");
        require(_side == Outcome.SIDE_A || _side == Outcome.SIDE_B, "Invalid side");
        require(_amount > 0, "Amount must be > 0");

        bettingToken.transferFrom(msg.sender, address(this), _amount);

        if (_side == Outcome.SIDE_A) {
            betsA[msg.sender] += _amount;
            totalAmountA += _amount;
        } else {
            betsB[msg.sender] += _amount;
            totalAmountB += _amount;
        }

        emit BetPlaced(msg.sender, _side, _amount);
    }

    /**
     * @dev Called by the Factory/Bridge upon GenLayer resolution.
     */
    function resolve(Outcome _winner) external {
        require(msg.sender == factory || msg.sender == owner(), "Unauthorized");
        require(market.status == MarketStatus.PENDING || market.status == MarketStatus.RESOLVING, "Already resolved");
        
        market.winner = _winner;
        market.status = MarketStatus.RESOLVED;

        emit MarketResolved(_winner);
    }

    function claim() external nonReentrant {
        require(market.status == MarketStatus.RESOLVED, "Market not resolved");
        require(!hasClaimed[msg.sender], "Already claimed");

        uint256 payout = 0;
        uint256 fee = 0;

        if (market.winner == Outcome.SIDE_A) {
            require(betsA[msg.sender] > 0, "No winning bet");
            uint256 totalPool = totalAmountA + totalAmountB;
            payout = (betsA[msg.sender] * totalPool) / totalAmountA;
        } else if (market.winner == Outcome.SIDE_B) {
            require(betsB[msg.sender] > 0, "No winning bet");
            uint256 totalPool = totalAmountA + totalAmountB;
            payout = (betsB[msg.sender] * totalPool) / totalAmountB;
        } else if (market.winner == Outcome.UNDETERMINED) {
            // Refund
            payout = betsA[msg.sender] + betsB[msg.sender];
        }

        require(payout > 0, "Nothing to claim");
        
        hasClaimed[msg.sender] = true;
        
        // Apply fee if it's a win (not a refund)
        if (market.winner != Outcome.UNDETERMINED) {
            fee = (payout * FEE_BPS) / 10000;
            payout -= fee;
            bettingToken.transfer(owner(), fee);
        }

        bettingToken.transfer(msg.sender, payout);
        emit WinningsClaimed(msg.sender, payout);
    }

    function getMarketData() external view returns (MarketInfo memory) {
        return market;
    }

    function getPools() external view returns (uint256, uint256) {
        return (totalAmountA, totalAmountB);
    }
}
