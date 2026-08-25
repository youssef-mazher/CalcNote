function showCalculator(type) {
    const form = document.getElementById("physics-form");

    form.style.display = "block";

    if (type === "speed") {
        form.innerHTML = `
            <div class="physics-form-card">

                <h2>Speed</h2>

                <p class="physics-formula">
                    v = d / t
                </p>

                <div class="physics-input-group">
                    <label for="distance">Distance</label>

                    <div class="input-with-unit">
                        <input
                            id="distance"
                            type="number"
                            placeholder="Enter distance"
                        >
                        <span>m</span>
                    </div>
                </div>

                <div class="physics-input-group">
                    <label for="time">Time</label>

                    <div class="input-with-unit">
                        <input
                            id="time"
                            type="number"
                            placeholder="Enter time"
                        >
                        <span>s</span>
                    </div>
                </div>

                <button
                    id="calculate-speed"
                    class="calculate-button">
                    Calculate
                </button>

                <div
                    id="physics-result"
                    class="physics-result">
                </div>

            </div>
        `;
        document.getElementById("calculate-speed").addEventListener("click", () => {
            const distance = parseFloat(document.getElementById("distance").value);
            const time = parseFloat(document.getElementById("time").value);
            const result = document.getElementById("physics-result");

            if (isNaN(distance) || isNaN(time)) {
                result.textContent = "Please enter both values.";
                return;
            }

            if (time === 0) {
                result.textContent = "Time cannot be zero.";
                return;
            }

            const speed = distance / time;

            result.textContent = `Speed = ${speed.toFixed(2)} m/s`;
        });
    }

    else if (type === "force") {
        form.innerHTML = `
            <div class="physics-form-card">

                <h2>Force</h2>

                <p class="physics-formula">
                    F = ma
                </p>

                <div class="physics-input-group">
                    <label for="mass">Mass</label>

                    <div class="input-with-unit">
                        <input
                            id="mass"
                            type="number"
                            placeholder="Enter mass"
                        >
                        <span>kg</span>
                    </div>
                </div>

                <div class="physics-input-group">
                    <label for="acceleration">Acceleration</label>

                    <div class="input-with-unit">
                        <input
                            id="acceleration"
                            type="number"
                            placeholder="Enter acceleration"
                        >
                        <span>m/s²</span>
                    </div>
                </div>

                <button
                    id="calculate-force"
                    class="calculate-button">
                    Calculate
                </button>

                <div
                    id="physics-result"
                    class="physics-result">
                </div>

            </div>
        `;
        document.getElementById("calculate-force").addEventListener("click", () => {
            const mass = parseFloat(document.getElementById("mass").value);
            const acceleration = parseFloat(document.getElementById("acceleration").value);
            const result = document.getElementById("physics-result");

            if (isNaN(mass) || isNaN(acceleration)) {
                result.textContent = "Please enter both values.";
                return;
            }

            const force = mass * acceleration;

            result.textContent = `Force = ${force.toFixed(2)} N`;
        });
    }

    else if (type === "density") {
        form.innerHTML = `
            <div class="physics-form-card">

                <h2>Density</h2>

                <p class="physics-formula">
                    ρ = m / V
                </p>

                <div class="physics-input-group">
                    <label for="mass">Mass</label>

                    <div class="input-with-unit">
                        <input
                            id="mass"
                            type="number"
                            placeholder="Enter mass"
                        >
                        <span>kg</span>
                    </div>
                </div>

                <div class="physics-input-group">
                    <label for="volume">Volume</label>

                    <div class="input-with-unit">
                        <input
                            id="volume"
                            type="number"
                            placeholder="Enter volume"
                        >
                        <span>m³</span>
                    </div>
                </div>

                <button
                    id="calculate-density"
                    class="calculate-button">
                    Calculate
                </button>

                <div
                    id="physics-result"
                    class="physics-result">
                </div>

            </div>
        `;
        document.getElementById("calculate-density").addEventListener("click", () => {
            const mass = parseFloat(document.getElementById("mass").value);
            const volume = parseFloat(document.getElementById("volume").value);
            const result = document.getElementById("physics-result");

            if (isNaN(mass) || isNaN(volume)) {
                result.textContent = "Please enter both values.";
                return;
            }

            if (volume === 0) {
                result.textContent = "Volume cannot be zero.";
                return;
            }

            const density = mass / volume;

            result.textContent = `Density = ${density.toFixed(2)} kg/m³`;
        });
    }

    else if (type === "kinetic-energy") {
        form.innerHTML = `
            <div class="physics-form-card">

                <h2>Kinetic Energy</h2>

                <p class="physics-formula">
                    KE = ½mv²
                </p>

                <div class="physics-input-group">
                    <label for="mass">Mass</label>

                    <div class="input-with-unit">
                        <input
                            id="mass"
                            type="number"
                            placeholder="Enter mass"
                        >
                        <span>kg</span>
                    </div>
                </div>

                <div class="physics-input-group">
                    <label for="velocity">Velocity</label>

                    <div class="input-with-unit">
                        <input
                            id="velocity"
                            type="number"
                            placeholder="Enter velocity"
                        >
                        <span>m/s</span>
                    </div>
                </div>

                <button
                    id="calculate-kinetic"
                    class="calculate-button">
                    Calculate
                </button>

                <div
                    id="physics-result"
                    class="physics-result">
                </div>

            </div>
        `;
    }
    document.getElementById("calculate-kinetic").addEventListener("click", () => {
        const mass = parseFloat(document.getElementById("mass").value);
        const velocity = parseFloat(document.getElementById("velocity").value);
        const result = document.getElementById("physics-result");

        if (isNaN(mass) || isNaN(velocity)) {
            result.textContent = "Please enter both values.";
            return;
        }

        const kineticEnergy = 0.5 * mass * velocity ** 2;

        result.textContent = `Kinetic Energy = ${kineticEnergy.toFixed(2)} J`;
    });
}


document.querySelectorAll(".calculate-button").forEach(button => {

    button.addEventListener("click", () => {

        const type = button.dataset.calculator;

        showCalculator(type);

    });

});
