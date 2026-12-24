FROM node:24-bookworm-slim
WORKDIR /app
RUN mkdir /data && chown node:node /data
COPY --chown=node:node dienst.cjs ./
COPY --chown=node:node public/ public/
COPY --chown=node:node licenses/ licenses/
ENV PORT=3000 ASHFALL_DB=/data/ashfall.sqlite
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --start-period=5s --timeout=5s CMD node -e "fetch('http://127.0.0.1:3000/healthz').then(r=>process.exit(r.ok?0:1))"
CMD ["node","dienst.cjs"]
