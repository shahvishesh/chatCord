const chatForm = document.getElementById('chat-form');
const { username, room } = Qs.parse(location.search, { 
    ignoreQueryPrefix: true
});

const socket = io();

socket.emit('joinRoom', { username, room });

// Get room and users
socket.on('roomUsers', ({ room, users }) => {
    outputRoomName(room);
    outputUsers(users);
});

socket.on('connect', () => {
    console.log('Connected to server');
});

//join the room

socket.on('message', (message) => {
    console.log(message);
    outputMessage(message);

    const chatMessages = document.querySelector('.chat-messages');
    chatMessages.scrollTop = chatMessages.scrollHeight; 

});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
});

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const msgInput = document.getElementById('msg');
    const message = msgInput.value;

    socket.emit('chatMessage', message);
    e.target.elements.msg.value = '';
    e.target.elements.msg.focus();
});

function outputMessage(message) {
    const div = document.createElement('div');
    div.classList.add('message');
    div.innerHTML = `
        <p class="meta">${message.username} <span>${message.time}</span></p>
		<p class="text">
				${message.text}
		</p>
    `;
    document.querySelector('.chat-messages').appendChild(div);

}

function outputRoomName(room) {
    document.getElementById('room-name').innerText = room;
}

function outputUsers(users) {
    document.getElementById('users').innerHTML = ` ${users.map(user => `<li>${user.username}</li>`).join('')}`;
}

