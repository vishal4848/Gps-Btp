require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { ethers } = require("ethers");
const deployed = require("./deployed.json");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to local Hardhat node
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL || "http://127.0.0.1:8545");
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contract = new ethers.Contract(deployed.address, deployed.abi, wallet);

// Simple in-memory cache to track the last TX hash for each vehicle for UI demo purposes
const txCache = {};

// ─── Helper: convert float lat/lng to int256 (×1e7) ─────────────────────────
const toChain = (val) => Math.round(parseFloat(val) * 1e7);
const fromChain = (val) => Number(val) / 1e7;

// ─── Helper: convert on-chain Buggie struct to plain object ──────────────────
function formatBuggie(b) {
    return {
        buggieId: b.buggieId,
        name: b.name,
        licensePlate: b.licensePlate,
        driver: b.driver,
        capacity: b.capacity,
        type: b.vehicleType,
        status: b.status,
        latitude: fromChain(b.latitude),
        longitude: fromChain(b.longitude),
        speed: Number(b.speed),
        lastUpdate: new Date(Number(b.lastUpdate) * 1000).toISOString(),
        lastTxHash: txCache[b.buggieId] || "Genesis"
    };
}

// ─── Routes ──────────────────────────────────────────────────────────────────

// Health check
app.get("/", (req, res) => res.send("🚀 GPS Blockchain backend running"));

// GET /api/config — fetch contract address
app.get("/api/config", (req, res) => {
    res.json({ success: true, contractAddress: deployed.address });
});

// GET /api/buggies — fetch all from chain
app.get("/api/buggies", async (req, res) => {
    try {
        const ids = await contract.getAllBuggieIds();
        const buggies = await Promise.all(
            ids.map(async (id) => {
                const b = await contract.getBuggie(id);
                return formatBuggie(b);
            })
        );
        res.json({ success: true, data: buggies });
    } catch (err) {
        console.error("GET /api/buggies error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/register — admin registers a new buggie
app.post("/api/register", async (req, res) => {
    try {
        const { buggieId, name, licensePlate, driver, capacity, type } = req.body;
        if (!buggieId || !name) {
            return res.status(400).json({ success: false, message: "buggieId and name required" });
        }
        const tx = await contract.registerBuggie(
            buggieId, name, licensePlate || "", driver || "",
            String(capacity || ""), type || "electric"
        );
        txCache[buggieId] = tx.hash;
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    } catch (err) {
        console.error("POST /api/register error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/locations/update — ESP32 or simulator sends GPS data
app.post("/api/locations/update", async (req, res) => {
    try {
        const { buggieId, latitude, longitude, speed, status } = req.body;
        if (!buggieId || latitude === undefined || longitude === undefined) {
            return res.status(400).json({ success: false, message: "buggieId, latitude, longitude required" });
        }
        const tx = await contract.updateLocation(
            buggieId,
            toChain(latitude),
            toChain(longitude),
            Math.round(speed || 0),
            status || ""
        );
        txCache[buggieId] = tx.hash;
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    } catch (err) {
        console.error("POST /api/locations/update error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/buggies/:id — admin deletes a buggie
app.delete("/api/buggies/:id", async (req, res) => {
    try {
        const tx = await contract.deleteBuggie(req.params.id);
        txCache[req.params.id] = tx.hash;
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    } catch (err) {
        console.error("DELETE /api/buggies/:id error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
});

// PATCH /api/buggies/:id/status — update status only
app.patch("/api/buggies/:id/status", async (req, res) => {
    try {
        const { status } = req.body;
        const tx = await contract.updateStatus(req.params.id, status);
        txCache[req.params.id] = tx.hash;
        await tx.wait();
        res.json({ success: true, txHash: tx.hash });
    } catch (err) {
        console.error("PATCH status error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server listening on port ${PORT}`));
