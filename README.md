# Midnight Deck

Warm **Kyoto Listening Room** lo-fi synth, rain soundscape mixer, spinning vinyl platter, analog VU meter, and study timer.

**Live Demo:** https://berrring.github.io/midnight_deck/

## Backend (`backend/`) — Elixir + Plug + Bandit
- `GET /api/health`
- `GET /api/progressions` — chord voicings enriched with MIDI-to-Hz frequencies
- `GET /api/presets` / `POST /api/presets` — ETS-backed in-memory preset store

```bash
cd backend && mix deps.get && mix test && mix run --no-halt
```
