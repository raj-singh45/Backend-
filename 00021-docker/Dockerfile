FROM node:24-slim AS build

WORKDIR /raj

COPY ./package*.json .
COPY ./package-lock.json .

RUN npm install

COPY . .

RUN npm run build 

#it has runtime envir. server code dependencies 

#stage 2 .
FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

COPY --from=build /raj .

CMD ["/app/dist/server.js"]
#it is final image 