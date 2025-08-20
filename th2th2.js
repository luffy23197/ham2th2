// HẰNG SỐ: 1 foot = 0.305 m
const F2M = 0.305;

// 1) Feet -> Meters
function footToMeter(foot) {
    return foot * F2M;
}

// 2) Meters -> Feet  (dùng 1 hằng số để hai chiều khớp bảng)
function meterToFoot(meter) {
    return meter / F2M;
}

// In bảng kiểm tra như ảnh
console.log("Feet  Meters | Meters  Feet");
for (let i = 0; i < 10; i++) {
    const feetL = 1 + i;               // 1.0 -> 10.0
    const metersR = 20 + i * 5;        // 20.0 -> 65.0

    const metersL = footToMeter(feetL);
    const feetR = meterToFoot(metersR);

    // định dạng giống bảng (1 số lẻ cho feet, 3 số lẻ cho meters/feet)
    const row =
        `${feetL.toFixed(1).padStart(4)}  ${metersL.toFixed(3).padStart(6)}  |` +
        `  ${metersR.toFixed(1).padStart(6)}  ${feetR.toFixed(3).padStart(7)}`;
    console.log(row);
}
