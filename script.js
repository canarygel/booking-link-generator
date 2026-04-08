function generateLink() {
  const baseUrl = document.getElementById("baseUrl").value.trim();

  if (!baseUrl) {
    alert("Please enter a base URL");
    return;
  }

  try {
    const url = new URL(baseUrl);

    url.searchParams.set("checkin", "{CHECKIN}");
    url.searchParams.set("checkout", "{CHECKOUT}");
    url.searchParams.set("adults", "{ADULTS}");
    url.searchParams.set("children", "{CHILDREN}");
    url.searchParams.set("rooms", "{ROOMS}");

    document.getElementById("output").value = url.toString();
  } catch (err) {
    alert("Invalid URL");
  }
}
