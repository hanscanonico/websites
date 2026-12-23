FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f
COPY *.mjs /app/
COPY data /app/data
ENV DATA=/data PORT=8080
CMD ["node", "/app/main.mjs"]
