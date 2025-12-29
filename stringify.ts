// create function which returns JSON stringified versions only when Arrays and Objects are given. Otherwise, 
// return the argument value itself if not a string. If a string, append "" characters too
// Then put this function wherever template string's variable insertions are given or inside jsx
function stringify(input: unknown) {
    if (typeof input === "boolean" ||
        typeof input === "number" ||
        typeof input === "undefined" ||
        Object.prototype.toString.call(input) === "[object Null]"
    ) {
        return `${input}`;
    } else if ( typeof input === "string") {
        return `"${input}"`;
    } else if (
        Object.prototype.toString.call(input) === "[object Array]" ||
        Object.prototype.toString.call(input) === "[object Object]"
    ) {
        // json.stringify removes functions and undefined inside the array or object
        return JSON.stringify(input);
    }
}

