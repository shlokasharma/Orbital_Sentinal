from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

DB_PATH = "chroma_db"

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = Chroma(
    persist_directory=DB_PATH,
    embedding_function=embeddings
)


def retrieve(question: str):

    docs = db.similarity_search(
        question,
        k=8
    )

    print("\n================ RETRIEVED DOCS ================\n")

    for i, doc in enumerate(docs):
        print(f"\n-------- Document {i+1} --------")
        print(doc.page_content[:1000])

    print("\n===============================================\n")

    return "\n\n".join(
        doc.page_content for doc in docs
    )