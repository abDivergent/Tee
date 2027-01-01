// Story path tracking
let storyPath = {
    choice1: null,
    choice2: null,
    choice3: null
};

// Scene transition function
function transitionToScene(currentSceneId, nextSceneId) {
    const currentScene = document.getElementById(currentSceneId);
    const nextScene = document.getElementById(nextSceneId);
    
    // Don't leave focus on a button that is about to be hidden
    document.activeElement.blur();

    if (nextSceneId === 'scene-final') resetEvidence();

    // Fade out current scene
    currentScene.classList.add('fade-out');
    
    // After fade out, switch scenes
    setTimeout(() => {
        currentScene.classList.remove('active', 'fade-out');
        nextScene.classList.add('active');
    }, 1000);
}

// Return to the home screen and restart the story
function goHome() {
    const current = document.querySelector('.scene.active');
    storyPath = { choice1: null, choice2: null, choice3: null };
    transitionToScene(current.id, 'scene-home');
}

// Start the investigation
function startInvestigation() {
    transitionToScene('scene-opening', 'scene-choice1');
}

// Handle choices
function makeChoice(choiceNumber, option) {
    // Store the choice
    storyPath[`choice${choiceNumber}`] = option;
    
    // Determine next scene
    if (choiceNumber === 1) {
        // Update narration for choice 2 based on choice 1
        updateChoice2Narration(option);
        transitionToScene('scene-choice1', 'scene-choice2');
    } else if (choiceNumber === 2) {
        transitionToScene('scene-choice2', 'scene-choice3');
    } else if (choiceNumber === 3) {
        transitionToScene('scene-choice3', 'scene-final');
    }
}

// Update Choice 2 narration based on Choice 1
function updateChoice2Narration(choice1Option) {
    const narration = document.getElementById('choice2-narration');
    
    if (choice1Option === 'A') {
        narration.textContent = 'The trail leads deeper. That place we visited... it holds more clues than you realized. Each memory a piece of the puzzle. Examining the evidence will be critical';
    } else {
        narration.textContent = 'Following the thread of fate reveals something unexpected. The laughter we share contains hidden truths. Examining the evidence will be critical';
    }
}

// Handle final answer
function answerYes() {
    transitionToScene('scene-final', 'scene-success');
    
    // Optional: Log the story path taken
    console.log('Story path taken:', storyPath);
}

// Each "I need more evidence..." press drops another photo on the desk
const extraEvidence = [
    { src: 'images/2/where it all started, virtually.jpeg', note: 'Exhibit 1: where it all started' },
    { src: 'images/Sorcery duo.jpeg', note: 'Exhibit 2: still not convinced?' },
    { src: 'images/big litchi flex.jpeg', note: 'Exhibit 3: litchis were purchased' },
    { src: 'images/final one.jpeg', note: 'Exhibit 4: ok, final one' }
];

function revealEvidence() {
    const pile = document.getElementById('more-evidence');
    const exhibit = extraEvidence[pile.children.length];

    // Out of exhibits: the button now says yes
    if (!exhibit) {
        answerYes();
        return;
    }

    const figure = document.createElement('figure');
    figure.className = 'polaroid';
    const img = document.createElement('img');
    img.src = exhibit.src;
    img.alt = exhibit.note;
    const caption = document.createElement('figcaption');
    caption.textContent = exhibit.note;
    figure.append(img, caption);
    pile.appendChild(figure);
    img.addEventListener('load', () => figure.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));

    if (pile.children.length === extraEvidence.length) {
        document.getElementById('evidence-verdict').textContent = 'The evidence is overwhelming.';
        const button = document.querySelector('.btn-maybe');
        button.classList.add('btn-yes');
        button.querySelector('.choice-label').textContent = 'Fine... Yes, Detective ♥';
    }
}

function resetEvidence() {
    document.getElementById('more-evidence').innerHTML = '';
    document.getElementById('evidence-verdict').textContent = '';
    const button = document.querySelector('.btn-maybe');
    button.classList.remove('btn-yes');
    button.querySelector('.choice-label').textContent = 'I need more evidence...';
}

// Replay the experience
function replay() {
    // Reset story path
    storyPath = {
        choice1: null,
        choice2: null,
        choice3: null
    };
    
    // Return to opening scene
    transitionToScene('scene-success', 'scene-opening');
}

// Optional: Add keyboard navigation
document.addEventListener('keydown', (e) => {
    const activeScene = document.querySelector('.scene.active');
    // The home screen and crossword handle their own keys
    if (activeScene.id === 'scene-home' || activeScene.id === 'scene-crossword') return;
    // A focused button already responds to Enter
    if (e.key === 'Enter' && activeScene.contains(e.target) && e.target.closest('button')) return;
    const buttons = activeScene.querySelectorAll('button:not([disabled]):not(.btn-home)');
    
    // Enter key triggers first button
    if (e.key === 'Enter' && buttons.length > 0) {
        buttons[0].click();
    }
    
    // Number keys (1-2) for choices
    if (e.key === '1' && buttons.length >= 2) {
        buttons[0].click();
    }
    if (e.key === '2' && buttons.length >= 2) {
        buttons[1].click();
    }
});

