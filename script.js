const gsap = window.gsap;

window.onload = function () {

    // --- 0. ENTRANCE REVEAL ANIMATION ---
    // This timeline runs once when the page loads to introduce the elements.
    const entranceTl = gsap.timeline({
        defaults: { ease: "power4.out", duration: 1.2 }
    });

    entranceTl
        .from(".navbar", {
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            clearProps: "all"
        }, 0.2)
        .from("h1, .hero-header p, .extension-btn", {
            y: 80,
            opacity: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power3.out"
        }, 0.4)
        .from(".animated-icon", {
            y: 150,
            opacity: 0,
            stagger: 0.08,
            duration: 1.2,
            ease: "power3.out"
        }, 0.6);

    // Convert NodeList to Array for easier manipulation
    const iconElements = Array.from(document.querySelectorAll(".animated-icon"));

    // --- 1. INITIAL SETUP: Capture all starting positions ---
    // iconData will store the element and its current absolute X position relative to the container.
    const iconData = iconElements.map((icon) => ({
        element: icon,
        // icon.offsetLeft gets the starting X position relative to the parent (.animated-icons)
        x: icon.offsetLeft
    }));

    // Store all unique original X positions in a separate array.
    const allOriginalXPositions = iconData.map(d => d.x);


    // --- 2. UTILITY FUNCTION: Fisher-Yates Shuffle ---
    // This function randomly reorders the array elements (positions) to ensure randomness and uniqueness.
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            // Swap array[i] and array[j]
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }


    // --- 3. MASTER TIMELINE SETUP ---
    const tl = gsap.timeline({
        repeat: -1,     // Loops indefinitely
        repeatDelay: 1, // Pause 1 second before restarting the entire cycle
        delay: 2.5,     // WAIT for the entrance animation to finish (approx 2.5s)
        defaults: {
            ease: "power2.inOut"
        }
    });

    // --- 4. ANIMATION TIMING CONSTANTS ---
    const shrinkDuration = 0.3;
    const growDuration = 0.5;
    const staggerAmount = 0.1;
    const initialDelay = 0.5;
    // Time marker for the instant swap (must occur when icons are invisible)
    const swapTime = `+=${initialDelay + shrinkDuration + 0.1}`;


    // --- Phase 1: SHRINK (Staggered fade out) ---
    tl.to(iconElements, {
        scale: 0,
        opacity: 0,
        duration: shrinkDuration,
        ease: "power2.in",
        filter: 'blur(3px)',
        stagger: staggerAmount
    }, initialDelay); // Start after initial delay


    // --- Phase 2: POSITION SWAP (Instantaneous Teleport) ---
    // Use .call() to execute the shuffle logic exactly when all icons are invisible.
    tl.call(() => {

        // 1. Randomize Target Positions: Create a copy of the original positions and shuffle it.
        // This ensures the target positions are unique and cover all initial spots.
        const shuffledTargetPositions = shuffleArray([...allOriginalXPositions]);

        iconData.forEach((data, index) => {

            // 2. Assign Position: The icon gets the unique position from the shuffled array.
            const targetX = shuffledTargetPositions[index];

            // 3. Calculate Translation: Determine how far the icon needs to move
            // Current position is stored in data.x (which may have been updated in the previous cycle).
            const translationX = targetX - data.x;

            // 4. Apply Instant Swap: Use gsap.set() for an immediate, invisible change.
            // We use the GSAP x property, which is relative to the element's start point.
            gsap.set(data.element, { x: `+=${translationX}` });
        });

        // 5. Update State: Update the iconData array with the *new* location 
        // so the next shuffle calculation is accurate.
        iconData.forEach((data, index) => {
            data.x = shuffledTargetPositions[index];
        });

    }, null, swapTime);


    // --- Phase 3: GROW (Staggered fade in from new positions) ---
    // Start immediately after the position swap call (">" shorthand)
    tl.to(iconElements, {
        scale: 1,
        opacity: 1,
        duration: growDuration,
        ease: "power2.out",
        filter: 'blur(0px)',
        stagger: staggerAmount
    }, ">");

};