defmodule MidnightDeck.Router do
  use Plug.Router

  plug :match
  plug Plug.Parsers, parsers: [:json], json_decoder: Jason
  plug :dispatch

  get "/api/health" do
    send_json(conn, 200, %{service: "midnight-elixir-plug", status: "ok"})
  end

  get "/api/progressions" do
    send_json(conn, 200, MidnightDeck.Chords.list_progressions())
  end

  get "/api/presets" do
    presets = :ets.tab2list(:deck_presets) |> Enum.map(fn {_k, v} -> v end)
    send_json(conn, 200, presets)
  end

  post "/api/presets" do
    id = "preset-#{System.unique_integer([:positive])}"
    preset = Map.put(conn.body_params, "id", id)
    :ets.insert(:deck_presets, {id, preset})
    send_json(conn, 201, preset)
  end

  match _ do
    send_json(conn, 404, %{error: "not found"})
  end

  defp send_json(conn, status, payload) do
    conn
    |> put_resp_content_type("application/json")
    |> put_resp_header("access-control-allow-origin", "*")
    |> send_resp(status, Jason.encode!(payload))
  end
end
