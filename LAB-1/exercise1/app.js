function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${ok ? "✔" : "✘"} ${label}`, ok ? "" : { actual, expected });
}
function fullName(first,last)
{
    return `${first} ${last}`;
}
check("fullName",   fullName("Awa", "Diop"), "Awa Diop");

function initials(first, last) {
    return `${first[0]}.${last[0]}.`;
}
check("initials",   initials("Awa", "Diop"), "A.D.");

function cleanEmail(text) {
    return text.trim().toLowerCase();
}
check("cleanEmail", cleanEmail("  Awa.Diop@DAUST.org "), "awa.diop@daust.org");

function hasAt(text) {
    if(text.includes("@"))
        return true;
    else
    return false;
}
check("hasAt yes",  hasAt("awa@daust.org"), true);
check("hasAt no",   hasAt("awa.daust.org"), false);
































