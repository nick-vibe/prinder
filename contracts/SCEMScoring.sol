// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

/**
 * @title SCEMScoring
 * @dev Strictly Proper Scoring Rule (Quadratic Scoring Rule) library.
 * Designed to reward honest probability assessments in prediction markets.
 */
library SCEMScoring {
    /**
     * @dev Calculates the score for a specific outcome.
     * Score = 2*p - p^2 (where p is the probability assigned to the actual outcome)
     * To avoid floating point, we use integers scaled by 100 (0-100 representing 0-100%).
     * @param q The probability assigned to the actual outcome (0-100).
     * @param r The reference outcome (1 if won, 0 if lost).
     * @return The resulting score. Positive values are rewards, negative are penalties.
     */
    function calculateScore(int256 q, int256 r) internal pure returns (int256) {
        // Simple quadratic scoring rule: S(p, i) = 2p_i - sum(p_j^2)
        // For binary: S(p) = 2p - (p^2 + (1-p)^2) = 2p - p^2 - 1 + 2p - p^2 = 4p - 2p^2 - 1
        // But users often use: S(p, i) = 2p_i - p_i^2
        return 2 * q * r - q * q;
    }
}
