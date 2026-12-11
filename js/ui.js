const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
    msg.textContent = text;
    msg.style.color = isError ? "crimson" : "gray";
}

export function renderUsers(users, favs, openPosts) {
    list.innerHTML = "";
    if (users.length === 0) return showMessage("No users found");
    showMessage(`${users.length} users`);

    for (const u of users) {
        const li = document.createElement("li");
        li.dataset.id = u.id;

        const btn = document.createElement("button");
        btn.className = "fav";
        btn.textContent = favs.includes(u.id) ? "★" : "☆";

        const nameSpan = document.createElement("span");
        nameSpan.className = "user-name";
        nameSpan.textContent = u.name;

        const details = document.createElement("span");
        details.textContent = ` - ${u.email} (${u.city})`;

        li.append(btn, nameSpan, details);

        if (u.id in openPosts) {
            const postsUl = document.createElement("ul");
            postsUl.className = "posts";

            const posts = openPosts[u.id];
            if (posts === "loading") {
                const loadingLi = document.createElement("li");
                loadingLi.textContent = "Loading posts...";
                postsUl.append(loadingLi);
            } else if (posts.length === 0) {
                const emptyLi = document.createElement("li");
                emptyLi.textContent = "No posts found";
                postsUl.append(emptyLi);
            } else {
                for (const p of posts) {
                    const postLi = document.createElement("li");
                    postLi.textContent = p.title;
                    postsUl.append(postLi);
                }
            }

            li.append(postsUl);
        }

        list.append(li);
    }
}