// Add fade-in effect on page load
window.addEventListener('load', () => {
    const homeScene = document.getElementById('scene-home');
    homeScene.style.opacity = '0';
    
    setTimeout(() => {
        homeScene.style.transition = 'opacity 2s ease';
        homeScene.style.opacity = '1';
    }, 100);

    // Drop the inline styles so later scene changes can fade it out
    setTimeout(() => homeScene.removeAttribute('style'), 2200);
});

// Optional: Track time spent on experience
let startTime = Date.now();

function getExperienceTime() {
    const endTime = Date.now();
    const duration = Math.round((endTime - startTime) / 1000);
    console.log(`Experience completed in ${duration} seconds`);
    return duration;
}

// Photo collage data - customize with your own photos!
const collagePhotos = {
    'A': [
        // Replace these with your actual photo paths
        { src: 'images/Sorcery duo.jpeg', caption: 'Best coffee imo' },
        { src: 'images/small litchi flex.jpeg', caption: 'She likes them...' },
        { src: 'images/big litchi flex.jpeg', caption: '.. so i got them too' },
        { src: 'images/soft launch.jpeg', caption: 'Wallpaper?' },
        { src: 'images/us and jesus in between.jpeg', caption: 'us and space for Jesus' },
        { src: 'images/us and the holy spirit in between.jpeg', caption: 'us and space for the holy spirit' },
        { src: 'images/he missed her.jpeg', caption: 'He missed her' },
        { src: 'images/her.jpeg', caption: 'Her' },
        { src: 'images/her again.jpeg', caption: 'Her again' },
        { src: 'images/final one.jpeg', caption: 'ok, final one' },
        { src: "images/jokes... she's everywhere.jpeg", caption: 'Jokes, she"s everywhere' },
        { src: "images/jokes... she's everywhere.jpeg", caption: '"Will you be my girlfriend?"' },
        // Add or remove photos as needed
    ],
    'B': [
        // Replace these with your actual photo paths
        { src: 'images/2/where it all started, virtually.jpeg', caption: 'where is all started... virtually, at least' },
        { src: 'images/2/akward and creative.jpeg', caption: 'awkward? Creative? both?' },
        { src: 'images/2/compiled scones.jpeg', caption: 'compiled scones' },
        { src: 'images/2/generational banter.jpeg', caption: 'generational banter' },
        { src: 'images/2/focused.jpeg', caption: 'A focused hun' },
        { src: 'images/2/noMemeGame.jpeg', caption: 'Dololo meme game' },
        { src: 'images/2/Bunny.jpeg', caption: 'Bunny 😊' },
        { src: 'images/2/probably the best screenshot of all time.jpeg', caption: '... ❤️😍' },
        // Add or remove photos as needed
    ]
};

// Open photo collage modal
function openCollage(choice) {
    const modal = document.getElementById('collage-modal');
    const grid = document.getElementById('collage-grid');
    
    // Clear previous photos
    grid.innerHTML = '';
    
    // Get photos for this choice
    const photos = collagePhotos[choice] || [];
    
    if (photos.length === 0) {
        // Show placeholder message if no photos
        grid.innerHTML = `
            <div class="collage-placeholder" style="grid-column: 1 / -1;">
                <div style="text-align: center;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">📷</div>
                    <p style="font-size: 1.2rem; color: var(--brown);">
                        Add your photos to the /images folder<br>
                        and update the paths in script.js
                    </p>
                </div>
            </div>
        `;
    } else {
        // Add photos to grid
        photos.forEach((photo, index) => {
            const photoDiv = document.createElement('div');
            photoDiv.className = 'collage-photo';
            photoDiv.style.animationDelay = `${index * 0.1}s`;
            photoDiv.setAttribute('data-tooltip', photo.caption || 'Tap to view');
            photoDiv.innerHTML = `<img src="${photo.src}" alt="${photo.caption || 'Memory ' + (index + 1)}" onerror="this.parentElement.innerHTML='<div class=\\'collage-placeholder\\'>?</div>'">`;
            
            // Make photo clickable to open full-screen viewer
            photoDiv.addEventListener('click', () => {
                openPhotoViewer(photo.src, photo.caption);
            });
            
            grid.appendChild(photoDiv);
        });
    }
    
    // Show modal
    modal.classList.add('active');
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

// Close photo collage modal
function closeCollage() {
    const modal = document.getElementById('collage-modal');
    modal.classList.remove('active');
    
    // Restore scrolling
    document.body.style.overflow = '';
}

// Open full-screen photo viewer
function openPhotoViewer(src, caption) {
    const viewer = document.getElementById('photo-viewer');
    const img = document.getElementById('photo-viewer-img');
    const captionEl = document.getElementById('photo-viewer-caption');
    
    img.src = src;
    captionEl.textContent = caption || '';
    
    viewer.classList.add('active');
}

// Close full-screen photo viewer
function closePhotoViewer() {
    const viewer = document.getElementById('photo-viewer');
    viewer.classList.remove('active');
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCollage();
        closePhotoViewer();
    }
});

// Call this when they reach the success scene
document.addEventListener('DOMContentLoaded', () => {
    const successScene = document.getElementById('scene-success');
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.classList.contains('active') && mutation.target.id === 'scene-success') {
                getExperienceTime();
            }
        });
    });
    
    observer.observe(successScene, {
        attributes: true,
        attributeFilter: ['class']
    });
});
