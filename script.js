
/* ================================================
   EXPANDABLE TABS
================================================ */

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {

    const button = tab.querySelector(".tab-button");
    const content = tab.querySelector(".tab-content");

    button.addEventListener("click", () => {

        const isOpen = tab.classList.contains("active");

        // Close all tabs
        tabs.forEach(otherTab => {
            otherTab.classList.remove("active");
            otherTab.querySelector(".tab-content").style.maxHeight = null;
        });

        // Open selected tab
        if (!isOpen) {
            tab.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px";
        }

    });

});


/* ================================================
   SOUND SETTINGS
================================================ */

// Sound volume settings (0.0 - 1.0)
const soundVolumes = {
    sound1: 1.00, // 100% volume
    sound2: 1.50  // 150% volume
};

// Original real-world timing
const sound2Interval = 44000;
const sound1Divisions = 20;

// Playback multiplier
let playbackMultiplier = 1;

// Calculate intervals dynamically
function getSound1Interval() {
    return sound2Interval / sound1Divisions / playbackMultiplier;
}


// Sound frequencies and states
const sounds = {

    sound1: {
        frequency: 500,
        active: false
    },

    sound2: {
        frequency: 250,
        active: false
    }

};


// Sync button settings
const syncDuration = 750;


/* ================================================
   AUDIO
================================================ */

const audioContext = new AudioContext();

function playBeep(frequency, volume) {

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.setValueAtTime(volume, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.15
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.15);

}


/* ================================================
   SHARED SOUND TIMER
================================================ */

let soundTimer = null;
let tickCount = 0;
let nextTickTime = null;


function runSoundTimer() {

    tickCount++;

    // Every 20th tick belongs to Sound 2
    const sound2Turn = tickCount % sound1Divisions === 0;

    if (sound2Turn && sounds.sound2.active) {

        // Sound 2 takes priority
        playBeep(sounds.sound2.frequency, soundVolumes.sound2);

    } else if (sounds.sound1.active) {

        // Sound 1 plays on all other ticks
        playBeep(sounds.sound1.frequency, soundVolumes.sound1);

    }

    // Schedule next tick
    const interval = getSound1Interval();

    nextTickTime += interval;

    soundTimer = setTimeout(
        runSoundTimer,
        Math.max(0, nextTickTime - performance.now())
    );

}


function startSoundTimer() {

    if (soundTimer !== null) return;

    tickCount = 0;

    const interval = getSound1Interval();

    nextTickTime = performance.now() + interval;

    soundTimer = setTimeout(
        runSoundTimer,
        interval
    );

}


function stopSoundTimer() {

    clearTimeout(soundTimer);

    soundTimer = null;
    nextTickTime = null;

}


/* ================================================
   SOUND BUTTONS
================================================ */

function toggleSound(soundName) {

    const sound = sounds[soundName];
    const button = document.getElementById(soundName);

    sound.active = !sound.active;

    if (sound.active) {

        button.classList.add("active");

        button.textContent = "Stop " +
            soundName.replace("sound", "Sound ");

        // Resume audio if necessary
        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        startSoundTimer();

    } else {

        button.classList.remove("active");

        button.textContent = "Play " +
            soundName.replace("sound", "Sound ");

        // Stop timer if neither sound is active
        if (!sounds.sound1.active && !sounds.sound2.active) {
            stopSoundTimer();
        }

    }

}


document.getElementById("sound1").addEventListener("click", () => {
    toggleSound("sound1");
});

document.getElementById("sound2").addEventListener("click", () => {
    toggleSound("sound2");
});


/* ================================================
   SYNC SOUNDS BUTTON
================================================ */

const syncButton = document.getElementById("soundSort");

syncButton.addEventListener("click", () => {

    // Reset timing without an immediate beep
    stopSoundTimer();

    tickCount = 0;

    // Restart if at least one sound is active
    if (sounds.sound1.active || sounds.sound2.active) {
        startSoundTimer();
    }

    // Green visual feedback
    syncButton.classList.add("active");

    setTimeout(() => {
        syncButton.classList.remove("active");
    }, syncDuration);

});


/* ================================================
   TIME COMPRESSION / MULTIPLIER
================================================ */

// Maximum allowed multiplier
const MAX_MULTIPLIER = 1000;

// HTML elements
const multiplierSlider = document.getElementById("multiplierSlider");
const customMultiplier = document.getElementById("customMultiplier");
const sliderContainer = document.querySelector(".slider-container");
const sliderMarker = document.getElementById("sliderMarker");

// Preset buttons
const presetButtons = document.querySelectorAll(".preset-button");


/* EXPONENTIAL CONVERSION */

// Convert slider position into multiplier
function positionToMultiplier(position) {

    return Math.pow(
        MAX_MULTIPLIER,
        position / 1000
    );

}


// Convert multiplier into slider position
function multiplierToPosition(multiplier) {

    return (
        1000 *
        Math.log(multiplier) /
        Math.log(MAX_MULTIPLIER)
    );

}


/* UPDATE MULTIPLIER */

function updateMultiplier(value) {

    const multiplier = Number(value);

    // Check if value is valid
    const invalid =
        !Number.isFinite(multiplier) ||
        multiplier < 1 ||
        multiplier > MAX_MULTIPLIER;

    sliderContainer.classList.toggle("invalid", invalid);

    if (invalid) {

        // Clamp marker to nearest endpoint
        const position = multiplier < 1 ? 0 : 1000;

        multiplierSlider.value = position;

        sliderMarker.textContent = "X";

        sliderMarker.style.left =
            `calc(20px + (100% - 40px) * ${position / 1000})`;

        return;

    }

    // Valid multiplier
    sliderContainer.classList.remove("invalid");

    sliderMarker.textContent = "";

    // Update slider position
    multiplierSlider.value = multiplierToPosition(multiplier);

    // Update playback speed
    playbackMultiplier = multiplier;

    // Reset timing without immediate beep
    stopSoundTimer();

    tickCount = 0;

    if (sounds.sound1.active || sounds.sound2.active) {
        startSoundTimer();
    }

}


/* SLIDER MOVEMENT */

multiplierSlider.addEventListener("input", () => {

    const multiplier = positionToMultiplier(
        Number(multiplierSlider.value)
    );

    customMultiplier.value = Number(multiplier.toFixed(2));

    updateMultiplier(multiplier);

});


/* MANUAL NUMBER INPUT */

customMultiplier.addEventListener("input", () => {

    const value = customMultiplier.value.trim();

    if (value === "") {

        sliderContainer.classList.add("invalid");

        sliderMarker.textContent = "X";
        sliderMarker.style.left = "20px";

        return;

    }

    updateMultiplier(value);

});


/* PRESET BUTTONS */

presetButtons.forEach(button => {

    button.addEventListener("click", () => {

        const value = Number(button.dataset.value);

        customMultiplier.value = value;

        updateMultiplier(value);

    });

});


/* INITIAL STATE */

customMultiplier.value = "1";

updateMultiplier(1);
