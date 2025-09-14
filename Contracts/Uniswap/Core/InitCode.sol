// SPDX-License-Identifier: MIT
pragma solidity =0.5.16;
import "./UniswapV2Pair.sol";
contract InitCode {
    function get()pure public  returns (bytes32){
        bytes memory bytecode = type(UniswapV2Pair).creationCode;
        return keccak256(abi.encodePacked(bytecode));
    }
}