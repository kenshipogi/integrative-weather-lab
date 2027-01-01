# Integrative Weather Lab

**Name:** Cornelius Romarez
**Section:** LFCA322E020
**Description:** A browser application that fetches current weather from Open-Meteo using coordinates and displays user-friendly HTTP, network, and data-format errors.

## Integrated Endpoint

`GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true`

The application extracts `temperature` and `windspeed` from the `current_weather` object.

## Error Handling Tested

- **4xx test:** Temporarily changed `/v1/forecast` to `/v1/invalid-endpoint`, producing an HTTP 404 response. The UI displayed an error inside `#output` instead of failing silently. Screenshot included in the lab report.
- **5xx / network / malformed payload:** `if (!response.ok)` catches non-2xx HTTP responses; the `try...catch` block catches network failures and unexpected JSON structures. The code validates that `current_weather.temperature` and `current_weather.windspeed` are numbers.

## Post-Lab Analysis

### 1. Control Flow Analysis

`fetch()` is a browser Web API, not a library or framework. The application controls when it calls `fetch()`, and execution resumes when the returned Promise settles; the browser performs the underlying network I/O.

Open-Meteo is a REST API service. The client controls when and how it sends the request, while Open-Meteo controls server-side weather processing. The server does not call client code, so it does not invert control.

Plain CSS is a declarative styling language handled by the browser rendering engine; it is not an API, library, or framework. No CSS framework or utility library was used. If a CSS framework were used, it would invert control by applying its own conventions to application markup, whereas a library would remain under the application's control.

### 2. Statelessness in REST

The Open-Meteo GET request is stateless because each request is independent: the server does not retain client session or previous-request state between calls. To fulfill the request, the client must include all required information every time, including the endpoint path, `latitude`, `longitude`, `current_weather=true`, the HTTP method (`GET`), and any required headers.

### 3. Version Control Hygiene

Isolating development in `feat/weather-api-integration` keeps incomplete or experimental code away from `main`. Opening a Pull Request allows the diff to be reviewed, discussed, and tested before integration. Merging through a PR preserves a clear history of what changed and why, reduces the risk of breaking the shared main branch, and avoids bypassing review. Deleting the feature branch after merge keeps the repository clean while the merge commit retains the history.
