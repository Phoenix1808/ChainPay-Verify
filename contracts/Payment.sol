
//SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;
contract Payment{
    event PaymentReceived(address indexed from, uint256 amount);
    function pay() external payable{
        require(msg.value>0,"Send Some Eth");
        emit PaymentReceived(msg.sender, msg.value);
    }
}