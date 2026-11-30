export function showGreeting(el) {
  const url = new URL(location.href);
  const name = url.searchParams.get("name");
  el.textContent = "Hello, " + name;
}