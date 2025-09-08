$(function () {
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

    /* ===============================   HERO START   ===============================  */
    $('.present_slider').slick({
        dots: true,
        autoplay: true,
        autoplaySpeed: 3000,
        prevArrow: `<span class="left"><iconify-icon icon="ph:arrow-left-bold" width="20" height="20"></iconify-icon></span>`,
        nextArrow: `<span class="right"><iconify-icon icon="charm:arrow-right" width="20" height="20"></iconify-icon></span>`,
    });

    /* ===============================   HERO END   ===============================  */

    /* ===============================   COUNTDOWN START   ===============================  */
    $("#getting-started")
        .countdown("2026/01/01", function (event) {
            $('.day').text(
                event.strftime('%d')
            );
            $('.hour').text(
                event.strftime('%H')
            );
            $('.min').text(
                event.strftime('%M')
            );
            $('.sec').text(
                event.strftime('%S')
            );
            // $(this).text(
            //     event.strftime('%D days %H:%M:%S')
            // );
        });
    /* ===============================   COUNTDOWN END   ===============================  */


    /* ===============================   PRODUCT LIST START   ===============================  */
    $('.category-button').categoryFilter();

    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))
    /* ===============================   PRODUCT LIST END   ===============================  */


    /* ===============================   ADVERTISEMENT START   ===============================  */
    window.addEventListener("load", function () {
        setTimeout(function () {
            document.getElementById("advertisment").classList.add("active");
        }, 1000);

        document.querySelector("#advertisment .cancel").addEventListener("click", function () {
            document.getElementById("advertisment").classList.remove("active");
        });
    });
    /* ===============================   ADVERTISEMENT END   ===============================  */
})