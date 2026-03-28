window.onload = function() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
    loadFromMemory();
};

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function playDing() {
    const audio = new Audio('ding.mp3');
    audio.play();
}

function addHabit() {
    const input = document.getElementById('habitInput');
    const text = input.value.trim();
    if (text === "") return;

    // Notice we added priority: false here
    const habit = { text: text, completed: false, priority: false };
    createHabitElement(habit);
    input.value = "";
    saveToMemory();
    updateCounter();
}

function createHabitElement(habit) {
    const list = document.getElementById('habitList');
    const li = document.createElement('li');
    
    // We added the Star button right next to the text!
    li.innerHTML = `
        <div>
            <button class="star-btn" onclick="togglePriority(this)">★</button>
            <span class="${habit.completed ? 'done' : ''}">${habit.text}</span>
        </div>
        <div>
            <button class="done-btn" onclick="toggleHabit(this)">Done</button>
            <button class="delete-btn" onclick="deleteHabit(this)">X</button>
        </div>
    `;

    if (habit.completed) li.classList.add('habit-completed');
    if (habit.priority) li.classList.add('priority');
    
    list.appendChild(li);
}

// NEW FEATURE: Toggle Priority (The Star)
function togglePriority(button) {
    const li = button.parentElement.parentElement;
    const list = document.getElementById('habitList');
    
    // Toggle the gold color
    li.classList.toggle('priority');
    
    // Move it to the top if starred, or the bottom if un-starred!
    if (li.classList.contains('priority')) {
        list.prepend(li); // Prepend means "put at the very top"
    } else {
        list.appendChild(li); // Append means "put at the very bottom"
    }
    
    saveToMemory();
}

function toggleHabit(button) {
    const row = button.parentElement.parentElement;
    const span = row.querySelector('span');
    
    if (!span.classList.contains('done')) {
        playDing();
    }

    span.classList.toggle('done');
    row.classList.toggle('habit-completed');
    saveToMemory();
    updateCounter();
}

function deleteHabit(button) {
    button.parentElement.parentElement.remove();
    saveToMemory();
    updateCounter();
}

function clearAllHabits() {
    if (confirm("Are you sure you want to delete all habits?")) {
        document.getElementById('habitList').innerHTML = '';
        saveToMemory();
        updateCounter();
    }
}

function updateCounter() {
    const total = document.querySelectorAll('#habitList li').length;
    const done = document.querySelectorAll('.habit-completed').length;
    document.getElementById('counter').innerText = `Total: ${total} | Done: ${done}`;
}

function saveToMemory() {
    const habits = [];
    document.querySelectorAll('#habitList li').forEach(li => {
        habits.push({
            text: li.querySelector('span').innerText,
            completed: li.querySelector('span').classList.contains('done'),
            priority: li.classList.contains('priority') // Saves the star state!
        });
    });
    localStorage.setItem('myHabits', JSON.stringify(habits));
}

function loadFromMemory() {
    const saved = JSON.parse(localStorage.getItem('myHabits') || '[]');
    saved.forEach(habit => createHabitElement(habit));
    updateCounter();
}

document.getElementById("habitInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") addHabit();
});