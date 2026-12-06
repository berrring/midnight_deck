ExUnit.start()

defmodule MidnightDeck.ChordsTest do
  use ExUnit.Case, async: true

  test "midi_to_hz converts A4 and octave accurately" do
    assert MidnightDeck.Chords.midi_to_hz(69) == 440.0
    assert MidnightDeck.Chords.midi_to_hz(81) == 880.0
  end

  test "list_progressions enriches chords with frequencies" do
    [first | _] = MidnightDeck.Chords.list_progressions()
    assert length(first.chords) == 4
    assert length(hd(first.chords).hz) == 5
  end
end
