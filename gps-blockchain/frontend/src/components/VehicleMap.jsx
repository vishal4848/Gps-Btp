import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icon paths in React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

// Only re-center when the user CLICKS a different vehicle (not on coordinate updates)
const RecenterMap = ({ selectedId, center }) => {
    const map = useMap();
    const lastIdRef = useRef(null);

    useEffect(() => {
        if (center && selectedId && selectedId !== lastIdRef.current) {
            lastIdRef.current = selectedId;
            map.flyTo(center, 19, {
                animate: true,
                duration: 1.2
            });
        }
    }, [selectedId, center, map]);

    return null;
};

// Smooth-moving marker: animates position instead of jumping
const SmoothMarker = ({ position, icon, children }) => {
    const markerRef = useRef(null);
    const prevPosRef = useRef(position);

    useEffect(() => {
        const marker = markerRef.current;
        if (marker) {
            const currentLatLng = marker.getLatLng();
            const newLatLng = L.latLng(position[0], position[1]);

            // Only animate if position actually changed
            const distance = currentLatLng.distanceTo(newLatLng);
            if (distance > 0.5) { // ignore tiny jitter (< 0.5 meter)
                // Smooth slide animation
                const steps = 30;
                const latStep = (position[0] - currentLatLng.lat) / steps;
                const lngStep = (position[1] - currentLatLng.lng) / steps;
                let step = 0;

                const animate = () => {
                    step++;
                    if (step <= steps) {
                        marker.setLatLng([
                            currentLatLng.lat + latStep * step,
                            currentLatLng.lng + lngStep * step
                        ]);
                        requestAnimationFrame(animate);
                    }
                };
                requestAnimationFrame(animate);
            }
            prevPosRef.current = position;
        }
    }, [position]);

    return (
        <Marker ref={markerRef} position={prevPosRef.current} icon={icon}>
            {children}
        </Marker>
    );
};

const VehicleMap = ({ buggies, selectedBuggie }) => {
    const defaultCenter = [32.802066, 74.887074]; // IIT Jammu Center

    const getMarkerIcon = (status, isSelected) => {
        let color = '#3b82f6';
        if (status === 'active') color = '#10b981';
        if (status === 'maintenance') color = '#f59e0b';
        if (status === 'inactive') color = '#ef4444';

        const size = isSelected ? 24 : 16;
        const border = isSelected ? 3 : 2;
        const glow = isSelected ? 30 : 20;

        return L.divIcon({
            className: 'custom-div-icon',
            html: `
        <div class="relative flex items-center justify-center">
            ${isSelected ? `<div class="absolute w-[40px] h-[40px] rounded-full border border-white/20 animate-ping"></div>` : ''}
            ${status === 'active' ? `<div class="absolute w-[30px] h-[30px] rounded-full animate-pulse" style="background: ${color}22;"></div>` : ''}
            <div style="background-color: ${color}; width: ${size}px; height: ${size}px; border-radius: 50%; border: ${border}px solid white; box-shadow: 0 0 ${glow}px ${color}cc; z-index: 100;"></div>
        </div>
      `,
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2]
        });
    };

    return (
        <div className="w-full h-full bg-[#0a0a14]">
            <MapContainer
                center={defaultCenter}
                zoom={19}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                <TileLayer
                    url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
                    attribution='Map data &copy; <a href="https://www.google.com/maps">Google</a>'
                />
                {buggies.map((b) => (
                    <SmoothMarker
                        key={b.buggieId}
                        position={[b.latitude, b.longitude]}
                        icon={getMarkerIcon(b.status, selectedBuggie?.buggieId === b.buggieId)}
                    >
                        <Popup className="hud-popup" minWidth={200}>
                            <div className="p-3">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-white text-sm">{b.name}</h3>
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border capitalize ${b.status === 'active' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : 'border-amber-500/30 text-amber-400 bg-amber-500/10'}`}>
                                        {b.status}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-3">
                                    <div>
                                        <span className="text-[10px] font-semibold text-gray-500 uppercase block">Speed</span>
                                        <span className="text-sm font-bold text-gray-200">{b.speed} km/h</span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-semibold text-gray-500 uppercase block">ID</span>
                                        <span className="text-xs font-mono text-gray-400">{b.buggieId}</span>
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    </SmoothMarker>
                ))}
                {selectedBuggie && (
                    <RecenterMap
                        selectedId={selectedBuggie.buggieId}
                        center={[selectedBuggie.latitude, selectedBuggie.longitude]}
                    />
                )}
            </MapContainer>
        </div>
    );
};

export default VehicleMap;
