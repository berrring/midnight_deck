defmodule MidnightDeck.Chords do
  @progressions %{
    "evening-tea" => %{
      name: "Evening Tea",
      bpm: 74,
      chords: [
        %{label: "Fmaj9", midi: [53, 57, 60, 64, 67]},
        %{label: "Em7", midi: [52, 55, 59, 62, 67]},
        %{label: "Dm9", midi: [50, 53, 57, 60, 64]},
        %{label: "Cmaj9", midi: [48, 52, 55, 59, 62]}
      ]
    },
    "cedar-rain" => %{
      name: "Cedar Rain",
      bpm: 66,
      chords: [
        %{label: "Am9", midi: [45, 52, 55, 59, 60]},
        %{label: "Fmaj7", midi: [41, 48, 52, 55, 57]},
        %{label: "G6", midi: [43, 50, 52, 55, 59]},
        %{label: "Em9", midi: [40, 47, 50, 55, 59]}
      ]
    }
  }

  def midi_to_hz(midi), do: Float.round(440.0 * :math.pow(2.0, (midi - 69) / 12.0), 2)

  def list_progressions do
    Enum.map(@progressions, fn {id, p} ->
      chords =
        Enum.map(p.chords, fn c ->
          Map.put(c, :hz, Enum.map(c.midi, &midi_to_hz/1))
        end)

      Map.merge(p, %{id: id, chords: chords})
    end)
  end
end
