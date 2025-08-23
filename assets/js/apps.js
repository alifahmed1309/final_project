let searchBar = document.querySelector('.search_bar_pro');
let searchPage = document.querySelector('.search_page .row');

let profile = document.querySelector('#profile');
let loginPage = document.querySelector('.profile_page');
let cross = document.querySelector('.cross');

searchBar.addEventListener('click', function () {
    searchPage.classList.toggle('active');
});

profile.addEventListener('click', function () {
    loginPage.classList.add('profile_page_active');
});

cross.addEventListener('click', function () {
    loginPage.classList.remove('profile_page_active');
});
