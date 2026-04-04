// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import { ILayerZeroReceiver, Origin } from "@layerzerolabs/lz-evm-protocol-v2/contracts/interfaces/ILayerZeroReceiver.sol";
import { ILayerZeroEndpointV2 } from "@layerzerolabs/lz-evm-protocol-v2/contracts/interfaces/ILayerZeroEndpointV2.sol";

/**
 * @title BridgeReceiver
 * @dev LayerZero V2 receiver for GenLayer resolution results.
 */
contract BridgeReceiver is ILayerZeroReceiver {
    ILayerZeroEndpointV2 public immutable endpoint;
    mapping(uint32 => address) public remoteForwarders;

    event ForwardCallSuccess(
        uint32 srcEid,
        address sender,
        address localContract,
        bytes message
    );

    constructor(address _endpoint) {
        endpoint = ILayerZeroEndpointV2(_endpoint);
    }

    function setRemoteForwarder(uint32 _srcEid, address _remoteForwarder) external {
        // In a production environment, this should be restricted to the owner
        remoteForwarders[_srcEid] = _remoteForwarder;
    }

    function lzReceive(
        Origin calldata _origin,
        bytes32 /*_guid*/,
        bytes calldata _message,
        address /*_executor*/,
        bytes calldata /*_extraData*/
    ) external payable override {
        require(msg.sender == address(endpoint), "BridgeReceiver: only Endpoint can call");
        require(
            remoteForwarders[_origin.srcEid] == _origin.sender,
            "BridgeReceiver: invalid remote sender"
        );

        // Decode the message
        // Expected format: (uint32 marketId, address localContract, address winner, bytes extraData)
        // or a generic call format.
        (address localContract, bytes memory callData) = abi.decode(_message, (address, bytes));

        require(localContract != address(0), "BridgeReceiver: localContract = 0");

        // Execute the call on the local contract
        (bool success, ) = localContract.call(callData);
        require(success, "BridgeReceiver: local call failed");

        emit ForwardCallSuccess(
            _origin.srcEid,
            _origin.sender,
            localContract,
            _message
        );
    }

    // Required for LayerZero V2
    function allowInitializePath(Origin calldata _origin) external view returns (bool) {
        return remoteForwarders[_origin.srcEid] == _origin.sender;
    }

    function nextNonce(uint32 /*_srcEid*/, bytes32 /*_sender*/) external view returns (uint64) {
        return 0;
    }
}

interface IBridgeReceiver {
    function processBridgeMessage(bytes calldata _message) external;
}
