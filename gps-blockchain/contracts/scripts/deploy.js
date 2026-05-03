const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
    console.log("Deploying BuggieTracker...");

    const [deployer] = await hre.ethers.getSigners();
    console.log("Deployer address:", deployer.address);

    const BuggieTracker = await hre.ethers.getContractFactory("BuggieTracker");
    const tracker = await BuggieTracker.deploy();

    // Support for both ethers v5 and v6
    if (tracker.waitForDeployment) {
        await tracker.waitForDeployment();
    } else if (tracker.deployed) {
        await tracker.deployed();
    }

    const address = tracker.target || tracker.address;
    console.log(`\u2705 BuggieTracker deployed to: ${address}`);

    const artifactPath = path.join(
        __dirname,
        "../artifacts/contracts/BuggieTracker.sol/BuggieTracker.json"
    );
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

    const deployedInfo = {
        address,
        abi: artifact.abi,
        network: hre.network.name,
        deployedAt: new Date().toISOString(),
        deployerAddress: deployer.address,
        // Hardhat default account #0 key — local dev only!
        privateKey: "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    };

    const backendPath = path.join(__dirname, "../../backend/deployed.json");
    fs.mkdirSync(path.dirname(backendPath), { recursive: true });
    fs.writeFileSync(backendPath, JSON.stringify(deployedInfo, null, 2));
    console.log("\uD83D\uDCC4 Written to backend/deployed.json");

    const frontendPath = path.join(__dirname, "../../frontend/src/deployed.json");
    fs.mkdirSync(path.dirname(frontendPath), { recursive: true });
    fs.writeFileSync(frontendPath, JSON.stringify(deployedInfo, null, 2));
    console.log("\uD83D\uDCC4 Written to frontend/src/deployed.json");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
