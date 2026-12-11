import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
    users: [],
    favs: load(KEYS.favs, []),
    search: "",
    favOnly: false,
    sortBy: "name",
    openPosts: {},
};

function visibleUsers() {
    return state.users
        .filter((u) => u.name.toLowerCase().includes(state.search))
        .filter((u) => !state.favOnly || state.favs.includes(u.id))
        .sort((a, b) => a[state.sortBy].localeCompare(b[state.sortBy]));
}

const render = () => renderUsers(visibleUsers(), state.favs, state.openPosts);

document.getElementById("search").addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    render();
});

document.getElementById("sort").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
    state.favOnly = e.target.checked;
    render();
});

async function toggleUserPosts(userId) {
    if (state.openPosts[userId] === "loading") return;

    if (userId in state.openPosts) {
        delete state.openPosts[userId];
        render();
        return;
    }

    const cacheKey = KEYS.posts(userId);
    const cached = loadCache(cacheKey);
    if (cached) {
        state.openPosts[userId] = cached;
        render();
        showMessage(`Loaded ${cached.length} posts (from cache)`);
        return;
    }

    state.openPosts[userId] = "loading";
    render();
    try {
        const posts = await getPosts(userId);
        saveCache(cacheKey, posts);
        state.openPosts[userId] = posts;
        render();
        showMessage(`Loaded ${posts.length} posts`);
    } catch (err) {
        delete state.openPosts[userId];
        render();
        showMessage(err.message, true);
    }
}

document.getElementById("list").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-id]");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (e.target.matches(".fav")) {
        state.favs = state.favs.includes(id)
            ? state.favs.filter((f) => f !== id)
            : [...state.favs, id];
        save(KEYS.favs, state.favs);
        render();
    } else if (e.target.matches(".user-name")) {
        toggleUserPosts(id);
    }
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
    const cached = force ? null : loadCache(KEYS.users);
    if (cached) {
        state.users = cached;
        render();
        showMessage(`${cached.length} users (from cache)`);
        return;
    }

    showMessage("Loading...");
    refreshBtn.disabled = true;
    try {
        state.users = await getUsers();
        saveCache(KEYS.users, state.users);
        render();
    } catch (err) {
        showMessage(err.message, true);
    } finally {
        refreshBtn.disabled = false;
    }
}

refreshBtn.addEventListener("click", () => loadUsers(true));

loadUsers();

/*
In our project, we split the modules so that each one of them has a
clear job. That's why, ui.js should only build and update the DOM from
the data passed to it as parameters, while api.js/posts.js handle network requests,
storage.js handles localStorage, and main.js coordinates state and events.
If ui.js called fetch or localStorage directly, it would become tightly
coupled to specific API URLs, storage keys, and caching rules—making the
code harder to read, test, and reuse. Keeping ui.js independent means you
can change how data is fetched or cached without ever modifying the UI code.
*/
