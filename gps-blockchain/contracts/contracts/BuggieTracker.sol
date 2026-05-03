// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract BuggieTracker {
    struct Buggie {
        string buggieId;
        string name;
        string licensePlate;
        string driver;
        string capacity;
        string vehicleType; // electric
        string status;      // active / maintenance / inactive
        int256 latitude;    // stored as value * 1e6 (fixed-point)
        int256 longitude;
        uint256 speed;
        uint256 lastUpdate;
        bool exists;
    }

    address public owner;
    mapping(string => Buggie) private buggies;
    string[] private buggieIds;

    event BuggieRegistered(string indexed buggieId, string name, uint256 timestamp);
    event LocationUpdated(string indexed buggieId, int256 latitude, int256 longitude, uint256 speed, uint256 timestamp);
    event StatusUpdated(string indexed buggieId, string status, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    modifier buggieExists(string memory buggieId) {
        require(buggies[buggieId].exists, "Buggie not found");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // Register a new buggie (admin only)
    function registerBuggie(
        string memory buggieId,
        string memory name,
        string memory licensePlate,
        string memory driver,
        string memory capacity,
        string memory vehicleType
    ) external onlyOwner {
        require(!buggies[buggieId].exists, "Buggie already registered");
        require(bytes(buggieId).length > 0, "buggieId required");

        buggies[buggieId] = Buggie({
            buggieId: buggieId,
            name: name,
            licensePlate: licensePlate,
            driver: driver,
            capacity: capacity,
            vehicleType: vehicleType,
            status: "active",
            latitude: 327357000,  // 32.7357 * 1e7
            longitude: 748693000, // 74.8693 * 1e7
            speed: 0,
            lastUpdate: block.timestamp,
            exists: true
        });

        buggieIds.push(buggieId);
        emit BuggieRegistered(buggieId, name, block.timestamp);
    }

    // ESP32 / backend updates location
    function updateLocation(
        string memory buggieId,
        int256 latitude,
        int256 longitude,
        uint256 speed,
        string memory status
    ) external buggieExists(buggieId) {
        Buggie storage b = buggies[buggieId];
        b.latitude = latitude;
        b.longitude = longitude;
        b.speed = speed;
        if (bytes(status).length > 0) {
            b.status = status;
        }
        b.lastUpdate = block.timestamp;
        emit LocationUpdated(buggieId, latitude, longitude, speed, block.timestamp);
    }

    // Update status only
    function updateStatus(string memory buggieId, string memory status)
        external
        onlyOwner
        buggieExists(buggieId)
    {
        buggies[buggieId].status = status;
        buggies[buggieId].lastUpdate = block.timestamp;
        emit StatusUpdated(buggieId, status, block.timestamp);
    }

    // Delete a buggie (admin only)
    function deleteBuggie(string memory buggieId) external onlyOwner buggieExists(buggieId) {
        buggies[buggieId].exists = false;
        // Remove from array
        for (uint256 i = 0; i < buggieIds.length; i++) {
            if (keccak256(bytes(buggieIds[i])) == keccak256(bytes(buggieId))) {
                buggieIds[i] = buggieIds[buggieIds.length - 1];
                buggieIds.pop();
                break;
            }
        }
    }

    // Get a single buggie by ID
    function getBuggie(string memory buggieId)
        external
        view
        buggieExists(buggieId)
        returns (Buggie memory)
    {
        return buggies[buggieId];
    }

    // Get all registered buggie IDs
    function getAllBuggieIds() external view returns (string[] memory) {
        return buggieIds;
    }

    // Get count of buggies
    function getBuggieCount() external view returns (uint256) {
        return buggieIds.length;
    }
}
