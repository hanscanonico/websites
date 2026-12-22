FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f
COPY *.mjs stations.json /app/
ENV OUT=/data/out OWN=/data/own
CMD ["node", "/app/listen.mjs"]
