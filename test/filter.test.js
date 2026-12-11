import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers, sortUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham", city: "Gwenborough" },
  { id: 2, name: "Ervin Howell", city: "Wisokyburgh" },
  { id: 3, name: "Clementine Bauch", city: "McKenziehaven" },
];

test("search is case-insensitive", () => {
  const result = filterUsers(users, { search: "ERVIN" });
  assert.deepEqual(
    result.map((u) => u.id),
    [2],
  );
});

test("favorites only keeps saved ids", () => {
  const result = filterUsers(users, { favOnly: true, favs: [1, 3] });
  assert.equal(result.length, 2);
});

test("empty list gives an empty array", () => {
  assert.deepEqual(filterUsers([]), []);
});

test("throws if users is not an array", () => {
  assert.throws(() => filterUsers(null), TypeError);
});

test("sorts users alphabetically by name", () => {
  const result = sortUsers(users, "name");
  assert.deepEqual(
    result.map((u) => u.name),
    ["Clementine Bauch", "Ervin Howell", "Leanne Graham"],
  );
});

test("sorts users alphabetically by city", () => {
  const result = sortUsers(users, "city");
  assert.deepEqual(
    result.map((u) => u.city),
    ["Gwenborough", "McKenziehaven", "Wisokyburgh"],
  );
});
