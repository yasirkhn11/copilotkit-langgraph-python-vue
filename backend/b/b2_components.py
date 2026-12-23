# ADDED: the agent for the Components and surfaces pages. Those pages say "For a LangGraph Python
# agent, add CopilotKitMiddleware" but show no LangGraph agent; this is the CopilotKitMiddleware agent
# from the Frontend Tools page (frontend_tools.py), verbatim.
# region: middleware
from langchain.agents import create_agent
from langchain_openai import ChatOpenAI
from copilotkit import CopilotKitMiddleware

graph = create_agent(
    model=ChatOpenAI(reasoning_effort="none", model="gpt-6-luna"),
    tools=[],
    middleware=[CopilotKitMiddleware()],
    system_prompt="You are a helpful, concise assistant.",
)
# endregion
