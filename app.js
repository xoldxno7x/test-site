function navigate(page) {
const content = document.getElementById('content');


if (page === 'home') {
content.innerHTML = `<h2>Home</h2><p>Welcome to your simple HTML + JS SPA-style site.</p>`;
}
if (page === 'about') {
content.innerHTML = `<h2>About</h2><p>This site uses basic JS routing without frameworks.</p>`;
}
if (page === 'contact') {
content.innerHTML = `<h2>Contact</h2><p>Put forms or tests here.</p>`;
}
}

navigate('home');
