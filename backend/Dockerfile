FROM elixir:1.17-alpine
WORKDIR /app
RUN mix local.hex --force && mix local.rebar --force
COPY mix.exs .
RUN mix deps.get
COPY lib ./lib
EXPOSE 8089
CMD ["mix", "run", "--no-halt"]
