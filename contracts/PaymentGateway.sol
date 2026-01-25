//SPDX-License-Identifier: MIT

pragma solidity ^0.8.18;

contract PaymentGateway{
    event PaymentReceived(
        address indexed payer,
        uint256 amount,
        bytes32 indexed orderId
    );

    mapping(bytes32=>bool) public completedOrders;

    function pay(bytes32 orderId) external payable{
        require(msg.value>0, "Payment must be greater than zero");
        require(!completedOrders[orderId],"Order Already Paid");

        completedOrders[orderId]=true;
        emit PaymentReceived(msg.sender, msg.value, orderId);
    }
}