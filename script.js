// Select important elements from the page
const moodButtons = document.querySelectorAll('.mood-btn');
const noteInput = document.querySelector('#noteInput');
const saveBtn = document.querySelector('#saveBtn');
const clearBtn = document.querySelector('#clearBtn');
const moodList = document.querySelector('#moodList');
const message = document.querySelector('#message');

// Keep track of the selected mood and saved entries
let selectedMood = '';
let moodEntries = [];

// Load saved mood entries when the page opens
document.addEventListener('DOMContentLoaded', loadMoods);

// Add click events to every mood button
moodButtons.forEach((button) => {
    button.addEventListener('click', () => {
        moodButtons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        selectedMood = button.dataset.mood;
        message.innerHTML = `Selected mood: ${selectedMood}`;
    });
});

// Save the selected mood and note
saveBtn.addEventListener('click', saveMoodEntry);

// Clear all saved mood entries
clearBtn.addEventListener('click', () => {
    if (moodEntries.length === 0) {
        message.innerHTML = 'There are no mood entries to clear.';
    } else {
        moodEntries = [];
        localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
        renderMoodEntries();
        message.innerHTML = 'All mood entries were removed.';
    }
});

// Function to save one mood entry
function saveMoodEntry() {
    const noteText = noteInput.value.trim();
    const today = new Date().toLocaleDateString();

    if (selectedMood === '') {
        message.innerHTML = 'Please choose a mood first.';
    } else {
        const entry = {
            mood: selectedMood,
            note: noteText === '' ? 'No note added.' : noteText,
            date: today
        };

        moodEntries.push(entry);
        localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
        renderMoodEntries();
        noteInput.value = '';
        selectedMood = '';
        moodButtons.forEach(btn => btn.classList.remove('selected'));
        message.innerHTML = 'Mood entry saved successfully.';
    }
}

// Arrow function to load saved data from localStorage
const loadMoods = () => {
    const savedEntries = localStorage.getItem('moodEntries');

    if (savedEntries) {
        moodEntries = JSON.parse(savedEntries);
        renderMoodEntries();
        message.innerHTML = 'Saved mood entries loaded.';
    } else {
        message.innerHTML = 'No saved moods yet.';
    }
};

// Function to display mood entries on the page
function renderMoodEntries() {
    moodList.innerHTML = '';

    moodEntries.forEach((entry, index) => {
        const li = document.createElement('li');
        li.classList.add('entry');

        if (entry.mood === 'Happy') {
            li.classList.add('happy-border');
        } else if (entry.mood === 'Okay') {
            li.classList.add('okay-border');
        } else if (entry.mood === 'Sad') {
            li.classList.add('sad-border');
        } else if (entry.mood === 'Stressed') {
            li.classList.add('stressed-border');
        } else {
            li.classList.add('excited-border');
        }

        li.innerHTML = `<strong>${entry.mood} - ${entry.date}</strong>${entry.note}`;

        // Double click any entry to delete it
        li.addEventListener('dblclick', () => {
            moodEntries.splice(index, 1);
            localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
            renderMoodEntries();
            message.innerHTML = 'One mood entry was deleted.';
        });

        moodList.appendChild(li);
    });
}
