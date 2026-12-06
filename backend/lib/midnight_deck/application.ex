defmodule MidnightDeck.Application do
  use Application

  @impl true
  def start(_type, _args) do
    :ets.new(:deck_presets, [:named_table, :public, :set])
    children = [
      {Bandit, plug: MidnightDeck.Router, port: 8089}
    ]
    Supervisor.start_link(children, strategy: :one_for_one, name: MidnightDeck.Supervisor)
  end
end
