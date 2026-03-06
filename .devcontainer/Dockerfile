FROM node:22-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
  git \
  procps \
  sudo \
  curl \
  ca-certificates \
  && apt-get clean && rm -rf /var/lib/apt/lists/*

ARG USERNAME=node
RUN echo "$USERNAME ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/$USERNAME

RUN mkdir -p /home/node/.claude && \
  chown -R node:node /home/node/.claude

ENV DEVCONTAINER=true
WORKDIR /workspace

USER node

RUN curl -fsSL https://claude.ai/install.sh | bash
ENV PATH=$PATH:/home/node/.local/bin

COPY --chown=node:node .claude.json /home/node/