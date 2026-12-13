FROM golang:1.23.2-bookworm AS build

WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -o /out/tallybridge ./cmd/server

FROM gcr.io/distroless/static-debian12

COPY --from=build /out/tallybridge /tallybridge
COPY config /config
USER nonroot:nonroot
EXPOSE 8080
ENTRYPOINT ["/tallybridge"]
