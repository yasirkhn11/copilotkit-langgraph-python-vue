# ADDED: reasoning_agent.py (Reasoning / Reasoning Messages pages, Code tab) imports
# `src.agents._header_forwarding_middleware.HeaderForwardingMiddleware`, which the pages never show.
# The agent's own comment says it only forwards `x-*` request headers for the showcase's mock server,
# so this stand-in is a middleware that does nothing.
from langchain.agents.middleware import AgentMiddleware


class HeaderForwardingMiddleware(AgentMiddleware):
    """No-op stand-in for the showcase-only header-forwarding middleware."""
