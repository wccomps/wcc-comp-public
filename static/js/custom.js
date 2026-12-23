// Pages are built when the site is deployed, so events that have ended since then are sorted out here.
const today = new Date().toLocaleDateString('en-CA');

document.querySelectorAll('[data-events]').forEach((list) => {
    const past = document.getElementById(list.dataset.pastTarget);

    list.querySelectorAll('[data-end]').forEach((event) => {
        if (event.dataset.end >= today) return;
        if (past) {
            past.querySelector('ol').append(event);
        } else {
            event.remove();
        }
    });

    if (past && past.querySelector('[data-end]')) {
        past.hidden = false;
    }
    if (!list.querySelector('[data-end]')) {
        const empty = list.parentElement.querySelector('[data-events-empty]');
        if (empty) {
            empty.hidden = false;
        } else {
            list.closest('section').hidden = true;
        }
    }
});
