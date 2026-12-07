import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../metrika.js", import.meta.url), "utf8");
test("site goal tracks only links to the admin origin without link contents", () => {
  let click;
  const window = {};
  vm.runInNewContext(source, {
    window, URL,
    location: { hostname: "endlessnet.ru", href: "https://endlessnet.ru/" },
    document: {
      referrer: "", createElement: () => ({}), head: { appendChild() {} },
      addEventListener: (name, handler) => { if (name === "click") click = handler; },
    },
  });
  for (const href of ["https://admin.endlessnet.ru/invitations/SECRET", "https://other.example/", "https://admin.endlessnet.ru.evil.example/"]) {
    click({ target: { closest: () => ({ href }) } });
  }
  const goals = window.ym.a.filter((args) => args[1] === "reachGoal");
  assert.equal(goals.length, 1);
  assert.equal(goals[0][2], "site_open_admin");
  assert.equal(JSON.stringify(goals).includes("SECRET"), false);
});
