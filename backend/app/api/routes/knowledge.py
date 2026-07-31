from fastapi import APIRouter
from pydantic import BaseModel

from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.rag.retriever import retrieve

router = APIRouter()


class Question(BaseModel):
    question: str


@router.post("/query")
def query(data: Question):

    context = retrieve(data.question)

    prompt = f"""
    You are Orbital Sentinel's AI Knowledge Assistant.

    Use the provided context to answer the user's question.

    If the answer is partially present,
    infer the explanation from the retrieved context.

    Do not answer from unrelated knowledge.

    Context:
    {context}

    Question:
    {data.question}

    Give a clear technical explanation in 2-4 paragraphs.
    """

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    return {
        "question": data.question,
        "answer": response.content
    }