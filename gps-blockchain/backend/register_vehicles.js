const vehicles = [
    { buggieId: "V-001", name: "Bus 1", licensePlate: "JK02-1234", driver: "Rohit", capacity: "50", type: "electric", lat: 32.8036, lng: 74.8958 },
    { buggieId: "V-002", name: "Bus 2", licensePlate: "JK02-5678", driver: "Suresh", capacity: "50", type: "electric", lat: 32.8038, lng: 74.8960 },
    { buggieId: "V-003", name: "Shuttle 1", licensePlate: "JK02-9012", driver: "Anil", capacity: "15", type: "electric", lat: 32.8034, lng: 74.8956 }
];

async function run() {
    for (const v of vehicles) {
        try {
            console.log(`Registering ${v.buggieId}...`);
            const regRes = await fetch('http://localhost:4000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    buggieId: v.buggieId,
                    name: v.name,
                    licensePlate: v.licensePlate,
                    driver: v.driver,
                    capacity: v.capacity,
                    type: v.type
                })
            });
            const regData = await regRes.json();
            console.log(`Registration result:`, regData);

            console.log(`Updating location for ${v.buggieId}...`);
            const locRes = await fetch('http://localhost:4000/api/locations/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    buggieId: v.buggieId,
                    latitude: v.lat,
                    longitude: v.lng,
                    speed: 0,
                    status: "Online"
                })
            });
            const locData = await locRes.json();
            console.log(`Location update result:`, locData);
        } catch (err) {
            console.error(`Error for ${v.buggieId}:`, err.message);
        }
    }
}

run();
