# Eventopia - Network Performance Verification

Date: December 2, 2026

## Testing Environment

- Browser: Google Chrome
- Environment: Local production build
- URL: http://localhost:8080/dashboard
- Browser cache: Disabled
- Network throttling: None
- JavaScript filter: Enabled
- Keep log: Enabled

## Before and After Comparison

| Metric | Before Create Event | After Create Event |
|---|---:|---:|
| JavaScript requests | 6 | 8 |
| JavaScript transferred | 147 kB | 205 kB |
| JavaScript resource size | 476 kB | 735 kB |
| Total network requests | 11 | 13 |

## Deferred JavaScript Chunks

| Chunk | Transferred | HTTP Status |
|---|---:|---|
| chunk-GOCIKSDT.js | 25.5 kB | 200 |
| chunk-OSZEDXAB.js | 33.1 kB | 200 |

## Conclusion

Two additional JavaScript chunks were downloaded
after opening the Create Event form.

Approximately 58 kB of JavaScript transfer was
deferred until the user requested the form.

This confirms that deferred component loading
works in the local production build.

## Limitations

- Measurements were collected on localhost.
- Public deployment performance was not measured.
- Network finish time includes user interaction delays.
- RSVP deferred rendering was tested automatically,
  but its network transfer was not separately measured.
